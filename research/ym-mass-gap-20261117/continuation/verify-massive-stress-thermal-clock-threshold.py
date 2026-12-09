import math
from itertools import product
from scipy.integrate import quad
from scipy.special import k1

def profile(u):
    return 1.0 if u==0 else math.exp(u/2)*(u/2)*k1(u/2)

def gaussian_form(w,q):
    return math.exp(-q*q+w*w/4)

def bose_tail_ratio(x,r):
    # B exp(B E_-) times the exact one-dimensional Bose tail.
    if x<1e-8:
        return 1.0 + .5*x*(1+r)
    return quad(lambda z:1/((1-x*z)*(1-r*x*z)),0,1,epsabs=1e-11)[0]

def scaled_density(m,B,u):
    # g_B(u/B) / (m^5/(2 pi^4) * exp(-Bm)/B^2) for the selected form factor.
    w=u/B
    start=u/math.sqrt(B)
    r=math.exp(-u)
    def integrand(z):
        q=z/math.sqrt(B)
        y=(w/q)**2
        numerator=q*q/4+m*m*y/(1-y)
        gap=numerator/(math.sqrt(m*m+numerator)+m)-w/2
        x=math.exp(-B*(m+gap))
        return (z*gaussian_form(w,q)**2*math.exp(-B*gap)*bose_tail_ratio(x,r))/(4*m)
    return quad(integrand,start,math.inf,epsabs=2e-10)[0]

if __name__=="__main__":
    for u in (0.,.025,.5,1.,3.,6.):
        lap=math.exp(u/2)*quad(lambda x:math.exp(-x-u*u/(16*x)),0,math.inf,epsabs=2e-11)[0]
        assert abs(lap-profile(u))<3e-9
    emax=0.
    for m,u in product((.75,1.5,4.),(0.,.025,.5,1.,3.,6.)):
        expect=profile(u)
        a=scaled_density(m,64.,u)
        b=scaled_density(m,32768.,u)
        assert abs(b-expect)<abs(a-expect)
        emax=max(emax,abs(b-expect)/expect)
        assert abs(b-expect)/expect<.018,(m,u,b,expect)
    print("6 independent Bessel integrals and 36 original thermal density pages; max relative high-period error",emax)
    for gamma in (-2.,-1.,0.,1.):
        # Pick log(1/Omega)=L directly to avoid rounding very small Omega.
        # With u=B Omega=0 up to exponentially small error, isolate the predicted coefficient.
        for L in (48.,96.,192.):
            m=1.5
            B=(6*L+gamma*math.log(L))/m
            jac=quad(lambda y:y**(-7)*scaled_density(m,B,B*math.exp(-L)*y),.5,1.,epsabs=1e-8)[0]
            normalized=jac*(6*L/(m*B))**2/10.5
            assert .75<normalized<1.18,(L,gamma,normalized)
    print("12 joint logarithmic-period, shrinking-shell diagnostics")
