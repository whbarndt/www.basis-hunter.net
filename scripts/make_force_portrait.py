"""Write assets/data/force-portrait.bin, the data of the 3D force portrait on /projects/.

    python scripts/make_force_portrait.py <recording.csv>      (needs numpy and scipy)

The recording is the lab's rotated acceleration file: its columns x, y, z are vertical, sideways
and forward, so they are reordered here to ax (forward), ay (the runner's right), az (up).
This repository is public: never write here whose recording it is, or its speed or date.

Format, little-endian: uint32 n; float32 centre[3]; float32 scale; int16 xyz[n][3]; uint8 density[n].
Acceleration = centre + scale * xyz / 32767. Density is how busy the space around a sample is (0 to 255).
"""
import sys
from pathlib import Path

import numpy as np
from scipy.interpolate import CubicSpline
from scipy.spatial import cKDTree

p = np.genfromtxt(sys.argv[1], delimiter=",", skip_header=1)[:, [2, 1, 0]]
n = len(p)
centre = (p.min(0) + p.max(0)) / 2
scale = np.abs(p - centre).max()
fine = CubicSpline(np.arange(n), p)(np.linspace(0, n - 1, 8 * (n - 1) + 1))
near = cKDTree(fine).query_ball_point(p, 0.12, return_length=True)
d = np.log(near)
lo, hi = np.percentile(d, [2, 98])
density = np.round(255 * np.clip((d - lo) / (hi - lo), 0, 1)).astype("u1")

out = Path(__file__).resolve().parent.parent / "assets/data/force-portrait.bin"
out.write_bytes(
    np.uint32(n).astype("<u4").tobytes()
    + centre.astype("<f4").tobytes()
    + np.float32(scale).astype("<f4").tobytes()
    + np.round((p - centre) / scale * 32767).astype("<i2").tobytes()
    + density.tobytes()
)
print(out, out.stat().st_size, "bytes,", n, "samples")
