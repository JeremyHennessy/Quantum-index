from fractions import Fraction as Q
from itertools import product
from collections import Counter
from math import prod
import mpmath as mp
import sys
C=Counter()

def cos_sequence(c,M):
    a=[Q(1),c]
    for n in range(2,M): a.append(2*c*a[-1]-a[-2])
    return a[:M]

def dd(vals,qs):
    return -sum(v/prod(q-r for j,r in enumerate(qs) if j!=i) for i,(v,q) in enumerate(zip(vals,qs)))

# Exact arithmetic for four rational cosine nodes. M multiple of 12;
# modes M/6,M/4,M/3,M/2, not necessarily the first four.
qs=tuple(map(Q,(1,2,3,4))); cs=[1-q/2 for q in qs]
for M in (12,24,36,48):
    seq=[cos_sequence(c,M) for c in cs]
    assert all(sum(v)==0 for v in seq)
    for r in (Q(0),Q(1,10),Q(1,2),Q(3,4),Q(99,100),Q(1)):
        vs=[sum(r**(m-1)*v[m] for m in range(1,M)) for v in seq]
        den=[(1-r)**2+r*q for q in qs]
        expected=(1-r**M)*(1-r*r)*r*r/(2*prod(den))
        assert dd(vs,qs)==expected and expected>=0
        C['exact single-pair divided difference']+=1
        for c,v,q in zip(cs,vs,qs):
            if r>0:
                assert v==((1-r**M)*(1-r*c)/((1-r)**2+r*q)-1)/r
                C['exact geometric sum']+=1
    lam=(Q(1),Q(3,4),Q(3,4),Q(1,2),Q(1,3))
    Z=sum(x**M for x in lam)
    for seed in range(9):
        B=[[Q(((seed+3)*(i+1)+(j+2)**2+i*j*3)%13-6,5) for j in range(5)] for i in range(5)]
        # The test includes nonsymmetric real B, exact degeneracy, signed entries.
        cm=[None]+[sum(lam[i]**(m-1)*lam[j]**(M-m-1)*B[i][j]**2 for i,j in product(range(5),repeat=2))/Z for m in range(1,M)]
        # Coincident term and disconnected subtraction arbitrary, must cancel.
        contact=Q(seed-4,7); mean2=Q(seed+1,11)
        chi=[contact+sum(v[m]*(cm[m]-mean2) for m in range(1,M)) for v in seq]
        exact=Q(0)
        for i,j in product(range(5),repeat=2):
            if lam[i]>=lam[j]:continue
            r=lam[i]/lam[j];weight=lam[j]**(M-2)*(B[i][j]**2+B[j][i]**2)/Z
            exact+=weight*(1-r**M)*(1-r*r)*r*r/(2*prod((1-r)**2+r*q for q in qs))
        assert dd(chi,qs)==exact and exact>=0
        C['exact full signed source identities']+=1
        assert dd([sum(v[m]*cm[m] for m in range(1,M)) for v in seq],qs)==exact
        C['exact contact and plateau cancellation']+=1
        # Independent spectator with arbitrary block energy; trace cancels.
        sp=(Q(1),Q(4,5),Q(2,3));zs=sum(x**M for x in sp)
        for m in (1,2,M//2,M-1):
            numerator=sum(x**(m-1)*x**(M-m-1)*x*x for x in sp)
            assert cm[m]*numerator/zs==cm[m]
            C['exact spectator factors']+=1

# Arbitrary first four Matsubara nodes at high precision; compare actual
# Fourier sum and closed positive filter, including collapsing frequency.
mp.mp.dps=65
for M in (9,12,16,32,64,128):
    qsmp=[4*mp.sin(mp.pi*j/M)**2 for j in range(1,5)]
    for x in map(mp.mpf,('0.00000001','0.0001','0.01','0.2','1','3')):
        r=mp.exp(-x)
        vs=[sum(r**(m-1)*mp.cos(2*mp.pi*j*m/M) for m in range(1,M)) for j in range(1,5)]
        got=dd(vs,qsmp)
        expected=(-mp.expm1(-M*x))*(-mp.expm1(-2*x))*r*r/(2*prod((1-r)**2+r*q for q in qsmp))
        assert abs(got-expected)<=mp.mpf('1e-48')*max(1,abs(expected))
        C['high-precision arbitrary-mode comparisons']+=1
        if M>=16:
            for i,j in product(range(4),repeat=2):
                if j<=i:continue
                assert qsmp[j]-qsmp[i] >= 16*mp.mpf((j+1)**2-(i+1)**2)/M**2
                C['high-precision coefficient spacing checks']+=1

# Uniform scalar bounds on resolved inverse-seven range and all energies.
# b=coarse block duration, P=M*b, omega>0.
def kernel(b,M,w):
    r=mp.exp(-b*w)
    qsmp=[4*mp.sin(mp.pi*j/M)**2 for j in range(1,5)]
    return b**7*(-mp.expm1(-M*b*w))*(-mp.expm1(-2*b*w))*r*r/(2*prod((1-r)**2+r*q for q in qsmp))
# kappa = e^-4 (1-e^-8pi)/16 from denominator <= 2(bw)^2
kappa=mp.exp(-4)*(1-mp.exp(-8*mp.pi))/16
for M,b in product((32,64,128,256,1024),map(mp.mpf,('0.001','0.1','1','4'))):
    P=M*b
    for t in (0,1,2,3,4):
        w=(8*mp.pi/P)*(mp.mpf(1)/b/(8*mp.pi/P))**(mp.mpf(t)/4)
        assert b*w<=1+mp.mpf('1e-60') and P*w>=8*mp.pi-mp.mpf('1e-60')
        assert kernel(b,M,w)*w**7>=kappa
        C['high-precision resolved inverse-seven lower checks']+=1
    for x in map(mp.mpf,('0.0000001','0.01','0.5','1','5','20','100')):
        w=x/b
        # 1-r>=x/(1+x); for x<=1 lower bound x/2 yields <=256;
        # for x>=1, x^7 exp(-2x)*(1+exp(-x))/(2(1-exp(-x))^7)
        # <= 512*(7/(2e))^7 < 3000. Use conservative 4096.
        assert 0<=kernel(b,M,w)*w**7<=4096
        C['high-precision global inverse-seven upper checks']+=1

# Actual continuum-shaped scalar filter at fixed P and b=P/M -> 0.
for w in map(mp.mpf,('0.001','0.03','0.3','1','3')):
    P=mp.mpf(7)
    target=(-mp.expm1(-P*w))*w/prod(w*w+(2*mp.pi*j/P)**2 for j in range(1,5))
    for M in (100000,1000000):
        err=abs(kernel(P/M,M,w)/target-1)
        assert err<mp.mpf('0.001')
        C['high-precision continuum kernel checks']+=1

# Exact two-level positive transfer soft countercontrol: b=1, epsilon=P^-5.
# B offdiagonal entries 1, low-energy pair measure has weight 2/(1+r^M).
for M in (16,32,64,128,256,512,1024):
    w=mp.mpf(M)**-5; r=mp.exp(-w); wt=2/(1+r**M)
    v=wt*kernel(mp.mpf(1),M,w)
    assert 1<=wt<2 and v<1 and wt*w**-7>M**34
    print('soft countercontrol M',M,'weight',mp.nstr(wt,12),'certificate',mp.nstr(v,12),'inverse moment',mp.nstr(wt*w**-7,7))
    C['high-precision moving-soft countercontrols']+=1
print('Python',sys.version.split()[0],'mpmath',mp.__version__)
for k,v in C.items():print(k,v)
print('exact total',sum(v for k,v in C.items() if k.startswith('exact')),'numerical total',sum(v for k,v in C.items() if k.startswith('high-precision')))
