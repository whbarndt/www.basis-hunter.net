#!/usr/bin/env python3
"""Draw the pictures at the top of the section pages, and two for the home page, as SVG files.

    python scripts/draw_art.py          (needs matplotlib and numpy; writes assets/img/art/)

Everything is drawn here: no photos, no fonts at run time (letters become outlines). The two home
page pictures are drawings, not data: the "force portrait" is a made-up curve, never a recording.
"""
import math
import random
from pathlib import Path

import numpy as np
from matplotlib.font_manager import FontProperties
from matplotlib.textpath import TextPath

OUT = Path(__file__).resolve().parent.parent / "assets" / "img" / "art"
W, H = 900, 420


def svg(name, body, defs="", w=W, h=H):
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / name).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
                            f'<defs>{defs}</defs>{body}</svg>\n', encoding="utf-8")
    print(name, (OUT / name).stat().st_size // 1024, "KB")


def path(xy, close=False):
    return "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in xy) + ("Z" if close else "")


def line(xy, extra="", close=False):
    return f'<path d="{path(xy, close)}" fill="none" {extra}/>'


def maths(text, x, y, size, extra=""):
    """A formula as filled outlines, its baseline at y."""
    tp = TextPath((0, 0), text, size=size, prop=FontProperties(family="STIXGeneral", math_fontfamily="stix", style="italic"))
    d = []
    for pts, code in tp.iter_segments():
        p = " ".join(f"{(x + v if i % 2 == 0 else y - v):.1f}" for i, v in enumerate(pts))
        d.append({1: "M", 2: "L", 3: "Q", 4: "C", 79: "Z"}[code] + ("" if code == 79 else p))
    return f'<path d="{"".join(d)}" fill="currentColor" stroke="none" {extra}/>'


def chalkboard():
    defs = ('<filter id="c" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="n"/>'
            '<feDisplacementMap in="SourceGraphic" in2="n" scale="4" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="8"/>'
            '<feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -5 3.6"/><feComposite in="d" operator="in"/></filter>'
            '<filter id="s"><feGaussianBlur stdDeviation="22"/></filter>')
    t = np.linspace(-1, 1, 260)
    packet = [(560 + 150 * u, 325 - 52 * math.exp(-6 * u * u) * math.cos(26 * u)) for u in t]
    envelope = [(560 + 150 * u, 325 - 58 * math.exp(-6 * u * u)) for u in t]
    a = math.radians(27)
    px, py, L = 215, 62, 215
    bx, by = px + L * math.sin(a), py + L * math.cos(a)
    arc = [(px + 70 * math.sin(v), py + 70 * math.cos(v)) for v in np.linspace(0, a, 20)]
    swing = [(px + L * math.sin(v), py + L * math.cos(v)) for v in np.linspace(-a, a, 40)]
    b = ['<g filter="url(#s)" fill="#fff" opacity=".07"><ellipse cx="640" cy="130" rx="210" ry="46" transform="rotate(-8 640 130)"/><ellipse cx="330" cy="330" rx="170" ry="40"/></g>',
         '<g filter="url(#c)" color="#f3f5f0" stroke="#f3f5f0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">',
         line([(150, 62), (285, 62)])] + [line([(x, 62), (x + 12, 46)], 'stroke-width="2"') for x in range(155, 280, 17)]
    b += [line([(px, py), (px, py + 245)], 'stroke-dasharray="9 9" stroke-width="2"'), line([(px, py), (bx, by)]), line(arc, 'stroke-width="2"'),
          line(swing, 'stroke-dasharray="3 10" stroke-width="2"'), f'<circle cx="{bx:.0f}" cy="{by:.0f}" r="19" fill="#f3f5f0" fill-opacity=".25"/>',
          line([(bx, by + 19), (bx, by + 82)], 'stroke="#f2d06b"'), line([(bx - 8, by + 70), (bx, by + 84), (bx + 8, by + 70)], 'stroke="#f2d06b"'),
          maths(r"$mg$", bx + 14, by + 72, 25, 'color="#f2d06b"'), maths(r"$\theta$", px + 15, py + 105, 26), maths(r"$\ell$", px + 68, py + 98, 28),
          maths(r"$\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}$", 405, 108, 44),
          maths(r"$i\hbar\,\partial_t\psi = \hat{H}\psi$", 440, 212, 42),
          line(packet, 'stroke="#9fd6e8"'), line(envelope, 'stroke-width="1.6" stroke-dasharray="7 8"'), line([(390, 325), (735, 325)], 'stroke-width="2"'),
          maths(r"$e^{i\pi}+1=0$", 735, 245, 30), maths(r"$\nabla\cdot\mathbf{E}=\rho/\varepsilon_0$", 738, 62, 27), "</g>"]
    svg("chalk.svg", "".join(b), defs)


def newspapers():
    rnd = random.Random(3)

    def sheet(x, y, w, h, turn, title, shade):
        o = [f'<g transform="translate({x} {y}) rotate({turn})"><rect x="7" y="9" width="{w}" height="{h}" fill="#000" opacity=".28"/>'
             f'<rect width="{w}" height="{h}" fill="{shade}"/>']
        o.append(f'<g transform="translate({w / 2} 0)" color="#111">')
        tp = TextPath((0, 0), title, size=46, prop=FontProperties(family="STIXGeneral", weight="bold"))
        o.append("</g>" + maths(r"$\mathbf{%s}$" % title.replace(" ", r"\ "), w / 2 - tp.get_extents().width / 2, 56, 46, 'color="#111"'))
        o.append(f'<path d="M22 72H{w - 22}M22 76H{w - 22}M22 92H{w - 22}" stroke="#111" stroke-width="1.4" fill="none"/>')
        cols, gap = 4, 16
        cw = (w - 44 - gap * (cols - 1)) / cols
        pic = (22 + cw + gap, 142, cw * 2 + gap, 128)
        o.append(f'<path d="M22 112H{w - 60}M22 128H{w - 170}" stroke="#222" stroke-width="10" fill="none"/>')
        dots = []
        for i in range(int(pic[2] // 5)):
            for j in range(int(pic[3] // 5)):
                u, v = i / (pic[2] / 5), j / (pic[3] / 5)
                hill = .62 - .22 * math.sin(3.1 * u + .4) - .08 * math.sin(11 * u)
                r = .5 + 2.2 * (v > hill) * (.55 + .45 * v) + 1.3 * (math.hypot(u - .74, (v - .24) * .7) < .1)
                dots.append(f'<circle cx="{pic[0] + 5 * i + 2.5:.1f}" cy="{pic[1] + 5 * j + 2.5:.1f}" r="{r:.1f}"/>')
        o.append(f'<g fill="#1a1a1a">{"".join(dots)}</g>')
        d = ""
        for c in range(cols):
            cx, yy = 22 + c * (cw + gap), 146
            while yy < h - 16:
                if c in (1, 2) and yy < pic[1] + pic[3] + 12:
                    yy = pic[1] + pic[3] + 14
                end = cw * (rnd.uniform(.3, .8) if rnd.random() < .13 else 1)
                d += f"M{cx:.0f} {yy:.0f}h{end:.0f}"
                yy += 7.5
        return "".join(o) + f'<path d="{d}" stroke="#555" stroke-width="2.6" fill="none"/></g>'
    svg("newspapers.svg", sheet(60, 95, 470, 560, -13, "Gazette", "#cfcfcf") + sheet(500, -30, 470, 560, 11, "Tribune", "#dedede")
        + sheet(255, 40, 480, 580, -3, "Daily News", "#f6f6f6"))


def book_and_pen():
    ink = 'stroke="#eef1f8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"'
    b = ['<g fill="none" ' + ink + ">"]
    left = "M430 330C370 292 270 286 170 306V112C270 92 370 98 430 136Z"
    right = "M430 330C490 292 590 286 690 306V112C590 92 490 98 430 136Z"
    b += [f'<path d="{left}" fill="#eef1f8" fill-opacity=".07"/>', f'<path d="{right}" fill="#eef1f8" fill-opacity=".07"/>',
          '<path d="M158 118V322C262 302 368 308 430 346C492 308 598 302 702 322V118" stroke-width="2"/>',
          '<path d="M150 126V336C258 316 366 322 430 360C494 322 602 316 710 336V126" stroke-width="1.4"/>']
    for k in range(8):                                                     # lines of text on the left page
        y = 134 + 20 * k
        end = 400 if k % 4 != 3 else 330
        b.append(f'<path d="M196 {y}C270 {y - 13} 340 {y - 9} {end} {y + (16 if end == 400 else 4)}" stroke-width="1.8" stroke-opacity=".5"/>')
    # one written line on the right page, ending at the nib
    x = np.linspace(0, 1, 420)
    wave = [(460 + 118 * u + 5.5 * math.sin(2 * math.pi * 11 * u), 196 - 9 * u - (7 + 5 * math.sin(9 * u)) * math.cos(2 * math.pi * 11 * u)) for u in x]
    b.append(line(wave, 'stroke="#f0b765" stroke-width="2.4"'))
    for y in (150, 236, 258, 280):
        b.append(f'<path d="M462 {y + 12}C520 {y - 8} 590 {y - 12} 662 {y - 2}" stroke-width="1.8" stroke-opacity=".3"/>')
    b.append("</g>")
    nib = ('<path d="M0 0C-7 -20 -17 -40 -15 -62L-10 -84H10L15 -62C17 -40 7 -20 0 0Z" fill="#f0b765" stroke="#7a4d12" stroke-width="1.4"/>'
           '<path d="M0 -3V-46" stroke="#7a4d12" stroke-width="1.6"/><circle cy="-50" r="4" fill="#16203a"/>'
           '<path d="M-10 -84H10L14 -128H-14Z" fill="#0c1324" stroke="#eef1f8" stroke-width="1.6"/>'
           '<path d="M-15 -128H15L19 -148H-19Z" fill="#f0b765" stroke="#7a4d12" stroke-width="1.2"/>'
           '<path d="M-19 -148H19L22 -330C22 -346 12 -352 0 -352S-22 -346 -22 -330Z" fill="#26365f" stroke="#eef1f8" stroke-width="2"/>'
           '<path d="M-11 -156L-13 -326" stroke="#fff" stroke-opacity=".45" stroke-width="4" stroke-linecap="round"/>')
    b.append(f'<g transform="translate(579 190) rotate(40)" stroke-linejoin="round" fill="none">{nib}</g>')
    svg("book-and-pen.svg", "".join(b))


def lorenz(n=5200, dt=.0085):
    x, y, z, out = 1., 1., 20., []
    for _ in range(n + 300):
        dx, dy, dz = 10 * (y - x), x * (28 - z) - y, x * y - 8 / 3 * z
        x, y, z = x + dt * dx, y + dt * dy, z + dt * dz
        out.append((x, z))
    return out[300:]


def laboratory():
    ink = 'stroke="#e6f4f4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"'
    defs = ('<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc457"/><stop offset="1" stop-color="#f2703f"/></linearGradient>'
            '<linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fe0d2"/><stop offset="1" stop-color="#1d8f9c"/></linearGradient>')
    b = ['<path d="M388 296L356 352C350 364 356 374 370 374H520C534 374 540 364 534 352L502 296C470 306 420 286 388 296Z" fill="url(#g)"/>',
         f'<path d="M424 176V232L352 350C344 364 352 378 368 378H522C538 378 546 364 538 350L466 232V176M414 176H476" {ink}/>']
    b += [f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" fill-opacity=".55"/>' for x, y, r in ((410, 340, 6), (446, 322, 4), (474, 346, 7), (432, 356, 3), (492, 326, 3))]
    curve = lorenz()                                                        # the vapour: a Lorenz attractor
    b.append(line([(445 + 6.4 * x, 172 - 3.5 * z) for x, z in curve], 'stroke="#ffd58a" stroke-width=".9" stroke-opacity=".75"'))
    b += ['<path d="M168 288H292V360C292 370 286 374 278 374H182C174 374 168 370 168 360Z" fill="url(#b)"/>',
          f'<path d="M156 214C166 214 168 220 168 228V360C168 372 174 378 184 378H276C286 378 292 372 292 360V214" {ink}/>']
    b += [f'<path d="M268 {y}H{292}" {ink}/>' for y in (244, 266, 288, 310, 332)]
    for k, (x, lv, c) in enumerate(((612, 270, "url(#b)"), (664, 236, "url(#g)"), (716, 296, "url(#b)"))):
        b += [f'<path d="M{x - 15} {lv}H{x + 15}V340A15 15 0 0 1 {x - 15} 340Z" fill="{c}"/>',
              f'<path d="M{x - 15} 184V340A15 15 0 0 0 {x + 15} 340V184M{x - 21} 184H{x + 21}" {ink}/>']
    b += [f'<path d="M578 214H590M634 214H642M686 214H694M738 214H750M578 214V378M750 214V378M566 378H762" {ink}/>',
          f'<path d="M110 378H800" {ink} stroke-opacity=".5"/>']
    svg("laboratory.svg", "".join(b), defs)


def alaska_flag():
    """The Big Dipper and the North Star, the stars of Alaska's flag, from their real places in the sky (J2000,
    seen from the ground), turned so that the North Star stands at the upper right as on the flag."""
    sky = {"Alkaid": (206.885, 49.313), "Mizar": (200.981, 54.925), "Alioth": (193.507, 55.960), "Megrez": (183.857, 57.033),
           "Phecda": (178.458, 53.695), "Merak": (165.460, 56.382), "Dubhe": (165.932, 61.751), "Polaris": (37.955, 89.264)}
    ra0, de0 = math.radians(185), math.radians(66)
    flat = {}
    for name, (ra, de) in sky.items():                                      # gnomonic projection; east is to the left
        ra, de = math.radians(ra), math.radians(de)
        c = math.sin(de0) * math.sin(de) + math.cos(de0) * math.cos(de) * math.cos(ra - ra0)
        flat[name] = (-math.cos(de) * math.sin(ra - ra0) / c,
                      -(math.cos(de0) * math.sin(de) - math.sin(de0) * math.cos(de) * math.cos(ra - ra0)) / c)
    turn = math.radians(38)
    flat = {n: (x * math.cos(turn) - y * math.sin(turn), x * math.sin(turn) + y * math.cos(turn)) for n, (x, y) in flat.items()}
    x0, x1 = min(x for x, _ in flat.values()), max(x for x, _ in flat.values())
    y0, y1 = min(y for _, y in flat.values()), max(y for _, y in flat.values())
    k = min(290 / (x1 - x0), 145 / (y1 - y0))
    stars = [(24 + k * (x - x0), 24 + k * (y - y0), 19 if n == "Polaris" else 12) for n, (x, y) in flat.items()]

    def star(x, y, r):
        p = [(x + (r if k % 2 == 0 else r * .382) * math.sin(math.pi * k / 5), y - (r if k % 2 == 0 else r * .382) * math.cos(math.pi * k / 5)) for k in range(10)]
        return f'<path d="{path(p, True)}" fill="#ffb612"/>'
    svg("alaska-stars.svg", "".join(star(*s) for s in stars), w=340, h=190)


def force_portrait():
    """A made-up closed curve that wanders a little from stride to stride: a drawing of the idea, not a recording."""
    rng, body, strides = np.random.default_rng(11), [], 26
    for k in range(strides):
        t = np.linspace(0, 2 * np.pi, 160)
        j = rng.normal(0, .055, 6)
        x = (1 + j[0]) * np.sin(t) + (.42 + j[1]) * np.sin(2 * t + .5) + .12 * np.sin(5 * t + j[2] * 6)
        y = (1 + j[3]) * np.cos(2 * t) + (.35 + j[4]) * np.cos(3 * t + .9) + .10 * np.cos(7 * t + j[5] * 6)
        hue = 158 + 60 * k / strides
        body.append(line(zip(400 + 205 * x, 255 + 118 * y), f'stroke="hsl({hue:.0f} 62% 32%)" stroke-width="1.7" stroke-opacity=".62"'))
    axes = ('<g stroke="#8a9893" stroke-width="2" fill="none"><path d="M90 430V80M90 430H700M90 430L150 385"/></g>')
    svg("force-portrait.svg", '<rect width="800" height="500" fill="#fff"/>' + axes + "".join(body), w=800, h=500)


def snow_station():
    """An imagined snow and weather station on the North Slope."""
    rnd = random.Random(5)
    flakes = "".join(f'<circle cx="{rnd.uniform(0, 800):.0f}" cy="{rnd.uniform(0, 370):.0f}" r="{rnd.uniform(1.2, 3.6):.1f}"/>' for _ in range(120))
    b = ('<rect width="800" height="500" fill="url(#k)"/><path d="M0 330C140 300 260 322 400 312S660 296 800 318V500H0Z" fill="#c9dbe6"/>'
         '<path d="M0 392C180 356 330 398 500 376S720 362 800 384V500H0Z" fill="#fff"/>'
         '<g stroke="#22343d" stroke-width="6" stroke-linecap="round" fill="none"><path d="M400 398V92M400 236L330 402M400 236L470 402M300 128H500"/>'
         '<path d="M300 128V104M500 128V150" stroke-width="4"/></g>'
         '<g fill="#22343d"><circle cx="278" cy="100" r="9"/><circle cx="322" cy="100" r="9"/><circle cx="300" cy="84" r="9"/><rect x="484" y="150" width="32" height="24" rx="3"/>'
         '<rect x="372" y="212" width="56" height="70" rx="4" fill="#f4f7f8" stroke="#22343d" stroke-width="4"/></g>'
         '<path d="M500 174L462 384H538Z" fill="#e8704f" fill-opacity=".20"/><path d="M500 174V378" stroke="#e8704f" stroke-width="2.5" stroke-dasharray="7 7"/>'
         '<g stroke="#22343d" stroke-width="3"><path d="M600 268V378" stroke-width="7"/><path d="M600 290H616M600 312H616M600 334H616M600 356H616"/></g>')
    svg("snow-station.svg", b + f'<g fill="#fff">{flakes}</g>', '<linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f8aa3"/><stop offset="1" stop-color="#dbe8ee"/></linearGradient>', w=800, h=500)


if __name__ == "__main__":
    for draw in (chalkboard, newspapers, book_and_pen, laboratory, alaska_flag, force_portrait, snow_station):
        draw()
