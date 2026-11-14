#!/usr/bin/env python3
"""Build a tiny, time-indexed RMS envelope without republishing the audio.

Usage: python3 scripts/build-music-energy.py SOURCE_URL OUTPUT.json
Requires ffmpeg. Run again if the source recording changes.
"""
import array
import hashlib
import json
import math
from pathlib import Path
import subprocess
import sys
import tempfile
import urllib.request


def build(source, destination):
    with tempfile.TemporaryDirectory(prefix="music-energy-") as scratch:
        recording = Path(scratch) / "source.audio"
        request = urllib.request.Request(source, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(request, timeout=45) as response:
            recording.write_bytes(response.read())
        pcm = subprocess.run(
            ["ffmpeg", "-v", "error", "-i", str(recording), "-vn", "-ac", "1",
             "-ar", "22050", "-f", "f32le", "pipe:1"],
            check=True, capture_output=True,
        ).stdout
        samples = array.array("f")
        samples.frombytes(pcm)
        if sys.byteorder != "little":
            samples.byteswap()
        if not samples:
            raise ValueError("Source contains no audio samples")
        # The visual uses the accepted demo's RMS * 4 response, sampled at 10 Hz.
        window = 2205
        levels = []
        for offset in range(0, len(samples), window):
            chunk = samples[offset:offset + window]
            rms = math.sqrt(sum(value * value for value in chunk) / len(chunk))
            levels.append(round(min(1, rms * 4) * 255))
        result = {
            "version": 1, "source": source,
            "sha256": hashlib.sha256(recording.read_bytes()).hexdigest(),
            "step": 0.1, "duration": round(len(samples) / 22050, 3), "levels": levels,
        }
        output = Path(destination)
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(json.dumps(result, separators=(",", ":")) + "\n")
        print(f"{output}: {result['duration']}s, {len(levels)} samples, {output.stat().st_size} bytes")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    build(sys.argv[1], sys.argv[2])
