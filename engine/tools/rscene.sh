set -e
k=$1; shift; cd /home/claude/c$k
python3 render.py video "$@" >> render.log 2>&1
ffmpeg -y -v error -f concat -safe 0 -i list.txt -c copy vid.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 vid.mp4)
ffmpeg -y -v error -i vid.mp4 -i vo.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -af apad -t $D out.mp4
cd /home/claude && python3 v1/audit.py c$k | tail -1; echo "DONE $k"
