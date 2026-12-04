# Actual Wilson adjoint covariant Laplacian coercivity and massless auxiliary Green-kernel screening

December 4, 2026 UTC. Track A / C. Initial base `0ae2f5dbe67d85828476a2c83557f860a61b7dfe`, reconciled with concurrent head `f78f8c5f3850b0bcfa0fc8b6555c823bd2fdb500`. The concurrent [packed rectangle contact floor](2026-12-04-actual-wilson-packed-rectangle-contact-coercivity.md) is a distinct result: it identifies local fluctuations invisible to the physical separated packet. Here we combine the [actual Wilson joint curvature-frame small-ball theorem](2026-12-04-wilson-connector-frame-joint-small-ball.md) with deterministic covariant transport to control an auxiliary adjoint connection Laplacian in the ORIGINAL compact ensemble. The existing frame result controlled connector fit eigenvalues at a single root; this note uses noncommuting curvature to control an entire covariant gradient form and its inverse kernel. The conclusion is not about the physical transfer Hamiltonian, the interacting stress insertion, or a renormalized adjoint-matter mass. Classical inputs are loop telescoping, the Rayleigh quotient and a positive-operator Neumann series. No novelty or independent-referee claim for this new note.

## 1. Original-law geometry and the exact local frame coercivity

Use a nonaliasing rectangular periodic four-dimensional SU(2) Wilson lattice at beta>=1 and probability Haar, on the compatible original-action pages with log(2+beta)/N bounded as in [the marked-action proof](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). All faces of the full homogeneous action are retained. Let a be the mesh and consider ordered pages with each physical side length and time period bounded above and bounded below by positive constants, so the number of four-dimensional sites is O(a^(-4)), and the lattice diameter is O(a^(-1)). The spatial result can be restricted to a specified time slice of that same measure. Use the original three spatial directions, and the three oriented positive spatial plaquettes based at each vertex x. Write their holonomies in the common base frame as A_(x,j), j=1,2,3. Set

    m_x = min_(|n|=1) sum_j |Im A_(x,j) cross n|^2.

This is the least eigenvalue of the real symmetric matrix sum_j (|Im A_j|² I − Im A_j Im A_j^T). It is gauge invariant. By the independently checked [joint curvature-frame bound](2026-12-04-wilson-connector-frame-joint-small-ball.md), for any k of these packets with pairwise edge-disjoint three-face footprints,

    Pr_W(beta m_(x_i) <= t_i for all i) <= C_B^k prod_i t_i²,
                    0 < t_i <= 1.                         (1)

The hypothesis in that theorem is precisely the three perpendicular faces on a spatial endpoint slice of a time-directed link; the present three spatial faces have this geometry. Their non-root private links are distinct, and packet disjointness is sufficient even if different private links interact through unmarked faces. Equation (1) is an input, not a conclusion inferred from numerical fixtures. It is an ambient Wilson estimate, not an assumed independence of roots.

For a given actual configuration U, define on real three-component site fields v the adjoint covariant quadratic form in either d=3 (one spatial slice) or d=4 (full lattice)

    Q_U(v)=sum_(x,mu=1..d) |v_x − Ad_(U_(x,mu)) v_(x+mu)|²,
    ||v||²=sum_x |v_x|²,
    <v, L_U v>=Q_U(v).

The link is oriented so the rotation transports the neighbor back to x. This uses unit-radius quaternion normalization, dimensionless lattice steps, and counting measure at sites. L_U is real symmetric positive semidefinite, nearest-neighbor range, and 0<=L_U<=4d I, by |v−Ow|²<=2(|v|²+|w|²) and the 2d incidence count. It is a random spatial or spacetime *connection Laplacian*, not the Wilson transfer Hamiltonian.

For a unit quaternion A and imaginary quaternion v, the exact identity

    |v − Ad_A v|² = |v A − A v|² = 4 |Im A cross v|²

follows by multiplying on the right by A and the imaginary quaternion commutator formula. On the other hand, for a closed four-edge plaquette the same left-hand norm is at most four times the sum of the four covariant edge-increment squares on its boundary. Indeed telescope the four increments transported back to x by the intervening unit rotations, then use Cauchy-Schwarz; a reversed edge has the same norm. Therefore

    m_x |v_x|² <= sum_(three base plaquette boundaries) |D_U v|². (2)

Multiplicity in this sum is retained. For any subset G of vertices each positive spatial plaquette occurs at most once as x ranges over G; every spatial edge belongs to at most four spatial plaquettes. Hence, if m_x>=kappa for x in G,

    kappa sum_(x in G)|v_x|² <= 4 Q_U(v).                  (3)

This applies simultaneously to every field, including a field chosen after observing U. There is no smooth-field hypothesis or weak-field expansion.

## 2. Pay all bad longitudinal runs in the actual measure

Fix a deterministic 0<t<=1 small enough that C_B t²<=1/2, and let kappa=t/beta. Call a root good if beta m_x>t. Choose a fixed spatial coordinate direction, and let R be an integer between 1 and its periodic side length minus 2. Every forward run of R consecutive vertices in that direction contains ceil(R/3) roots spaced by three. Their spatial plaquette footprints are disjoint, even if the run crosses the periodic join: each footprint occupies at most the two consecutive coordinate slices at its root and the next coordinate. The bound on R keeps the end-to-start separation across the complementary arc at least three. By (1),

    Pr_W(a given R-run is entirely bad)
      <= (C_B t²)^(ceil(R/3)) <= exp[-c R],
    c=(log 2)/3.

Let Good_R be the event that EVERY vertex of the full four-dimensional lattice has a good root within its forward R-run (the root itself is included). The union bound costs only the number V4 of original vertices,

    Pr_W(Good_R^c) <= V4 exp(-c R).                       (4)

No counting of arbitrary branched paths or modified probability measure is required. This event also implies the corresponding assertion in every spatial time slice.

On Good_R, assign each x the nearest forward good root g(x), with distance j_x in [0,R-1]. A covariant telescoping along this straight path gives

    |v_x|² <= 2|v_(g(x))|²
                  + 2 j_x sum_(e along its path)|D_U v(e)|².

A good root has at most R preimages, and each directed longitudinal edge lies on at most R of the assigned paths, each of length at most R. These statements hold on the periodic row as well, since R is shorter than its period. Summation over any complete slice or the entire four-dimensional lattice gives

    ||v||² <= 2R sum_(x good)|v_x|² + 2R² Q_U(v)
            <= (8 beta R/t + 2R²) Q_U(v).                 (5)

In particular the entire operator has the configurationwise lower bound

    L_U >= gamma_R I,   gamma_R=(8 beta R/t + 2R²)^(-1)    (6)

on Good_R. For any prescribed mesh exponent P, choose R=ceil(C_P log(1/a)) with c C_P>P+4 (increase the constant to absorb fixed page-volume factors). Eventually R fits inside the original torus, and the exceptional probability in (4) is O(a^P). If beta<=C_beta log(1/a), then gamma_R>=c_P/log²(1/a) there. No estimate of the actual Hamiltonian's low spectrum follows from (6). Multiplying L_U by a^(-2) would change its units to a bare inverse-length-squared operator, not to the physical transfer energy; no renormalization of this auxiliary operator is analyzed.

## 3. Pay the inverse even on the exceptional set

To avoid hiding a tiny artificial regulator in the Green function, fix p>=1 and take k>p pairwise disjoint deterministic reference packets in the relevant domain (one spatial slice or the full lattice). For each fixed k these exist on all sufficiently fine pages; for the slice choose sufficiently many spatial roots separated by three. Let m_* be the maximum of their frame minima. Equation (1) gives

    Pr(beta m_* <= s) <= min(1,(C_B)^k s^(2k)),  0<s<=1.

It follows by the positive tail integral for negative moments that

    E[(beta m_*)^(-2p)] <= 1 + 2p (C_B)^k/(2k−2p) < infinity. (7)

In particular m_*>0 almost surely. Select a maximizing root g; this choice may depend on U since the next comparison is deterministic. Let V denote the number of vertices of the domain, and D its lattice graph diameter. Equation (2) at g gives m_* |v_g|²<=4 Q_U(v) (the deliberately loose factor four also follows by applying (3) to this singleton). From every x use any path of length at most D to g. Telescoping as before but with the crude V-path count yields

    ||v||² <= (8V/m_* + 2VD) Q_U(v).

Thus L_U is invertible almost surely, and

    || L_U^(-1) ||_(L^(2p)(W; operator norm))
       <= C_(p,B) V (beta + D).                          (8)

No assumption about independence of the frame maxima or Gaussian typicality enters this inverse estimate. The number of packets k is fixed after p, not grown with volume to claim uniform high moments at a fixed small regulator. Equation (8) is deliberately polynomially crude; it supplies integrability on the bad event. On the fixed physical pages above V<=C a^(-4), D<=C/a, beta<=C_beta log(1/a), so the right-hand side is O(a^(-5)) uniformly for a specified spatial slice as well. The moment for a specified slice is not claimed to be the same as the moment of a maximum over all slices.

Combining (8), Holder and (4) gives

    || ||L_U^(-1)||op 1_(Good_R^c) ||_(L^p(W))
       <= C_p V(beta+D) [V4 exp(-cR)]^(1/(2p)).           (9)

Choose R with a sufficiently large constant times log(1/a) so that this error is O(a^q) for any prescribed q>0, e.g. c R>= [4+2p(q+5)+1] log(1/a). The same choice simultaneously gives (6). In particular the full original-law L^p operator-norm budget of L_U^(-1) is O(log²(1/a)), for each fixed p, on the admitted logarithmic-clock pages. This is stronger than requiring a regulator mu to exceed a mesh power, and does not rely on an unproved probability bound for the physical Hamiltonian.

## 4. Original-law auxiliary adjoint Green kernel

For mu>=0, define G_mu=(L_U+mu I)^(-1), with an arbitrary measurable value on the probability-zero noninvertible set when mu=0. On Good_R put M=4d and P=I−L_U/M. Its operator spectrum lies in [0,1−gamma_R/M], and it has range at most one lattice edge. The convergent exact Neumann series

    G_mu=(M+mu)^(-1) sum_(k>=0) [M/(M+mu)]^k P^k

has no (x,y) block for k<ell, where ell is their shortest graph distance. Taking block operator norms gives

    ||G_mu(x,y)||op
      <= (gamma_R+mu)^(-1) [(M−gamma_R)/(M+mu)]^ell
      <= gamma_R^(-1) exp(-gamma_R ell/M).                (10)

On the exceptional set, every block norm is at most ||L_U^(-1)||op, uniformly even as mu decreases to zero. From (9)-(10), for any fixed p>=1 and q>0,

    sup_(mu>=0) || ||G_mu(x,y)||op ||_(L^p(W))
        <= gamma_R^(-1) exp(-gamma_R ell/M) + O(a^q).       (11)

The same envelope also bounds the L^p norm of the pointwise supremum over mu (measurability follows by continuity on the almost-sure positive-definite event). This is valid for both the one-slice operator and the entire four-dimensional operator. For ell>=delta/a with delta>0 fixed, the first term is O(log²(1/a) exp[-c_delta/(a log²(1/a))]), smaller than every fixed power of a. Since q was arbitrary and all constants may depend on p,q and the fixed physical-page bounds, (11) yields arbitrary prescribed mesh-power screening of the **bare auxiliary adjoint** inverse kernel at fixed positive physical separation in the original Wilson ensemble. It is an estimate of a function of the whole gauge configuration, not an approximation in which its ambient law is replaced by a product. It does not say that a physically renormalized gluon propagator or the native stress covariance is this inverse kernel.

For a genuine separated-source use, restrict to the single-spatial-slice operator at a time in an open temporal reflection half. Under a gauge transformation G_mu(x,y) transforms by the independent orthogonal rotations at x,y, so its norm J is a gauge-invariant real function of links in that half. If F is a real centered gauge-invariant signed packet in the opposite open temporal half with the actual qualified reflected budget C_F=E_W[F theta F], reflection positivity and ordinary Cauchy-Schwarz give

    |E_W[F J]| <= sqrt(C_F) ||J||_2.

Consequently the original signed pairing with this particular separated color-transport probe has an arbitrary mesh-power bound whenever C_F is polynomially bounded on the specified pages, by choosing q accordingly. One can apply the same ordinary Holder comparison with an independently justified coincident source norm. Do not apply temporal reflection Cauchy-Schwarz to the full four-dimensional inverse kernel as if it were supported in only one reflection half. This source application requires no assertion that the true native scalar has a decomposition in such Green kernels. That decomposition, or a direct interacting neutral bound, remains missing.

## 5. Mandatory neutral-sector and flat controls

For a commuting prescribed U with all links in a common Cartan subgroup, every adjoint rotation fixes its common axis; a constant field along that axis lies in the kernel. All curvature frames then have m_x=0. This confirms the role of the noncommuting typical-field estimate, not an unconditional deterministic gap for arbitrary U. The adjoint representation of an Abelian group acts trivially, so the analogous operator has the ordinary constant zero mode; this is not a claim about the Maxwell curvature's physical spectrum.

More importantly, even for an arbitrary rough genuinely non-Abelian U, replace the adjoint rotations by their tensor squares on R³ tensor R³. The singlet vector Omega=(sum_i e_i tensor e_i)/sqrt(3) is fixed by every O tensor O because O is orthogonal. The constant site field with value Omega has identically zero covariant gradient. The same holds for an ordinary scalar representation. Thus the color-frame coercivity argument cannot simply be repeated on the whole neutral tensor space: there is an EXACT invariant direction unaffected by local adjoint rotation, not a rare bad frame. This neutral auxiliary zero mode is not asserted to be a zero-energy state of the physical Wilson transfer. In particular the full gauge-invariant stress and broad neutral dynamics may not be controlled by (11). The remaining physical question is whether the native scalar couples only to genuinely suppressed connected channels or whether a separate interacting mechanism pays the surviving scalar sector.

## 6. Executed consistency fixture

Executed Python 3.13.5, NumPy 2.3.5 and SciPy 1.17.0 in the working container. The following exact-integer and sparse numerical fixture uses rational quaternion fields on finite three-dimensional periodic lattices, including deliberately flat longitudinal subregions. These are prescribed deterministic test configurations generated from a fixed random seed; they are NOT samples from the original Wilson probability law. The exact Sylvester test certifies the good-site threshold in these fixtures. The sparse eigenvalue and inverse-kernel checks are floating-point comparisons, not interval eigenvalue certificates. Equations (1)-(11) are analytic and do not use their numerical values. The fallback probability argument uses the existing joint frame theorem, not a fit to these test data.

```python
from itertools import product,combinations
from collections import Counter
from fractions import Fraction as Q
from math import ceil
import numpy as np
from scipy.sparse import coo_matrix,eye
from scipy.sparse.linalg import eigsh,splu
import scipy,sys
rng=np.random.default_rng(20261204)
c=Counter()
def mul(a,b):
    w,x,y,z=map(int,a);W,X,Y,Z=map(int,b)
    return (w*W-x*X-y*Y-z*Z,w*X+x*W+y*Z-z*Y,w*Y-x*Z+y*W+z*X,w*Z+x*Y-y*X+z*W)
def conj(a):return (a[0],-a[1],-a[2],-a[3])
def norm(a):return sum(int(x)**2 for x in a)
def adjnum(q):
    return np.array([mul(mul(q,(0,)+tuple(int(i==j) for i in range(3))),conj(q))[1:] for j in range(3)],dtype=np.int64).T
U=[]
for i,j in product(range(4),repeat=2):
    if i==j:continue
    for s,t in product((-1,1),repeat=2):
        q=[0]*4;q[i]=3*s;q[j]=4*t;U.append(tuple(q))
U+=[tuple(5*s*int(i==j) for i in range(4)) for j in range(4) for s in (-1,1)]
for q in U:
    R=adjnum(q);assert norm(q)==25 and np.array_equal(R@R.T,625*np.eye(3,dtype=np.int64));c['exact adjoint/singlet identities']+=1

def sh(x,d,n,step=1):return tuple((v+step*(i==d))%n for i,v in enumerate(x))
def face(x,i,j,n):return [(x,i,1),(sh(x,i,n),j,1),(sh(x,j,n),i,-1),(x,j,-1)]
def packet(x,n):return {(y,e) for i,j in combinations(range(3),2) for y,e,_ in face(x,i,j,n)}
for n in range(5,13):
    inc=Counter()
    for x in product(range(n),repeat=3):
        for i,j in combinations(range(3),2):
            for y,e,_ in face(x,i,j,n):inc[y,e]+=1
    assert len(inc)==3*n**3 and set(inc.values())=={4};c['exact face-incidence geometries']+=1
    for R in range(1,n-1):
        for a in range(n):
            roots=[sh((a,0,0),0,n,j) for j in range(0,R,3)]
            sets=[packet(x,n) for x in roots]
            assert len(roots)==ceil(R/3) and len(set().union(*sets))==sum(map(len,sets))
            c['exact disjoint packet runs']+=1

def det3(A):
    a,b,d=map(lambda x:list(map(int,x)),A)
    return a[0]*(b[1]*d[2]-b[2]*d[1])-a[1]*(b[0]*d[2]-b[2]*d[0])+a[2]*(b[0]*d[1]-b[1]*d[0])
def posdef(A):
    return int(A[0,0])>0 and int(A[0,0])*int(A[1,1])-int(A[0,1])*int(A[1,0])>0 and det3(A)>0

for n,seed in product((5,6,8),range(4)):
    X=list(product(range(n),repeat=3));idx={x:i for i,x in enumerate(X)};V=len(X)
    q={(x,d):U[int(rng.integers(len(U)))] for x in X for d in range(3)}
    if seed in (1,3):
        for x in X:
            if x[0]<n//2:
                for d in range(3):q[x,d]=(5,0,0,0)
    rot={e:adjnum(v) for e,v in q.items()};v={x:tuple(map(int,rng.integers(-7,8,3))) for x in X}
    en={}
    for x in X:
        for d in range(3):
            y=sh(x,d,n);diff=25*np.array(v[x])-rot[x,d]@np.array(v[y]);en[x,d]=sum(int(z)**2 for z in diff)
    E=Q(sum(en.values()),625);Nv=sum(norm(w) for w in v.values());frame={};hol_sum=0
    for x in X:
        M=np.zeros((3,3),dtype=np.int64)
        for i,j in combinations(range(3),2):
            edges=face(x,i,j,n);A=(1,0,0,0)
            for y,e,s in edges:A=mul(A,q[y,e] if s==1 else conj(q[y,e]))
            assert norm(A)==625**2
            a=np.array(A[1:]);M+=norm(a)*np.eye(3,dtype=np.int64)-np.outer(a,a)
            w=np.array(v[x]);delta=625**2*w-adjnum(A)@w
            left=Q(norm(delta),625**4)
            cross=np.cross(a,w)
            assert left==Q(4*norm(cross),625**2)
            assert left<=4*sum(Q(en[y,e],625) for y,e,_ in edges)
            hol_sum+=left;c['exact holonomy and loop energy cases']+=1
        frame[x]=M
    assert hol_sum<=16*E;c['exact aggregate incidence bound']+=1
    kappa=Q(1,100)
    good={x for x,M in frame.items() if posdef(100*M-625**2*np.eye(3,dtype=np.int64))}
    for x in good:
        assert Q(int(np.array(v[x])@frame[x]@np.array(v[x])),625**2)>=kappa*norm(v[x]);c['exact good-site quadratic bound']+=1
    assert kappa*sum(norm(v[x]) for x in good)<=4*E
    ds={x:next((j for j in range(n) if sh(x,0,n,j) in good),None) for x in X}
    if any(d is None for d in ds.values()):
        c['ineligible rows (not counted as coercivity checks)']+=1;continue
    R=1+max(ds.values());ends=Counter();uses=Counter()
    for x,d in ds.items():
        g=sh(x,0,n,d);ends[g]+=1
        cost=sum(Q(en[sh(x,0,n,k),0],625) for k in range(d))
        assert norm(v[x])<=2*norm(v[g])+2*d*cost
        for k in range(d):uses[sh(x,0,n,k)]+=d
        c['exact directed transport cases']+=1
    assert max(ends.values())<=R and max(uses.values(),default=0)<=R*R
    assert Nv<=2*R*sum(norm(v[x]) for x in good)+2*R*R*E
    den=8*R/kappa+2*R*R;assert Nv<=den*E;c['exact global coercivity cases']+=1
    rows=[];cols=[];vals=[]
    for x in X:
        i=idx[x]
        for j in range(3):rows.append(3*i+j);cols.append(3*i+j);vals.append(6.)
        for d in range(3):
            y=sh(x,d,n);j=idx[y];B=rot[x,d]/25
            for a,b in product(range(3),repeat=2):
                rows.extend([3*i+a,3*j+b]);cols.extend([3*j+b,3*i+a]);vals.extend([-B[a,b],-B[a,b]])
    L=coo_matrix((vals,(rows,cols)),shape=(3*V,3*V)).tocsr();gamma=float(1/den)
    lam=float(eigsh(L,k=1,which='SA',tol=1e-9,return_eigenvectors=False,v0=np.ones(3*V))[0]);assert lam>=gamma-1e-8;c['numerical eigenvalue checks']+=1
    for mu in (0.,.001,.1):
        sol=splu((L+mu*eye(3*V)).tocsc());rhs=np.zeros((3*V,3));rhs[:3]=np.eye(3);res=sol.solve(rhs)
        for y in X:
            d=sum(min(j,n-j) for j in y);B=res[3*idx[y]:3*idx[y]+3];bound=(1/(gamma+mu))*((12-gamma)/(12+mu))**d
            assert np.linalg.norm(B,2)<=bound+1e-9;c['numerical Green block envelope checks']+=1
    print('n',n,'seed',seed,'good',len(good),'R',R,'gamma',format(gamma,'.8g'),'lambda_min',format(lam,'.8g'),flush=True)
for n in (5,6,8):
    Uflat=(5,0,0,0);assert np.array_equal(adjnum(Uflat),25*np.eye(3,dtype=np.int64))
    for v in ((1,0,0),(0,2,0),(1,-2,3)):
        assert norm(25*np.array(v)-adjnum(Uflat)@np.array(v))==0;c['exact flat kernel controls']+=1
print('python',sys.version.split()[0],'numpy',np.__version__,'scipy',scipy.__version__)
for k,v in c.items():print(k+':',v)
print('exact total',sum(v for k,v in c.items() if k.startswith('exact')),'numerical total',sum(v for k,v in c.items() if k.startswith('numerical')))
```

Actual output (OPENBLAS_NUM_THREADS=1):

    n 5 seed 0 good 124 R 2 gamma 0.00062189055 lambda_min 1.5777486
    n 5 seed 1 good 94 R 3 gamma 0.00041356493 lambda_min 0.73340412
    n 5 seed 2 good 125 R 1 gamma 0.0012468828 lambda_min 1.6302799
    n 5 seed 3 good 98 R 3 gamma 0.00041356493 lambda_min 0.73893308
    n 6 seed 0 good 215 R 2 gamma 0.00062189055 lambda_min 1.5478213
    n 6 seed 1 good 136 R 4 gamma 0.00030940594 lambda_min 0.44612364
    n 6 seed 2 good 216 R 1 gamma 0.0012468828 lambda_min 1.5132724
    n 6 seed 3 good 136 R 4 gamma 0.00030940594 lambda_min 0.46189612
    n 8 seed 0 good 510 R 2 gamma 0.00062189055 lambda_min 1.5542873
    n 8 seed 1 good 300 R 6 gamma 0.00020525452 lambda_min 0.31204323
    n 8 seed 2 good 512 R 1 gamma 0.0012468828 lambda_min 1.5416723
    n 8 seed 3 good 309 R 5 gamma 0.00024691358 lambda_min 0.31373367
    python 3.13.5 numpy 2.3.5 scipy 1.17.0
    exact adjoint/singlet identities: 56
    exact face-incidence geometries: 8
    exact disjoint packet runs: 484
    exact holonomy and loop energy cases: 10236
    exact aggregate incidence bound: 12
    exact good-site quadratic bound: 2775
    exact directed transport cases: 3412
    exact global coercivity cases: 12
    numerical eigenvalue checks: 12
    numerical Green block envelope checks: 10236
    exact flat kernel controls: 9
    exact total 17004 numerical total 10248

All twelve configurations were eligible. The 17,004 exact and 10,248 numerical counted cases are repeated algebraic/geometry/eigensolver comparisons, not independent Wilson observations. The numerical bounds are conservative and the finite tests do not evaluate the small probability in (4) or the physical limits. Independent mathematical review of this new derivation remains outstanding.

## Disposition

Using the existing original-law joint frame theorem, derive a high-probability lower bound for the adjoint connection Laplacian of order log^(-2)(1/a) and an original-law inverse-kernel bound at fixed physical separation even at mu=0. The fallback inverse moment handles rare exceptional fields without a fixed artificial mass. A specified gauge-invariant norm probe of the spatial inverse can be paired against a separated reflected signed source with the actual source budget. This is a concrete interacting non-Abelian color-transport estimate with a sharply stated boundary: it does not identify any such auxiliary inverse with the native stress, a Wilson transfer energy, a renormalized propagator or a physical mass. The exact tensor singlet makes a neutral-sector extension nonautomatic. Next test whether a specific original-law loop/stress pairing admits a rigorously justified connected adjoint-exchange representation with the neutral term accounted for, rather than assume that (11) pays a scalar covariance. The original coupled rectangle exterior mean, critical inverse-5/2 invariant-mass moment, dense-family threshold and full continuum remain open. Preserve concurrent Calvin receipt, prior register, frozen manuscript, approved application and main; no Phase 15, publication, outreach or priority certification.
