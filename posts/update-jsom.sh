#!/bin/bash

JSOM="posts.jsom";

show_filename() {
	echo "$@";
}

splitter() {
	echo "" >> "${JSOM}";
	echo "----------------------------------------------------------------" >> "${JSOM}";
	echo "" >> "${JSOM}";
}

record() {
	cat  "$@" >> "${JSOM}";
	echo "" >> "${JSOM}";
}

jsom() {
   	while read a; do
   		splitter;
   		record "$a";
   	done
	splitter;
}

begin() {
	clear;
    echo
    echo "Updating JSOM File ...";
    echo
	echo "" > "${JSOM}";
}

main() {
	begin;
	ls | grep 'json$' | jsom;
	echo
}

main;




