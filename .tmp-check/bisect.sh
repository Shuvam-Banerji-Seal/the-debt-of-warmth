#!/bin/zsh
for n in 20 40 60 72 90 110 130 150 170 190 210 230 250; do
  { sed -n '1,/begin{document}/p' dec208.tex
    head -n $n /mnt/Expansion/can-llms-write/book/chapters/ch-0208/decoration.tex
    echo '\end{scope}'; echo '\end{tikzpicture}'; echo '\end{document}'; } > b.tex
  out=$(pdflatex -interaction=nonstopmode -halt-on-error b.tex 2>&1)
  if echo "$out" | grep -q '^!'; then
    echo "$n FAIL $(echo "$out" | grep -m1 '^!')  $(echo "$out" | grep -m1 '^l\.')"
  else
    echo "$n ok"
  fi
done
