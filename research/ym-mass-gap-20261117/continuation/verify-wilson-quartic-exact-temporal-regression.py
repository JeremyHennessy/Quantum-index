# Algebra and scalar Bessel calibration only, not full Wilson sampling.
import mpmath as mp
from fractions import Fraction as F
from random import Random
mp.mp.dps=60
checks=0
def check(ok):
    global checks
    assert ok, checks
    checks+=1

mu=[F(1)]
for k in range(1,7):
    mu.append(mu[-1]*F(2*k+1,2))
for j,v in enumerate([0,0,30]):
    check(sum(c*mu[i+j] for i,c in enumerate([15,-20,4]))==v)
prev=[0,0,0]
cur=[1,0,0]
for j in range(257):
    J=j*(j+2)
    check(F(cur[0],j+1)==1)
    check(F(cur[1],j+1)==-F(J,3))
    check(F(cur[2],j+1)==F(J*(J-3),30))
    prev,cur=cur,[2*cur[i]-(2*cur[i-1] if i else 0)-prev[i] for i in range(3)]
rng=Random(473)
from math import prod
for _ in range(2000):
    r=[F(rng.randrange(0,65),64) for i in range(rng.randrange(1,21))]
    k=prod(r)
    exact_one=sum((1-x)*prod(r[:i]+r[i+1:]) for i,x in enumerate(r))
    sq=sum((1-x)**2*prod(r[:i]+r[i+1:]) for i,x in enumerate(r))
    check(exact_one<=1-k)
    check(sq<=(1-k)**2)
print("exact checks",checks)

def test_beta(beta, labels):
    b=mp.mpf(beta)
    z=mp.besseli(1,b)
    r=[mp.besseli(j+1,b)/z for j in range(max(labels)+5)]
    integ=[(j+1)*a for j,a in enumerate(r)]
    def xpow(j,k):
        vals={j:mp.mpf(1)}
        for _ in range(k):
            out={}
            for l,c in vals.items():
                out[l+1]=out.get(l+1,0)+c/2
                if l>0: out[l-1]=out.get(l-1,0)+c/2
            vals=out
        return sum(c*integ[l] for l,c in vals.items())/(j+1)
    q0=1-2*xpow(0,2)+xpow(0,4)
    ex=xpow(0,1)
    var=xpow(0,2)-ex**2
    gam=(ex-2*xpow(0,3)+xpow(0,5)-q0*ex)/var
    ratios=[]
    details={}
    for j in labels:
        q=r[j]-2*xpow(j,2)+xpow(j,4)
        rp=xpow(j,1)-ex*r[j]
        R=q-q0*r[j]-gam*rp
        if j: ratios.append(abs(R)*b*b/(1-r[j])**2)
        if j in (0,1,2,3,4): details[j]=mp.nstr(b**4*R,14)
    return mp.nstr(b*gam,14),mp.nstr(max(ratios),14),details
for beta in [1,2,5,10,20,50,100,200,500,1000]:
    print(beta,test_beta(beta,[0,1,2,3,4,5,8,13,21,34,55,89,144,233]))
