"""Rebuild the native base texture from the shared offline geography and USGS relief."""

import json
import subprocess
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw

root = Path(__file__).resolve().parent
assets = root.parent / "assets"
result = subprocess.run(
    [
        "node", "-e",
        "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.SM_DATA.map));",
        str(assets / "data.js"),
    ],
    capture_output=True, check=True,
)
geo = json.loads(result.stdout)
west, south, east, north = geo["bounds"]
size = (3200, 2320)
base = Image.new("RGB", size, "#b1cbd2")
ink = ImageDraw.Draw(base)
land = Image.new("L", size, 0)
land_draw = ImageDraw.Draw(land)


def points(ring):
    return [((x - west) * size[0] / (east - west),
             (north - y) * size[1] / (north - south)) for x, y in ring]


for ring in geo["land"]:
    xy = points(ring)
    ink.polygon(xy, fill="#eae9dd", outline="#809b97", width=2)
    land_draw.polygon(xy, fill=255)
for ring in geo["parks"]:
    ink.polygon(points(ring), fill="#ced9bd")
for airport in geo["airports"]:
    ink.polygon(points(airport["points"]), fill="#dddccf", outline="#c6c7b9", width=1)
for ring in geo["water"]:
    xy = points(ring)
    ink.polygon(xy, fill="#b1cbd2")
    land_draw.polygon(xy, fill=0)
relief = Image.open(assets / "relief.png").convert("RGBA").getchannel("A")
shade = relief.resize(size, Image.Resampling.BILINEAR).point(lambda alpha: round(alpha * .72))
base = Image.composite(Image.new("RGB", size, "#455247"), base, ImageChops.multiply(shade, land))
base.save(root / "terrain.png", optimize=True)
