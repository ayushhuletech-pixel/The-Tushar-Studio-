import re
import urllib.parse

def fix_html():
    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    def replace_src(match):
        raw_src = match.group(1)
        # Decode first in case it has partial encoding (like Wedding%20photos/Screenshot...)
        decoded_src = urllib.parse.unquote(raw_src)
        # Encode properly, spaces become %20
        encoded_src = urllib.parse.quote(decoded_src)
        return f'src="{encoded_src}"'

    new_html = re.sub(r'src="([^"]+\.png|[^"]+\.jpg)"', replace_src, html, flags=re.IGNORECASE)

    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(new_html)

if __name__ == '__main__':
    fix_html()
    print('done')
