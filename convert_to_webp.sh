#!/bin/bash
# Script para converter frames JPEG para WebP
cd /home/analuiizawork/Sites/dois-lados-da-agulha

for i in $(seq 1 150); do
    file="site/assets/frames/desktop/f_$(printf '%04d' $i).jpg"
    if [ -f "$file" ]; then
        ffmpeg -y -i "$file" -q:v 2 "${file%.jpg}.webp" 2>/dev/null
        rm "$file"
    fi
done

echo "Conversão concluída!"
