# Source-projected magnetic seam stability for a positive reflected stress test

December 4, 2026 UTC. Track A C/D1. Base `7b822bea2b4a74198b9bdbfa6dc31dffc4a8a21f`. This addresses the centered source-local seam budgets in [centered Bohr stability](2026-12-04-actual-wilson-centered-seam-bohr.md) and [relative Laurent certificates](2026-12-04-native-relative-bohr-laurent-moment-certificates.md). Instead of differentiating all imaginary-power filters or separately bounding each shifted correlation, use the positive three-time difference as a single reflected square. The conditional covariance and Cauchy–Schwarz methods are elementary established probability; no originality claim. This is a sufficient comparison, not a demonstration of small full-strength seam response.

## Exact geometry and conditional differentiation

Use the actual finite Wilson law at fixed lattice spacing and period, with a spatial magnetic seam activated by a real parameter theta uniformly on every temporal slice. Keep the genuine positive Wilson kinetic transfer and every other action term. Use an even temporal period and a reflection through two antipodal site slices. B denotes their full transverse link data. The two open halves factor given B, with identical reflected conditional laws. Split seam-score insertions on the fixed slices equally between the two halves; the rest of the seam score is assigned to its own half. Write S for this half score, so the full score is S+reflection(S). Both the seam parameter and any derivative use the original period. Half densities are positive and smooth in theta, with the endpoint factors split symmetrically.

Let F be a fixed real gauge-invariant signed native packet inside one open half, including its true running normalization. In particular it may be the difference of two identical translates of a reflection-even scalar insertion with enough clearance. Do not vary its coefficients with theta. Define at the current theta:

    u(B)=E[F|B], m=E F, g(B)=u(B)-m,
    q(B)=E[S|B], k(B)=Cov(F,S|B),
    D=E[g²]=Cov(F,reflection(F)).

All expectations are in the actual normalized activated Wilson law. D is nonnegative by conditional independence, not by pointwise positivity of F. With K(B) the half partition density relative to a fixed cut Haar reference, the actual cut density is K(B)^2/Z. Differentiating the original half path integral and the cut marginal gives

    u'=k, K'=q K,
    p'=2(q-E q)p.

Thus

    D'=2 E[g k]+2 E[g²(q-E q)].

The derivative of m makes no contribution because E g=0. Equivalently D' is the normalized full path covariance of (F-m)(reflection(F)-m) with S+reflection(S); terms from differentiating m again vanish. The calculation is valid at every finite regulator for bounded marks and scores. It does not require a uniform coincident source variance.

For the three-time difference, choose F=F_near-F_far with placements symmetric under the chosen reflection as in [the positive Bohr shell certificate](2026-12-03-native-positive-three-time-bohr-shell-certificate.md). In lattice-step notation, put the near and far packets at distances r and r+t from the reflection plane (distances refer to packet centers and require complete stencil clearances). Then D=C(2r)-2C(2r+t)+C(2r+2t), with C indexed by center separation. The same follows directly by expanding the two signed halves. To obtain the earlier three-time test indexed by blank gaps tau+t,tau+2t,tau+3t, take 2r equal to the first blank gap plus the packet width; require lattice-compatible centers/reflection and positive clearances on both sides. Translation invariance in the normal time direction at every activation makes m exactly zero for the translated difference. For an arbitrary nonsymmetric insertion, do not identify the two cross terms with a single C without first establishing the required adjoint/reflection and placement relation. The present result applies to the qualified real reflection-even source and its signed differences. It is not an unrestricted nonsymmetric Bohr-window theorem.

## Source-projected budgets

Use the following actual conditional expectations onto the one-dimensional statistic g of the full cut:

    k_g=E[k|g], q_g=E[q-E q|g],
    A=E[k_g²], Bscore=E[g² q_g²].

The identity above becomes D'=2 E[g(k_g+g q_g)]. In particular

    |D'| <= 2 sqrt(D) (sqrt(A)+sqrt(Bscore)).

The sharper combined cost is ||k_g+g q_g||_2 instead of the triangle bound. For D>0 this bounds |(sqrt D)'| by the combined cost. Across zeros, differentiate sqrt(D+epsilon); the same upper bound holds, then let epsilon decrease to zero after integrating. Consequently on a real activation interval [theta0,theta1],

    |sqrt(D(theta1))-sqrt(D(theta0))|
       <= integral (sqrt(A)+sqrt(Bscore)) dtheta.

The conditional expectations and costs may change with theta. At finite regulator they are measurable in theta (one may use the conditional Hilbert space projection defined by approximating with simple functions of g, or use the unprojected costs for a measurable upper envelope); no claim of uniform regularity of the projection onto g is needed.

The benefit is that only the component of the cut score measurable through the actual conditional source signal enters. In an exact factorized active/spectator law, if F is entirely active and the varied seam entirely spectator, g depends only on the active cut, k=0 by conditional factorization, and q_g=0 by independence of the two cut factors. Both costs vanish exactly, irrespective of spectator volume, heat trace or score variance. The normalized response stays unchanged. If a spectator is merely weakly coupled, no such cancellation is assumed: its actual projected scores must be estimated. This is different from a bound on the global centered slice score, which may be extensive even in a product.

Neither term can in general be discarded. A score depending on the cut alone gives k=0 but can change the variance through the marginal. A score with conditional mean zero at every cut can change the conditional source response k while leaving the marginal derivative zero. Exact controls below demonstrate both cases. These are probability comparators, not claimed realizations of the original Wilson stress.

## Summed shell stability

For a finite collection of compatible positive reflected three-time tests D_j at the same original period, and fixed nonnegative weights w_j, the preceding componentwise root estimate and Minkowski give

    |(sum_j w_j D_j(theta1))^(1/2)
       -(sum_j w_j D_j(theta0))^(1/2)|
    <= integral [sum_j w_j (sqrt(A_j)+sqrt(Bscore_j))²]^(1/2) dtheta.

No subtraction of separate large correlation values is required. The weighted root vector itself satisfies the same norm comparison. A sufficient route to the critical inverse-seven shell sum in the earlier certificate is to use w_j=t_j^7, pay a summable reference shell series and a uniformly bounded integrated cost for all finite initial segments in the correct ordered limits. For each fixed segment all times and source supports must fit the actual common period, with the required clearances. First pass the fixed-segment ordered limits with a genuine bound, then increase the segment by positivity. A fixed finite period cannot host arbitrary dyadic scales; this formula supplies no interchange of these limits and no uniform cost automatically.

The two costs A and Bscore are not known small or summable on a full-strength Wilson seam. In particular the source-conditioned score may be large even when ordinary local score fluctuations are controlled. The complete native coefficients and their actual interacting conditional response still require control. This is a conditional comparison for the specific positive stress tests; it does not replace the general Laurent-moment or imaginary-power window results.

## Executed exact fixture

Python 3 standard-library rational arithmetic. The positive finite half weights model two conditionally independent reflected paths with a common cut; theta differentiation corresponds to multiplying each half weight by exp(theta*S). The derivative from the explicit full covariance is compared with the projected formula, including conditional mean subtraction. These are algebraic controls, not simulations of the original four-dimensional Wilson action.

```python
from fractions import Fraction as Q
from itertools import product

def calc(w,f,s):
    K=[sum(row) for row in w]; Z=sum(x*x for x in K); p=[x*x/Z for x in K]
    u=[sum(a*b for a,b in zip(row,ff))/k for row,ff,k in zip(w,f,K)]
    m=sum(a*b for a,b in zip(p,u)); g=[x-m for x in u]
    q=[sum(a*b for a,b in zip(row,ss))/k for row,ss,k in zip(w,s,K)]
    k=[sum(a*(b-uu)*(c-qq) for a,b,c in zip(row,ff,ss))/kk for row,ff,ss,uu,qq,kk in zip(w,f,s,u,q,K)]
    qm=sum(a*b for a,b in zip(p,q)); D=sum(a*b*b for a,b in zip(p,g))
    kg=[sum(p[j]*k[j] for j in range(len(p)) if g[j]==x)/sum(p[j] for j in range(len(p)) if g[j]==x) for x in g]
    qg=[sum(p[j]*(q[j]-qm) for j in range(len(p)) if g[j]==x)/sum(p[j] for j in range(len(p)) if g[j]==x) for x in g]
    der=2*sum(a*(b*c+b*b*(d-qm)) for a,b,c,d in zip(p,g,k,q))
    direct=sum(w[i][j]*w[i][l]*(f[i][j]-m)*(f[i][l]-m)*(s[i][j]+s[i][l]-2*qm)/Z for i in range(len(w)) for j,l in product(range(len(w[i])),repeat=2))
    assert der==direct==2*sum(a*(b*c+b*b*d) for a,b,c,d in zip(p,g,kg,qg))
    A=sum(a*b*b for a,b in zip(p,kg)); B=sum(a*b*b*c*c for a,b,c in zip(p,g,qg))
    assert (sum(a*b*c for a,b,c in zip(p,g,kg)))**2<=D*A
    assert (sum(a*b*b*c for a,b,c in zip(p,g,qg)))**2<=D*B
    return D,der,A,B
count=0
for seed,n,d in product(range(20),(2,3,4),(2,3,5)):
    w=[[Q(1+(seed+3*i+7*j+i*j)%11) for j in range(d)] for i in range(n)]
    f=[[Q((seed*3+2*i+j*j+i*j)%13-6,3) for j in range(d)] for i in range(n)]
    s=[[Q((seed+5*i+3*j)%9-4) for j in range(d)] for i in range(n)]
    calc(w,f,s);count+=1
print('exact derivative and projected Cauchy cases:',count)
count=0
for seed in range(16):
    w=[[Q(1+(i+3*j+seed)%7) for j in range(3)] for i in range(2)]
    f=[[Q(i-j) for j in range(3)] for i in range(2)]
    v=[[Q(1+(3*i+j+seed)%5) for j in range(2)] for i in range(3)]
    t=[[Q(i+2*j) for j in range(2)] for i in range(3)]
    W=[[w[i][j]*v[k][l] for j,l in product(range(3),range(2))] for i,k in product(range(2),range(3))]
    F=[[f[i][j] for j,l in product(range(3),range(2))] for i,k in product(range(2),range(3))]
    S=[[t[k][l] for j,l in product(range(3),range(2))] for i,k in product(range(2),range(3))]
    D,der,A,B=calc(W,F,S);assert D==calc(w,f,[[Q(0)]*3]*2)[0] and der==A==B==0;count+=1
print('exact spectator cancellation cases:',count)
D,der,A,B=calc([[Q(1)],[Q(1)],[Q(1)]],[[Q(0)],[Q(1)],[Q(3)]],[[Q(0)],[Q(0)],[Q(1)]])
assert A==0 and B>0 and der!=0
print('cut-only control:',D,der,A,B)
D,der,A,B=calc([[Q(1),Q(1)],[Q(1),Q(1)]],[[Q(0),Q(2)],[Q(2),Q(6)]],[[Q(-1),Q(1)],[Q(-1),Q(1)]])
assert B==0 and A>0 and der!=0
print('conditional-source control:',D,der,A,B)
```

Actual output:

    exact derivative and projected Cauchy cases: 180
    exact spectator cancellation cases: 16
    cut-only control: 14/9 22/27 0 13/27
    conditional-source control: 9/4 3/2 5/2 0

198 exact cases total. No numerical Wilson simulation, independent referee, or continuum proof was obtained.

## Disposition

A positive reflected stress shell can be compared through the square root of its actual signal, using two source-projected conditional budgets that cancel an exact independent spectator tilt. The two distinct costs are both necessary in general. This is a source-sensitive alternative to the global seam oscillation cost; it does not prove small projected scores in the interacting law. Next test: derive an actual bound on the conditional source response k or the g-projected cut score over a full-strength activation interval at fixed physical scales, rather than assume that microscopic variance or exact spectator cancellation extends to a coupled Wilson seam. The critical inverse moment and full mass gap remain unproved. Additive research note pending independent review; preserve authoritative receipt/register, frozen manuscript, approved app, operating guide, scheduler and main. No Phase 15 or publication.
