"""Analytic-certificate diagnostics: exact partial fractions and numerical scalar quadratures.
No compact Wilson ensemble is simulated. Python 3, mpmath 1.3.0.
"""
from fractions import Fraction as F
from math import prod
import mpmath as mp

exact = 0
for z in map(F, [1, 2, 3, 7, 12]):
    for s in [F(0), F(1, 100), F(1, 3), F(2), F(40)]:
        for scale in [F(1, 100), F(1, 4), F(1), F(5)]:
            a = [s + j*j*scale for j in range(1,5)]
            c = [1/prod(a[i]-a[j] for j in range(4) if j!=i) for i in range(4)]
            assert sum(c)==0
            assert sum(ci*ai for ci,ai in zip(c,a))==0
            assert sum(ci*ai**2 for ci,ai in zip(c,a))==0
            assert sum(ci*ai**3 for ci,ai in zip(c,a))==1
            assert -sum(ci/(z+ai) for ci,ai in zip(c,a))==1/prod(z+ai for ai in a)
            exact += 5
# Exact elementary upper envelope for the regularized singular integrand's
# derivative error, after integrating z from zero to delta^2:
# min(delta^2 / sqrt(s), sqrt(s)) <= delta.
for d in [F(1, 2**j) for j in range(1,12)]:
    for r in [F(j,31) for j in range(1,61)]:
        assert min(d*d/r,r) <= d
        exact += 1
print('exact rational assertions:', exact)

mp.mp.dps=65
numeric=0
max_rel=mp.mpf(0)
for s in map(mp.mpf,['0','0.000001','0.01','1','10']):
    for d in map(mp.mpf,['0.0001','0.01','0.125','0.25']):
        a=[s+j*j*d*d for j in range(1,5)]
        # Independent integral in radial coordinate rescaled by sqrt(s+d^2).
        l=mp.sqrt(s+d*d)
        v=4*mp.pi*mp.quad(lambda t: l**3*t*t/mp.fprod((l*t)**2+ai for ai in a), [0,1,mp.inf])
        exact_formula=2*mp.pi**2*mp.fsum(mp.sqrt(ai)/mp.fprod(ai-aj for j,aj in enumerate(a) if j!=i) for i,ai in enumerate(a))
        rel=abs(v/exact_formula-1)
        assert rel<mp.mpf('1e-33')
        assert mp.pi**2/8*(s+16*d*d)**(-mp.mpf('2.5')) <= v <= mp.pi**2/8*(s+d*d)**(-mp.mpf('2.5'))
        numeric+=2
        max_rel=max(max_rel,rel)
print('max relative radial / divided difference discrepancy:',mp.nstr(max_rel,10))
# Compare the analytic integrated resolution identity against direct quadrature
# on one quadratic denominator; the simplex averaging then follows by Tonelli.
for s in map(mp.mpf,['0.0001','0.1','1','3']):
    for u in map(mp.mpf,['1','3.5','9','16']):
        v=mp.quad(lambda d:(s+u*d*d)**(-mp.mpf('2.5')),[0,mp.sqrt(s/u),mp.inf])
        assert abs(v/(2/(3*mp.sqrt(u)*s*s))-1)<mp.mpf('1e-57')
        numeric+=1
# Infrared control: s^(3/2) mixture.
# This integrates the universal singular kernel, not the Wilson observable.
# Use normalized coefficient 2*pi^2 for the divided difference, as above.
coeff=[1/F(prod(i*i-j*j for j in range(1,5) if j!=i)) for i in range(1,5)]
coeff=[mp.mpf(c.numerator)/c.denominator for c in coeff]
def unit_kernel(t):
    # t=s/delta^2, evaluated by the analytic divided difference at 65 digits.
    return 2*mp.pi**2*mp.fsum(c*mp.sqrt(t+j*j) for j,c in enumerate(coeff,1))
# Evaluate s^(3/2) via u=log(1/s), on u>=0. At fixed delta the soft tail
# is integrable. This numerical diagnostic truncates at u=2*log(1/delta)+80;
# it is not a certified integration enclosure.
for d in map(mp.mpf,['0.1','0.01','0.001','0.0001','0.000001']):
    U=-2*mp.log(d)
    v=mp.quad(lambda u: mp.exp(-mp.mpf('2.5')*u)*d**(-5)*unit_kernel(mp.exp(-u)/d**2),[0,U,U+40,U+80])
    slope=v/mp.log(1/d)
    print('mixture delta',mp.nstr(d,8),'J',mp.nstr(v,14),'J/log(1/delta)',mp.nstr(slope,14))
    assert v>0
    numeric+=1
print('analytic logarithmic slope for sigma(ds)=s^(3/2) ds:',mp.nstr(mp.pi**2/4,14))
print('numerical checks:',numeric)

# The exact E-space kernel after multiplying by the unit-delay shell factor.
# Compare before/after the exponential algebra on the actual sine nodes.
max_ratio=mp.mpf(0)
for E in map(mp.mpf,['0.00001','0.001','0.01','0.1','0.5','1','3','10']):
    r=mp.exp(-E)
    for d in map(mp.mpf,['0.0001','0.001','0.01','0.1','0.25']):
        q=[4*mp.sin(j*d/2)**2 for j in range(1,5)]
        old=(1-r*r)*r**3/(2*mp.fprod((1-r)**2+r*x for x in q))
        new=mp.sinh(E)/mp.fprod(2*(mp.cosh(E)-1)+x for x in q)
        assert abs(old/new-1)<mp.mpf('1e-50')
        numeric+=1
        if E<=1:
            # Profile F=1 isolates the radial kernel remainder. Numeric only.
            def err(z):
                qs=[4*mp.sin(j*mp.sqrt(z)/2)**2 for j in range(1,5)]
                return (mp.sinh(E)/E)/mp.fprod(2*(mp.cosh(E)-1)+x for x in qs)-1/mp.fprod(E*E+j*j*z for j in range(1,5))
            z=d*d
            v=abs(mp.diff(err,z))*(E*E+z)**4
            assert v<100
            max_ratio=max(max_ratio,v)
            numeric+=1
print('max sampled scaled derivative remainder (constant profile):',mp.nstr(max_ratio,12))
print('total numerical checks:',numeric)
