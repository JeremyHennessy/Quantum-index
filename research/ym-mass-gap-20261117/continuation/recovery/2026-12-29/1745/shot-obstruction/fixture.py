from fractions import Fraction as Q
import random,json
rng=random.Random(1745);checks=0
# Scalar exact positive mixture of Poisson marked intensities with actual means:
# verification of law-of-total-variance identity (not Wilson simulation).
for _ in range(2000):
 n=5;m=4
 raw=[rng.randrange(1,20) for i in range(n)];p=[Q(x,sum(raw)) for x in raw]
 lam=[Q(rng.randrange(1,20),3) for j in range(m)]
 chi=[Q(rng.randrange(-5,6),4) for j in range(m)]
 u=[[Q(rng.randrange(0,11),10) for j in range(m)] for i in range(n)]
 C=sum(lam[j]*chi[j] for j in range(m));C2=sum(lam[j]*chi[j]**2 for j in range(m))
 means=[sum(lam[j]*chi[j]*u[i][j] for j in range(m)) for i in range(n)]
 shots=[sum(lam[j]*chi[j]**2*u[i][j] for j in range(m)) for i in range(n)]
 source=[C-x for x in means];src2=[sum(lam[j]*chi[j]**2*(1-u[i][j]) for j in range(m)) for i in range(n)]
 Em=sum(p[i]*means[i] for i in range(n))
 varcount=sum(p[i]*(means[i]**2+shots[i]) for i in range(n))-Em**2
 Ea=sum(p[i]*source[i] for i in range(n));vara=sum(p[i]*source[i]**2 for i in range(n))-Ea**2
 assert varcount==vara+C2-sum(p[i]*src2[i] for i in range(n))
 # factorial moment around C
 assert sum(p[i]*((C-means[i])**2+shots[i]-shots[i]) for i in range(n))==vara+Ea**2
 checks+=2
# exact site Schur on Perron coefficients, including strict negative
for _ in range(2000):
 l0=Q(rng.randrange(5,30),3);ls=[l0]+[l0*Q(rng.randrange(1,99),100) for j in range(5)]
 ds=[Q(rng.randrange(-9,10),4) for j in range(6)];ds[1]=Q(1,2)
 P2=sum(Q(1,2)*(l0+l)*d*d for l,d in zip(ls,ds))
 Mt=sum((l0+l)**2*d*d/(4*l) for l,d in zip(ls,ds))
 rhs=sum((l-l0*l0/l)*d*d/4 for l,d in zip(ls,ds))
 assert P2-Mt==rhs<0
 checks+=1
print(json.dumps({"exact_rational_checks":checks},indent=2))
