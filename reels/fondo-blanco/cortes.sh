set -e
IN=$1; OUT=$2; D=trabajo/seg; rm -rf $D; mkdir -p $D; : > $D/l.txt; i=0
for r in 24.89:37.89 49.10:54.65 92.28:107.36 107.52:110.26 173.74:185.11 200.13:205.34 218.02:222.12 234.62:236.08 236.21:240.64 247.44:250.91; do
  s=${r%:*}; e=${r#*:}
  ffmpeg -v error -y -ss $s -to $e -i $IN -c:v libx264 -crf 14 -preset medium -pix_fmt yuv420p -threads 2 -c:a pcm_s16le -ar 48000 -af "afade=t=in:d=0.01,areverse,afade=t=in:d=0.012,areverse" $D/$i.mov
  echo "file '$D/$i.mov'" >> $D/l.txt; i=$((i+1))
done
ffmpeg -v error -y -f concat -safe 0 -i $D/l.txt -c:v copy -c:a aac -b:a 256k -movflags +faststart $OUT
