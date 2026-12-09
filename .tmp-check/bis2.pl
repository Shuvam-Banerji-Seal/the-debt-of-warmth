my $src='/mnt/Expansion/can-llms-write/book/chapters/ch-0208/decoration.tex';
open(my $fh,'<',$src); my @l=<$fh>; close($fh);
open(my $pre,'<','dec208.tex'); my @p; while(<$pre>){ push @p,$_; last if /\\begin\{document\}/; }
for my $n (@ARGV){
  open(my $o,'>','b.tex'); print $o @p; print $o @l[0..$n-1]; print $o "\\end{scope}\n\\end{tikzpicture}\n\\end{document}\n"; close($o);
  my $out=`pdflatex -interaction=nonstopmode -halt-on-error b.tex 2>&1`;
  if($out=~/^!/m){ my ($e)=$out=~/^!(.*)$/m; my ($ln)=$out=~/^l\.(\d+)/m; my ($arg)=$out=~/<argument>\s*(.*?)\s*\n/s ? $1 : ''; print "$n FAIL $e line=$ln arg=$arg\n"; }
  else { print "$n ok\n"; }
}
