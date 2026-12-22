# usage: sheet.sh name t1 t2 ...   renders stills and tiles them
S=/tmp/claude-0/s/442754957704/scratchpad; n=$1; shift; cd /home/user/ep12b
node render.cjs stills $(echo $* | tr ' ' ',') $S/$n 2>&1 | grep -iE "error|at " | head -5
cd $S; k=$#; ffmpeg -y -loglevel error $(for t in $*; do printf -- "-i $n/t%.2f.png " $t; done) -filter_complex "$(for i in $(seq 0 $((k-1))); do printf "[$i]scale=330:-1[s$i];"; done; for i in $(seq 0 $((k-1))); do printf "[s$i]"; done; echo hstack=$k)" $n.png && echo $n ok
