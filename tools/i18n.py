"""Builds the English copy of the site (en/ and assets/en/) from the Arabic sources.

  python tools/i18n.py extract   writes tools/i18n/todo.txt with the Arabic texts that have no translation yet
  python tools/i18n.py build     writes the English pages; fails if a text is untranslated

Translations live in tools/i18n/*.tsv, one per line:  <id><TAB or |><English>.
<id> is the short hash shown in todo.txt, so line moves in the sources do not matter.
"""
import glob, hashlib, io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
I18N = os.path.join(ROOT, 'tools', 'i18n')

PAGES = sorted(os.path.basename(p) for p in glob.glob(os.path.join(ROOT, '*.html')))
SCRIPTS = sorted(os.path.basename(p) for p in glob.glob(os.path.join(ROOT, 'assets', '*.js')))
# The glossaries are bilingual already (glossary.js hides the Arabic fields); lang.js holds the switch itself.
SKIP = {'a-glossary.js', 'b-glossary.js', 'lang.js'}
SCRIPTS = [s for s in SCRIPTS if s not in SKIP]

ARABIC = re.compile('[\u0621-\u064a]')
INLINE = {'b', 'i', 'u', 'em', 'strong', 'code', 'span', 'a', 'q', 'kbd', 'sub', 'sup', 'small', 'mark'}
TOKEN = re.compile(r'''(<!--.*?-->|</?[A-Za-z][^<>\n]*>|\\.|["'`\n])''')
AR_FIELD = re.compile(r'''(\bar\s*:\s*)(['"`])(?:\\.|(?!\2)[^\\])*\2''', re.S)
ATTR = re.compile(r'''=\s*(["'])(.*?)\1''')


def read(path):
    with io.open(path, encoding='utf-8', newline='') as f:
        return f.read()


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with io.open(path, 'w', encoding='utf-8', newline='') as f:
        f.write(text)


def key(text):
    return hashlib.sha1(text.encode('utf-8')).hexdigest()[:7]


def sources():
    for name in PAGES:
        yield name, os.path.join(ROOT, name)
    for name in SCRIPTS:
        yield 'assets/' + name, os.path.join(ROOT, 'assets', name)


def source_text(path):
    """Source as used for English: the Arabic glosses (ar: '...') of English texts are dropped."""
    text = AR_FIELD.sub(lambda m: m.group(1) + "''", read(path))
    if path.endswith('english-data.js'):
        # Arabic column of the term list and of the pronunciation table: hidden in English
        text = re.sub(r"""(?<=, ')[^'\n\[\]]*[\u0621-\u064a][^'\n\[\]]*(?='\])""", '', text)
    return text


def spans(text):
    """(start, end) of every Arabic text run that has to be translated."""
    found, start, pos = [], 0, 0

    def flush(a, b):
        chunk = text[a:b]
        lead = len(chunk) - len(chunk.lstrip())
        a, chunk = a + lead, chunk.strip()
        if not ARABIC.search(chunk) or chunk.startswith(('/*', '//', '* ')):
            return
        chunk = re.split(r'\s*(?:/\*|\*/|\s//\s)', chunk)[0] if '/*' in chunk or '*/' in chunk else chunk
        if ARABIC.search(chunk):
            found.append((a, a + len(chunk)))

    in_comment = False
    for m in TOKEN.finditer(text):
        tok = m.group(1)
        if tok.startswith('\\'):
            continue
        if tok.startswith('<') and not tok.startswith('<!--'):
            name = re.match(r'</?([A-Za-z0-9]+)', tok).group(1).lower()
            attr_has_arabic = ARABIC.search(tok)
            if name in INLINE and not attr_has_arabic:
                continue
            flush(start, m.start())
            if attr_has_arabic:
                for a in ATTR.finditer(tok):
                    if ARABIC.search(a.group(2)):
                        flush(m.start() + a.start(2), m.start() + a.end(2))
        else:
            flush(start, m.start())
        start = m.end()
    flush(start, len(text))
    return found


def translations():
    done = {}
    for path in sorted(glob.glob(os.path.join(I18N, '*.tsv'))):
        for line in read(path).splitlines():
            m = re.match(r'([0-9a-f]{7})[\t|](.*)$', line)
            if m:
                done[m.group(1)] = m.group(2).strip()
    return done


def extract():
    done, seen, out = translations(), set(), []
    for name, path in sources():
        text, header = source_text(path), False
        for a, b in spans(text):
            unit = text[a:b]
            k = key(unit)
            if k in done or k in seen:
                continue
            seen.add(k)
            if not header:
                out.append('### ' + name)
                header = True
            out.append(k + '|' + unit)
    write(os.path.join(I18N, 'todo.txt'), '\n'.join(out) + '\n')
    units = [l for l in out if not l.startswith('###')]
    print(len(units), 'texts to translate,', sum(len(u) - 8 for u in units), 'characters')


def tags(s):
    return sorted(re.findall(r'</?[A-Za-z][A-Za-z0-9]*|\$\{', s))


def safe(translation):
    """Straight quotes would close the JS string or attribute around the text, so use curly ones outside tags."""
    parts = re.split(r'(<[^<>]*>|\$\{[^{}]*\}|\\.)', translation)
    for i in range(0, len(parts), 2):
        parts[i] = parts[i].replace("'", '\u2019').replace('`', '\u2019')
        parts[i] = re.sub(r'"(?=\w)', '\u201c', parts[i]).replace('"', '\u201d')
    return ''.join(parts)


def relink(text):
    """Pages in en/ and scripts they load sit one level deeper than the originals."""
    translated = {s for s in SCRIPTS if ARABIC.search(read(os.path.join(ROOT, 'assets', s)))}

    def script(m):
        name = m.group(1)
        return ('../assets/en/' if name in translated else '../assets/') + name

    text = re.sub(r'(?<=src=")assets/([\w.-]+\.js)', script, text)
    text = text.replace('href="assets/', 'href="../assets/')
    return re.sub(r'(?<!\.\./)assets/img/', '../assets/img/', text)


def build():
    done, missing, warnings = translations(), [], []
    for name, path in sources():
        text = source_text(path)
        if name.startswith('assets/') and not ARABIC.search(read(path)):
            continue
        out, last = [], 0
        for a, b in spans(text):
            unit = text[a:b]
            k = key(unit)
            if k not in done:
                missing.append(name + ' ' + k)
                continue
            if tags(unit) != tags(done[k]):
                warnings.append(f'{name} {k}: tags differ\n   {unit}\n   {done[k]}')
            out.append(text[last:a])
            out.append(safe(done[k]))
            last = b
        out.append(text[last:])
        result = ''.join(out).replace('\u060c', ',').replace('\u061b', ';').replace('\u061f', '?')
        result = relink(result)
        if name.endswith('.html'):
            result = result.replace('lang="ar" dir="rtl"', 'lang="en" dir="ltr"')
            result = result.replace('<html ', '<html data-copy="en" ', 1)
            write(os.path.join(ROOT, 'en', name), result)
        else:
            write(os.path.join(ROOT, 'assets', 'en', name[len('assets/'):]), result)
    for w in warnings:
        print(w)
    print('missing:', len(missing), missing[:10])
    print('tag warnings:', len(warnings))
    sys.exit(1 if missing else 0)


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    {'extract': extract, 'build': build}[sys.argv[1]]()
