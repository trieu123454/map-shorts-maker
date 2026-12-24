"""Clean #00FF00 chroma-key background remover producing tight transparent RGBA PNG stickers."""

import argparse
import os

import cv2
import numpy as np
from PIL import Image


def chroma_cutout(src_img: str, out_png: str, border_only: bool = False) -> str:
    """Remove bright neon green screen (#00FF00) with 1px despill and tight transparent crop."""
    bgr = cv2.imread(src_img)
    if bgr is None:
        raise FileNotFoundError(f"Cannot read image: {src_img}")
    h, w = bgr.shape[:2]
    b, g, r = cv2.split(bgr.astype(np.int16))
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)

    green_excess = g - np.maximum(r, b)
    cand = ((green_excess > 28) & (hsv[:, :, 0] >= 36) & (hsv[:, :, 0] <= 84) & (hsv[:, :, 1] >= 75) & (hsv[:, :, 2] >= 90)).astype(np.uint8)

    if border_only:
        _, labels = cv2.connectedComponents(cand, connectivity=4)
        edge_labels = set(labels[0, :].tolist()) | set(labels[-1, :].tolist()) | set(labels[:, 0].tolist()) | set(labels[:, -1].tolist())
        edge_labels.discard(0)
        bg_mask = np.isin(labels, list(edge_labels)).astype(np.uint8)
    else:
        bg_mask = cand

    alpha = (1 - bg_mask) * 255
    edge_band = cv2.dilate(bg_mask, np.ones((5, 5), np.uint8)) & (bg_mask == 0)
    fringe = edge_band & (green_excess > 14) & (hsv[:, :, 2] > 65)
    alpha[fringe] = np.clip(255 - (green_excess[fringe] - 14) * 7, 0, 255)
    alpha = cv2.GaussianBlur(alpha.astype(np.uint8), (3, 3), 0)
    alpha[bg_mask == 1] = 0

    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB).astype(np.int16)
    despill = edge_band & (rgb[:, :, 1] > np.maximum(rgb[:, :, 0], rgb[:, :, 2]))
    rgb[despill, 1] = np.minimum(rgb[despill, 1], np.maximum(rgb[despill, 0], rgb[despill, 2]) + 4)

    rgba = np.dstack([np.clip(rgb, 0, 255).astype(np.uint8), alpha])
    ys, xs = np.where(alpha > 12)
    if xs.size == 0 or ys.size == 0:
        raise RuntimeError(f"Cutout produced empty image for {src_img}")
    x0, x1 = max(0, int(xs.min()) - 6), min(w, int(xs.max()) + 7)
    y0, y1 = max(0, int(ys.min()) - 6), min(h, int(ys.max()) + 7)

    os.makedirs(os.path.dirname(os.path.abspath(out_png)), exist_ok=True)
    cropped = Image.fromarray(rgba[y0:y1, x0:x1])
    cropped.save(out_png)
    return out_png


def main() -> None:
    p = argparse.ArgumentParser(description="Remove neon #00FF00 background into transparent PNG sticker")
    p.add_argument("src_img")
    p.add_argument("out_png")
    p.add_argument("--border-only", action="store_true", help="Preserve interior green tones (e.g., pine trees)")
    args = p.parse_args()
    out = chroma_cutout(args.src_img, args.out_png, border_only=args.border_only)
    print(out)


if __name__ == "__main__":
    main()
