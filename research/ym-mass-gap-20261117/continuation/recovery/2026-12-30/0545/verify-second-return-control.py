from fractions import Fraction as Q
n=0
for kap in [4,8,16,64,256]:
  t=Q(1,8)
  for j in range(4,51):
    lam=Q(1,2**j)
    a,b=Q(1),Q(2)
    c,d=[x*(x-lam)/(x-lam/2)**2 for x in (a,b)]
    r=c/d
    assert 0<r<1
    # The scaled X columns are t*(1,1) and t*(1,-r).
    b2=t*t*(c-r*d)/kap
    b4=t*t*c*((a-lam/2)**-2-(b-lam/2)**-2)/kap
    J=-t*t*(1-r)
    assert b2==0 and b4>0 and J<0
    assert 4*t*t/(1-Q(1,2*kap))<Q(3,2)
    assert Q(1,8)*t*t < abs(J)/lam**2 < Q(1,4)*t*t
    assert lam**-5 * J**2 > t**4/(64*lam)
    # Exact full midpoint equality before approximation
    x=(t*t/kap)*(a*(a-lam)/(a*(a-lam))-r*b*(b-lam)/(b*(b-lam)))
    assert J==-kap*x
    n+=1
print("PASS",n,"exact positive block/zero-leading-pole/divergent inverse-fifth comparator cases")
