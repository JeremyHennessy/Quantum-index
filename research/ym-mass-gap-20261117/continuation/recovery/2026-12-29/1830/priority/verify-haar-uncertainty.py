from math import sin,cos,acos,pi
from scipy.integrate import quad
from scipy.special import ive
# Independent normalized-class Haar radial quadrature. Exact proof uses PW orthogonality.
for J in [0,1,4,8,16]:
    D=sum((n+1)**2 for n in range(J+1))
    assert D==(J+1)*(J+2)*(2*J+3)//6
    def k(theta):
        if abs(sin(theta))<1e-13:return sum((n+1)**2*(1 if theta<1 else (-1)**n) for n in range(J+1))
        return sum((n+1)*sin((n+1)*theta)/sin(theta) for n in range(J+1))
    def density(t):return 2/pi*sin(t)**2
    norm=quad(lambda t:k(t)**2*density(t),0,pi,epsabs=1e-8)[0]
    assert abs(norm-D)<1e-6
    theta=.3/(J+1)
    vol=quad(density,0,theta)[0]
    mass=quad(lambda t:k(t)**2*density(t)/D,0,theta)[0]
    assert mass<=D*vol+1e-9 and mass>=.9*D*vol
    print('J',J,'D',D,'kernel norm²',norm,'small cap repro mass / HS bound',mass/(D*vol))
print('PW cap calculations consistent; comparator P·constant=constant and A·constant=constant are exact analytic.')
