"""Certified profile monotonicity, reusing exact shared-edge residual arithmetic.

Pass the path to the unchanged rational pilot script, which supplies exact
polynomial operators and Haar norms. No floating-point certificate arithmetic.
"""
from fractions import Fraction as F
from hashlib import sha256
from pathlib import Path
import runpy
import sys

pilot=Path(sys.argv[1])
assert sha256(pilot.read_bytes()).hexdigest() == "303ec49e2794611409bda0c66a23ccdb555e339b7db96625c16f2f044743ccfc"
ns=runpy.run_path(str(pilot))
s,x,y,d=(ns[k] for k in ('s','x','y','d'))
as_s,taylor,kinetic,amplify,norm,mean=(ns[k] for k in
    ('as_s','taylor','kinetic','amplify','norm','mean'))

def check(N,t):
    us,es=taylor(N)
    u=s.expand(sum(p*as_s(t**i) for i,p in enumerate(us)))
    E=sum((e*t**i for i,e in enumerate(es)),F(0))
    r=s.expand(kinetic(u)-(as_s(t)*(x+y)+as_s(E))*u)
    gamma=F(12)-2*abs(t)-abs(E)
    assert 1-F(2)*abs(t)/12>=F(1,2)  # true normalized ground Haar overlap squared
    rn=norm(r)
    assert mean(u)==1 and gamma>0 and rn/gamma<F(1,2)
    err_so=2*rn/gamma
    ee=2*rn
    ua=u
    for j in range(3):
        err_so=(1+2*abs(t)+2*4**j*2*abs(t))*err_so+ee*norm(ua)+norm(r)
        r=amplify(r)
        ua=amplify(ua)
    err_curv=14*err_so
    trace=s.Poly(s.expand(u.subs({y:-x,d:1-x*x})),x)
    assert all(pows[0]%2==0 for pows,coeff in trace.terms())
    # With m=x^2, -d/dm of the polynomial has term bounds on [0,1].
    lower=F(0)
    for (xp,),coeff in trace.terms():
        if xp:
            c=-(xp//2)*F(coeff)
            if xp==2 or c<0:
                lower+=c
    S=10**12
    floor=lambda q: q.numerator*S//q.denominator
    ceil=lambda q: (q.numerator*S+q.denominator-1)//q.denominator
    print(f"N={N}, t={t}: scaled lower={floor(lower)}, scaled curvature error<={ceil(err_curv)}, certified={lower>err_curv}")
    if lower <= err_curv:
        return False
    # S3 also bounds S2. The same harmonic evaluation sum gives
    # ||actual-trial||_infinity <= 7*S2 <= 7*S3.
    eps=7*err_so
    lo=F(trace.eval(1))-eps
    hi=F(trace.eval(0))+eps
    assert 0<lo<=hi
    q=(lo/hi)**2
    low,up=F(3,2)*q,F(3,2)/q
    M=10**8
    low_scaled=low.numerator*M//low.denominator
    up_scaled=(up.numerator*M+up.denominator-1)//up.denominator
    print("raw and physical gap enclosure scaled by 1e8:",low_scaled,up_scaled)
    assert (low_scaled,up_scaled)==(146345721,153745527)
    return True

if __name__=='__main__':
    assert check(12,F(3)), 'not certified at fixed exact parameters'
