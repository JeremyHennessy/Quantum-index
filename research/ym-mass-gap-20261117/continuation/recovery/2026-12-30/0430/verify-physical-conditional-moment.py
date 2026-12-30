from fractions import Fraction as F
from itertools import product
import math, random
import numpy as np

rng=random.Random(202612300430)
ncheck=0
# Exact two-copy conditional Markov coupling, arbitrary H-dependent initial distribution,
# transitions and local marks. First pair independent; common uniform gives correct
# marginals and exact coalescence. Use two equally likely exterior paths.
for trial in range(300):
    cov_abs=F(0); ma4=F(0); mb4=F(0); fail=F(0); prod_abs=F(0)
    for H in range(2):
        p=F(rng.randrange(1,16),16)
        t=[F(rng.randrange(1,16),16) for j in range(2)]
        A=[F(rng.randrange(-50,51),rng.randrange(1,10)) for j in range(2)]
        B=[F(rng.randrange(-50,51),rng.randrange(1,10)) for j in range(2)]
        ini=[1-p,p]
        Ea=sum(ini[i]*A[i] for i in range(2))
        Eb=sum(ini[i]*((1-t[i])*B[0]+t[i]*B[1]) for i in range(2))
        Eab=sum(ini[i]*A[i]*((1-t[i])*B[0]+t[i]*B[1]) for i in range(2))
        target=Eab-Ea*Eb; diff=F(0)
        for i,j in product(range(2),repeat=2):
            w=ini[i]*ini[j]
            law={(1,1):min(t[i],t[j]),(0,0):1-max(t[i],t[j]),
                 (1,0):max(0,t[i]-t[j]),(0,1):max(0,t[j]-t[i])}
            assert sum(law.values())==1
            assert law[1,1]+law[1,0]==t[i] and law[1,1]+law[0,1]==t[j]
            for (k,l),v in law.items():
                wkl=w*v
                da=A[i]-A[j]; db=B[k]-B[l]
                diff+=wkl*da*db
                ma4+=wkl*da**4/2; mb4+=wkl*db**4/2
                if k!=l:
                    fail+=wkl/2; prod_abs+=wkl*abs(da*db)/2
        assert diff==2*target
        cov_abs+=abs(target)/2
    assert 2*cov_abs<=prod_abs
    assert prod_abs**4 <= ma4*mb4*fail**2
    ncheck+=1
print('exact true marginal, averaged conditional covariance and Holder checks:',ncheck)
# Exact integral for t^j exp(-ct/a)*a^-5. Taylor coefficients through quartic
# may survive or diverge; sixth moment is O(a²).
for a,c,j in product([F(1,2),F(1,8),F(1,64),F(1,1024)], [F(1,3),F(1),F(3,2)], range(8)):
    direct=a**(j+1)/c**(j+1)*math.factorial(j)/a**5
    expected=math.factorial(j)*a**(j-4)/c**(j+1)
    assert direct==expected
print('exact physical time-moment scaling checks:',4*3*8)
# Gaussian critical comparator: all nonzero real normal coordinates represented
# by the momentum multiplicities. J=-2 V_c; weight omega²/(2N) per native scalar.
# Positive physical energy m_phys=.2 is an extensive gapped control.
a=1/8
def moment(L,mphys):
    m=a*mphys; cutoff=a/2
    kmax=min(L//2,math.ceil(L*cutoff/4)) # sin(pi k/L)>=2 k/L
    k=np.arange(-kmax,kmax+1)
    s=4*np.sin(np.pi*k/L)**2
    yz=s[:,None]+s[None,:]
    value=0.;count=0
    for x in s:
        w2=x+yz+m*m
        ok=(w2>0)&(w2<=cutoff*cutoff)
        value+=np.sum(w2[ok]**(-1.5));count+=np.count_nonzero(ok)
    return value/(64*L**3),count # a^-5 omega²/(2N)*(2omega/a)^-5
for L in [256,512,1024,2048,4096,8192]:
    critical, nc=moment(L,0); gapped, ng=moment(L,.2)
    print(f'L={L}, physical R={a*L:g}, massless moment={critical:.10f} ({nc}), gapped={gapped:.10f} ({ng})')
# Exact OU frequency identities and slow alternating color angle.
for e in [F(1,n) for n in [2,3,4,8,16,32,64,128,1024]]:
    w=e**4
    for xi in [F(0),F(1,7),F(1,2),F(1),F(8)]:
        fs=2*w*e/(e*e+xi*xi); fx=2*w*e/(1+xi*xi)
        assert fs*fx/(fs+fx)==2*w*e/(1+e*e+2*xi*xi)
        assert fs/(fs+fx)==(1+xi*xi)/(1+e*e+2*xi*xi)
    assert w/e**5==1/e
print('exact OU stationary spectral and projection angle identities:',9*5*2+9)
