"""Independent modular evaluation of the shifted opposing-triangle filtration.
Finite corroboration only; characteristic-zero ranks follow from the cited proof.
"""
from itertools import product
import numpy as np
P=65521

def B(k): return (k+1)*(k+2)//2 if k>=0 else 0

def test(q,delta):
    m=20*q;s=q//10;Q=q+1;a=17*m+q-delta;c=8*m+delta
    low=[(u,v) for u in range(q+1) for v in range(q+1-u)]
    pts=low+[(a-u,c-v) for u,v in low]
    assert len(set(pts))==len(pts)
    n=len(pts);u,v=np.array(pts,dtype=np.int64).T
    ud=[np.ones(n,dtype=np.int64)];vd=[ud[0]]
    for i in range(2*q+1):
        ud.append((ud[-1]*u)%P);vd.append((vd[-1]*v)%P)
    piv={};checks=0
    for d in range(2*q+2):
        for i in range(d+1):
            row=(ud[i]*vd[d-i])%P
            for k,b in piv.items():
                if row[k]:row=(row-int(row[k])*b)%P
            nz=np.flatnonzero(row)
            if len(nz):
                j=int(nz[0]);piv[j]=(row*pow(int(row[j]),-1,P))%P
        want=B(d)-B(d-Q)-B(d-Q-1)+B(d-2*Q-1)
        assert len(piv)==want,(q,delta,d,len(piv),want)
        checks+=1
        if d==q+s:
            high=n-len(piv)
            assert high==(q-s+1)*(q-s+2)//2
    assert len(piv)==n
    print(f'q={q} shift={delta} rank={n} high_jet_dimension={high} filtration_checks={checks}',flush=True)
    return checks

if __name__=='__main__':
    checks=0
    for q in (10,20):
        for delta in (-20*q,0,20*q): checks+=test(q,delta)
    print(f'PASS: {checks} exact modular filtration comparisons')
