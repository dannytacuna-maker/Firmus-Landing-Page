import re
from pathlib import Path

html_path = Path(r"C:\Users\danny\AppData\Local\Temp\firmus2.html")
if not html_path.exists():
    import urllib.request
    urllib.request.urlretrieve("https://firmuscr.com/", html_path)

html = html_path.read_text(encoding="utf-8", errors="ignore")

print("=== MP4/WEBM ===")
for m in sorted(set(re.findall(r"https?://[^\"'\s>]+\.(?:mp4|webm|ogg)", html, flags=re.I))):
    print(m)

print("=== YOUTUBE/VIMEO ===")
for m in sorted(set(re.findall(r"https?://(?:www\.)?(?:youtube\.com|youtu\.be|vimeo\.com)[^\"'\s>]+", html, flags=re.I))):
    print(m)

print("=== VIDEO ATTRS ===")
for m in re.findall(r"<(?:video|iframe)[^>]+>", html, flags=re.I)[:30]:
    print(m[:300])

print("=== ELEMENTOR VIDEO ===")
for m in re.findall(r"data-settings=\"[^\"]{0,500}", html)[:20]:
    if "video" in m.lower() or "youtube" in m.lower() or "vimeo" in m.lower():
        print(m[:400])

print("=== LOGOS ===")
for m in sorted(set(re.findall(r"https://firmuscr\.com/wp-content/uploads/[^\"'\s>]*(?:[Ll]ogo|LOGO)[^\"'\s>]*", html))):
    print(m)

print("=== PLAY / VIDEO TEXT CONTEXT ===")
for m in re.finditer(r".{0,80}(?:Play Video|Firmus Costa Rica Videos|youtube|vimeo|mp4).{0,80}", html, flags=re.I):
    print(m.group(0).replace("\n", " ")[:200])
    print("---")
