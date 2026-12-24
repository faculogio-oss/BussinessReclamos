# Servidor local: entrega los archivos de esta carpeta y guarda el video terminado. Solo escucha en esta PC.
use strict;use IO::Socket::INET;$|=1;my($port,$out)=@ARGV;
my $s=IO::Socket::INET->new(LocalAddr=>'127.0.0.1',LocalPort=>$port,Listen=>10,ReuseAddr=>1) or die "puerto: $!";
$SIG{ALRM}=sub{print "ERROR sin respuesta en 10 minutos\n";exit 1};alarm 600;
my %t=(html=>'text/html; charset=utf-8',js=>'text/javascript; charset=utf-8',json=>'application/json; charset=utf-8',wav=>'audio/wav',m4a=>'audio/mp4',ogg=>'audio/ogg',mp3=>'audio/mpeg');
while(my $c=$s->accept){binmode $c;my $l=<$c>;next unless $l;my($m,$p)=split ' ',$l;my $n=0;while(my $h=<$c>){$n=$1 if $h=~/^content-length:\s*(\d+)/i;last if $h=~/^\r?\n$/}
 my $b='';while(length($b)<$n){my $r=read($c,$b,$n-length($b),length($b));last unless $r}
 if($m eq 'POST'){print $c "HTTP/1.1 200 OK\r\nContent-Length: 0\r\nConnection: close\r\n\r\n";close $c;
  if($p=~m{^/guardar\?([\w-]+\.(?:mp4|jpg))$}){open my $f,'>:raw',"$out/$1" or die;print $f $b;close $f}
  elsif($p eq '/avance'){print "$b "}
  elsif($p eq '/log'){print "$b\n";exit($b=~/^ERROR/?1:0)}next}
 $p=~s/\?.*//;my($e)=$p=~/\.(\w+)$/;if($p=~m{^/[\w/.-]+$}&&$p!~/\.\./&&open(my $f,'<:raw',".$p")){local $/;my $d=<$f>;print $c "HTTP/1.1 200 OK\r\nContent-Type: ".($t{$e}||'application/octet-stream')."\r\nContent-Length: ".length($d)."\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n",$d}
 else{print $c "HTTP/1.1 404 No\r\nContent-Length: 0\r\nConnection: close\r\n\r\n"}close $c}
