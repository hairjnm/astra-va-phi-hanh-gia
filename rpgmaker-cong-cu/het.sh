#!/bin/bash
# het.sh <lượt> <nhóm 1|2|3> : chạy 3 đoạn song song
N=$1; case $2 in 1) A=("2 0 10" "2 10 12" "2 12 14");; 2) A=("2 14 15" "3 0 16" "3 16 18");; 3) A=("3 18 20" "3 20 21" "3 21 0");; esac
for a in "${A[@]}"; do set -- $a; timeout 75 node "$(dirname "$0")/play23.js" $1 $N 8 $2 $3 & done; wait
