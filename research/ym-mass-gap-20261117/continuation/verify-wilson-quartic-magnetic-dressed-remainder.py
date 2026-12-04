"""Exact ODE algebra and high-precision scalar checks; not Wilson field sampling."""
from fractions import Fraction as Q
from functools import lru_cache
import mpmath as mp

# Independent Leibniz differentiation of beta^2 A''+3 beta A'-(beta^2+J)A=0.
checks = 0
for beta in map(Q, [1, 2, 3, 7, 20, 100]):
    for j in range(129):
        J = j*(j+2)
        for slope in [Q(-3, 7), Q(0), Q(1, 3), Q(4, 3)]:
            a = [Q(1), slope]
            for n in range(3):
                nxt = ((beta**2+J-n*(n-1)-3*n)*a[n]
                       -(2*n+3)*beta*a[n+1]
                       +(2*n*beta*a[n-1] if n >= 1 else 0)
                       +(n*(n-1)*a[n-2] if n >= 2 else 0))/beta**2
                a.append(nxt)
            rhs = (J*(J+27)+15*beta**2)/beta**4-10*(J+6)*slope/beta**3
            assert a[0]-2*a[2]+a[4] == rhs
            checks += 1
print('exact ODE checks:', checks)

mp.mp.dps = 60
@lru_cache(None)
def I(n, b):
    return mp.besseli(n,b)

def rawratio(j,b):
    return I(j+1,b)/I(1,b)

def logder(j,b):
    return mp.mpf(j)/b+I(j+2,b)/I(j+1,b)

def qrel(j,b):
    return sum(mp.mpf(c)/16 * sum((k+1)*I(k+1,b)/I(j+1,b)
               for k in range(abs(j-l),j+l+1,2))/(j+1)
               for l,c in [(0,10),(2,-5),(4,1)])

max_rel = mp.mpf(0)
max_major = mp.mpf(0)
argmax = None
num = 0
for beta in [1,2,5,10,20,50,100,250,500,1000]:
    b = mp.mpf(beta)
    s0 = logder(0,b)
    q0 = qrel(0,b)
    gamma = ((-15*rawratio(2,b)*(logder(2,b)-s0)
               +5*rawratio(4,b)*(logder(4,b)-s0))/16
             /(rawratio(1,b)*(logder(1,b)-s0)))
    for j in [0,1,2,3,4,5,8,13,21,34,55,89,144,233,377,610,987]:
        J = j*(j+2)
        sj = logder(j,b)
        direct = qrel(j,b)
        ode = (J*(J+27)+15*b*b)/b**4-10*(J+6)*sj/b**3
        assert abs(direct-ode) < mp.mpf('1e-48')*max(1,abs(direct))
        residual = direct-q0-gamma*(sj-s0)
        if j < 2:
            assert abs(residual) < mp.mpf('1e-48')
        else:
            max_rel = max(max_rel, abs(residual)*b**4/J**2)
        bp = b*mp.mpf('1.25')
        c_ratio = mp.exp(bp-b)*(bp/b)*I(j+1,b)/I(j+1,bp)
        major = b*b*abs(residual)*c_ratio
        if major > max_major:
            max_major,argmax = major,(beta,j)
        num += 1
    print('beta',beta,'beta*gamma',mp.nstr(b*gamma,14))
print('numerical scalar cases:',num)
print('max sampled scaled relative residual:',mp.nstr(max_rel,15))
print('max sampled strengthened form ratio:',mp.nstr(max_major,15),'at',argmax)
