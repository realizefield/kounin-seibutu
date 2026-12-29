"""python3 tools/text/split.py で、pdf/ の確認テキスト・演習テキストを単元ごとに分けて text/ に入れる（要 pypdf）。
uNN-kakunin.pdf＝確認テキスト  uNN-ensyu.pdf＝演習テキスト（問題のページ＋その単元の答えのページ）
演習テキストは1枚に2つの単元がのるページがあるので、そのページは両方の単元に入る。"""
import pathlib, re
from pypdf import PdfReader, PdfWriter

R = pathlib.Path(__file__).resolve().parents[3]
CODES = ["細胞①", "細胞②", "細胞③", "細胞④"] + [f"BL-{n:02d}" for n in [*range(1, 17), 18]]


def cut(reader, pages, out, title):
    w = PdfWriter()
    for p in pages:
        w.add_page(reader.pages[p])
    w.add_metadata({"/Title": title})
    w.compress_identical_objects()
    w.write(out)


def heads(texts, start, stop):
    """単元の番号が出てくるページと、そのページの中での位置。番号は前から順にさがす"""
    res, p, at = [], start, 0
    for c in CODES:
        while (i := texts[p].find(c, at)) < 0:
            p, at = p + 1, 0
            assert p < stop, c
        res.append((p, not texts[p][:i].strip()))
        at = i + len(c)
    return res


def ranges(hs, stop):
    ends = [(p - 1 if top else p) for p, top in hs[1:]] + [stop - 1]
    return [list(range(p, max(p, e) + 1)) for (p, _), e in zip(hs, ends)]


for name, key in (("確認テキスト", "kakunin"), ("演習テキスト", "ensyu")):
    r = PdfReader(R / f"pdf/seibutu-{key}-text.pdf")
    tx = [re.sub(r"\s+", " ", p.extract_text()) for p in r.pages]
    if key == "kakunin":
        rs = ranges(heads(tx, 2, len(tx)), len(tx) - (len(tx[-1]) < 80))
    else:
        ans = next(i for i, t in enumerate(tx) if i > 2 and t.strip().startswith("解答・解説"))
        q, a = ranges(heads(tx, 2, ans), ans), ranges(heads(tx, ans, len(tx)), len(tx))
        rs = [x + y for x, y in zip(q, a)]
    for n, pages in enumerate(rs, 1):
        cut(r, pages, R / f"nagare/text/u{n:02d}-{key}.pdf", f"生物基礎 {name} 第{n}講")
        print(name, n, [p + 1 for p in pages])
