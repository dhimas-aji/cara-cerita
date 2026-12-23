# render + mux each "dir|audio|out" job in order
for job in "$@"; do
  IFS='|' read -r d aud out <<< "$job"
  cd /home/user/$d && node render.cjs video out/silent_b.mp4 30 4 > out/render_b.log 2>&1 && \
  ffmpeg -y -loglevel error -i out/silent_b.mp4 -i out/$aud -map 0:v -map 1:a -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -c:a aac -b:a 192k -af loudnorm=I=-15:TP=-1.5:LRA=11 -shortest -movflags +faststart out/$out && \
  echo "DONE $d $(ffprobe -v error -show_entries format=duration -of csv=p=0 out/$out)" || echo "FAIL $d"
done
