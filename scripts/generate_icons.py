#!/usr/bin/env python3
"""Generate crisp RGBA PNG and multi-size Windows ICO icons for Atelier Français."""

import os
from PIL import Image, ImageDraw, ImageFont


def make_base_icon(size: int = 512) -> Image.Image:
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    pad = int(size * 0.04)
    radius = int(size * 0.21)
    # French Navy background (#1E3A5F) with crisp subtle border
    navy = (30, 58, 95, 255)
    navy_border = (48, 84, 132, 255)
    terracotta = (188, 75, 56, 255)
    ivory = (250, 247, 241, 255)

    draw.rounded_rectangle(
        [pad, pad, size - pad, size - pad],
        radius=radius,
        fill=navy,
        outline=navy_border,
        width=max(2, size // 64),
    )

    # Subtle editorial terracotta accent bar near the bottom
    bar_w = int(size * 0.34)
    bar_h = max(6, int(size * 0.032))
    bar_x0 = (size - bar_w) // 2
    bar_y0 = int(size * 0.77)
    draw.rounded_rectangle(
        [bar_x0, bar_y0, bar_x0 + bar_w, bar_y0 + bar_h],
        radius=bar_h // 2,
        fill=terracotta,
    )

    # Crisp Serif "Fr" monogram
    font_candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf",
    ]
    font_path = next((p for p in font_candidates if os.path.exists(p)), None)
    font_size = int(size * 0.44)
    font = ImageFont.truetype(font_path, font_size) if font_path else ImageFont.load_default()

    text = "Fr"
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    tx = (size - tw) / 2 - bbox[0]
    ty = (size * 0.44) - th / 2 - bbox[1]
    draw.text((tx, ty), text, fill=ivory, font=font)

    return img


def main():
    repo_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    icons_dir = os.path.join(repo_dir, "desktop", "src-tauri", "icons")
    os.makedirs(icons_dir, exist_ok=True)

    base = make_base_icon(512)
    base.save(os.path.join(icons_dir, "icon.png"), format="PNG")
    for name, dim in [("32x32.png", 32), ("128x128.png", 128), ("128x128@2x.png", 256)]:
        resized = base.resize((dim, dim), Image.Resampling.LANCZOS)
        resized.save(os.path.join(icons_dir, name), format="PNG")

    # Multi-resolution Windows .ico
    base.save(
        os.path.join(icons_dir, "icon.ico"),
        format="ICO",
        sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)],
    )
    print("Generated icons in", icons_dir)
    for fn in sorted(os.listdir(icons_dir)):
        p = os.path.join(icons_dir, fn)
        print(f"  {fn}: {os.path.getsize(p)} bytes")


if __name__ == "__main__":
    main()
