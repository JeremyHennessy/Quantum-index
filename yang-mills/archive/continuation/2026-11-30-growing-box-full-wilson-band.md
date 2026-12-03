# Full physical Wilson-band isolation on controlled growing boxes

Research only, fixed spatial spacing. This result controls the actual physical transfer spectrum, not just the part detected by selected probes. Let Λ be an open rectangular spatial box with at least two vertices per axis, with P elementary spatial faces. Take temporal coupling t, spatial coupling v=g/t, and |g| in a sufficiently small fixed interval. There is a constant C independent of the box, t and g such that if t≥C(P+1)², the dimensionless rescaled physical generator E=−t log(T/λ₀(T)) has below 25/4 only the vacuum and an isolated band in [5.9,6.1]. The band has exactly P dimensions. In particular the result permits simultaneous unbounded growth of the box and temporal refinement, with for example o(t^(1/6)) side lengths for growing cubes. It does not cover arbitrary box growth at fixed t, isotropic scaling, or the spatial continuum problem.

The input is the [volume-uniform continuous-time Hamiltonian band](2026-11-25-volume-uniform-electric-plaquette-band.md), obtained via [Yarotsky's relative spectral neighborhoods](https://arxiv.org/abs/math-ph/0411042), with physical band [5.94,6.06] and no other nonvacuum values below 25/4. Reduce the g interval there inside its verified validity. The new point is a quantitative norm-resolvent comparison on boxes whose sizes grow with t, avoiding an assumption of uniform spectral convergence from fixed-volume limits alone.

## A free resolvent estimate independent of edge count

Write c_n=n(n+2)/2 and r_n(t)=I_(n+1)(t)/I₁(t) for the one-link rates and multipliers. They are positive, ≤1 and decreasing with spin, as in the [temporal-block proof](2026-11-29-column-block-uniform-temporal-scaling.md). By the [three-term Bessel recurrence](https://dlmf.nist.gov/10.29) and [fixed-order asymptotics](https://dlmf.nist.gov/10.40),
     
    r_(n+1)=r_(n−1)−2(n+1)r_n/t,  r_0=1,  r_1=1−3/(2t)+O(t^(-2)).
     
First telescope 1−r_(n+1) on each parity using r_n≤1, to obtain 1−r_n≤C c_n/t for all n≥1. Then telescope the error in r_n−(1−c_n/t) using the same recurrence and c_(n+1)−c_(n−1)=2(n+1). The additive increment is 2(n+1)(1−r_n)/t, so the error is bounded by C c_n²/t² for n≥1; n=0 is exact. No growing-order Bessel asymptotic is assumed.

Let A be the electric Hamiltonian and K the free normalized transfer on the product links. They are diagonal in the joint spin decomposition, where A has eigenvalue a=Σ c_(n_e) and K eigenvalue k=∏ r_(n_e). Put A_t=t(I−K). The product inequality 0≤Σ u_e−(1−∏(1−u_e))≤(Σ u_e)²/2 for u_e=1−r_(n_e) gives
     
    0≤a_t≤C a,  |a_t−a|≤C a²/t.
     
Thus for a≤δt with δ small we have a_t≥a/2. For a>δt, lower some link labels to obtain a′ between δt/4 and δt/2, possible by adding the prescribed labels a unit at a time from zero until crossing δt/4 (the last step is O(√t)). This auxiliary spin assignment need not be physical: the comparison is on the full product space. Monotonicity of the r_n gives a_t≥a′_t≥δt/8. Hence for every s≥1 and t sufficiently large,
     
    ||(A_t+s)^(-1)−(A+s)^(-1)|| ≤ C/t,
    ||(K−I)(A+s)^(-1)|| ≤ C/t.
     
On the low part use the relative lower bound in the two denominators; on the high part both inverses are O(1/t). All constants are independent of the number of edges.

## Add the interaction and move the vacuum

Write V=Σ_p χ₁(U_p)/2, H=A−gV, and B_t=t(I−T)=A_t−W_t. From T=e^(gV/(2t))K e^(gV/(2t)) we have, for t≥P+1,
     
    W_t=t(T−K)=(g/2)(V K+K V)+R_t,    ||R_t||≤CP²/t,
    ||W_t||+||gV||≤CP.
     
Choose s=c(P+1) large enough for both dressed resolvent Neumann factors at shift s to have norm ≤2. We claim ||(W_t−gV)(A+s)^(-1)||≤C(P+1)/t. The remainder uses ||(A+s)^(-1)||≤1/s. The term V(K−I) uses the free bound. For the other ordering, since t(I−K)≤C A in the spin calculus, it suffices to bound ||A V (A+s)^(-1)||≤CP. The product commutator [A,V] is a sum over faces of bounded second-derivative multiplication terms and bounded first-derivative multiplication terms followed by one electric-field derivative on a supported edge. Each term composed with (A+s)^(-1) has norm uniformly bounded: ||X_e(A+s)^(-1)||≤√2||A^(1/2)(A+s)^(-1)|| for a normalized derivative, and the derivatives of the four-link normalized trace are bounded. The V A term is bounded by P. This proves the claim.

The Neumann resolvent identity in fact yields
     
    ||(B_t+s)^(-1)−(H+s)^(-1)|| ≤ C/t.
     
Indeed the difference inside the inverse factors is O((P+1)/t) by the preceding claim and the free resolvent difference times ||W_t||; the prefactor inverse is O(1/s). This is on the full Hilbert space, and also holds on the physical reducing subspace.

Let e_t and e be the ground energies of B_t and H, respectively. They have magnitude O(P), and the maximal eigenvalues of the shifted resolvents are of size comparable to 1/s. The uniform Hamiltonian gap separates its maximal resolvent eigenvalue from the rest by at least c/s²: use (s+e)^(-1)−(s+e+δ_H)^(-1) for a fixed positive Hamiltonian gap δ_H. Norm comparison at t≥C(P+1)² therefore gives |e_t−e|≤C(P+1)²/t and the same order for the ground projector difference by a Riesz circle of radius c/s². Ground vectors may be chosen with positive mutual overlap. The normalized transfer has λ_t=1−e_t/t, which differs from one by O(P/t), and S_t=t(I−T/λ_t)=(B_t−e_t)/λ_t. At shifts a_t=λ_t−e_t, a=1−e, both inverses are bounded, including at the crossed shift once |e_t−e| is small. The change of resolvent shift from s to a_t multiplies the prior resolvent difference by factors I+(s−a_t)(B_t+a_t)^(-1) and I+(s−a_t)(H+a_t)^(-1), each O(P+1). The remaining change of shift and scalar λ_t cost no more than the ground-energy bound. Therefore
     
    ||(S_t+1)^(-1)−(H−e+1)^(-1)|| ≤ C(P+1)²/t.
     
All inverses in this last comparison are self-adjoint contractions.

## Compare the whole low spectral subspace

Apply the last norm bound to the physical subspace. The transforms x↦(1+x)^(-1) of the fixed band cuts have fixed positive separation from the Hamiltonian spectrum. Choose C in t≥C(P+1)² so the norm bound is sufficiently small. The intervening spectral ranks are unchanged by linear interpolation of the two bounded self-adjoint resolvents across these cuts, and no extra spectral points appear in the remaining compact low intervals away from the Hamiltonian spectrum. On bounded low energies x the monotone map −t log(1−x/t)=x+O(1/t) transfers the separation from S_t to E. A fixed small safety margin within [5.9,6.1] and below 25/4 suffices; the continuous-time spectral comparison has a margin above that cut as well. This proves the claimed exact band count, without assuming that the plaquette probes span the interacting band.

Numerical sanity checks at t=40, 160, 640, 2560 tested the free recurrence and mixed/product spin configurations, including high labels and 128 active links. For shifts 1, 10, 100 the largest observed t-scaled resolvent discrepancy was 0.990 or less. These checks supplement the uniform estimates; they do not certify spectral isolation by numerical sampling.
