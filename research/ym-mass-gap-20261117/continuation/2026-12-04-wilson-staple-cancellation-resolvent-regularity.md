# Actual Wilson four-staple cancellation: sharp uniform resolvent regularity and a source-window rare-region bound

December 4, 2026 UTC. Track A / C,D1. Initial base `665033e28531326aa7ec6086c5cd89ebd79249f3`, reconciled with concurrent head `6d4aa3e74be1f9edb1fba19859fb61d26923f517`. This addresses the entire bounded nonlinear [exterior loop resolvent family](2026-12-04-wilson-exterior-loop-resolvent-spectral-certificate.md), rather than another fixed-parameter approximation. The concurrent [complete twelve-link column screening](2026-12-04-actual-wilson-complete-loop-column-screening.md) independently pays its within-column conditional covariance uniformly in the probe parameters. Here we establish an actual-law four-dimensional small-ball estimate, critical first- and second-derivative moments, their sharp failure at higher exponents, and an original-period rare-region spectral approximation. None of these bounds the remaining ambient long-distance covariance. The Haar convolution, local submersion, and differentiation arguments are classical; no scientific-priority claim or separate independent referee of this note.

## 1. Genuine Wilson four-staple geometry

Use the original homogeneous periodic SU(2) Wilson law with probability Haar and beta>=1, nonaliasing spatial sides at least five, and the compatible pages and bounded log(2+beta)/N hypothesis of the [marked-action moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). The notation N and all constants keep that theorem's hypotheses. Choose a spatial link X and its four genuine spatial staple targets A_j, j=1,...,4, in the same oriented endpoint frames, with two other spatial directions and both signs of each. Define

    S = sum_j A_j in R^4,    h=|S| in [0,4],    x=h^2/16,
    L=beta(4-h),
    H_lambda=4 beta (1-x) lambda/(x+lambda),  lambda>0.

These are the exact exterior score and the positive probes in the cited loop certificate. Every spatial face and all temporal faces remain at their original coupling. The four far parallel links of the four staples are distinct. Each belongs to its own target only, and no Wilson plaquette contains two of these four links: they are parallel and their base points differ by at least two nearest-neighbor steps. The four central incident spatial faces contain exactly one of them each. Conditional on all original links except the four selected far links, including the original X, the four target coordinates are independent unit quaternions with their exact vMF Haar baths. Indeed changing from a far link to its target is left/right quaternion multiplication, possibly combined with inversion, so it is a Haar-preserving isometry. Each field has strength at most 6 beta. This is a conditional product, not an ambient independence approximation.

For any vector field magnitude b in [0,6 beta] the density of the unit quaternion with respect to probability Haar is at most C beta^(3/2). To see it, for b>=1 integrate the Haar cap of chord radius b^(-1/2) about its axis, on which the likelihood after removal of its maximum is at least e^(-1/2). Its Haar mass is at least c b^(-3/2). The bounded b range is immediate. A crude uniform lower bound at fixed beta is exp(-12 beta) because the unnormalized likelihood lies between exp(-6 beta) and exp(6 beta).

## 2. A sharp small-ball exponent, with exponential actual-law cost

First compute the reference distribution of the sum of four independent probability-Haar unit quaternions, viewed in R^4. For two unit vectors, their axial dot product z has density (2/pi) sqrt(1-z²) on [-1,1], and r=|U+V| satisfies z=r²/2-1. Rotation invariance gives the R^4 Lebesgue density of their sum as

    f2(y)=sqrt(1-|y|²/4)/(pi³ |y|),  0<|y|<2,

zero outside. This density has mass one and L² norm squared 2/pi⁴, by the four-dimensional radial area 2 pi² r³ dr. Hence the fourfold density f4=f2*f2 is bounded above everywhere by 2/pi⁴, by Cauchy–Schwarz. Translation continuity in L² also makes f4 continuous at zero, with f4(0)=2/pi⁴. In particular there are fixed positive constants for the reference probability of h<=r on each side of r⁴ for 0<r<=r0. The Euclidean unit four-ball has volume pi²/2.

Apply the four actual conditional bath density bounds to this product reference. The same argument applies after the positive tilt exp(delta beta sum_j (1-X dot A_j)), where delta is fixed positive, sufficiently small for the original marked-action theorem, and less than one. The four central face couplings are simply reduced to (1-delta) beta. The conditional product geometry is unchanged, and the tilted conditional field strengths remain at most 6 beta. The original normalized tilt factor Z_delta=E_W exp(delta beta sum_j (1-X dot A_j)) is bounded by a constant on the qualifying pages. On h<=r<=2,

    sum_j (1-X dot A_j)=4-X dot S >=4-h>=4-r.

Returning from this tilted law to the original law therefore proves

    Pr_W(h<=r) <= C beta^6 r^4 exp[-delta beta (4-r)],
                     0<r<=2.                              (1)

This is an actual ambient probability estimate with the full Wilson normalization retained. It is not inferred by multiplying unrelated marginal probabilities. If a collection of k such stars has distinct marked central faces, all chosen far links distinct and no original plaquette containing two far links across the collection, with each target chart's other variables and all central X links retained, the same proof gives

    Pr_W(h_i<=r_i for all i)
       <= (C beta^6)^k prod_i r_i^4 exp[-delta beta sum_i(4-r_i)]
                       (0<r_i<=2).

Indeed under the common tilt the conditional target density is bounded by the product of its individual density bounds, and the genuine marked-action theorem pays Z_delta<=C^k. There is no assumption that the retained data for different stars are independent.

For a single star the fixed-beta lower density bound gives

    Pr_W(h<=r) >= c exp(-48 beta) r^4,  0<r<=r0.            (2)

This lower constant need not stay positive as beta grows. It establishes the sharp exponent four at every fixed positive finite regulator. In particular E_W h^(-p) is bounded uniformly on the qualifying pages for 0<p<4, by integrating (1) on h<=2 and using h>=2 elsewhere; it diverges for p>=4 at each fixed regulator by (2). These are local inverse staple-norm moments, NOT inverse physical energies.

## 3. Critical regularity of the complete resolvent family

Use the standard unit S³ metric on each of the twelve spatial links used in the four staples, and the product metric. Denote gradient and covariant Hessian by grad and Hess. Norms of tensors are the pointwise Euclidean/Hilbert–Schmidt norms in these fixed dimensions. All constants are independent of the total lattice volume and lambda. Each target map is a product of three unit quaternions, with inversions as appropriate, so its first and second covariant derivatives in these link coordinates are bounded by fixed constants. Each first derivative of A_j is tangent to its unit sphere.

On h>=2 write C=S/h. For a tangent direction V of unit norm,

    |D_V h|=|sum_j (C-A_j) dot D_V A_j|
           <= C0 sqrt(4-h),

because sum_j |C-A_j|²=2(4-h). The exact exterior score obeys 0<=L<=beta sum_j (1-X dot A_j); hence the original marked-face moments pay every fixed moment of L uniformly. On x>=1/4, both first and second x derivatives of the scalar probe are at most C beta uniformly in lambda>0:

    H'_lambda(x)=-4 beta lambda(1+lambda)/(x+lambda)^2,
    H''_lambda(x)=8 beta lambda(1+lambda)/(x+lambda)^3.

It follows on h>=2 that |grad H_lambda|<=C sqrt(beta) sqrt(L), and |Hess H_lambda|<=C beta. On h<=2 and lambda>=1 both bounds can be replaced by the crude C beta, with (1) paying that region's probability.

For h<=2, 0<lambda<=1, direct differentiation of x=|S|²/16 gives

    |grad H_lambda| <= C beta h lambda/(h²+lambda)^2,
    |Hess H_lambda| <= C beta lambda/(h²+lambda)^2.          (3)

For example the Euclidean Hessian in S has tangential eigenvalue
    -beta lambda(1+lambda)/(2(x+lambda)^2)
and radial eigenvalue equal to that value times (lambda-3x)/(lambda+x). Composing with the smooth target maps and their bounded derivatives supplies (3). The additional composition term involving the first derivative has a factor h<=2 and is absorbed. No division by h is needed to differentiate H_lambda at any lambda>0.

Write D_beta=C beta^6 exp(-2 delta beta). By (1), on this region the small-ball mass up to radius r is at most D_beta r^4 for r<=2. For h<=sqrt(lambda) the gradient fourth power costs at most C beta^4 lambda^(-2) and the Hessian square at most C beta² lambda^(-2), while its probability costs D_beta lambda². For the dyadic annulus h between 2^j sqrt(lambda) and min(2^(j+1) sqrt(lambda),2), (3) gains factors 2^(-3j) in the gradient and 2^(-4j) in the Hessian; its mass costs at most 16 D_beta 2^(4j) lambda². Summing the respective geometric factors 2^(-8j) and 2^(-4j) bounds the rare-region gradient fourth moment by C beta^4 D_beta and Hessian second moment by C beta² D_beta. These estimates are uniform in lambda, including arbitrarily small lambda. Combining with the ordinary thermal region, and absorbing fixed powers of beta times exp(-2 delta beta), proves the actual-law inequalities

    sup_(lambda>0) ||grad H_lambda||_(L^p(W)) <= C_p sqrt(beta),
                       1<=p<=4,
    sup_(lambda>0) ||Hess H_lambda||_(L^p(W)) <= C_p beta,
                       1<=p<=2.                            (4)

The supremum here is OUTSIDE the norm. In particular the proof does not replace the family by its pointwise supremum derivative inside the critical norm. The normalized source coefficient of any proposed physical stress insertion would still have to be paid separately. The proof concerns actual multiplication probes on the whole twelve-link stencil, not a new transfer generator, a large-scale mixing estimate or a physical gap.

### Sharpness at a fixed original Wilson regulator

The higher-p versions of (4) are false even at fixed beta and volume. Use the independent conditional hinge charts from section 1. The product-sphere sum map has differential times its adjoint

    dS (dS)^* = 4 I - sum_j A_j A_j^T.

At the quartet (e0,-e0,e1,-e1) with h=0 this matrix is diag(2,2,4,4), so the sum is a submersion. In a sufficiently small fixed neighborhood the matrix has minimum eigenvalue bounded below by one. Local coordinates consisting of the four components of S and eight remaining chart coordinates give, by the inverse function theorem and positive smooth Haar density, reference mass at least c r^4 in that neighborhood for |S|<=r and also for r<=|S|<=2r, all sufficiently small r. The crude conditional Wilson lower density exp(-48 beta) transfers these bounds to the actual law without an assumed probability of a prescribed exact configuration.

On the shell sqrt(lambda)<=h<=2 sqrt(lambda) in that neighborhood, |grad_S H_lambda|>=c beta/sqrt(lambda). The submersion lower bound pays the same order for the gradient in the hinge variables, hence also in the full stencil. Its p-th moment has a lower bound

    c exp(-48 beta) beta^p lambda^(2-p/2),

which diverges as lambda decreases to zero for p>4 at each fixed beta. For the Hessian use the inner ball h<=sqrt(lambda). The Euclidean Hessian in S is then negative definite with every eigenvalue of magnitude at least c beta/lambda, by the eigenvalue formula. Along a unit-speed geodesic in any one hinge coordinate, the transformed A_j moves by a unit-speed spherical geodesic; the other targets are fixed. Thus the first S derivative has norm one and its second derivative is bounded. The Hessian's composition term with grad_S is at most C beta/sqrt(lambda), and for sufficiently small lambda cannot cancel the leading negative term of order beta/lambda. The actual Hessian p-th moment is at least

    c exp(-48 beta) beta^p lambda^(2-p),

which diverges for p>2. The counterexamples are inside the support of the actual original finite-volume Wilson measure. They do not require a modified Haar prior, nor infer that these rare regions carry any nonzero low physical spectral weight. The thresholds are sharp for uniform fixed-parameter Sobolev moment estimates of this particular family.

## 4. Remove the rare region in an actual same-period spectral test, without an absolute-energy cutoff

Although higher derivatives fail uniformly, the singular region can be isolated at a prescribed absolute mesh precision for the actual bounded probe. Let 0<r<=2, and choose a scalar smooth cutoff chi(h/r) with values in [0,1], zero for h/r<=1/2 and one for h/r>=1. Define H_lambda^r=chi(h/r) H_lambda. For every lambda,

    ||H_lambda-H_lambda^r||_(L²(W))
         <= 4 beta Pr_W(h<=r)^(1/2)
         <= C beta^4 exp(-delta beta) r².                  (5)

The same holds for the exact exterior score L in place of H_lambda. This comparison is in the actual original measure. It does not replace the Wilson action or discard an energy sector.

Use any true finite-regulator positive Wilson transfer T with period N, normalized A=T/(Tr T^N)^(1/N). For any real spatial-slice multiplication mark M and nonnegative gaps g+h=N/2, arithmetic–geometric mean in the actual eigenbasis shows

    ||A^g M A^h||_HS²
       = sum_ij lambda_i^(2g) lambda_j^(2h) |M_ij|²
       <= Tr(M² A^N) = E_W M².

Here the two eigenvalue powers are a weighted geometric mean of lambda_i^N and lambda_j^N; self-adjointness gives equality of their summed linear contributions. At a zero blank power use the appropriate limiting inequality directly, or work on the positive spectral support with both blanks positive. Thus this norm is paid by the true ordinary slice L² norm, rather than the crude pointwise supremum. For the centered mark M-E_W M the norm is at most its raw L² norm as well. Applying any actual nonnegative spectral window f<=1 entrywise is a contraction for the Hilbert–Schmidt square-root weight. The triangle inequality therefore gives, with W_f the same-period reflected window weight of the centered mark,

    |sqrt(W_f(H_lambda))-sqrt(W_f(H_lambda^r))|
             <= C beta^4 exp(-delta beta) r²,              (6)

uniformly in lambda and in the entire endpoint/Bohr window, with no absolute endpoint cutoff. A mixed filtered pairing with another complete signed packet is bounded by (6)'s error times that packet's actual Hilbert–Schmidt budget. With beta=O(log(1/a)), r=a^q at any prescribed fixed q>0 yields an arbitrarily high mesh-power error by increasing q. This also allows polynomial prefactors provided their powers are explicitly known. The cutoff's own higher derivatives may grow with inverse r, so (6) is not a new uniform higher-derivative estimate or a bound on the remaining part of the signal. This separates the genuine singular-configuration issue from the ambient low-energy problem. In particular, the full-loop column result's surviving exterior mean is still unpaid.

## 5. Reproducibility

Executed Python 3.13.5 environment with NumPy 2.3.5, SciPy 1.17.0 and SymPy 1.14.0 (versions checked in the working container). The initially recorded Python version was corrected by running python --version. The following is the final executed fixture. The initial direct SymPy normalization equality assertion failed; a follow-up symbolic simplification attempt timed out. The final check uses the explicit r=2 sin(theta) substitution, with the exact expected value retained. Nested floating-point quadrature emitted a roundoff warning for the sample at R=2; its output is an illustrative consistency check, not an interval certificate. The analytic convolution and submersion proof above is independent of numerical integration.

```python
from fractions import Fraction as Q
from itertools import product, combinations
from collections import Counter
from math import pi
import numpy as np
from scipy.integrate import quad
import sympy as sp

c=Counter()
r=sp.symbols('r',positive=True)
x=sp.symbols('x',nonnegative=True)
l,b=sp.symbols('l b',positive=True)
f=4*b*l*(1-x)/(x+l)
assert sp.simplify(sp.diff(f,x)+4*b*l*(1+l)/(x+l)**2)==0
assert sp.simplify(sp.diff(f,x,2)-8*b*l*(1+l)/(x+l)**3)==0
c['symbolic resolvent derivatives']+=2
p=(1-r*r/4)**sp.Rational(1,2)/(sp.pi**3*r)
theta=sp.symbols("theta",real=True)
assert sp.simplify(sp.integrate(16/sp.pi*sp.sin(theta)**2*sp.cos(theta)**2,(theta,0,sp.pi/2))-1)==0
assert sp.integrate(2/sp.pi**4*r*(1-r*r/4),(r,0,2))==2/sp.pi**4
c['exact Haar two-sum density integrals']+=2
A=sp.Matrix([[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0]])
assert 4*sp.eye(4)-A.T*A==sp.diag(2,2,4,4)
c['exact submersion matrix']+=1

for n,mu,nu,eta in product((5,6),range(4),range(4),range(4)):
    if len({mu,nu,eta})!=3:continue
    origin=(0,)*4
    def sh(v,d,k=1):return tuple((x+k*(i==d))%n for i,x in enumerate(v))
    central=(origin,mu)
    hinges={(sh(origin,d,j),mu) for d in (nu,eta) for j in (-1,1)}
    count=Counter();center_faces=[]
    for z in product(range(n),repeat=4):
        for i,j in combinations(range(4),2):
            face=[(z,i),(sh(z,i),j),(sh(z,j),i),(z,j)]
            hits=[e for e in face if e in hinges]
            assert len(hits)<=1
            for e in hits:count[e]+=1
            if central in face and hits:center_faces.append((z,i,j,hits[0]))
    assert len(hinges)==4 and all(count[e]==6 for e in hinges)
    assert len(center_faces)==4 and {f[-1] for f in center_faces}==hinges
    c['exact Wilson private-hinge geometries']+=1

for h,lam,beta in product([Q(0),Q(1,100),Q(1,4),Q(1),Q(2),Q(3),Q(4)],
                         [Q(1,10**k) for k in range(10)]+[Q(2),Q(10)],
                         (1,8,32,128)):
    x=h*h/16
    grad=Q(beta,2)*h*lam*(1+lam)/(x+lam)**2
    tang=Q(beta,2)*lam*(1+lam)/(x+lam)**2
    radial=tang*abs(lam-3*x)/(lam+x)
    assert 0<=4*beta*(1-x)*lam/(x+lam)<=4*beta*(1-x)
    if lam<=1:
        assert grad<=256*beta*h*lam/(h*h+lam)**2
        assert max(tang,radial)<=768*beta*lam/(h*h+lam)**2
        if h*h<=lam:
            assert min(tang,radial)>=Q(beta,4)/lam
    if h>=2 or lam>=1:
        assert tang<=16*beta and radial<=48*beta
    c['exact scalar derivative-envelope cases']+=1

def f2(r):
    if r>=2:return 0.
    return np.sqrt(max(0.,1-r*r/4))/(pi**3*r)
def f4(R):
    if R==0:return 2/pi**4
    def outer(r):
        lo=max(-1.,(r*r+R*R-4)/(2*r*R))
        if lo>=1:return 0.
        def g(z):
            d=np.sqrt(max(1e-300,r*r+R*R-2*r*R*z))
            return 2/pi*np.sqrt(max(0,1-z*z))*f2(d)
        return 2*pi*pi*r**3*f2(r)*quad(g,lo,1,epsabs=2e-11,epsrel=2e-8,limit=150)[0]
    pts=sorted(set(x for x in (R,2-R) if 0<x<2))
    return quad(outer,0,2,points=pts,epsabs=2e-10,epsrel=2e-7,limit=150)[0]
f0=2/pi**4
for R in (0.01,0.05,0.1,0.25,0.5,1.,2.,3.):
    v=f4(R)
    assert 0<=v<=f0*(1+1e-6)
    if R<=0.1:assert v>=.95*f0
    c['numerical Haar four-sum convolution checks']+=1
    print('haar four-sum density',R,format(v,'.12g'),'ratio to origin',format(v/f0,'.9g'),flush=True)

for lam in [1e-2,1e-4,1e-8,1e-12,1e-16]:
    def gradint(p):
        return lam**(2-p/2)*quad(lambda u:u**3*(u/(1+u*u)**2)**p,0,2/np.sqrt(lam),epsabs=1e-9,limit=300,points=[1])[0]
    g4=quad(lambda u:u**3*(u/(1+u*u)**2)**4,0,np.inf)[0]
    h2=quad(lambda u:u**3/(1+u*u)**4,0,np.inf)[0]
    g5=lam**(-.5)*quad(lambda u:u**3*(u/(1+u*u)**2)**5,1,2)[0]
    h3=lam**(-1)*quad(lambda u:u**3/(1+u*u)**6,0,1)[0]
    assert abs(g4-1/280)<1e-10
    assert abs(h2-1/12)<1e-10
    c['numerical critical integral cases']+=1
    print('critical scaling fixture',lam,'g4 upper',g4,'h2 upper',h2,'g5 shell lower',g5,'h3 inner lower',h3,flush=True)
for k,v in c.items():print(k,v)
print('total exact',sum(v for k,v in c.items() if not k.startswith('numerical')))
print('total numerical',sum(v for k,v in c.items() if k.startswith('numerical')))
```

Actual final output:
```
haar four-sum density 0.01 0.0205294231972 ratio to origin 0.999876227
haar four-sum density 0.05 0.0204839252528 ratio to origin 0.99766027
haar four-sum density 0.1 0.0203665315824 ratio to origin 0.991942664
haar four-sum density 0.25 0.0197198755697 ratio to origin 0.960447577
haar four-sum density 0.5 0.0179665160094 ratio to origin 0.875050997
haar four-sum density 1.0 0.0131303634073 ratio to origin 0.639508382
haar four-sum density 2.0 0.00371920010483 ratio to origin 0.181141951
haar four-sum density 3.0 0.000298489664863 ratio to origin 0.0145378035
critical scaling fixture 0.01 g4 upper 0.0035714285714285718 h2 upper 0.08333333333333447 g5 shell lower 0.0030411127364593895 h3 inner lower 2.03125
critical scaling fixture 0.0001 g4 upper 0.0035714285714285718 h2 upper 0.08333333333333447 g5 shell lower 0.030411127364593893 h3 inner lower 203.125
critical scaling fixture 1e-08 g4 upper 0.0035714285714285718 h2 upper 0.08333333333333447 g5 shell lower 3.0411127364593895 h3 inner lower 2031250.0
critical scaling fixture 1e-12 g4 upper 0.0035714285714285718 h2 upper 0.08333333333333447 g5 shell lower 304.1112736459389 h3 inner lower 20312500000.0
critical scaling fixture 1e-16 g4 upper 0.0035714285714285718 h2 upper 0.08333333333333447 g5 shell lower 30411.127364593896 h3 inner lower 203125000000000.0
symbolic resolvent derivatives 2
exact Haar two-sum density integrals 2
exact submersion matrix 1
exact Wilson private-hinge geometries 48
exact scalar derivative-envelope cases 336
numerical Haar four-sum convolution checks 8
numerical critical integral cases 5
total exact 389
total numerical 13
```

The 402 counted cases are algebraic, geometric or numerical consistency checks, not 402 independent Wilson samples. The actual-law probability proof uses the existing marked-action theorem; no four-dimensional numerical ensemble evaluation or independent mathematical referee has been performed.

## Disposition

The genuine four-staple sum has a sharp quartic small-ball exponent at each fixed regulator, with an exponential-in-beta upper suppression on the qualifying original pages. The entire resolvent family has uniform thermal-scale gradient moments through order four and Hessian moments through order two; higher moment shortcuts are false in the original law itself. The singular region can be separated at arbitrary prescribed absolute mesh precision in original-period spectral windows, without an absolute-energy ceiling. This resolves a regularity/rare-region question, not the collective physical correlation. No actual ambient loop covariance, normalized stress inverse moment, common physical energy threshold or Yang–Mills mass gap is established. Next investigate the retained collective mean using a genuine ambient physical transfer estimate, not further local regularity or conditional covariance alone. Additive evidence pending independent review. Preserve Calvin's authoritative receipt, prior register archive, frozen manuscript, approved application layout, main and scheduler. No Phase 15, publication, outreach or priority certification.
