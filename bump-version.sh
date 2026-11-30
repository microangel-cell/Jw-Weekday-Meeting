#!/bin/sh
# Run this before you commit/push changes to any .js file:
#   sh bump-version.sh
# It puts a new ?v= number on the <script src> tags in index.html and admin.html,
# so visitors' browsers download the fresh .js files instead of old cached copies.
cd "$(dirname "$0")"
v=$(date +%Y%m%d%H%M%S)
sed -i -E "s/(<script src=\"[A-Za-z0-9_-]+\.js)(\?v=[0-9]+)?\"/\1?v=$v\"/" index.html admin.html
echo "Script version set to $v"
