#!/bin/bash

i="$1";

assist() {
    echo "Missing Argument";
    echo "Requires base filename of the source PNG image";
    exit 1;
}

[ -z "$i" ] && assist;

ffmpeg -i "$1" "$1.ico";

