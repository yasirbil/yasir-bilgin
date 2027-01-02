"""Run after indexing. Requires Pillow and DejaVu Sans/Serif fonts."""
from pathlib import Path
import hashlib, html, json, math, re
from urllib.parse import urlsplit, unquote


root = Path(__file__).resolve().parents[1]
colors = dict(Arts='#753f4a', Atlas='#173954', Civilization='#614331',
              Faith='#1f5147', Hizmet='#36504c', Learning='#483e6b',
              Life='#315446', Spirit='#284160', Tech='#253557')

def load_font(name, size):
    """Use the same DejaVu typefaces on Linux and macOS."""
    from PIL import ImageFont
    try:
        return ImageFont.truetype(name, size)
    except OSError:
        for directory in (Path.home()/'Library/Fonts', Path('/Library/Fonts')):
            candidate = directory/name
            if candidate.is_file():
                return ImageFont.truetype(str(candidate), size)
        raise SystemExit(
            f"Missing share-card font: {name}. For optional local builds on macOS, "
            "run: brew install --cask font-dejavu. Otherwise just push the article "
            "HTML; GitHub Actions generates all derived assets."
        ) from None

def require_fonts():
    # Fail before altering generated files if local dependencies are absent.
    try:
        load_font('DejaVuSans.ttf', 24)
        load_font('DejaVuSerif-Bold.ttf', 24)
    except ImportError:
        raise SystemExit("Missing Pillow. Install it for optional local builds, or push HTML only.") from None

def render(item, path):
    from PIL import Image, ImageDraw
    title = html.unescape(item['title'])
    color = colors.get(item['section'], '#183f39')
    im = Image.new('RGB', (1200,630), '#faf6ed')
    pen = ImageDraw.Draw(im)
    gold = '#d5a45b'
    pen.rectangle((828,0,1200,630), fill=color)
    seed = int(hashlib.sha256(title.encode()).hexdigest()[:8],16)
    # A geometric rosette varies with each title.
    n = 7 + seed % 8
    for ring in range(3):
        for j in range(n):
            angle = (j + ring*.5)*2*math.pi/n
            radius = 84 + ring*42
            x,y = 1020+radius*math.cos(angle),315+radius*math.sin(angle)
            pen.ellipse((x-radius,y-radius,x+radius,y+radius),
                        outline=['#f5e9d1',gold,'#87a59e'][ring],width=2)
    pen.rectangle((0,0,827,629),fill='#faf6ed')
    pen.ellipse((1007,302,1033,328),fill=gold)
    pen.rectangle((65,63,73,92),fill='#ac7235')
    sans = load_font('DejaVuSans.ttf',24)
    label = item['section'].upper()+'   /   '+item['subsec']
    pen.text((93,62),label,font=load_font('DejaVuSans.ttf',min(24,int(24*680/max(1,sans.getlength(label))))),fill=color)
    for size in range(70,15,-2):
        face = load_font('DejaVuSerif-Bold.ttf',size)
        lines = ['']
        for word in title.split():
            test = (lines[-1]+' '+word).strip()
            if face.getlength(test)>688: lines.append(word)
            else: lines[-1]=test
        text = '\n'.join(lines)
        x,y,w,h=pen.multiline_textbbox((0,0),text,font=face,spacing=14)
        if w-x<=692 and h-y<=350: break
    else: raise ValueError(title)
    pen.multiline_text((65,310-(h+y)/2),text,font=face,fill=color,spacing=14)
    pen.line((65,532,754,532),fill='#d3c6af',width=2)
    pen.text((65,555),'yasirbilgin.com',fill=color,font=sans)
    im.quantize(colors=128, dither=Image.Dither.NONE).save(path,optimize=True)

def build():
    out=root/'assets/cards'
    out.mkdir(exist_ok=True)
    for item in json.loads((root/'assets/search-index.json').read_text()):
        article=root/unquote(urlsplit(item['url']).path.lstrip('/'))
        source=article.read_text()
        # Preserve individually commissioned art.
        if '/assets/images/communication.jpg' in source: continue
        key=hashlib.sha256(json.dumps([item[k] for k in ('url','title','section','subsec')]).encode()).hexdigest()[:16]
        card=out/(key+'.png')
        if not card.exists(): render(item,card)
        url='https://yasirbilgin.com/assets/cards/'+card.name
        updated, count=re.subn(r'https://yasirbilgin\.com/assets/(?:images/social-preview|cards/[0-9a-f]+)\.(?:jpg|png)',url,source)
        if count!=2: raise ValueError(f'Check OG and Twitter tags in {article}')
        if updated!=source: article.write_text(updated)

if __name__=='__main__': build()
