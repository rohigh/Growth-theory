import concurrent.futures
import hashlib
import html
import json
import pathlib
import re
import subprocess
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'
BASE = 'https://framerusercontent.com/sites/6OAXZyEEP8lXFcfpOqOplO/'
URL_PATTERN = re.compile(r'https://(?:framerusercontent\.com|fonts\.gstatic\.com)/[^\s<>"\x27`\\)]+')
MODULE_PATTERN = re.compile(r'["\x27`](\./[^"\x27`\s]+\.mjs)["\x27`]')
mapping = {}
texts = {}
failed = []

def local_path(url):
    parsed = urllib.parse.urlsplit(url)
    if parsed.path.endswith('.mjs'):
        return 'modules/' + pathlib.PurePosixPath(parsed.path).name
    suffix = pathlib.PurePosixPath(parsed.path).suffix or '.bin'
    return 'assets/' + hashlib.sha256(url.encode()).hexdigest()[:20] + suffix

def discover(text, base):
    found = {html.unescape(u).rstrip(';,') for u in URL_PATTERN.findall(text)}
    found.update(urllib.parse.urljoin(base, u) for u in MODULE_PATTERN.findall(text))
    return {u for u in found if urllib.parse.urlsplit(u).path.endswith(('.mjs','.js','.css','.png','.jpg','.jpeg','.webp','.avif','.svg','.gif','.woff','.woff2','.ttf','.otf','.mp4','.webm','.glb','.gltf','.splinecode','.json'))}

def download(url):
    rel = mapping[url]
    path = DIST / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    if not path.exists() or path.stat().st_size == 0:
        result = subprocess.run(['curl.exe','--silent','--show-error','--http1.1','--location','--fail','--retry','3','--retry-all-errors','--max-time','90',url,'--output',str(path)], capture_output=True, text=True)
        if result.returncode:
            return url, None, result.stderr.strip()
    if path.suffix in ('.mjs','.js','.css','.svg','.json'):
        return url, path.read_text(encoding='utf-8'), None
    return url, None, None

def main():
    source = (ROOT/'reference.html').read_text(encoding='utf-8')
    pending = discover(source, BASE)
    previous = ROOT/'asset-manifest.json'
    if previous.exists():
        pending.update(json.loads(previous.read_text(encoding='utf-8'))['assets'])
    while pending:
        for url in pending:
            mapping[url] = local_path(url)
        print(f'Downloading {len(pending)} assets; {len(mapping)} total', flush=True)
        next_batch = set()
        with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
            for url, content, error in pool.map(download, sorted(pending)):
                if error:
                    failed.append({'url':url,'error':error})
                    print('FAILED ' + url, flush=True)
                elif content is not None:
                    texts[url] = content
                    next_batch.update(discover(content, url))
        pending = next_batch - mapping.keys()
    failed_urls = {f['url'] for f in failed}
    replacements = sorted(((u,'/'+p) for u,p in mapping.items() if u not in failed_urls), key=lambda p:len(p[0]),reverse=True)
    def rewrite(content):
        for old,new in replacements:
            content = content.replace(old,new).replace(html.escape(old,quote=True),new)
        return content.replace('Agenius - Creative Agency Portfolio Website','Growth Theory — A bold marketing agency built like a lab.')
    for url,content in texts.items():
        content = rewrite(content)
        if 'script_main.' in url:
            content = content.replace('siteCanonicalURL:`https://decisive-kimchi-799141.framer.app`','siteCanonicalURL:window.location.origin')
        (DIST/mapping[url]).write_text(content,encoding='utf-8')
    source = rewrite(source)
    source = re.sub(r'<script[^>]+src="https://events\.framer\.com/[^>]*></script>','',source)
    source = source.replace('<title>Agenius - Creative Agency Portfolio Website</title>','<title>Growth Theory — A bold marketing agency built like a lab.</title>')
    source = source.replace('</head>','<link rel="stylesheet" href="/responsive.css"></head>')
    (DIST/'index.html').write_text(source,encoding='utf-8')
    (ROOT/'asset-manifest.json').write_text(json.dumps({'source':'https://decisive-kimchi-799141.framer.app/','assets':mapping,'failed':failed},indent=2),encoding='utf-8')
    print(json.dumps({'assets':len(mapping),'modules':len(texts),'failed':len(failed),'bytes':sum(p.stat().st_size for p in DIST.rglob('*') if p.is_file())}),flush=True)
    if failed:
        raise SystemExit(1)

if __name__ == '__main__':
    main()
