from fractions import Fraction as F
import itertools, random
import sympy as s
count=0
def check(a,b):
    global count
    assert a==b,(a,b)
    count+=1
# Independent direct S^3 quaternion monomial integration (normalized Haar).
u=s.symbols('u0:4'); a=s.symbols('a0:4'); b=s.symbols('b0:4')
X=2*(u[0]*a[0]-sum(u[i]*a[i] for i in range(1,4)))
Y=2*(u[0]*b[0]+sum(u[i]*b[i] for i in range(1,4)))
Z=2*(a[0]*b[0]-sum(a[i]*b[i] for i in range(1,4)))
def moment(exps):
    if any(e%2 for e in exps): return s.Integer(0)
    m=[e//2 for e in exps]; value=s.Integer(1)
    for j in m:
        for k in range(j): value*=s.Rational(2*k+1,2)
    for k in range(sum(m)): value/=k+2
    return value
def integ(expr,vs):
    return s.expand(sum(c*moment(m) for m,c in s.Poly(s.expand(expr),*vs).terms()))
def E(expr): return integ(integ(integ(expr,u),a),b)
for x in (X,Y):
    check(integ(x,u),0)
    # equality on S^3 exterior, not unconstrained polynomial equality
    check(E((integ(x*x,u)-1)**2),0)
check(s.expand(integ(X*Y,u)-Z/2),0)
for x in (X,Y,Z):
    check(E(x),0); check(E(x*x),1)
check(E(X*Y),0); check(E(Z*X*Y),s.Rational(1,2))
check(E(Z*X*X),0); check(E(Z*Y*Y),0)
phi1=(X+Y)/12
check(E(phi1*phi1),s.Rational(1,72))
check(E((X+Y)*phi1),s.Rational(1,6))
check(E(Z*(X+Y)*phi1),s.Rational(1,12))
check(s.Rational(1,12)/(6*3),s.Rational(1,216))
check(-E(phi1*phi1)/2,s.Rational(-1,144))
check(s.Rational(18,216)/2,s.Rational(1,24))
check((s.Rational(1,12)**2)/2,s.Rational(1,288))
# Exact finite tridiagonal checks in unnormalized weight coordinates.
# Construct D as weighted Jacobi form, check all cut edges and independent
# dense quadratic form. Compression is a lower resolvent via a PSD complement.
rng=random.Random(314159)
for k in range(2,10):
    for trial in range(6):
        p=[s.Integer(rng.randrange(1,12)) for _ in range(k)]
        c=[s.Integer(rng.randrange(1,10)) for _ in range(k-1)]
        L=s.zeros(k)
        for i,x in enumerate(c):
            L[i,i]+=x;L[i+1,i+1]+=x;L[i,i+1]-=x;L[i+1,i]-=x
        check(L*s.ones(k,1),s.zeros(k,1))
        for i,x in enumerate(c):
            f=s.Matrix([int(j<=i) for j in range(k)])
            check((f.T*L*f)[0],x)
        for _ in range(10):
            f=s.Matrix([rng.randrange(-5,6) for j in range(k)])
            check((f.T*L*f)[0],sum(c[i]*(f[i+1]-f[i])**2 for i in range(k-1)))
        # Independent Schur witness: PSD full energy from q(f)+w norm, with mixing.
        h=s.Matrix([1,-1]+[0]*(k-2))
        # q=L plus one square (h'f+g)^2, use exact weighted z=2 metric.
        A=L+h*h.T+2*s.diag(*p); d=s.Integer(4)
        full=A.row_join(h).col_join(h.T.row_join(s.Matrix([[d]])))
        src=s.Matrix([rng.randrange(-4,5) for _ in range(k)])
        big=src.col_join(s.zeros(1,1))
        x=(big.T*full.inv()*big)[0]
        y=(src.T*A.inv()*src)[0]
        check(bool(x>=y),True)
        check(x,(src.T*(A-h*h.T/d).inv()*src)[0])
print('Exact quaternion, perturbation coefficient, cut and resolvent checks:',count)
# Edge-transitive covariance sanity: cyclic shifts of arbitrary exact electric
# label arrays, joint distribution with arbitrary row weights. No independent
# labels assumption. Conditional mean has Cauchy lower for each position.
for k in range(2,12):
    for trial in range(12):
        vals=[tuple(rng.randrange(5) for _ in range(k)) for _ in range(4)]
        weights=[F(rng.randrange(1,13)) for _ in vals]
        Z=sum(weights)*k
        dist=[(w/Z,v[i:]+v[:i]) for w,v in zip(weights,vals) for i in range(k)]
        mt=sum(w*sum(v) for w,v in dist)
        vt=sum(w*(sum(v)-mt)**2 for w,v in dist)
        for e in range(k):
            ma=sum(w*v[e] for w,v in dist)
            va=sum(w*(v[e]-ma)**2 for w,v in dist)
            co=sum(w*(v[e]-ma)*(sum(v)-mt) for w,v in dist)
            check(co,vt/k)
            groups={}
            for w,v in dist:
                weight,tot=groups.get(v[e],(F(0),F(0)))
                groups[v[e]]=(weight+w,tot+w*(sum(v)-mt))
            vm=sum(tot*tot/weight for weight,tot in groups.values())
            check(vm*va>=co*co,True)
print('All exact checks including retained mean identities:',count)
