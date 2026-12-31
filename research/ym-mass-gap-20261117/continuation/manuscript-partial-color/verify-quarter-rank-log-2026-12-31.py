#!/usr/bin/env python3
"""Replay integer dimension and coverage checks for the recorded rank output.
This does not rerun matrix pivots: compile/run the C++ source to do that."""
import re,sys
from itertools import combinations
from math import comb
from fractions import Fraction
E=list(combinations(range(6),2))
G={
"11":{(2,5),(3,4),(3,5),(4,5)},
"12":{(0,1),(2,3),(4,5)},
"13-adj":{(0,1),(0,2)},
"13-disj":{(0,1),(2,3)},
"14":{(0,1)},
"15":set()
}
def dim(d):
    if min(d)<0 or sum(d)%2:return 0
    N=sum(d)//2
    return sum((-1)**len(S)*comb(k+4,4)
      for j in range(7) for S in combinations(range(6),j)
      if (k:=N-sum(d[i]+1 for i in S))>=0)
def ds(d,K,graph):
    out=[]
    for k in range(4):
        total=0
        for es in combinations(graph,k):
            v=[i for e in es for i in e]
            if len(v)!=len(set(v)):continue
            r=list(d)
            for i,j in es:
                p=(d[i]+d[j]-K+1)//2
                r[i]-=p;r[j]-=p
            total+=dim(r)
        out.append(total)
    return out
rx=re.compile(r"p=(\d+) d=([\d,]+) K=(\d+) family=([^ ]+) ambient=(\d+) columns=(\d+) rel_cols=(\d+) triple=(\d+) rankA=(\d+) rankC=(\d+) euler=(-?\d+) survivor=\[(-?\d+),(-?\d+)\] (EXACT|INTERVAL)( HEREDITARY-ALL-32768)?")
links={}
rows=0;cert={};intervals=0;other={}
for line in open(sys.argv[1]):
    if "FULL-LOCAL-LINKS=" in line:
        m=re.fullmatch(r"p=(\d+) d=([\d,]+) K=(\d+) FULL-LOCAL-LINKS=(\d+)/15\s*",line)
        assert m,line
        p,d,K,a=m.groups();links[(p,d,K)]=int(a)
    if " family=" not in line:continue
    m=rx.fullmatch(line.rstrip())
    assert m,line
    p,dd,K,name,D0,D1,D2,D3,A,C,U,lo,hi,status,her=m.groups()
    d=tuple(map(int,dd.rstrip(",").split(",")))
    n=d[0];a=(d[2]-n)//2;b=(d[5]-n)//2
    assert d==(n,n,n+2*a,n,n,n+2*b) and 0<=a<=n//8 and 0<=b<=n//8
    assert int(K)==2*(n//8)
    D0,D1,D2,D3,A,C,U,lo,hi=map(int,(D0,D1,D2,D3,A,C,U,lo,hi))
    assert [D0,D1,D2,D3]==ds(d,int(K),[e for e in E if e not in G[name]])
    assert U==D0-D1+D2-D3
    assert lo==D0-D1+C and hi==D0-A and lo<=hi
    assert (lo==hi)==(status=="EXACT")
    assert C<=D2-D3
    if her:
        assert name=="15" and lo==hi==U and links[(p,dd,K)]==15
        if 9<=n<=23:
            k=(n,a,b);v=(D0,hi)
            assert k not in cert or cert[k]==v
            cert[k]=v
        else:other[(n,a,b)]=(D0,hi)
    rows+=1
    if status=="INTERVAL":intervals+=1
ordered=dict(cert)
for (n,a,b),v in cert.items():
    assert (n,b,a) not in ordered or ordered[n,b,a]==v
    ordered[n,b,a]=v
required={(n,a,b) for n in range(9,24) for a in range(n//8+1) for b in range(n//8+1)}
assert set(ordered)==required
assert len(cert)==72
r=min(ordered,key=lambda k: Fraction(ordered[k][1],ordered[k][0]))
s=max(ordered,key=lambda k: Fraction(ordered[k][1],ordered[k][0]))
print("PASS",rows,"rank rows; characteristic-zero exact certificates",rows-intervals,"interval controls",intervals)
print("n=9..23 unique directly tested ordered grades",len(cert),"permutation-closed grades",len(ordered),"hereditary subsets",len(ordered)*32768)
print("minimum grade/fraction",r,ordered[r],float(Fraction(ordered[r][1],ordered[r][0])))
print("maximum grade/fraction",s,ordered[s],float(Fraction(ordered[s][1],ordered[s][0])))
print("other full hereditary certificates",other)
