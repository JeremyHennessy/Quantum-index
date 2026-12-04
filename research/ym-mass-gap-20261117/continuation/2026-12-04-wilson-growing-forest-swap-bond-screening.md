# Actual Wilson growing-forest screening by two-copy swap bonds

December 4, 2026 UTC. Track A / C,D1. Base `eaef49e3cacb00fbb429e68c47c850ff828dd6ac`. This changes the mechanism from the [three-rail typical-row bound](2026-12-03-wilson-interacting-ribbon-typical-row-screening.md) to an annealed two-copy path estimate on a growing interacting graph. It is complementary to the latest [exact adjacent-pair projection](2026-12-04-wilson-two-link-exact-scalar-quadrature.md), which pays local integration precision but not the retained exterior. Classical inputs: [Edwards–Sokal joint spin/bond representation (1988)](https://doi.org/10.1103/PhysRevD.38.2009) and [Gandolfi's two-copy random-cluster correlation inequalities (2018)](https://arxiv.org/abs/1804.04247). The swap construction below is a specialization of that established method, not a claim of invention of random-cluster representations. The additional calculation pays the length of a specified active path by the genuine original Wilson action moment, and permits a growing branching conditional geometry without a fixed-width minorization cost. No independent referee or scientific priority claim for this note.

## 1. Exact conditional graph in the unchanged Wilson law

Use the actual homogeneous periodic four-dimensional SU(2) Wilson law with probability Haar and action beta sum h_p, h_p=1-Re U_p, beta>=1. Use the nonaliasing compatible pages and bounded log(2+beta)/N ratio of the [marked-action theorem](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). No changed coupling or removed face.

Fix a link direction mu, and choose a finite nonwrapping set of mu-oriented parallel links based on a plane in the two other directions nu,eta, with the fourth coordinate xi fixed. Let I be the selected internal link vertices, B a disjoint set of retained parallel link vertices adjoining I. All other links are exterior. In each plaquette containing two of these parallel links, the other two links are retained connectors. The pair action is beta x_v dot O_e x_w, where x_v in S^3 and O_e is a quaternion left/right isometry determined by those connectors (consistent orientations). Such an edge occurs only between nearest neighbors in the plane. Include all actual edges with both endpoints in I or one in I and one in B. Faces incident on I with only one such link supply one-body fields beta x_v dot S_v. Terms not containing I are immaterial in its conditional density.

Choose S to retain the complete side and connector data of all incident faces, excluding the coordinates in I union B, plus any exterior variables required by the probe. In particular retain the three other links in the +xi plaquette at EVERY vertex v in I union B. That face contains precisely the single variable mu-link at v, since all vertices have the same xi coordinate. These reference plaquettes are distinct and their oriented unit targets A_v depend only on S. The conditional law of I given (S,B) is therefore exactly

    p(x_I | S,b) proportional to
      prod_v exp(beta x_v dot S_v) prod_e exp(beta x_v dot O_e x_w),

where x_B=b. This is the original Wilson conditional law by the tower property, not a newly selected reference measure. The marginal law of B given S can be arbitrary and highly interacting. Every field and connector entering the conditional density is retained. If S is a proper subcollection of the whole exterior, the same conditional density holds because all incident action dependencies were included.

Let G be a real bounded gauge-invariant probe depending on S and a support P subset I, with |G|<=M. It has no additional explicit dependence on B. Write g(S,b)=E[G|S,B=b] and g_*(S)=E[G|S].

## 2. Exact two-copy construction with the true exterior and boundary distribution

Given the actual S, sample two independent copies of (I,B) from its original conditional law. Denote their quaternion coordinates X,Y. If needed, generate the other original fields in each copy from their actual conditionals; each individual full copy then has the ORIGINAL Wilson law. The copies generally are not independent after averaging over S. Keep their two ordered boundary lists fixed during internal swaps.

For each edge e=(v,w) with at least one endpoint in I define

    Delta_e = (X_v-Y_v) dot O_e (X_w-Y_w),   J_e=(beta/2) Delta_e.

In the product of the two conditional densities, the edge exponential has either the same-copy energy E_same=X_v dot O X_w+Y_v dot O Y_w, or the crossed energy E_cross=X_v dot O Y_w+Y_v dot O X_w, depending on the swaps. Their difference is Delta_e. The common minimum of these two energies is unchanged by swapping either endpoint. The exact two-term expansion is

    exp(beta E_same)
      = exp(beta min(E_same,E_cross))
        [1+(exp(beta |Delta_e|)-1) 1_(Delta_e>0)].

At Delta=0 the second term is zero. Equivalently, conditional on the ordered pair X,Y, independently activate each bond with probability

    p_e = 1-exp(-2 J_e) if J_e>0, and p_e=0 otherwise.

This is the signed Edwards–Sokal construction on the possible local replica exchanges; the induced couplings before choosing the swaps are not required to be ferromagnetic. For fixed ordered boundary values, the product of the two one-body factors at each internal vertex is unchanged by exchanging the copies. The two conditional normalizers and the two arbitrary boundary marginal factors are unchanged as well. Given the bond graph, swapping X_v,Y_v at all vertices of any connected component not touching B preserves the joint density: on open edges the same/crossed ordering is unchanged, and on closed edges only the invariant minimum-energy term appears. This is an exact measure-preserving involution of the augmented law (product Haar exchange on I, leaving S and B fixed). One does not need a smooth chart, a special gauge, or independence of adjacent spins.

Let A denote the event that some active bond path connects P to B. On its complement swap all bond components intersecting P. This sends Delta G=G(X)-G(Y) to -Delta G, while any difference Delta H of the same function H(S,B) in the two copies stays unchanged. The joint law and A are unchanged. Therefore

    Cov(G,H|S) = (1/2) E[Delta G Delta H 1_A | S].

In particular take H=g(S,B), bounded by M. The tower property gives Cov(G,g|S)=Var(g|S). Averaging yields the nonnegative exact projection identity and upper bound

    V = E |g-g_*|^2
      = (1/2) E[Delta G (g(S,B_X)-g(S,B_Y)) 1_A]
      <= 2 M^2 Pr(A).                                      (1)

There is no pointwise nonnegativity of the signed product in this equation. The cancellation on the complement of A is what matters. A separate version, with both copies sampled conditional on the same S and the same B, bounds the absolute covariance of two internal bounded probes by twice the product of their suprema times the connection probability between their supports; the bonds to B are then always closed. This does not bound the covariance of their retained means.

For a centered real gauge-invariant complete source F in the other open reflection half, choose all the foregoing dependencies, including S, B, and reference plaquettes, wholly inside the probe half. Write C_F=E[F theta F]>=0 for its actual reflected budget. The source is outside I, so the exact conditional equality E[FG]=E[Fg] follows from the unchanged conditional law even if F depends on additional exterior links. The conditional functions are gauge invariant under the genuine original transformations, as is the bond event under the corresponding simultaneous transformation of the two copies. Reflection-positive Cauchy–Schwarz and ordinary probability Cauchy–Schwarz give

    |E[F G]-E[F g_*]| <= sqrt(C_F V)
                       <= sqrt(2 C_F) M Pr(A)^(1/2).         (2)

No cutoff-uniform coincident variance of the complete source is needed. The bound prices only the difference from the retained side-field response, not that response itself.

## 3. An actual-law exponential cost for a specified simple path

Take a deterministic simple path of n>=1 edges in the graph, with all its vertices in I union B. Set

    T_v=beta [(1-X_v dot A_v)+(1-Y_v dot A_v)].

These are the genuine original scaled reference plaquette prices in each copy. The side target is common because it is S-measurable. Cauchy–Schwarz and the compact chord triangle give

    |J_e| <= (beta/4)(|X_v-Y_v|^2+|X_w-Y_w|^2)
            <= T_v+T_w.

Thus the sum of absolute couplings along the path is at most twice the sum of T_v over its distinct vertices. The distinct reference faces and the marked-action estimate of the actual Wilson law give, for fixed sufficiently small t>0 (take 4t within its tilt range),

    E exp(t sum_path |J_e|)
       <= [ E exp(4t beta sum_v h_p(X)) ]^(1/2)
          [ E exp(4t beta sum_v h_p(Y)) ]^(1/2)
       <= exp(C_0(n+1)).

This is Cauchy–Schwarz under the true two-copy law: each individual marginal is original, even though the pair shares S. It makes no independence assertion for faces or the random couplings. Uniformity is exactly that of the marked-action theorem, on the declared compatible pages and bounded log-period ratio.

Fix K sufficiently large once so that t K/2>=2C_0+1. If at least half the path edges have |J_e|>K, their sum exceeds K n/2. Markov gives probability at most exp(-n). Otherwise at least n/2 edges have |J_e|<=K. Given the actual pair, activation of bonds is independent, and each such edge is active with probability at most 1-exp(-2K); the others cost at most one. Hence

    Pr(the specified path is entirely active)
       <= exp(-n) + (1-exp(-2K))^(n/2)
       <= 2 exp(-c n),                                     (3)

where c=min(1,exp(-2K)/2)>0 is independent of beta, n and the ambient volume on the stated pages. The probability is under the original-law augmented two-copy measure, NOT a supremum over all fixed exterior fields or a uniform bound after arbitrary conditioning. The numerical value of c is not established to be large: the proof permits it to be extremely small.

This use of the action moment is essential. A general worst-case per-row comparison pays exp(-C beta times cross-section); here the typical differences of the two original-law copies pay a length exponent instead. The proof is for one specified simple path, not a product of independent probabilities assigned to its vertices. For a general graph, summing (3) over paths gives an upper bound only if their count is paid.

## 4. Growing transverse extent for an induced forest

Suppose the graph induced by I is a forest, retaining the actual coupling for every edge between active links. Any connection from P to B admits a simple path stopped at its FIRST vertex of B. Each such path is specified by its starting vertex in P and its last edge from I to B: the intervening path inside the forest is unique if it exists. Even if there are edges between B vertices or one B vertex touches several active branches, these do not increase the number of paths before first hitting B. Let m_B count edges from I to B and let d be the minimum graph distance from P to B through I (if none exists the event is impossible). Combining the union bound with (3) gives

    Pr(A) <= min(1, 2 |P| m_B exp(-c d)).

The actual signed error in (2) is therefore at most

    2 M sqrt(C_F |P| m_B) exp(-c d/2).                     (4)

In a family with d>=delta_phys/a for fixed positive physical clearance, polynomially growing |P|,m_B,M and an appropriately bounded actual reflected budget, this beats any fixed power of the lattice spacing. No condition on the numerical logarithmic slope of beta is needed beyond the marked-action page conditions; the uniform constant is paid under the actual measure. In particular the fixed-width restriction of the preceding ribbon proof is not necessary for this sparse geometry.

A concrete nonwrapping growing comb is obtained by taking a spine at transverse coordinates (i,0), 0<=i<w, and branches (i,j) with even i and 1<=j<h. Take B to consist of tips (i,h) at the same even i. All variables are parallel mu-links at fixed xi. Adjacent branches are separated by an unselected column, so there are no additional edges between them. The induced graph is a tree and every tip has a unique incoming edge. Choose w,h both of order 1/a within a fixed physical rectangle, and a probe supported on the spine. Then d=h, |P|<=w and m_B=ceil(w/2). The region of selected links has a growing number of rails and fixed positive extent in both transverse coordinates, with O(a^-2) active variables. Formula (4) gives the superpolynomial physical-distance endpoint error for this geometry. This differs from a full physical collar: the unselected columns, perpendicular side faces and the rest of S remain interacting and can carry information around every branch. The reference plaquettes are not deleted.

On a dense planar lattice the number of simple paths of length n may be exponential. The estimate (3) does not pay that entropy: c is small and not known to exceed the required growth rate. Nor can one marginalize one comb and reuse the original pair-interaction law for the next comb without establishing the effective action. These are genuine missing steps, not mere precision issues. No result on the native trace's retained side mean, complete infrared decay, or continuum construction is inferred. A massless or gapped comparator could have the same conditional sparse screening.

## 5. Executed verification

The following Python 3 standard-library fixture was actually executed locally. It uses exact rational finite-state pair kernels (unit quaternion subsets, orthogonal rotations, arbitrary positive endpoint marginals, including a cycle) and integer comb geometry. It verifies the two-copy cancellation, projection identity, bond probability normalization and chord-action comparison. These finite-state tests are algebraic controls, not simulations of the original continuous SU(2) Wilson measure. The marked-action theorem is an input to the analytic path estimate, not proved by these fixtures.

```python
from fractions import Fraction as Q
from itertools import product
from collections import defaultdict
from math import prod

U=[(1,0,0,0),(-1,0,0,0),(0,1,0,0),(0,-1,0,0)]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def rot(a,k):
    for _ in range(k%4):a=(-a[1],a[0],a[2],a[3])
    return a

def connected(n,edges,mask,P,B):
    reach=set(P)
    while True:
        new=set(reach)
        for j,(x,y,_) in enumerate(edges):
            if mask>>j&1:
                if x in reach:new.add(y)
                if y in reach:new.add(x)
        if new==reach:return bool(new&set(B))
        reach=new

counts=defaultdict(int)
for I,B,E,P,states in [
    (2,1,[(0,1),(1,2)],[0],U),
    (3,1,[(0,1),(1,2),(1,3)],[0,2],U[:2]),
    (2,2,[(0,1),(1,2),(0,3)],[0],U[:2]),
    (3,1,[(0,1),(1,2),(2,3),(3,0)],[0,1],U[:2])]:
    n=I+B; boundary=list(range(I,n)); bd=list(product(range(len(states)),repeat=B)); interior=list(product(range(len(states)),repeat=I))
    for seed,q0 in product(range(4),(2,3)):
        q=Q(q0);edges=[(i,j,(2*seed+k)%4 if len(states)==4 else 2*((seed+k)%2)) for k,(i,j) in enumerate(E)]
        def W(x):
            return q**(sum((1+(seed+i)%3)*dot(states[x[i]],states[(seed+i)%len(states)]) for i in range(I))+sum(dot(states[x[i]],rot(states[x[j]],k)) for i,j,k in edges))
        bweights=[Q(1+(j+3*seed)%7) for j in range(len(bd))];bs=sum(bweights); prob={}
        for b,pb in zip(bd,bweights):
            zs=sum(W(i+b) for i in interior)
            for i in interior:prob[i+b]=pb/bs*W(i+b)/zs
        G=lambda x: Q(sum(states[x[i]][0] for i in P),len(P))
        g={b:sum(prob[i+b]*G(i+b) for i in interior)/sum(prob[i+b] for i in interior) for b in bd}
        mean=sum(p*G(x) for x,p in prob.items())
        V=sum(p*(g[x[I:]]-mean)**2 for x,p in prob.items())
        connected_prob=Q(0);connected_cov=Q(0);disconnected_cov=Q(0)
        for x,y in product(prob,repeat=2):
            mass=prob[x]*prob[y]; diff=(G(x)-G(y))*(g[x[I:]]-g[y[I:]])/2
            bonds=[]
            for i,j,k in edges:
                delta=dot(sub(states[x[i]],states[y[i]]),rot(sub(states[x[j]],states[y[j]]),k))
                p=1-q**(-delta) if delta>0 else Q(0)
                bonds.append(p)
                h=sum(1-dot(states[z[t]],states[(t+seed)%len(states)]) for z in (x,y) for t in (i,j))
                assert abs(delta)<=2*h
                counts['exact edge action domination']+=1
            cp=Q(0); norm=Q(0)
            for mask in range(1<<len(edges)):
                p=prod((v if mask>>j&1 else 1-v) for j,v in enumerate(bonds));norm+=p
                if p and connected(n,edges,mask,P,boundary):cp+=p
            assert norm==1
            counts['exact bond normalization']+=1
            connected_prob+=mass*cp;connected_cov+=mass*diff*cp;disconnected_cov+=mass*diff*(1-cp)
        assert disconnected_cov==0
        assert connected_cov==V and V<=2*connected_prob
        counts['exact projection and cluster cancellation']+=1
for w,h in product(range(3,20),range(2,16)):
    I={(i,0) for i in range(w)}|{(i,j) for i in range(0,w,2) for j in range(1,h)}
    B={(i,h) for i in range(0,w,2)}
    edges={tuple(sorted((v,u))) for v in I for u in I|B if abs(v[0]-u[0])+abs(v[1]-u[1])==1}
    assert len(edges)==len(I|B)-1
    todo=[(0,0)];seen=set()
    while todo:
        v=todo.pop()
        if v in seen:continue
        seen.add(v)
        todo.extend(y if x==v else x for x,y in edges if x==v or y==v)
    assert seen==I|B
    assert all(sum(b in e for e in edges)==1 for b in B)
    counts['exact growing comb geometry']+=1
for k,v in counts.items():print(k,v)
```

Executed output:

    exact edge action domination 86016
    exact bond normalization 38912
    exact projection and cluster cancellation 32
    exact growing comb geometry 238

Total 125198 counted cases. The two-copy comparisons included arbitrary boundary marginal weights rather than treating the boundary spins as independent. Repeated per-edge and per-pair assertions are not independent observations. The committed script omits one overwritten intermediate edge-set comprehension from the executed geometry loop; it has no effect on any assertion or result. No floating-point tests, full-lattice simulations, or independent referee of this derivation were obtained.

## Disposition

Established an original-law two-copy path suppression estimate and a reflected signed-source endpoint replacement on growing induced forests. In particular a physical-scale branching network can screen its designated tips while retaining all original interactions among selected links; the width of its bounding rectangle need not be microscopic. The result is annealed in the actual side data, not uniform in arbitrary fixed exteriors. The unbounded physical-source covariance itself is still unpaid, and the general dense path-counting obstruction remains. Do not equate vanishing conditional projection loss with decay of the retained mean.

The next substantive target is to control the actual source-sensitive part of the retained exterior or to pay the entropy of competing paths on a dense region using actual Wilson information. Avoid merely adding further sparse geometries with the same unresolved exterior. No C/D1 closure, critical inverse spectral moment, common physical threshold, or mass gap. Additive research evidence pending independent review; preserve the authoritative register/receipt, frozen manuscript, approved application, operating guide, main and existing scheduler. No Phase 15, publication, outreach, or priority certification.
