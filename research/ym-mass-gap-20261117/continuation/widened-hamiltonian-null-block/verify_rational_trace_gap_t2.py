"""Poincare sandwich for the exact fixed shared-edge antipodal slice, t=2."""
from fractions import Fraction as F
from hashlib import sha256
from pathlib import Path
import runpy
import sys

HERE=Path(__file__).resolve().parent
profile=Path(sys.argv[1]) if len(sys.argv)>1 else HERE/"verify_rational_trace_monotonicity.py"
pilot=Path(sys.argv[2]) if len(sys.argv)>2 else HERE/"verify_rational_trace_pilot.py"
assert sha256(profile.read_bytes()).hexdigest()=="c0aa3b5f5407c4ba1a20dbd4323801d7f463d0b4888b72d638e6420e7cbebcaa"
sys.argv=[str(profile),str(pilot)]
p=runpy.run_path(str(profile))
s,x,y,d=(p[k] for k in ("s","x","y","d"))

def proof():
    t=F(2)
    degree=10
    # Same full model, pointwise stationary symmetry and S3 curvature bound.
    assert p["check"](degree,t)
    u,e=p["taylor"](degree)
    u=s.expand(sum(a*p["as_s"](t**j) for j,a in enumerate(u)))
    energy=sum((a*t**j for j,a in enumerate(e)),F(0))
    r=s.expand(p["kinetic"](u)-(p["as_s"](t)*(x+y)+p["as_s"](energy))*u)
    norm=p["norm"]
    rn=norm(r)
    gamma=F(9)-2*t-abs(energy)
    assert p["mean"](u)==1 and gamma>0 and rn/gamma<F(1,2)
    err=2*rn/gamma
    ee=2*rn
    v=u
    for j in range(2):
        err=(1+2*t+4*t*4**j)*err+ee*norm(v)+norm(r)
        r=p["amplify"](r)
        v=p["amplify"](v)
    err *= 7
    trace=s.expand(u.subs({y:-x,d:1-x*x}))
    lo=F(trace.subs(x,1))-err
    hi=F(trace.subs(x,0))+err
    assert 0<lo<=hi
    rr=(lo/hi)**2
    low,up=F(3,2)*rr,F(3,2)/rr
    scale=10**8
    lower=low.numerator*scale//low.denominator
    upper=(up.numerator*scale+up.denominator-1)//up.denominator
    print("gap enclosure scaled by 1e8:",lower,upper)
    return lower,upper

if __name__=="__main__":
    assert proof()==(148572025,151441699)
