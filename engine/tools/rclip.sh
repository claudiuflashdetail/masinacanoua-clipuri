# usage: rclip.sh 04  -> renders c04 fully, muxes, audits
set -e
k=$1; cd /home/claude/c$k
rm -rf parts; python3 render.py video > render.log 2>&1
n=$(python3 -c "import json;print(len(json.load(open('timeline.json'))['scenes']))")
: > list.txt; for i in $(seq 0 $((n-1))); do printf "file 'parts/s%02d.mp4'\n" $i >> list.txt; done
ffmpeg -y -v error -f concat -safe 0 -i list.txt -c copy vid.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 vid.mp4)
ffmpeg -y -v error -i vid.mp4 -i vo.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -af apad -t $D out.mp4
cd /home/claude && python3 v1/audit.py c$k | tail -1
echo "DONE $k"
