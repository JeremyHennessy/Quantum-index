# Full relative Bohr window certificates from original-period Wilson Laurent moments

December 4, 2026 UTC. Track A / C,D1. Starting head `600053fc1e2726aa587ac100cd6df814dce36088`; reconciled with concurrent head `6ca699d4c41ac430eb507d7520e4b5e35fb918ee`. This is a measurement mechanism for the complete signed source, not a new infrared decay estimate. It addresses the [moving-ceiling residual](2026-12-04-wilson-moving-ceiling-bohr.md) and the [padded entire-shell spectator obstruction](2026-12-04-positive-padding-spectator-bohr-shell.md). Instead of truncating the two absolute endpoint energies, use the exact moments of their ratio. This also complements the concurrent [centered seam Bohr stability](2026-12-04-actual-wilson-centered-seam-bohr.md), with a real-Euclidean-path alternative for fixed frequency resolution. Classical moment majorants/minorants and bilateral Laplace uniqueness are established methods, cf. [Bertsimas–Popescu, SIAM J. Optim. 15 (2005), 780–804](https://doi.org/10.1137/S1052623401399903) and [Chareka, 2007](https://doi.org/10.1155/2007/60916). No priority claim for them. The Wilson-specific work here is the original signed packet placement, same-period normalization and relative-axis certificate, together with an actual compact 2D benchmark and finite-data obstruction. No independent referee of this additive derivation yet.

## 1. Complete original-period frequency measure, without an absolute-energy envelope

Use the actual finite-regulator positive Wilson transfer A=T/||T|| on its positive physical spectral support, spatial regulator and original compatible period N=2(g+h+d). Let B be the entire signed native insertion of d steps, with its original running coefficients, and H=A^g B A^h for genuine positive blank lengths g,h. The squared reflected weight has total ||H||_HS²/Z, Z=Tr A^N. For eigenvalues lambda_i>0 put E_i=-log(lambda_i)/a, omega_ij=E_i-E_j, and x_ij=lambda_i/lambda_j=exp(-a omega_ij). Define the positive finite measure

    mu(d omega)=Z^(-1) sum_(i,j) |H_ij|² delta_(omega_ij)(d omega),
    rho = pushforward of mu under x=exp(-a omega).

Null transfer modes are killed by the positive blanks. The measures retain all multiplicities, signs through the complete insertion before squaring, and all common endpoint energies. No projection onto a bounded absolute-energy window is made.

For every integer k with -2g<k<2h,

    m_k = integral x^k d rho(x)
        = Tr(A^(2g+k) B A^(2h-k) B*)/Z.                      (1)

This follows term by term in the true eigenbasis. Both unmarked gaps remain strictly positive, the two source blocks are unchanged, and their total path length stays N. Vacuum normalization cancels: replacing A,B by the consistently unnormalized T and its genuine d-step marked kernel leaves (1) unchanged. At a fixed regulator the compact bounded insertion and positive blank gaps justify the trace and nonnegative spectral sum. The source may be nonsymmetric and need not be a positive operator or a positive position kernel.

There is also an exact Gram realization: for integers j with -g<j<h define H_j=A^(g+j) B A^(h-j). Then <H_j,H_k>_HS/Z=m_(j+k). For real coefficients c_j on any such finite set,

    ||sum_j c_j H_j||_HS²/Z = integral |sum_j c_j x^j|² d rho(x).

The shifted source family is not re-normalized. In particular the moment matrix on admissible indices is PSD, and the corresponding shifted Hankel moment matrix is PSD if its indices are available. Polynomial cancellations can be treated as squared source combinations rather than as independently inferred spectral projections. The [original positive-grid signed path comparison](2026-12-03-actual-wilson-positive-grid-full-signed-source.md) can in principle evaluate the shifted traces directly, including certified errors, without extracting their full absolute-energy spectra. No actual full-native finite-grid computation is claimed here.

If an exact independent spectator factors as A=A_0 tensor S and the actual marked block as B=B_0 tensor S^d, then its contribution to every m_k is exactly Tr(S^N)/Tr(S^N)=1. Thus these data automatically retain local transitions with arbitrarily large common spectator energies. The cancellation holds even with extremely large spectator degeneracy and even for signed B_0. This does not assert such factorization for an interacting Wilson seam.

## 2. Finite certified relative windows from ordinary polynomial sign tests

Take a closed relative window [l,u] subset (0,infinity), corresponding to the desired physical frequency interval after the exponential change of variable. Choose Laurent polynomials p_-,p_+ supported on available integer moments, with the **global** pointwise inequalities

    p_-(x) <= 1_[l,u](x) <= p_+(x),  x>0.

Then

    sum_k c_-,k m_k <= rho([l,u]) <= sum_k c_+,k m_k.        (2)

There is no tail outside a selected absolute-energy ceiling in (2); the inequalities hold on the entire ratio axis. In particular large reciprocal ratios cannot be ignored when certifying them. For rational coefficients and rational interval endpoints, multiply by a sufficiently large positive power x^J to reduce the signs to real univariate polynomial nonnegativity on the intervals (0,l), [l,u], (u,infinity). Root isolation/Sturm tests or exact sums-of-squares certificates suffice; an approximate SDP candidate alone is not a certificate. One may choose rational inner/outer interval endpoints enclosing the desired exponentials with verified rounding. Sharp boundary atoms can prevent the brackets from closing. Lower polynomials need not be nonnegative; clip the resulting mass lower bound at zero.

Given certified moment intervals [L_k,U_k], a valid lower bound for a polynomial p is sum_(c_k>=0)c_k L_k + sum_(c_k<0)c_k U_k, and reverse the endpoints for an upper bound. If each moment has absolute error at most eps_k, the additional error is at most sum |c_k| eps_k. This conditioning cost is essential, especially for a shrinking physical band where x approaches one. There is no promise of an efficient or uniformly well-conditioned reconstruction.

An elementary explicit bracket, used in the executed Wilson control below, is as follows. Fix center c>0, halfwidth d0>0 with l=c-d0>0, u=c+d0<v for a retained off-band root v. Then

    p_+(x)=(x-v)^2/(v-u)^2,
    p_-(x)=(x-v)^2/(v-l)^2 [1-(x-c)^2/d0^2].

Outside the band p_-<=0 and p_+>=0. Inside, the square factor in p_+ is >=1 and the two nonnegative factors in p_- are <=1. Thus these are genuine global certificates of degrees two and four. They may be loose for a general source; their utility depends on the actual moment values. No requirement of exact transfer-level isolation appears in their validity.

## 3. Fixed physical frequency resolution: uniform fine-mesh completeness of the measurement

Here is an analytic completeness statement for continuous bounded frequency tests, under a true separated-moment budget. Assume the physical lengths 2ag and 2ah have positive lower bounds exceeding a fixed T>0 by a positive margin. For fine meshes let K_a=ceil(T/a), T_a=a K_a, and

    W_a(omega)=2 cosh(T_a omega),
    M_a=m_(K_a)+m_(-K_a)=integral W_a d mu.

These are two additional actual original-period separated trace values. If they stay bounded on the qualifying ordered pages, no common-energy tightness is needed. They may be measured directly or paid by the [actual higher separated Schatten budgets](2026-12-03-native-higher-schatten-arcs.md) on pages with their required clearances. No bound on coincident source variance is assumed. The following assertion is conditional only on this positive delay geometry and the paid M_a for quantitative errors.

Fix bounded continuous f on R and eta>0. There exist a finite list of real coefficients c_r and physical sample times t_r in (-T,T), independent of mesh, such that for sufficiently fine a, with integer k_r rounding t_r/a,

    |f(omega)-sum_r c_r exp(-a k_r omega)| <= eta W_a(omega)
    for EVERY real omega.                                  (3)

Proof: put W=2 cosh(T omega). The span of exp(-t omega)/W, |t|<T, is dense in C_0(R) with uniform norm. Otherwise Hahn–Banach and Riesz representation yield a nonzero finite signed regular measure nu annihilating that span. Put d sigma=d nu/W. Its bilateral Laplace transform is holomorphic on |Re z|<T, by exponential domination on compact substrips, and vanishes for real z in (-T,T). The identity theorem makes it vanish throughout the strip, hence its Fourier transform vanishes and the finite signed measure sigma is zero. As W is strictly positive, nu=0, a contradiction. Apply density to f/W in C_0 with tolerance eta/2. One may restrict the times to a dense set of rationals by continuity on interior substrips.

For each of the finite selected t_r, the rounding error divided by W is bounded by

    |t_r-a k_r| sup_omega |omega| exp[-(T-max(|t_r|,|a k_r|)) |omega|]
    <= |t_r-a k_r| / [e (T-max(|t_r|,|a k_r|))].

The denominator stays positive and fixed away from zero for each selected time. Sum with the fixed |c_r|. It tends to zero, and W_a>=W, proving (3). This density proof gives existence, not a constructive bound on the sample list or the magnitude of its coefficients as eta or the physical resolution varies.

Consequently the complete original-period Bohr observation satisfies the mesh-uniform, no-ceiling estimate

    |integral f d mu - sum_r c_r m_(k_r)| <= eta M_a.        (4)

For each fixed test and target tolerance, only finitely many physical offsets and the two tilt endpoints are necessary on sufficiently fine meshes; their indices grow as O(1/a). The error is independent of the dimension, rank, or common energy of the spectral states. This is a weighted approximation statement on the whole frequency line, not simply the tightness of a fixed absolute cutoff. To use a hard band, first select continuous upper and lower frequency brackets; their limiting gap depends on actual endpoint mass. Neither (3) nor (4) supplies a rate uniform for frequency widths tending to zero with a, uniformity in arbitrary signed source configurations, or an exchange with an unbounded inverse moment.

## 4. Reconciliation with the concurrent centered magnetic seam result

For the actual seam variation T_theta=e^(theta V/2) T_0 e^(theta V/2), hold all source coefficients, placements at a given offset, and original period fixed. Each moment (1) is an ordinary original-period signed path pairing E_theta O_k of the two complete separated source copies, not an approximate relative spectral projection. Differentiation of the finite positive path density gives exactly

    d m_k(theta)/d theta = Cov_theta(O_k, sum_(s=1)^N V(X_s)).

This is the centered covariance with the actual total slice tilt, including the partition derivative. It must not be replaced by an uncentered seam norm. The complete mark itself is not recalibrated along this interval; if it changes, its explicit derivative must also be included.

Apply (4) with the SAME physical sample list and weighted approximation at both endpoints theta_0,theta_1. It gives

    |mu_theta1(f)-mu_theta0(f)|
      <= sum_r |c_r| integral_(theta0,theta1)
                   |Cov_theta(O_(k_r), sum_s V(X_s))| d theta
          + eta (M_a(theta0)+M_a(theta1)).                  (5)

This provides a finite set of genuine centered signed separated path budgets for a fixed-resolution full Bohr comparison, without the absolute-energy cut or the imaginary-power derivative factor M_1/a in the concurrent theorem. The covariance sum can itself scale extensively in N, and coefficients and offset geometry may become costly at finer requested frequency resolution. Thus (5) is an alternative sufficient bound, not a proven improvement in numerical conditioning or a full-strength stability result. For a precisely independent spectator-only tilt all these centered covariances vanish exactly. The actual interacting Wilson source-local mixed seam covariances still have to be paid. They are now an explicit finite family of real path quantities for the chosen fixed window.

## 5. Finite-data obstruction: exact moments do not prove the singular inverse moment

A finite number of exact shifted trace values does not by itself establish a gap or a uniform inverse-frequency bound. An explicit symmetric positive spectral-measure control avoids the irrelevant zero-frequency atom.

For K>=1 use r_i in (1/4,1/2) distinct (the fixture includes 1/4), i=0,...,K. Give each symmetric pair of ratios (r_i,1/r_i) total weight w_i=1/(K+1). The symmetric moment function f_k(r)=(r^k+r^-k)/2 equals T_k((r+r^-1)/2), with T_k the Chebyshev polynomial. The (K+1) by (K+1) matrix M_(k,i)=f_k(r_i), k=0,...,K, is invertible by polynomial Vandermonde on distinct (r_i+r_i^-1)/2. Let r in [3/4,1) approach one from below and set c(r)=M^-1(f_k(r))_k. This vector is uniformly bounded because the f_k are continuous on [3/4,1]. Choose a fixed delta>0 small enough that all weights w_i-delta c_i(r) are positive uniformly on that interval. Add a new symmetric pair (r,1/r) of total weight delta. The new measure has EXACTLY the same moments m_-K,...,m_K, including total mass, as the gapped original measure. It has positive forward weight delta/2 at omega=-log(r)/a, approaching zero. Its inverse-seven contribution grows without bound at fixed a, since for r>=1/2, -log r<=2(1-r). One can also distribute delta over countably many soft pairs, e.g. geometric weights and faster approach to one, compensating the baseline by the same bounded linear system; this yields an infinite inverse moment at identical finite data.

This is an exact measure-theoretic countercontrol, not an asserted Wilson realization or a pair of actual native source sections. It shows why finite moments alone cannot prove the singular statement. It remains compatible with (4), whose fixed-resolution error includes the actual moment budget and does not assert uniform small-frequency decay. In particular do not promote an accurate bounded window measurement to the stress inverse moment without the required summable shell estimates and justified order of limits.

## 6. Actual compact 2D SU(2) Wilson benchmark with rigorous rational intervals

Use the [actual periodic compact 2D transfer](2026-12-03-compact-2d-plaquette-source-bohr-control.md) with spatial circumference L=4 links, coupling beta=8, lattice spacing a=1 in lattice units, period N=24 and g=h=6, d=0. This is an exact Wilson model, not four-dimensional Yang–Mills. On class functions of spatial holonomy the orthonormal characters chi_n have vacuum-normalized eigenvalues lambda_n=[I_(n+1)(beta)/I_1(beta)]^L. Instead of the diagonal local class-plaquette insertion used in the earlier control, test the **spatial winding holonomy mark** B=chi_1/2, a bounded real site-slice multiplier. The exact SU(2) character identity chi_1 chi_n=chi_(n+1)+chi_(n-1) (chi_-1=0) means B connects n and n+1, each coefficient 1/2. This is not a contractible local stress mark.

For k=0,...,4 the original-period moments therefore are

    m_k = (1/(4 Z)) sum_(n>=0) [
       lambda_(n+1)^(12+k) lambda_n^(12-k)
       + lambda_n^(12+k) lambda_(n+1)^(12-k)],
    Z=sum_(n>=0) lambda_n^24.

No omitted term is assumed negligible. Evaluate I_v(beta) by its positive factorial series through order 42 with a geometric bound from the first omitted term and the decreasing ratio of subsequent terms. All intermediate intervals are exact rational arithmetic, outward rounded to 60 decimal places where indicated in the script. For n>=m=8, the power-series comparison yields kappa_n<= (beta/2)^n/(n+1)!. Consequently the partition tail is bounded by

    t = [(beta/2)^m/(m+1)!]^(L N) /
            [1-((beta/2)/(m+2))^(L N)].

For each m_k numerator the two terms per n have combined tail <=2t before division by 4Z, since their positive exponents sum to N and both endpoint eigenvalues have the same decreasing bound at n>=m. The exact first-mode check identifies the shell by interval-testing the first eight ratios; all remaining forward ratios are at most [(beta/2)/(m+2)]^L by the adjacent Bessel series ratio, and their reverses exceed one. No monotonic numerical extrapolation or finite summation assumption is needed.

Use c=0.4504686, d0=0.001 and v=1/c in the explicit degree-two/four global brackets. The relative window is [0.4494686,0.4514686]. The actual first positive transition lies within it; all others lie outside. Five certified original-period moment intervals suffice to bound the weight even without using that spectral membership in the polynomial bounds.

Outward-rounded decimal display of the rigorous rational bounds:

    relative-moment interval: [1.74337164, 1.74745345] * 10^(-5)
    separate first-mode interval: [1.74547890, 1.74547892] * 10^(-5)

The bracket width divided by the independently enclosed first-mode mass is approximately 0.00233850 (0.23385%). The explicit omitted partition tail is approximately 4.414e-72. These are finite 2D Wilson computations with rational enclosures; no extrapolation to a 4D native source or to the continuum. The moment inputs in this control are evaluated by the known exact character spectrum; the general method uses ordinary separated traces, and the full 4D finite-source evaluation remains undone.

## 7. Executed reproducibility fixture

The following exact Python 3 standard-library script was run locally. Counts refer to assertions/cases, not independent statistical samples. Numerical decimal output is merely formatting of rational intervals; the proof of the global polynomial inequalities is the factored comparison above, not the finite grid. The compact Wilson benchmark uses exact Bessel-series and tail enclosures, and the finite-moment soft-atom control uses exact rational matrices.

```python
from fractions import Fraction as Q
from itertools import product
from math import factorial

# Exact Laurent moment / original-period trace and Gram checks.
l=[Q(1),Q(3,4),Q(3,4),Q(1,3),Q(1,5)]
checks=0; gram=0; spectator=0
for seed,g,h,d in product(range(5),(2,4),(2,5),(1,2)):
    N=2*(g+h+d); Z=sum(v**N for v in l)
    B=[[Q(((seed+2)*(i+1)+3*j*j+i*j)%17-8,7) for j in range(len(l))] for i in range(len(l))]
    def mk(k):
        return sum(l[i]**(2*g+k)*l[j]**(2*h-k)*B[i][j]**2 for i,j in product(range(len(l)),repeat=2))/Z
    H={(i,j):l[i]**g*B[i][j]*l[j]**h for i,j in product(range(len(l)),repeat=2)}
    for k in range(1-2*g,2*h):
        assert mk(k)==sum(z*z*(l[i]/l[j])**k for (i,j),z in H.items())/Z
        checks+=1
        for e in (Q(1,2),Q(1,17),Q(1,1000)):
            # 99% of the spectator thermal weight is at a tiny transfer eigenvalue e.
            mult=99/e**N; assert mult.denominator==1
            Zs=1+mult*e**N
            total=sum(mult_s*s**(2*g+k+2*h-k+2*d)*l[i]**(2*g+k)*l[j]**(2*h-k)*B[i][j]**2
                      for s,mult_s in [(Q(1),Q(1)),(e,mult)] for i,j in H)/(Z*Zs)
            assert total==mk(k) and mult*e**N/Zs==Q(99,100)
            spectator+=1
    inds=list(range(1-g,h))
    for j,k in product(inds,repeat=2):
        direct=sum((l[i]**(g+j)*B[i][t]*l[t]**(h-j))*(l[i]**(g+k)*B[i][t]*l[t]**(h-k)) for i,t in H)/Z
        assert direct==mk(j+k)
        gram+=1
print('exact original-period moment identities:',checks)
print('exact shifted-source Gram identities:',gram)
print('exact high-common-spectator cancellations:',spectator)

# Polynomial arithmetic and all-positive-axis interval bracket.
def mul(a,b):
    out=[Q(0)]*(len(a)+len(b)-1)
    for i,u in enumerate(a):
        for j,v in enumerate(b):out[i+j]+=u*v
    return out
def scale(a,c):return [x*c for x in a]
def ev(a,x):return sum(c*x**k for k,c in enumerate(a))
def brackets(c,d,v):
    lo=c-d;hi=c+d
    assert 0<lo<hi<v
    sq=[v*v,-2*v,Q(1)]
    upper=scale(sq,1/(v-hi)**2)
    lower=scale(mul(sq,[1-c*c/d**2,2*c/d**2,-1/d**2]),1/(v-lo)**2)
    return lo,hi,lower,upper
count=0
for center,d,v in product([Q(2,5),Q(3,4),Q(9,10)],[Q(1,100),Q(1,1000)],[Q(6,5),Q(2),Q(3)]):
    lo,hi,pl,pu=brackets(center,d,v)
    # Grid is a fixture; global validity follows from the factored inequalities.
    pts=[Q(i,100) for i in range(1,401)]+[center,lo,hi,lo-d/2,hi+d/2,Q(1000)]
    for x in pts:
        assert ev(pl,x)<=int(lo<=x<=hi)<=ev(pu,x)
        count+=1
    for seed in range(8):
        xs=[center,1/center,Q(1),Q(1,10),Q(10)]
        ws=[Q(1+(i+3*seed)%9,13) for i in range(5)]
        ms=[sum(w*x**k for w,x in zip(ws,xs)) for k in range(5)]
        m=sum(w for w,x in zip(ws,xs) if lo<=x<=hi)
        assert sum(p*t for p,t in zip(pl,ms))<=m<=sum(p*t for p,t in zip(pu,ms))
        # check uncertainty with artificial outward intervals
        e=Q(1,10**8); approx=[x+(-1)**(i+seed)*e for i,x in enumerate(ms)]
        assert sum(p*t for p,t in zip(pl,approx))-e*sum(map(abs,pl))<=m
        assert m<=sum(p*t for p,t in zip(pu,approx))+e*sum(map(abs,pu))
        count+=3
print('exact bracket and moment-interval controls:',count)

# An exactly indistinguishable symmetric frequency measure with arbitrarily soft mass.
def inv(A):
    n=len(A); a=[list(row)+[Q(i==j) for j in range(n)] for i,row in enumerate(A)]
    for j in range(n):
        k=next(k for k in range(j,n) if a[k][j]);a[j],a[k]=a[k],a[j]
        t=a[j][j];a[j]=[v/t for v in a[j]]
        for i in range(n):
            if i!=j:
                t=a[i][j];a[i]=[x-t*y for x,y in zip(a[i],a[j])]
    return [row[n:] for row in a]
def mv(A,b):return [sum(x*y for x,y in zip(row,b)) for row in A]
def F(k,r):return (r**k+r**(-k))/2
counter=0
for K in (1,2,3,4,5,6):
    n=K+1; rs=[Q(1,4)+Q(i,4*n) for i in range(n)]
    A=[[F(k,r) for r in rs] for k in range(n)];Ai=inv(A)
    base=[Q(1,n)]*n;target=mv(A,base)
    bound=max(sum(abs(Ai[i][k])*F(k,Q(3,4)) for k in range(n)) for i in range(n))
    delta=Q(1,2*n)/bound
    for j in (2,3,4,10,20,40,100):
        r=1-Q(1,2**j);fs=[F(k,r) for k in range(n)]
        b=[w-delta*c for w,c in zip(base,mv(Ai,fs))]
        assert min(b)>=Q(1,2*n) and sum(b)+delta==1
        assert [v+delta*y for v,y in zip(mv(A,b),fs)]==target
        counter+=1
    print('moment order',K,'fixed soft-pair mass',float(delta),'inverse-seven lower at j=100',float(delta/2*(Q(2**100,2))**7))
print('exact moment-matched soft-atom controls:',counter)

# Actual 2D compact SU(2) Wilson circle, beta=8, L=4, g=h=6, d=0, N=24, a=1.
# All arithmetic below uses rigorous rational positive Bessel series/tail enclosures.
def bessel_iv(v,b,K=42):
    term=Q(b,2)**v/factorial(v); s=term
    for k in range(1,K+1):
        term*=Q(b*b,4*k*(k+v)); s+=term
    nxt=term*Q(b*b,4*(K+1)*(K+1+v));rho=Q(b*b,4*(K+2)*(K+2+v))
    assert rho<1
    return s,s+nxt/(1-rho)
def ipow(x,k):
    assert k>=0 and x[0]>=0
    return x[0]**k,x[1]**k
def imul(x,y):return x[0]*y[0],x[1]*y[1]
def idiv(x,y):
    assert y[0]>0
    return x[0]/y[1],x[1]/y[0]
def isum(terms):
    terms=list(terms);return sum((t[0] for t in terms),Q(0)),sum((t[1] for t in terms),Q(0))
def ilinear(cs,ints):
    return isum([(c*l,c*u) if c>=0 else (c*u,c*l) for c,(l,u) in zip(cs,ints)])
# outward rational decimal rounding, to keep denominators small; exact arithmetic.
def rnd(x,p=60):
    den=10**p;l,u=x
    return Q((l*den).__floor__(),den),Q((u*den).__ceil__(),den)

a=Q(1);beta=8;L=4;g=h=6;N=2*(g+h);cut=8
I1=bessel_iv(1,beta)
lam=[(Q(1),Q(1))]+[rnd(ipow(idiv(bessel_iv(n+1,beta),I1),L)) for n in range(1,cut+1)]
# At n>=cut, kappa_n<= (beta/2)^n/(n+1)! by positive series comparison to I1.
u=Q(beta,2)**cut/factorial(cut+1)
rho=(Q(beta,2)/(cut+2))**(L*N)
tail=u**(L*N)/(1-rho)
z=rnd(isum([ipow(lam[n],N) for n in range(cut)] + [(Q(0),tail)]))
ms=[]
for k in range(5):
    terms=[]
    for n in range(cut):
        terms.append(imul(ipow(lam[n+1],2*g+k),ipow(lam[n],2*h-k)))
        terms.append(imul(ipow(lam[n],2*g+k),ipow(lam[n+1],2*h-k)))
    # Both lambda_n and lambda_{n+1} bounded above by u_n^L on the tail.
    num=isum(terms+[(Q(0),2*tail)])
    ms.append(rnd(idiv((num[0]/4,num[1]/4),z)))
c=Q(4504686,10**7);d=Q(1,1000);v=1/c
lo,hi,pl,pu=brackets(c,d,v)
ratios=[idiv(lam[n+1],lam[n]) for n in range(cut)]
assert lo<ratios[0][0]<=ratios[0][1]<hi
assert all(x[1]<lo for x in ratios[1:])
# For n>=cut, I_(n+2)/I_(n+1)<= (beta/2)/(n+2); their inverse ratios exceed 1.
assert (Q(beta,2)/(cut+2))**L<lo and hi<1
lower=ilinear(pl,ms)[0];upper=ilinear(pu,ms)[1]
actual=idiv(tuple(vv/4 for vv in ipow(lam[1],2*g)),z)
assert 0<lower<=actual[0]<=actual[1]<=upper
print('2D Wilson actual relative shell:')
print('  x interval:',float(lo),float(hi))
print('  partition interval:',float(z[0]),float(z[1]))
print('  rigorous relative-moment enclosure:',float(lower),float(upper))
print('  separate first-mode enclosure:',float(actual[0]),float(actual[1]))
print('  bracket width relative to first-mode:',float((upper-lower)/actual[0]))
print('  omitted partition tail bound:',float(tail))
print('all checks passed')
```

Actual final executed output:

    exact original-period moment identities: 480
    exact shifted-source Gram identities: 1340
    exact high-common-spectator cancellations: 1440
    exact bracket and moment-interval controls: 7740
    moment order 1 fixed soft-pair mass 0.047697368421052634 inverse-seven lower at j=100 9.800571876599946e+206
    moment order 2 fixed soft-pair mass 0.002543561284162788 inverse-seven lower at j=100 5.226358604927018e+205
    moment order 3 fixed soft-pair mass 0.0001329468662365683 inverse-seven lower at j=100 2.731713219098915e+204
    moment order 4 fixed soft-pair mass 7.603538099719663e-06 inverse-seven lower at j=100 1.562329833481496e+203
    moment order 5 fixed soft-pair mass 3.9070946942145513e-07 inverse-seven lower at j=100 8.028066043666846e+201
    moment order 6 fixed soft-pair mass 1.981550634723921e-08 inverse-seven lower at j=100 4.0715725134559624e+200
    exact moment-matched soft-atom controls: 42
    2D Wilson actual relative shell:
      x interval: 0.4494686 0.4514686
      partition interval: 1.0000000048747146 1.0000000048747146
      rigorous relative-moment enclosure: 1.7433716488176905e-05 1.7474534435429714e-05
      separate first-mode enclosure: 1.7454789086910653e-05 1.7454789086910653e-05
      bracket width relative to first-mode: 0.0023384955870603048
      omitted partition tail bound: 4.413896890127503e-72
    all checks passed

Total 11,042 counted exact fixture cases before the additional rational 2D enclosure assertions. An earlier exploratory 2D L=2,beta=4 run also passed but is not the retained benchmark: L=4,beta=8 was selected to avoid any ambiguity about a two-link spatial periodic circumference. No independent mathematical referee or full 4D source numerical result is claimed. The weighted density argument is analytic and is not numerically certified by these fixtures.

## Disposition

This removes the moving absolute-energy ceiling as a **necessary input to fixed-resolution Bohr-window measurement**. The complete original-period signed source can be tested by globally valid relative-moment brackets, with explicit moment errors and a fixed-physical-time completeness statement under a genuine separated-moment budget. The same construction turns a fixed-resolution seam comparison into centered actual-path covariances. It pays no interacting decay by itself. Finite moment data can hide arbitrarily soft positive weight exactly, and the exact native scalar coefficients and full-strength source-local centered seam covariances remain outstanding.

Next decisive test: use (5) with a specified physical positive-frequency window and the actual full signed native packet to seek a source-local centered seam covariance estimate, or perform an original 4D certified moment evaluation after resolving the chosen native section coefficients. Do not infer a gap from the 2D control, from finite window accuracy, or from common spectator cancellation in an exact product. The stress inverse-seven (equivalently the program's first inverse invariant-mass moment under its qualified spectral identification), dense-family threshold and full continuum mass gap are not proved. Preserve Calvin's authoritative concurrent register/receipt, frozen manuscript, approved production, operating guide, main and existing scheduler. Additive branch evidence only; no Phase 15, publication, outreach or priority certification.
