#!/usr/bin/env python3
"""Generate the flat-vector 'Eftu' mascot (Go-gopher-style illustrations) as SVG poses."""
import os, sys

OUT = sys.argv[1] if len(sys.argv) > 1 else "."
os.makedirs(OUT, exist_ok=True)

INK = "#24183F"      # outline
VIO = "#6C47FF"      # body
VIO_D = "#5330E6"    # shade / feet
VIO_L = "#8E70FF"    # highlight
CREAM = "#FFF6EE"    # muzzle / belly
PINK = "#F05470"     # nose, inner ears, tail tip
BLUSH = "#FF8FA8"
SW = 6               # stroke width


def limb(d, w=30):
    """Thick rounded limb: dark outline + violet fill."""
    return (f'<path d="{d}" stroke="{INK}" stroke-width="{w + 2*SW - 2}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
            f'<path d="{d}" stroke="{VIO}" stroke-width="{w - 2}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>')


def tail(cx=200, cy=0):
    return (f'<g transform="translate({cx-200},{cy})">'
            f'<path d="M262 318 C 330 330 360 270 345 215 C 338 188 318 172 300 178 C 318 205 318 250 290 272 C 276 284 262 290 252 292 Z" '
            f'fill="{VIO}" stroke="{INK}" stroke-width="{SW}" stroke-linejoin="round"/>'
            f'<path d="M300 178 C 318 172 338 188 345 215 C 336 214 326 210 318 204 C 314 194 308 185 300 178 Z" fill="{PINK}" stroke="{INK}" stroke-width="{SW-1}" stroke-linejoin="round"/>'
            f'</g>')


def body(look="front"):
    return (
        # body
        f'<path d="M200 168 C 268 168 292 236 288 292 C 284 344 248 362 200 362 C 152 362 116 344 112 292 C 108 236 132 168 200 168 Z" '
        f'fill="{VIO}" stroke="{INK}" stroke-width="{SW}"/>'
        # belly
        f'<path d="M200 236 C 236 236 252 266 250 298 C 248 330 228 344 200 344 C 172 344 152 330 150 298 C 148 266 164 236 200 236 Z" fill="{CREAM}"/>'
        # belly brace emblem
        f'<text x="200" y="309" text-anchor="middle" font-family="JetBrains Mono, Consolas, monospace" font-weight="800" font-size="40" fill="{VIO_L}" opacity=".55">{{ }}</text>'
    )


def feet(lx=166, ly=362, rx=234, ry=362):
    return (f'<ellipse cx="{lx}" cy="{ly}" rx="32" ry="15" fill="{VIO_D}" stroke="{INK}" stroke-width="{SW}"/>'
            f'<ellipse cx="{rx}" cy="{ry}" rx="32" ry="15" fill="{VIO_D}" stroke="{INK}" stroke-width="{SW}"/>')


def head(gaze=(6, 4), blink=False, mouth="smile", dy=0):
    gx, gy = gaze
    eyes = ""
    for ex in (158, 242):
        if blink:
            eyes += f'<path d="M{ex-18} {140+dy} Q {ex} {126+dy} {ex+18} {140+dy}" stroke="{INK}" stroke-width="{SW}" fill="none" stroke-linecap="round"/>'
        else:
            eyes += (f'<circle cx="{ex}" cy="{136+dy}" r="29" fill="#fff" stroke="{INK}" stroke-width="{SW}"/>'
                     f'<circle cx="{ex+gx}" cy="{136+dy+gy}" r="13" fill="{INK}"/>'
                     f'<circle cx="{ex+gx+5}" cy="{136+dy+gy-5}" r="4.5" fill="#fff"/>')
    if mouth == "smile":
        m = f'<path d="M200 {170+dy} Q 200 {184+dy} 186 {186+dy} M200 {170+dy} Q 200 {184+dy} 214 {186+dy}" stroke="{INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>'
    elif mouth == "open":
        m = (f'<path d="M184 {178+dy} Q 200 {204+dy} 216 {178+dy} Z" fill="{INK}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>'
             f'<path d="M191 {188+dy} Q 200 {197+dy} 209 {188+dy} Q 200 {184+dy} 191 {188+dy} Z" fill="{PINK}"/>')
    else:  # "o" focused
        m = f'<ellipse cx="200" cy="{182+dy}" rx="6" ry="7" fill="{INK}"/>'
    return (
        f'<g>'
        # ears
        f'<path d="M122 {118+dy} L 112 {38+dy} Q 112 {26+dy} 124 {30+dy} L 186 {80+dy} Z" fill="{VIO}" stroke="{INK}" stroke-width="{SW}" stroke-linejoin="round"/>'
        f'<path d="M131 {100+dy} L 125 {50+dy} L 167 {84+dy} Z" fill="{PINK}"/>'
        f'<path d="M278 {118+dy} L 288 {38+dy} Q 288 {26+dy} 276 {30+dy} L 214 {80+dy} Z" fill="{VIO}" stroke="{INK}" stroke-width="{SW}" stroke-linejoin="round"/>'
        f'<path d="M269 {100+dy} L 275 {50+dy} L 233 {84+dy} Z" fill="{PINK}"/>'
        # head shape with cheek tufts
        f'<path d="M200 {68+dy} C 262 {68+dy} 302 {100+dy} 302 {148+dy} C 302 {160+dy} 312 {170+dy} 318 {178+dy} C 300 {180+dy} 292 {186+dy} 284 {192+dy} '
        f'C 264 {208+dy} 236 {216+dy} 200 {216+dy} C 164 {216+dy} 136 {208+dy} 116 {192+dy} C 108 {186+dy} 100 {180+dy} 82 {178+dy} '
        f'C 88 {170+dy} 98 {160+dy} 98 {148+dy} C 98 {100+dy} 138 {68+dy} 200 {68+dy} Z" fill="{VIO}" stroke="{INK}" stroke-width="{SW}" stroke-linejoin="round"/>'
        # hair tuft
        f'<path d="M188 {70+dy} Q 192 {48+dy} 206 {44+dy} Q 200 {56+dy} 214 {58+dy} Q 206 {64+dy} 210 {72+dy}" fill="{VIO}" stroke="{INK}" stroke-width="{SW-1}" stroke-linejoin="round" stroke-linecap="round"/>'
        # muzzle
        f'<path d="M200 {150+dy} C 236 {150+dy} 254 {170+dy} 250 {188+dy} C 246 {204+dy} 226 {212+dy} 200 {212+dy} C 174 {212+dy} 154 {204+dy} 150 {188+dy} C 146 {170+dy} 164 {150+dy} 200 {150+dy} Z" fill="{CREAM}"/>'
        # cheeks
        f'<ellipse cx="128" cy="{176+dy}" rx="15" ry="9" fill="{BLUSH}" opacity=".75"/>'
        f'<ellipse cx="272" cy="{176+dy}" rx="15" ry="9" fill="{BLUSH}" opacity=".75"/>'
        + eyes +
        # nose
        f'<path d="M186 {158+dy} Q 200 {150+dy} 214 {158+dy} Q 208 {171+dy} 200 {172+dy} Q 192 {171+dy} 186 {158+dy} Z" fill="{PINK}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>'
        + m +
        f'</g>'
    )


def svg(inner, vb="0 0 400 400", title="Eftu"):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{inner}</svg>\n')


def shadow(cx=200, cy=376, rx=110):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="12" fill="{INK}" opacity=".10"/>'


def brace_sign(x, y, rot=-8):
    return (f'<g transform="translate({x} {y}) rotate({rot})">'
            f'<rect x="-52" y="-34" width="104" height="68" rx="16" fill="#fff" stroke="{INK}" stroke-width="{SW}"/>'
            f'<text x="0" y="14" text-anchor="middle" font-family="JetBrains Mono, Consolas, monospace" font-weight="800" font-size="40" fill="{PINK}">{{</text>'
            f'<text x="0" y="14" text-anchor="middle" font-family="JetBrains Mono, Consolas, monospace" font-weight="800" font-size="40" fill="{VIO}" dx="0">{{ }}</text>'
            f'</g>')


def sparkle(x, y, s=1, c=None):
    c = c or "#FFC53D"
    return (f'<path transform="translate({x} {y}) scale({s})" d="M0 -14 Q 2 -2 14 0 Q 2 2 0 14 Q -2 2 -14 0 Q -2 -2 0 -14 Z" '
            f'fill="{c}" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>')


# ---------------------------------------------------------------- poses
def pose_hello():
    sign = (f'<g transform="translate(96 252) rotate(-10)">'
            f'<rect x="-50" y="-32" width="100" height="64" rx="16" fill="#fff" stroke="{INK}" stroke-width="{SW}"/>'
            f'<text x="0" y="13" text-anchor="middle" font-family="JetBrains Mono, Consolas, monospace" font-weight="800" font-size="38" fill="{VIO}">{{ }}</text></g>')
    inner = (shadow() + tail() + body() + feet()
             + limb("M128 240 Q 110 262 104 262")       # left arm to sign
             + sign
             + limb("M272 232 Q 312 200 322 150")       # right arm waving
             + f'<circle cx="324" cy="146" r="17" fill="{VIO}" stroke="{INK}" stroke-width="{SW}"/>'
             + f'<path d="M346 112 q10 6 12 18 M356 96 q16 10 18 30" stroke="{INK}" stroke-width="4" fill="none" stroke-linecap="round"/>'
             + head(gaze=(5, 3), mouth="open")
             + sparkle(60, 120, .9) + sparkle(352, 300, .7, PINK))
    return svg(inner, "20 10 370 380", "Eftu says hello")


def pose_ladder():
    rail = f'stroke="{INK}" stroke-width="{SW}" fill="#FFC53D"'
    rungs = "".join(f'<rect x="120" y="{y}" width="160" height="14" rx="5" {rail}/>' for y in range(70, 470, 66))
    ladder = (f'<rect x="104" y="20" width="22" height="470" rx="8" {rail}/>'
              f'<rect x="274" y="20" width="22" height="470" rx="8" {rail}/>' + rungs)
    char = (f'<g transform="translate(0 40)">'
            + tail() + body() + feet(150, 316, 246, 382)
            + limb("M132 232 Q 110 150 130 104")      # left arm up to rung
            + limb("M268 232 Q 300 160 272 38")       # right arm reaching higher
            + f'<circle cx="130" cy="100" r="16" fill="{VIO}" stroke="{INK}" stroke-width="{SW}"/>'
            + f'<circle cx="272" cy="36" r="16" fill="{VIO}" stroke="{INK}" stroke-width="{SW}"/>'
            + head(gaze=(4, -9), mouth="o")
            + f'</g>')
    inner = ladder + char + sparkle(330, 60, .9) + sparkle(70, 300, .7, PINK)
    return svg(inner, "40 0 330 500", "Eftu climbing the ladder")


def pose_laptop():
    laptop = (f'<path d="M86 300 L 314 300 L 336 352 L 64 352 Z" fill="#E9E5F7" stroke="{INK}" stroke-width="{SW}" stroke-linejoin="round"/>'
              f'<rect x="104" y="198" width="192" height="112" rx="12" fill="#2A2150" stroke="{INK}" stroke-width="{SW}"/>'
              f'<rect x="116" y="210" width="168" height="88" rx="6" fill="#15102B"/>'
              f'<path d="M132 230 h40 M132 246 h70 M144 262 h52 M132 278 h30" stroke="{VIO_L}" stroke-width="7" stroke-linecap="round"/>'
              f'<path d="M180 230 h30 M212 246 h40 M200 262 h44" stroke="{PINK}" stroke-width="7" stroke-linecap="round"/>'
              f'<circle cx="200" cy="204" r="0"/>')
    inner = (shadow(200, 372, 150) + tail(200, 10) + body() + feet(150, 362, 250, 362)
             + head(gaze=(0, 10), mouth="smile")
             + limb("M126 250 Q 82 292 118 328")
             + limb("M274 250 Q 318 292 282 328")
             + laptop
             + f'<ellipse cx="124" cy="326" rx="17" ry="12" fill="{VIO}" stroke="{INK}" stroke-width="{SW}"/>'
             + f'<ellipse cx="276" cy="326" rx="17" ry="12" fill="{VIO}" stroke="{INK}" stroke-width="{SW}"/>'
             + sparkle(326, 120, .8) + sparkle(70, 140, .6, PINK))
    return svg(inner, "30 10 340 380", "Eftu coding on a laptop")


def pose_reading():
    book = (f'<g transform="translate(200 286)">'
            f'<path d="M0 -6 C -30 -24 -70 -24 -96 -12 L -96 52 C -70 40 -30 40 0 58 Z" fill="#fff" stroke="{INK}" stroke-width="{SW}" stroke-linejoin="round"/>'
            f'<path d="M0 -6 C 30 -24 70 -24 96 -12 L 96 52 C 70 40 30 40 0 58 Z" fill="#fff" stroke="{INK}" stroke-width="{SW}" stroke-linejoin="round"/>'
            f'<path d="M-80 4 q 34 -10 66 4 M-80 20 q 34 -10 66 4 M-80 36 q 22 -6 40 0" stroke="{VIO_L}" stroke-width="5" fill="none" stroke-linecap="round"/>'
            f'<path d="M14 8 q 34 -14 66 -4 M14 24 q 34 -14 66 -4" stroke="{PINK}" stroke-width="5" fill="none" stroke-linecap="round"/>'
            f'<path d="M0 -6 L 0 58" stroke="{INK}" stroke-width="4"/>'
            f'</g>')
    inner = (shadow() + tail() + body() + feet()
             + head(gaze=(0, 11), mouth="smile")
             + book
             + limb("M128 246 Q 108 286 116 300")
             + limb("M272 246 Q 292 286 284 300")
             + f'<circle cx="114" cy="302" r="15" fill="{VIO}" stroke="{INK}" stroke-width="{SW}"/>'
             + f'<circle cx="286" cy="302" r="15" fill="{VIO}" stroke="{INK}" stroke-width="{SW}"/>'
             + sparkle(70, 90, .8) + sparkle(334, 110, .6, PINK))
    return svg(inner, "30 10 340 380", "Eftu reading the docs")


def pose_search():
    glass = (f'<g transform="translate(300 170) rotate(25)">'
             f'<rect x="-9" y="38" width="18" height="70" rx="8" fill="#FFC53D" stroke="{INK}" stroke-width="{SW}"/>'
             f'<circle cx="0" cy="0" r="44" fill="#DFF7FF" fill-opacity=".7" stroke="{INK}" stroke-width="{SW+2}"/>'
             f'<path d="M-22 -14 q 8 -16 26 -18" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></g>')
    inner = (shadow() + tail() + body() + feet()
             + limb("M128 240 Q 112 280 120 300")
             + head(gaze=(12, -2), mouth="o")
             + limb("M272 236 Q 300 250 300 268")
             + glass
             + f'<circle cx="300" cy="262" r="16" fill="{VIO}" stroke="{INK}" stroke-width="{SW}"/>'
             + f'<text x="62" y="112" font-family="Inter, Arial, sans-serif" font-weight="900" font-size="54" fill="{PINK}" stroke="{INK}" stroke-width="3">?</text>')
    return svg(inner, "30 10 350 380", "Eftu searching")


def pose_face():
    inner = (f'<circle cx="200" cy="146" r="148" fill="#F1ECFF"/>' + head(gaze=(5, 3), mouth="smile", dy=0))
    return svg(inner, "48 0 304 300", "Eftu")


def pose_party():
    conf = ""
    import random
    random.seed(7)
    cols = [PINK, "#FFC53D", "#2FD6B5", VIO_L, "#59B0FF"]
    for i in range(22):
        x, y = random.randint(40, 360), random.randint(20, 200)
        if 120 < x < 280 and y > 60:
            continue
        conf += f'<rect x="{x}" y="{y}" width="12" height="7" rx="2" fill="{cols[i % 5]}" transform="rotate({random.randint(0,180)} {x} {y})"/>'
    inner = (conf + shadow() + tail() + body() + feet()
             + head(gaze=(0, 0), blink=True, mouth="open")
             + limb("M132 240 Q 76 222 62 158")
             + limb("M268 240 Q 324 222 338 158")
             + f'<circle cx="62" cy="152" r="17" fill="{VIO}" stroke="{INK}" stroke-width="{SW}"/>'
             + f'<circle cx="338" cy="152" r="17" fill="{VIO}" stroke="{INK}" stroke-width="{SW}"/>'
             + sparkle(60, 250, .8) + sparkle(345, 260, .8, PINK))
    return svg(inner, "20 10 360 380", "Eftu celebrating")


POSES = {"eftu-hello": pose_hello, "eftu-ladder": pose_ladder, "eftu-laptop": pose_laptop,
         "eftu-reading": pose_reading, "eftu-search": pose_search, "eftu-face": pose_face, "eftu-party": pose_party}
for name, fn in POSES.items():
    with open(os.path.join(OUT, name + ".svg"), "w") as f:
        f.write(fn())
    print("wrote", name)
