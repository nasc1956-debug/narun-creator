#!/usr/bin/env python3
"""
배포 주소를 한 번에 바꾸는 도우미.

사용 예:
    python3 tools/set_site_url.py https://내아이디.github.io/새저장소이름/

index.html(canonical·Open Graph), sitemap.xml, robots.txt, js/config.js 안의
지금 적혀 있는 주소(https://nasc1956-debug.github.io/narun-creator/)를 한꺼번에 바꿉니다.
바꾼 뒤에는 git add / commit / push 하면 배포에 반영됩니다.
"""
import re
import sys
from pathlib import Path

BASE = "https://nasc1956-debug.github.io/narun-creator/"
ROOT = Path(__file__).resolve().parent.parent
FILES = ["index.html", "sitemap.xml", "robots.txt", "js/config.js", "404.html"]


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 1

    new = sys.argv[1].strip()
    if not re.match(r"^https://[^/\s]+(/[^\s]*)?$", new):
        print("https:// 로 시작하는 주소를 넣어 주세요. 예: https://hong.github.io/narun-creator/")
        return 1
    if not new.endswith("/"):
        new += "/"

    changed = 0
    for name in FILES:
        path = ROOT / name
        if not path.exists():
            continue
        text = path.read_text(encoding="utf-8")
        if BASE not in text:
            continue
        path.write_text(text.replace(BASE, new), encoding="utf-8")
        print(f"✔ {name}")
        changed += 1

    print(f"\n주소를 {new} 로 바꿨습니다. ({changed}개 파일)")
    if changed == 0:
        print("이미 바뀌어 있거나 예시 주소가 없습니다. index.html 의 canonical 태그를 직접 확인해 주세요.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
