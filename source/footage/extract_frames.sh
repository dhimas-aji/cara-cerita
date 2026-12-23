#!/usr/bin/env bash
# Rebuild the footage frame folders (<episode>/foot/<name>/0001.jpg ...) that the episodes read.
# They were left out of git because they are derived from the clips in footage/hd.
# Run from anywhere: bash source/footage/extract_frames.sh
set -e
S="$(cd "$(dirname "$0")/.." && pwd)"     # .../source
HD="$S/footage/hd"
ex(){ out="$S/$1"; src="$2"; ss=$3; d=$4; vf="$5"; mkdir -p "$out"
  ffmpeg -y -loglevel error -ss $ss -t $d -i "$src" -vf "$vf" -q:v 3 "$out/%04d.jpg"; echo "$1 $(ls "$out" | wc -l) frames"; }
BW="hue=s=0,eq=contrast=1.3:brightness=-0.02"
# Episode 1 (ep01c reuses three of the ep01b cuts)
for e in ep01b ep01c; do
  ex $e/foot/proj1 "$HD/28421.mp4" 1.0 4.4 "crop=576:720:352:0,scale=880:1100,$BW,fps=30"
  ex $e/foot/proj2 "$HD/28422.mp4" 2.0 4.2 "crop=576:720:300:0,scale=880:1100,$BW,fps=30"
  ex $e/foot/aud   "$HD/25478.mp4" 1.0 3.8 "scale=1000:562,$BW,fps=30"
done
ex ep01b/foot/think "$HD/28734.mp4" 2.0 4.4 "crop=576:720:352:0,scale=880:1100,eq=saturation=0.85:contrast=1.08,fps=30"
# ep01b only (abandoned branding test): these need Mixkit clips over 20 MB that are not in git.
# Download them first from https://assets.mixkit.co/videos/<id>/<id>-1080.mp4 into footage/hd/<id>.mp4
for id in 51395 42649 42648; do [ -f "$HD/$id.mp4" ] || { echo "skip ep01b bed/off cuts: $HD/$id.mp4 missing"; SKIP_BIG=1; }; done
if [ -z "$SKIP_BIG" ]; then
  ex ep01b/foot/bed1 "$HD/51395.mp4" 0.3 3.3 "crop=864:1080:200:0,scale=880:1100,eq=gamma=1.25:saturation=0.9:contrast=1.05,fps=30"
  ex ep01b/foot/bed2 "$HD/51395.mp4" 7.0 3.6 "crop=864:1080:560:0,scale=880:1100,eq=gamma=1.25:saturation=0.9:contrast=1.05,fps=30"
  ex ep01b/foot/off1 "$HD/42649.mp4" 0.4 6.2 "crop=864:1080:420:0,scale=880:1100,eq=saturation=0.9:contrast=1.06,fps=30"
  ex ep01b/foot/off2 "$HD/42648.mp4" 0.0 6.3 "crop=864:1080:480:0,scale=880:1100,eq=saturation=0.9:contrast=1.06,fps=30"
fi
# Episodes 2-5
ex ep02/foot/hall    "$HD/15897-720.mp4" 1.5 6.2 "crop=602:720:110:0,scale=844:1010,eq=saturation=0.8:gamma=1.05,fps=30"
ex ep03/foot/scan    "$HD/17625-720.mp4" 3.0 3.8 "crop=602:720:60:0,scale=844:1010,fps=30"
ex ep04/foot/coins   "$HD/14006-720.mp4" 1.5 4.0 "crop=602:720:110:0,scale=844:1010,fps=30"
ex ep04v3/foot/coins "$HD/14006-720.mp4" 1.5 4.0 "crop=602:720:110:0,scale=844:1010,fps=30"
ex ep05/foot/ice     "$HD/51941-720.mp4" 2.4 3.6 "fps=30,crop=706:720:287:0,scale=844:860"
ex ep05/foot/plane   "$HD/28000-720.mp4" 1.0 4.0 "fps=30,crop=1000:720:140:0,scale=780:560"
ex ep05o/foot/ice    "$HD/51941-720.mp4" 2.4 3.6 "fps=30,crop=706:720:287:0,scale=844:860"
ex ep05o/foot/rain   "$HD/7482-720.mp4"  1.0 3.6 "fps=30,crop=1000:720:140:0,scale=780:560"
ex ep05m/foot/monitor "$S/footage/hd49226.mp4" 1.0 3.6 "fps=30,crop=1000:720:200:0,scale=780:560"
ex ep05m/foot/window  "$S/footage/hd21144.mp4" 2.0 3.6 "fps=30,crop=1000:720:140:0,scale=780:560"
# Episode 6: the traffic jam inside card A
ex ep06/foot/jam     "$HD/36371-720.mp4" 1.0 5.0 "fps=30,crop=1008:720:40:0,scale=840:600"
