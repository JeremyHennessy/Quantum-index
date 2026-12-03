# Physical-scale endpoint screening on a genuinely interacting Wilson link strip

December 3, 2026 UTC. Track A / C,D1. Base `0ce27e6672557a88e8f7a7110dc25767a9630c5b`. This changes geometry from the [one-layer independent multihit block](2026-12-03-uniform-wilson-polynomial-multihit-block.md) and the [above-one mean detour gain](2026-12-03-actual-wilson-mean-detour-gain.md) to a connected strip of plaquette-sharing original links. It proves a physical-scale conditional endpoint-influence estimate for the pinned SU(2) logarithmic clock and prices its separated signed-source error by the original reflected source budget. Side-exterior dependence remains; an actual prescribed-exterior control below excludes a uniform inference about it. Classical inputs are conditional Markov kernels and their TV/projective contraction estimates (compare [Cohen–Fausti, Hyperbolic contractivity and the Hilbert metric on probability measures](https://arxiv.org/abs/2309.02413)). A direct elementary proof is supplied. No originality claim or independent mathematical referee for this new note.

## 1. A connected interacting strip in the original Wilson action

Use a nonaliasing periodic four-dimensional SU(2) lattice with each relevant side sufficiently long (at least five), the full original isotropic Wilson action at beta>0, probability Haar, and no deletion or change of couplings. Choose two distinct coordinate directions mu and nu. Select the mu-oriented links U_i based at x+i e_nu, i=1,...,L, on a nonwrapping strip. Retain the parallel links U_0 and U_(L+1) as endpoints; require the strip and endpoints distinct with no wrap adjacency. All other original links remain in the complement. Each selected link belongs to six plaquettes. Exactly one original plaquette joins each successive pair U_i,U_(i+1), including the two endpoint bonds. Its other two links are frozen nu-oriented connectors. The remaining four plaquettes incident to each selected link each contain only that selected link and no other selected link or retained endpoint.

In a common oriented quaternion chart the true conditional density of the selected strip is therefore proportional to

    prod_(i=1)^L exp(beta U_i dot S_i)
       prod_(i=0)^L exp(beta U_i dot O_i U_(i+1)),

where the four unit targets in S_i are determined by the actual frozen side links, |S_i|<=4, and O_i is the orthogonal quaternion map given by the genuine fixed connectors (left/right multiplication and the orientation convention). The dot product is the actual normalized real plaquette trace. This is a nearest-neighbor interacting one-dimensional conditional model, not independent multihit. The statement is entirely conditional on all remaining original fields; their law is neither replaced nor presumed independent. The above factors come from the original plaquette law; the additive 1 in each price cancels in conditional normalization.

One can choose local exterior data S (a sigma-algebra of original links) containing all side staple links, all connectors, and every exterior dependency of a test G, but excluding U_0,U_(L+1) and the selected links. In the nonwrapping geometry the four side plaquettes and the connectors can be retained this way. Any additional irrelevant original links can be conditioned on without changing the displayed conditional density. The conditional law of the strip given S and the two endpoint links is thus exactly the same density, by the tower property. We use S for actual retained side data, not the staple sum S_i.

## 2. Uniform endpoint influence in arbitrary retained side fields

Fix the right endpoint and S. Write the conditional distribution sequentially from left to right using the genuine positive future partition messages. Each transition has the form

    P_i(x,dy) = exp(beta x dot O_(i-1) y) h_i(y) dH(y)
                / integral exp(beta x dot O_(i-1) v) h_i(v) dH(v),

where h_i>0 includes the actual one-body field and all remaining right-side messages. No estimate on h_i is needed, and h_i is the same function for any left endpoint with this right endpoint and S fixed.

For two previous states x,x', let r(y)=dP_i(x)/dP_i(x'). Its maximum/minimum ratio is at most exp(2 beta |x-x'|)<=exp(4 beta), since the normalizer ratio is a constant and O_(i-1) is an isometry. To show the TV bound directly, if r lies between m and M with m<=1<=M and E[r]=1, convexity bounds E|r-1|/2 by (M-1)(1-m)/(M-m). If M/m<=R, maximizing this expression (take M=R m and use AM–GM on R m+1/m) gives

    TV <= (sqrt(R)-1)/(sqrt(R)+1).

The constant-r case is zero. Consequently the transition coefficient sup_(x,x') TV(P_i(x),P_i(x')) is at most tau=tanh(beta). TV uses half the L1 norm. The elementary Dobrushin contraction for probability measures follows by separating their common mass and applying the row bound to the two residual probability measures. Iteration applies to the conditional transitions with the same right endpoint. Reversing the strip gives the identical bound from the other end.

Let G be any bounded real probe of selected indices l,...,r, 1<=l<=r<=L, and of S alone, with |G|<=M. It must have no separate explicit dependence on the two retained endpoints. Given the first site of the segment, the following segment coordinates are generated by the same conditional transitions, so their joint TV distance is no greater than the TV distance at that first site. Thus for any two endpoint pairs (u,v),(u',v') at identical S,

    |E[G | S,u,v] - E[G | S,u',v']|
         <= 2 M [tau^l + tau^(L+1-r)].                         (1)

Vary one endpoint at a time; this accounts for both genuine endpoint likelihoods. It also holds for arbitrary nonnegative endpoint mixtures at fixed S, by averaging the uniform bound. The constants are independent of the number of original links outside the strip, its length and all frozen field values. No uniform contraction with respect to the side fields is asserted. This is a statement about equilibrium conditional transmission along the selected connected strip, not about the physical Hamiltonian or a stochastic update-time clock.

## 3. Physical scale on the pinned SU(2) clock

The actual pinned external [HierarchyBridge.regular](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/HierarchyBridge.lean) selects slope 2*Pert.Asymptotics.b0, with the [RawAxis running comparison](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Pert/Asymptotics/RawAxis.lean) defining b0=11*G.casimir/(48*pi^2) and deriving the normalized running bound from C.Makes. The [physical color convention](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Gauge/Colors.lean) uses -(1/d_rep) Re tr(XY), and the Casimir is the average negative trace of squared adjoint generators. In the defining two-dimensional SU(2) representation, orthonormal imaginary quaternion generators have bracket twice the vector cross product. Each squared adjoint has trace -8, so the specified Casimir is 8 and the slope is

    c_SU2 = 11/(3 pi^2) = 0.371511006689... < 1/2.

This identifies the convention of the pinned running witness; it does not independently certify the external project's existence or continuum proofs, nor assume that every possible representation or general compact group has the same slope. The bare action convention in [PublicWilson](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/PublicWilson.lean) is 1-Re tr(U_p)/d_rep, the convention of section 1.

In particular on pages obeying that running comparison, for any fixed c strictly between c_SU2 and 1/2, eventually beta<=c log(1/a). If the segment lies a fixed positive physical distance delta from both strip ends, each endpoint distance is at least delta/a up to integer rounding (one may decrease delta by a fixed factor). Since

    log(tanh beta) = log(1-exp(-2 beta))-log(1+exp(-2 beta))
                    <= -2 exp(-2 beta),

each factor in (1) is at most exp[-2 delta a^(-(1-2c))] with a possibly decreased delta. This beats every fixed power of a, even when M grows polynomially in 1/a. The strip can have length proportional to 1/a on a fixed physical volume admitting the geometry. The bound also applies to a polynomial number of such individual comparisons by a triangle inequality if each has its own stated clearance and norm budget. It does not assert conditional independence of multiple strips or a width-uniform bound on a physical three-dimensional collar. In general any slope below 1/2 suffices for this particular one-link-wide strip; a worst-case bound for a wider strip would pay the cross-sectional number of coupling bonds.

## 4. Same-period signed-source comparison with no coincident source variance

Take the entire selected strip, endpoints, all side data S, and the tested probe in one open geometric reflection half of the original compatible periodic Wilson lattice. Let F be the complete real gauge-invariant signed source with its actual physical normalization in the opposite open half. Use the genuine fixed-separation reflected budget

    C_F = E_full[F theta F] >= 0,

with F centered in the original law if a connected response is wanted. No uniform coincident F norm is required. Let

    g(S,u,v)=E[G | S,U_0=u,U_(L+1)=v],
    g_*(S)=E_full[G | S].

The latter is the actual original-law conditional expectation, not an independently chosen endpoint reference law. By (1) and averaging over the actual endpoint conditional distribution given S,

    ||g-g_*||_infty <= 2M[tau^l+tau^(L+1-r)].

Both functions are gauge invariant when G is, with all specified exterior variables transformed on their actual links; they depend only on the opposite half. They are well-defined as measurable conditional observables in the original positive law. Because the entire support of F is outside the selected strip, the Markov conditional density gives E_full[FG]=E_full[F g]. Reflection-positive Cauchy–Schwarz on the unchanged law, followed by ordinary Cauchy–Schwarz for the bounded opposite-half error, now proves

    |E_full[FG]-E_full[F g_*]|
        <= 2 M sqrt(C_F) [tau^l+tau^(L+1-r)].                  (2)

For centered F these are the actual connected responses. The constant and normalization are unchanged; no probability approximation to the original Wilson action occurs. In particular for qualified bounded ordered reflected source budgets and polynomially bounded probe amplitudes, (2) pays every mesh power for strips with fixed positive physical clearance and the pinned defining SU(2) clock. This establishes a genuine conditional exterior reduction across O(1/a) interacting adjacent selected links, rather than multiplying the earlier random one-link detour gains. It is restricted to an observable with the stipulated strip dependencies; it does not show the whole stress packet has that geometry.

Crucially the result bounds the difference from the retained-side response E_full[F g_*(S)], not that retained response itself. The side field sigma-algebra contains all local neighbors along the strip, including at the observation point. No genuine spatial separation of F from the source-sensitive part of these fields follows by removing just the strip endpoints. This is precisely the surviving coherent channel. An attempt to repeat the argument after marginalizing one strip would have to control the changed effective action rather than reuse the original nearest-neighbor conditional density.

## 5. A genuine prescribed Wilson exterior defeats a side-field extension

The restriction to endpoint changes is essential even in the actual compact conditional geometry. Use an open strip as above with all connectors identity and both retained endpoint links identity. For each of the two transverse directions other than mu,nu, set the neighboring mu-oriented parallel lines on the two sides of the selected strip to the same constant sign sigma I, sigma=+1 or -1. Keep the other exterior links identity, with distinct nonwrapping lines. The four side targets for every selected link are exactly sigma I. These are admissible prescribed original Wilson exteriors; no statement about their spontaneous probability is made.

At a central link choose a reference transport t with the same endpoints as U_i, using a path that goes two steps into one unused transverse direction, travels one mu-link at offset two, then returns two steps. Keep that path fixed identity in both exteriors (the offset-one mu-lines may carry the sign but are not used by this path). Then G=Re tr(U_i t^(-1))/2 is a genuine contractible closed-loop trace and equals Re U_i in these exterior coordinates. It does not involve the retained strip endpoints. Conditional on every other selected link, the actual field of U_i is

    S_local = 4 sigma I + U_(i-1)+U_(i+1).

Its projection in the sigma I direction is at least 2, and 2<=|S_local|<=6. The exact single-link conditional mean has scalar projection at least r_1(2 beta)/3 in that direction, where r_1(b)=I_2(b)/I_1(b) is increasing (its derivative is the radial variance). Averaging over all other selected links preserves the inequality. Therefore the two conditional probe means at these different side exteriors, with IDENTICAL endpoints, differ by at least (2/3) r_1(2 beta), tending to 2/3 as a lower bound when beta tends to infinity. This calculation keeps the full conditional Wilson law, including nearest-neighbor couplings. It excludes a uniform assertion that endpoint screening also eliminates arbitrary side-field influence. It does not prove that either exterior is typical, that actual source-weighted side variation is large, or that the physical stress covariance survives at large separation.

## 6. Executed reproducibility checks

The following Python 3 fixture was executed with NumPy available (OPENBLAS_NUM_THREADS=1); rational computations use Python fractions. The Q8 subgroup comparator is an exact finite-state quaternion pair-kernel fixture, not numerical SU(2) integration or proof of sharpness of tanh(beta) on the continuous sphere. The explicit lattice-face enumeration checks the actual strip incidence. The continuous SU(2) bound and prescribed-exterior result are proved above. Script:

```python
from fractions import Fraction as Q
from itertools import product
from math import log, exp, pi
from collections import Counter
import numpy as np

states=[tuple(s*int(i==j) for i in range(4)) for j in range(4) for s in (1,-1)]
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def mul(a,b):
 x,y,z,w=a; A,B,C,D=b
 return (x*A-y*B-z*C-w*D,x*B+y*A+z*D-w*C,x*C-y*D+z*A+w*B,x*D+y*C-z*B+w*A)
def norm(x):return [t/sum(x) for t in x]
def tv(a,b):return sum(abs(x-y) for x,y in zip(a,b))/2
def advance(p,K):return [sum(p[i]*K[i][j] for i in range(len(p))) for j in range(len(p))]
count=Counter()
for base,L,seed in product([2,3,5],[2,4,7],range(8)):
 n=len(states); q=Q(base); tau=(q*q-1)/(q*q+1)
 B=[]
 for k in range(L+1):
  u=states[(seed+3*k)%n];v=states[(2*seed+5*k+1)%n]
  B.append([[q**dot(x,mul(mul(u,y),v)) for y in states] for x in states])
 h=[[q**(((seed+2*k)%5-2)*dot(states[(seed+k)%n],x)) for x in states] for k in range(1,L+1)]
 def transitions(right):
  future=[B[L][i][right] for i in range(n)]
  out=[]
  for k in reversed(range(L)):
   a=[h[k][i]*future[i] for i in range(n)]
   rows=[norm([B[k][i][j]*a[j] for j in range(n)]) for i in range(n)]
   for i,j in product(range(n),repeat=2):
    assert tv(rows[i],rows[j])<=tau
    count['exact transition contraction']+=1
   out.append(rows)
   future=[sum(B[k][i][j]*a[j] for j in range(n)) for i in range(n)]
  return out[::-1]
 def marg(left,right):
  p=[Q(int(i==left)) for i in range(n)];out=[]
  for T in transitions(right):p=advance(p,T);out.append(p)
  return out
 a,b,c,d=seed%n,(seed+3)%n,(2*seed+1)%n,(seed+5)%n
 p=marg(a,c);pL=marg(b,c);pR=marg(a,d);pLR=marg(b,d)
 for k in range(L):
  assert tv(p[k],pL[k])<=tau**(k+1)
  assert tv(p[k],pR[k])<=tau**(L-k)
  assert tv(p[k],pLR[k])<=tau**(k+1)+tau**(L-k)
  count['exact endpoint bounds']+=3
 if L==2:
  w=[]
  for x,y in product(range(n),repeat=2):
   w.append(B[0][a][x]*h[0][x]*B[1][x][y]*h[1][y]*B[2][y][c])
  W=sum(w)
  assert p[0]==[sum(w[i*n+j] for j in range(n))/W for i in range(n)]
  assert p[1]==[sum(w[i*n+j] for i in range(n))/W for j in range(n)]
  count['exact independent enumeration']+=2
for base,l in product([2,3,5,10],range(1,10)):
 q=Q(base);T=[norm([q,1/q]),norm([1/q,q])];p=[Q(1),Q(0)];r=[Q(0),Q(1)]
 for _ in range(l):p=advance(p,T);r=advance(r,T)
 assert tv(p,r)==((q*q-1)/(q*q+1))**l
 count['two-state sharpness']+=1
for n,length,mu,nu in product([5,6,8],[1,2,3],range(4),range(4)):
 if mu==nu or length+2>=n:continue
 def sh(x,d):return tuple((v+(i==d))%n for i,v in enumerate(x))
 sites=list(product(range(n),repeat=4))
 active={(tuple(j if i==nu else 0 for i in range(4)),mu):j for j in range(1,length+1)}
 endpoint={(tuple(j if i==nu else 0 for i in range(4)),mu):j for j in (0,length+1)}
 pair_counts=Counter();single_counts=Counter();end_counts=Counter()
 for x in sites:
  for i in range(4):
   for j in range(i+1,4):
    face=[(x,i),(sh(x,i),j),(sh(x,j),i),(x,j)]
    hits=[active[e] for e in face if e in active];ends=[endpoint[e] for e in face if e in endpoint]
    assert len(hits)<=2
    if len(hits)==2:
     a,b=sorted(hits);assert b==a+1 and not ends;pair_counts[a,b]+=1
    elif len(hits)==1:
     if ends:
      assert len(ends)==1 and abs(hits[0]-ends[0])==1
      end_counts[hits[0],ends[0]]+=1
     else:single_counts[hits[0]]+=1
 assert all(pair_counts[j,j+1]==1 for j in range(1,length))
 assert all(single_counts[j]==4 for j in range(1,length+1))
 assert end_counts[1,0]==end_counts[length,length+1]==1
 count['exact strip geometry']+=1
for base,L in product([2,3,5,10],[3,7,11]):
 q=Q(base);K=[[q**dot(x,y) for y in states] for x in states]
 def mid(sign):
  h=[q**(4*sign*x[0]) for x in states]
  a=[K[0][i]*h[i] for i in range(8)];b=[K[i][0] for i in range(8)]
  k=(L-1)//2
  for _ in range(k):a=[h[i]*sum(a[j]*K[j][i] for j in range(8)) for i in range(8)]
  for _ in range(L-1-k):b=[sum(K[i][j]*h[j]*b[j] for j in range(8)) for i in range(8)]
  p=norm([x*y for x,y in zip(a,b)])
  return sum(x*s[0] for x,s in zip(p,states))
 assert mid(1)>0 and mid(-1)<0
 count['side-field countermodel']+=1
for k,v in count.items():print(k,v)
print('total exact checks',sum(count.values()))
slope=11/(3*pi*pi)
print('native slope:',format(slope,'.12g'),'margin 1-2 slope:',format(1-2*slope,'.12g'))
for a in [1e-2,1e-4,1e-6,1e-8,1e-12]:
 beta=slope*log(1/a);d=round(1/a);t=exp(-2*beta)
 logtau=np.log1p(-t)-np.log1p(t)
 print('a',a,'beta',format(beta,'.8g'),'log endpoint factor',format(d*logtau,'.8g'))
```

Execution output:

    exact transition contraction 79872
    exact endpoint bounds 936
    exact independent enumeration 48
    two-state sharpness 36
    exact strip geometry 96
    side-field countermodel 12
    total exact checks 81000
    native slope: 0.371511006689 margin 1-2 slope: 0.256977986623
    a 0.01 beta 1.7108714 log endpoint factor -6.5334175
    a 0.0001 beta 3.4217428 log endpoint factor -21.327606
    a 1e-06 beta 5.1326142 log endpoint factor -69.646279
    a 1e-08 beta 6.8434856 log endpoint factor -227.43321
    a 1e-12 beta 10.265228 log endpoint factor -2425.3021

Counts are assertions executed, including repeated transition checks across different endpoint evaluations; not independent statistical samples. The final five floating-point scale examples use the idealized exact logarithmic slope for illustration, not measured native coupling values. No simulation of the full Wilson lattice was performed.

## Disposition

An actual connected Wilson strip admits a uniform conditional endpoint comparison over a positive physical length, with superpolynomial mesh decay on the specified pinned SU(2) clock and an original-law reflected-source error bound. This bypasses independent-gain multiplication for that geometry. The actual retained side-field response is not estimated, and a prescribed-exterior Wilson control excludes claiming uniform side-field forgetting. The main next test is whether source-weighted control of those side fields, or a geometry controlling many transverse channels jointly, can pay the full connected block response without assuming the needed physical mixing. Do not extrapolate this single-strip estimate to a full physical collar or to D1. Neither the missing inverse spectral moment, the complete continuum construction, nor the Yang–Mills mass gap is proved here. Additive evidence pending independent internal review; preserve Calvin's existing authoritative receipt and register, the frozen manuscript, approved production, scheduler, and main. No Phase 15, publication, outreach, or priority certification.
