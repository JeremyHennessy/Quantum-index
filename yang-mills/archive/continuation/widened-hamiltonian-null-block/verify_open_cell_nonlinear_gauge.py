"""Exact path/face-count sanity checks for the nonlinear active trace bound."""
from collections import Counter
from itertools import combinations, product

AX = range(4)
def shift(x, j, s):
    return tuple(u + (s if i == j else 0) for i, u in enumerate(x))

def edge(x,y):
    if x<y: return (x,y),1
    return (y,x),-1

def add_chain(counter, path, sign=1):
    for x,y in zip(path,path[1:]):
        if x!=y:
            e,ori=edge(x,y); counter[e]+=sign*ori

def canon(counter):
    return tuple(sorted((e,s) for e,s in counter.items() if s))

def face(x,i,j):
    a,b=shift(x,i,1),shift(x,j,1)
    out=Counter();add_chain(out,[x,a,shift(a,j,1),b,x])
    return canon(out)

def walk(x, dirs):
    out=[x]
    for j in dirs:
        x=shift(x,j,1);out.append(x)
    return out

def clamp(x,b):
    track=[x]
    for i in AX:
        z=max(1,min(b-1,x[i]))
        if z!=x[i]:
            x=shift(x,i,z-x[i]);track.append(x)
    return track

for b in range(2,7):
    vertices=tuple(product(range(b+1),repeat=4));root=(1,1,1,1)
    included={}
    for i,j in combinations(AX,2):
        for x in vertices:
            if x[i]<b and x[j]<b and all(0<x[k]<b for k in AX if k not in (i,j)):
                c=face(x,i,j); value=(x,i,j)
                included[c]=value;included[tuple((e,-s) for e,s in c)]=value
    active=0
    for i in AX:
        for v in vertices:
            if v[i]==b or sum(v[j] in (0,b) for j in AX if j!=i)!=1: continue
            active+=1
            w=shift(v,i,1);gv=clamp(v,b);gw=clamp(w,b);cv,cw=gv[-1],gw[-1]
            seam=Counter();add_chain(seam,[v,w]);add_chain(seam,gw)
            add_chain(seam,gv,-1);add_chain(seam,[cv,cw],-1)
            seam=canon(seam)
            faces=set()
            if seam:
                assert seam in included
                x,p,q=included[seam];faces.add(included[seam])
                assert x[p]==0 or x[p]==b-1 or x[q]==0 or x[q]==b-1
            if cv!=cw:
                assert cw==shift(cv,i,1)
                dirs=[j for j in AX for _ in range(cv[j]-1)]+[i]
                n=len(dirs)-1
                while n and dirs[n-1]>i:
                    j=dirs[n-1];u=walk(root,dirs[:n-1])[-1]
                    assert face(u,i,j) in included and (u,i,j) not in faces
                    faces.add((u,i,j));dirs[n-1],dirs[n]=dirs[n],dirs[n-1];n-=1
                assert dirs==sorted(dirs) and walk(root,dirs)[-1]==cw
            assert len(faces)<=3*b-5
    assert active==24*b*(b-1)**2
print("Exact active path, seam and core-face certification passed for b=2…6.")
