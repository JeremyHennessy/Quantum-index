# Full-strength Wilson temporal score innovations: a thermal-scale square budget

December 4, 2026 UTC. Track A / C,D1. Base `6c94d9dabb30a2e20a9346fd3b846b47f1ea1b30`. This follows the [deleted-seam thermal-clock estimate](2026-12-04-wilson-seam-thermal-clock-square.md) but retains ALL original magnetic faces at the point of comparison. It specializes the [two-copy swap-bond path estimate](2026-12-04-wilson-growing-forest-swap-bond-screening.md), whose sparse-path scope was independently audited in the [dense-path obstruction](2026-12-04-compact-swap-dense-path-obstruction.md), to a periodic time cycle. It connects to the [source-projected root comparison](2026-12-04-source-projected-seam-root-stability.md) by isolating a conditionally centered score cost. It does not pay the coherent retained mean or the full activation interval. Classical inputs are the two-copy exchange construction, conditional covariance, Hölder and the law of total variance. No novelty claim or independent referee for this additive note.

## 1. Exact fully interacting temporal geometry

Use the original homogeneous periodic four-dimensional compact SU(2) Wilson measure with probability Haar, isotropic beta>=1, nonaliasing side lengths and N>=3 time slices, on the compatible pages of the [marked-action moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times), with bounded log(2+beta)/N. All constants below are conditional on that theorem's page hypotheses.

Select one spatial link position (with fixed direction mu) at every time. Denote the resulting periodic trajectory by X_t, t in Z/N. It can be a crossing-link trajectory of a spatial interface, but the full original spatial crossing plaquettes remain active. Condition on the entire exterior E, meaning all other original links. Exactly one temporal plaquette couples X_t and X_(t+1), with its other two links retained; four spatial plaquettes incident on X_t give one-body fields. For fixed exterior the genuine conditional density is

    p(X|E) proportional to
      prod_t exp[beta X_t dot S_t]
      prod_t exp[beta X_t dot O_t X_(t+1)],

where S_t is the sum of four oriented unit spatial staple targets, O_t is a quaternion isometry given by the two temporal connectors, and X_N=X_0. This follows directly from the actual plaquette geometry; no global time gauge, deletion of the wrap term, or independent-time assumption enters.

At each time choose one actual incident spatial face as reference, with oriented target A_t determined by E. Its price is 1-X_t dot A_t. These faces are distinct for distinct t, including the periodic join. For arbitrary chosen incident spatial face p_t, let W_t=Re tr(U_(p_t))/2 and H_t=beta(1-W_t). Both are one-site functions of X_t and E. The reference face and the observed face need not be the same. A real linear combination of incident faces at time t can be handled by summation with absolute weight envelopes.

We also allow a finite family of complete temporal trajectories with the same spatial orientation, selected so no spatial plaquette contains links from two of them (for example transverse separation by at least two in a nonaliasing torus). All temporal connectors are unselected. Conditional on the true complement of this family, the conditional law is exactly a product of the individual interacting time cycles. This is not an independence claim about their ambient exterior fields or about adjacent trajectories.

## 2. Original-law conditional temporal covariance with a thermal prefactor

Fix E and draw two independent copies X,Y from its true conditional law. After averaging over E, each full replica, formed by adjoining the retained links, has the original Wilson law. Their shared exterior may be arbitrarily correlated.

For each time bond e=(t,t+1), set

    Delta_e=(X_t-Y_t) dot O_t (X_(t+1)-Y_(t+1)),
    J_e=beta Delta_e/2.

Given the ordered pair, activate each bond independently with probability (1-exp(-2 J_e)) for J_e>0, zero otherwise. The proof of the exchange identity is the exact expansion

    exp(beta E_same)
      = exp(beta min(E_same,E_cross))
         [1+(exp(beta |Delta_e|)-1) 1_(Delta_e>0)],

where E_same and E_cross are the same-copy and crossed pair energies. One-body factors are invariant under local exchange. A simultaneous swap on any active connected component preserves the augmented two-copy density: every open edge has both endpoints swapped or neither, and the closed-edge minimum is invariant. In particular when times t,s are not connected, swapping the component of t reverses the difference of any one-site observable at t and leaves the difference at s unchanged. For t!=s, with L_{t,s} their connection event, the exact conditional identity is

    Cov(H_t,H_s|E)
      = (1/2) E[(H_t(X)-H_t(Y))(H_s(X)-H_s(Y)) 1_(L_{t,s}) | E].

For t=s take L_{t,t} to be the whole event; this is then the ordinary two-copy variance identity. The product in the formula is signed; no pointwise positivity or positive correlation inequality is assumed. With several selected independent conditional cycles, this proof applies within any one cycle conditioned on the same common exterior.

For a deterministic simple arc of length ell>=1, let T_v=beta[(1-X_v dot A_v)+(1-Y_v dot A_v)] at its vertices. Then

    |J_e| <= (beta/4)(|X_t-Y_t|²+|X_(t+1)-Y_(t+1)|²)
           <= T_t+T_(t+1).

Each vertex occurs at most twice, hence the sum of |J_e| on the arc is at most 2 sum T_v. By Cauchy–Schwarz under the genuine coupled replica law, the actual marked-action moment at any sufficiently small fixed tilt u gives

    E exp(u sum_arc |J_e|)
      <= [E exp(4u beta sum_arcvertices h_p(X))]^(1/2)
         [E exp(4u beta sum_arcvertices h_p(Y))]^(1/2)
      <= exp(C_0(ell+1)).

The individual reference faces are distinct original spatial faces. This argument is valid for an arc traversing the closing temporal join as well. It does not replace the exterior law or assume independent action marks.

Choose K fixed so uK/2 >= 2C_0+1. The event of at least half the arc edges having |J_e|>K has original replica probability at most exp(-ell). Otherwise the conditional independence of the bond choices gives probability at most (1-exp(-2K))^(ell/2) that the arc is all active. Consequently

    Pr(arc active) <= 2 exp(-c ell),
    c=min(1, exp(-2K)/2)>0.

The constant is independent of beta, N and surrounding volume on the admitted pages. It may be extremely small. A time cycle has precisely two simple arcs between distinct times. A connection requires one of these arcs active, so with d_N(t,s)=min(|t-s|,N-|t-s|),

    Pr(L_{t,s}) <= min(1, 4 exp(-c d_N(t,s))).

Here the arc argument pays both genuine temporal routes, not just a nonwrapping approximation. It does not solve the exponential path-entropy problem in a dense multidimensional block.

For every fixed 1<=p<infinity, the original marked-action moment pays ||H_t||_(4p)<=C_p uniformly (a single marked spatial face). Each individual replica has exactly the original marginal. Conditional Jensen and Hölder, with exponents 4,4,2, therefore give

    ||Cov(H_t,H_s|E)||_p
       <= (1/2)||H_t(X)-H_t(Y)||_(4p)
                ||H_s(X)-H_s(Y)||_(4p)
                Pr(L_{t,s})^(1/(2p))
       <= C_p exp(-c d_N(t,s)/(2p)).

For equal times use the ordinary variance identity and the same fixed moments. Since W=1-H/beta, this proves

    ||Cov(W_t,W_s|E)||_p <= C_p beta^(-2) exp(-c_p d_N(t,s)),
    c_p=c/(2p)>0.                                      (1)

The same bound holds for any pair of single incident spatial face marks at their respective times, including different choices of face. This is an L^p estimate in the ACTUAL exterior distribution. It is not a pointwise bound for every prescribed exterior, nor an assertion of ambient time mixing. The use of the true scaled action moments is what obtains beta^(-2) rather than the raw O(1) amplitude. No bound on the coincident variance of the native stress source is assumed.

## 3. Full-strength conditional clock-square estimate

Let V be a deterministic weighted sum of unscaled real plaquette traces on spatial faces incident to the selected trajectories, with no selected face counted twice. Aggregate coefficients of any repeated face first. For one trajectory i at time t put

    w_(i,t)=sum_(incident selected marks p at i,t) |c_p|.

Each mark depends on a single selected link at that time and on the exterior. Cross-trajectory conditional covariances vanish exactly by the genuine conditional product. By Minkowski, (1), and the summability of the exponential kernel on the time cycle,

    || Var(V|E) ||_p
       <= (C_p/beta²) sum_i sum_(t,s) w_(i,t) w_(i,s)
                                             exp(-c_p d_N(t,s))
       <= (C'_p/beta²) sum_(i,t) w_(i,t)².                (2)

Indeed 2 w_t w_s<=w_t²+w_s² and the cyclic row sum of the kernel is at most 1+2/(exp(c_p)-1). The right side does not pay the total number of ordered time pairs or trajectory pairs. In particular for one marked crossing face per selected trajectory per time with a constant coefficient w_i, the bound is C_p N sum_i w_i²/beta². If the perturbation is parameterized as beta times the unscaled trace sum, multiply (2) by beta². The result concerns the original full-strength conditional score innovation V-E[V|E], not V's coherent exterior mean.

This is a different comparison from the deleted-seam estimate O(N beta) for the unscaled face score near zero magnetic activation. At the homogeneous filled point, ordinary plaquette defects have their thermal scale by the marked moment, and the current geometry integrates one of the two crossing-link trajectories (or a nonconflicting family), keeping the neighboring trajectory in E. There is no claim of a uniform gain across the entire activation path or of a bound for all spatial faces in an arbitrary dense selection.

## 4. Genuine normalized response and the unresolved coherent term

Take a bounded real observable M measurable in the actual exterior E (at fixed regulator it may be a physically normalized signed product). At the homogeneous full-strength point vary only the marked Wilson coupling by the affine tilt exp(theta V), with the ORIGINAL period and all other action terms. The finite-regulator normalized expectation f(theta)=E_theta M has exact derivatives at zero:

    f'(0) = Cov(M,V) = Cov(M,m_E),
    f''(0) = E[(M-E M)(V-E V)²]
           = Cov(M,Var(V|E)) + Cov(M,(m_E-E V)²),

where m_E=E[V|E]. These identities include the partition derivative. They follow by differentiating the actual affine exponential tilt and applying the conditional variance decomposition inside the centered second moment. No sign assertion for either covariance is made.

If instead the perturbation is the conditionally centered mark V-m_E (m_E fixed from the reference law), its first response is identically zero and its second response is exactly Cov(M,Var(V|E)). This latter tilt is NOT the Wilson action variation and cannot be substituted for it.

To use a separated signed-source budget, choose a spatial geometric reflection plane such that every selected trajectory and every link needed by its incident plaquette action and tested marks lies wholly in one reflection half; the full period in the time direction is retained. Require the entire dependency of M in the opposite open half. Although E may contain additional distant links, the conditional variance in (2) is a function only of the incident action/mark dependencies: the exact conditional density in section 1 depends on no other links. Hence reflection positivity at the original homogeneous full-strength point gives

    |Cov(M,Var(V|E))|
       <= sqrt(C_M) || Var(V|E)-E Var(V|E) ||_2
       <= (C/beta²) sqrt(C_M) sum_(i,t) w_(i,t)²,

    C_M=E[(M-E M) reflection(M-E M)] >=0.              (3)

This applies to a single real source or a fixed separated product of sources on that half when its true reflected budget is qualified. It does not presume a cutoff-uniform coincident source variance. A product of the temporal signed packets would require the actual four-source separated reflection geometry and a separately justified C_M. Equation (3) controls one component of the exact normalized seam Hessian at the homogeneous original point, not an interval bound on the full Hessian.

The other term Cov(M,(m_E-E V)²) and the whole first response Cov(M,m_E) remain unpaid. An elementary coherent comparator shows why this distinction is necessary: let B be Bernoulli(p), V=N B and M=B. The conditional innovation variance given B is zero; nevertheless f'(0)=N p(1-p) and f''(0)=N² p(1-p)(1-2p). For p=1/4 the second response is 3N²/32. This is not a Wilson realization; it disproves the generic inference that a small conditional innovation implies a small full normalized seam response. The comparison also does not identify m_E with a scalar background, or permit dropping it in the source-projected root budgets.

Even the paid term for all N times may grow as N/beta² at fixed physical period. The estimate improves the conditional fluctuation scale, but does not show that the complete physically normalized response is small. No conclusion about the absolute Bohr spectrum, the required inverse moment or a mass gap follows.

## 5. Executed reproducibility fixture

Python 3 standard library exact rational arithmetic. The finite-state cycle checks include rotated couplings, nonconstant fields, an explicit bond-mask enumeration and independent computation of the covariance. They are not SU(2) integration or simulations of the full Wilson law. The continuous proof of (1) uses the actual original-law marked-action theorem above, not these finite-state observations. The affine-tilt test differentiates raw finite sums before comparing with the conditional variance formula. Geometry checks enumerate original four-dimensional plaquettes including the time wrap.

```python
from fractions import Fraction as Q
from itertools import product,combinations
from collections import Counter
from math import prod

U=[(1,0,0,0),(-1,0,0,0),(0,1,0,0),(0,-1,0,0)]
def dot(x,y): return sum(a*b for a,b in zip(x,y))
def sub(x,y): return tuple(a-b for a,b in zip(x,y))
def rot(x,k):
    for _ in range(k%4): x=(-x[1],x[0],x[2],x[3])
    return x

def conn(n,bits,i,j):
    seen={i}
    while True:
        new=seen|{(v+1)%n for v in seen if bits>>v&1}|{(v-1)%n for v in seen if bits>>((v-1)%n)&1}
        if new==seen:return j in new
        seen=new

def calc(n,states,seed,base,tests):
    q=Q(base); k=len(states); configs=list(product(range(k),repeat=n)); counts=Counter()
    fields=[states[(seed+i)%k] for i in range(n)]
    turns=[2*((seed+i)%2) if k==2 else (seed+i)%4 for i in range(n)]
    w=[q**(sum((1+(seed+i)%4)*dot(states[x[i]],fields[i]) for i in range(n))+sum(dot(states[x[i]],rot(states[x[(i+1)%n]],turns[i])) for i in range(n))) for x in configs]
    Z=sum(w); p=[v/Z for v in w]
    G=[[Q(1-dot(states[x[i]],fields[i])) for x in configs] for i in range(n)]
    means=[sum(a*b for a,b in zip(p,g)) for g in G]
    C={(i,j):sum(a*(b-means[i])*(c-means[j]) for a,b,c in zip(p,G[i],G[j])) for i,j in tests}
    R={t:Q(0) for t in tests}; R0={t:Q(0) for t in tests}; probs={t:Q(0) for t in tests}
    for a,x in enumerate(configs):
        for b,y in enumerate(configs):
            m=p[a]*p[b]; bonds=[]
            for i in range(n):
                j=(i+1)%n
                D=dot(sub(states[x[i]],states[y[i]]),rot(sub(states[x[j]],states[y[j]]),turns[i]))
                H=sum(1-dot(states[z[t]],fields[t]) for z in (x,y) for t in (i,j))
                assert abs(D)<=2*H
                counts['edge action bounds']+=1
                bonds.append(1-q**(-D) if D>0 else Q(0))
            for i,j in tests:
                l=list(range(i,j)); r=[e for e in range(n) if e not in l]
                p1=prod(bonds[e] for e in l);p2=prod(bonds[e] for e in r)
                pc=p1+p2-p1*p2
                pe=sum(prod(v if bits>>e&1 else 1-v for e,v in enumerate(bonds)) for bits in range(1<<n) if conn(n,bits,i,j))
                assert pc==pe
                counts['cycle connectivity identities']+=1
                d=(G[i][a]-G[i][b])*(G[j][a]-G[j][b])/2
                R[i,j]+=m*d*pc;R0[i,j]+=m*d*(1-pc);probs[i,j]+=m*pc
    for t in tests:
        assert R[t]==C[t] and R0[t]==0
        assert abs(R[t])<=2*probs[t]
        counts['signed covariance cancellation']+=1
    return counts
counts=Counter()
for n,states in [(3,U),(4,U[:2]),(5,U[:2])]:
    for seed,base in product(range(3),(2,3)):
        counts.update(calc(n,states,seed,base,[(0,1),(0,n//2)] if n>=4 else [(0,1),(1,2)]))

for seed,m in product(range(12),range(1,5)):
    p=[Q(1+((seed+3*i)%7)) for i in range(3)];p=[x/sum(p) for x in p]
    mu=[]; var=[]; Fs=[]; laws=[]
    for i in range(3):
        vs=[]; ms=[]
        for j in range(m):
            q=Q(1+(seed+i+j)%5,7); a=Q(i-j); b=Q(seed%3+j+1)
            ms.append(q*a+(1-q)*b);vs.append(q*(a-ms[-1])**2+(1-q)*(b-ms[-1])**2)
        u=sum(ms);v=sum(vs)
        vals=[]
        for bits in product((0,1),repeat=m):
            vals.append((prod((Q(1+(seed+i+j)%5,7) if bit==0 else 1-Q(1+(seed+i+j)%5,7)) for j,bit in enumerate(bits)),sum((Q(i-j) if bit==0 else Q(seed%3+j+1)) for j,bit in enumerate(bits))))
        assert sum(q*(x-u)**2 for q,x in vals)==v
        mu.append(u);var.append(v);Fs.append(Q(i-1));laws.append(vals)
        counts['independent block conditional variance identities']+=1
    EF=sum(x*y for x,y in zip(p,Fs)); F=[f-EF for f in Fs]
    raw=lambda k: sum(p[i]*q*x**k for i in range(3) for q,x in laws[i])
    fr=lambda k: sum(p[i]*q*F[i]*x**k for i in range(3) for q,x in laws[i])
    mean=raw(1);assert mean==sum(x*y for x,y in zip(p,mu))
    assert fr(0)==0 and fr(1)==sum(x*y*z for x,y,z in zip(p,F,mu))
    d2=fr(2)-2*mean*fr(1)
    innov=sum(x*y*z for x,y,z in zip(p,F,var))
    retained=sum(x*y*(z-mean)**2 for x,y,z in zip(p,F,mu))
    assert d2==innov+retained
    d1c=sum(p[i]*q*F[i]*(x-mu[i]) for i in range(3) for q,x in laws[i])
    d2c=sum(p[i]*q*F[i]*(x-mu[i])**2 for i in range(3) for q,x in laws[i])
    assert d1c==0 and d2c==innov
    counts['normalized centered second response']+=1

for n,T,mu,nu in product((4,5),(3,4,5),range(4),range(4)):
    if mu==nu:continue
    sides=[n]*4;sides[nu]=T
    def sh(x,d):return tuple((v+int(k==d))%sides[k] for k,v in enumerate(x))
    eta=next(i for i in range(4) if i not in (mu,nu))
    selected={(tuple(t if k==nu else r if k==eta else 0 for k in range(4)),mu):(r,t) for r in (0,2) for t in range(T)}
    cnt=Counter(); refs=set()
    for x in product(*(range(v) for v in sides)):
        for i,j in combinations(range(4),2):
            f=[(x,i),(sh(x,i),j),(sh(x,j),i),(x,j)]
            active=[selected[k] for k in f if k in selected]
            if not active:continue
            assert len(active)<=2
            if len(active)==2:
                (r,t),(s,u)=active
                assert r==s and (t-u)%T in (1,T-1) and nu in (i,j)
                cnt['pair',r,t]+=1;cnt['pair',s,u]+=1
            else:
                r,t=active[0];cnt['single',r,t]+=1
                if eta in (i,j) and x[eta]==r and x[nu]==t and x[mu]==0:refs.add((r,t))
    assert len(refs)==2*T
    for r,t in selected.values():assert cnt['pair',r,t]==2 and cnt['single',r,t]==4
    counts['exact Wilson cycle geometry']+=1
for k,v in counts.items(): print(k+':',v)
print('total:',sum(counts.values()))
p=Q(1,4); N=20
ret=N*N*p*(1-p)*(1-2*p)
assert ret==Q(75,2)
print('coherent retained Hessian control:',ret,'; innovation: 0')
```

Observed final execution output:

    edge action bounds: 110592
    cycle connectivity identities: 64512
    signed covariance cancellation: 36
    independent block conditional variance identities: 144
    normalized centered second response: 48
    exact Wilson cycle geometry: 72
    total: 175404
    coherent retained Hessian control: 75/2 ; innovation: 0

175,404 counted exact cases plus one retained-mean countercontrol. Counts include repeated assertions on pairs of configurations and are not independent statistical samples. The initial fixture was strengthened to compare the raw affine-tilt second derivative, rather than only re-centering the exterior variance; the final script passed with the same counted cases. No continuous numerical integration, external review, or independent referee was obtained for this derivation.

## Disposition

Full-strength original-law conditional temporal score covariance now has a summable cyclic lattice-distance bound with a beta^(-2) thermal prefactor, giving an O(N/beta²) square cost for one unscaled magnetic face trajectory and an analogous simultaneous nonconflicting-layer budget. The signed-source Hessian estimate isolates the paid innovation in the genuine affine Wilson response. The first response and coherent squared conditional mean are not controlled. Do not infer full-strength seam stability, or replace the actual activation by the artificial centered tilt. A useful next investigation should address the genuine retained conditional mean/relative rectangle response, rather than refine the centered innovation cost alone. No D1 closure, critical inverse moment, continuum construction or physical gap established. Additive research evidence pending independent review; preserve Calvin's authoritative receipt/register, frozen manuscript, approved application, operating guide, main and existing scheduler. No Phase 15, publication, outreach or priority certification.
