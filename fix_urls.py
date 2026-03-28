import re
with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()
def escape_src(match):
    src = match.group(1)
    if ' ' in src and not src.startswith('http'):
        encoded = src.replace(' ', '%20')
        return f'src="{encoded}"'
    return match.group(0)
html = re.sub(r'src=\"([^\"]+)\"', escape_src, html)
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Finished encoding URLs in index.html")
