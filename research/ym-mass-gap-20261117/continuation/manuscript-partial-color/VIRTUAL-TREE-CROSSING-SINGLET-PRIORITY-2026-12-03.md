# One recoupling tree does not screen all soft six-leg channels

December 3, 2026 UTC. Additive Track B priority and nonimplication note. The frozen manuscript and readiness B are unchanged. This is a kinematic SU(2) invariant-space result, not a claim about which states have low Wilson transfer energy.

## Prior theorem and precise limit of its implication

[Raychowdhury and Stryker, Phys. Rev. D 101, 114502 (2020)](https://scoap3-prod-backend.s3.cern.ch/media/files/54807/10.1103/PhysRevD.101.114502.pdf), §V.A p. 15 (Fig. 4), and §VI pp. 20–21 (Fig. 6), use virtual point splitting into trivalent gluonic vertices. Splitting the cubic six-leg vertex gives four trivalent vertices and three internal virtual links in the pure gauge case; their matter site is introduced on one internal link. They express local invariant constraints and Hamiltonian matrix elements through this resolved basis. The paper explicitly distinguishes virtual-link flux from the electric energy counted on physical links. This is direct prior art for internal representation labels and a fixed trivalent resolution of the Gauss invariant space. It does not say those three representation labels control every other recoupled pair or triple, nor estimate the actual isotropic Wilson low-band and original-period signed response under deletion. The following explicit nonimplication is not a claim that the prior paper imposed the cutoff being tested.

## Quantitative obstruction for either tree topology

Let V_n have highest weight n, d=n+1. The six incident spaces are equal V_n, with orientations converted using unitary self-duality. Every unrooted trivalent tree with six leaves has four internal vertices and three internal edges; the internal induced subtree is a claw or path. Up to relabeling the cuts are
```
claw: (12), (34), (56);
path: (12), (123), (56), with (123) complementary to (456).
```
For the claw use the unit singlet product Ω=Ω_13 Ω_25 Ω_46, with the tensor factors ordered in their original slots. For the path use Ω=Ω_14 Ω_25 Ω_36. A normalized SU(2) singlet has maximally mixed marginal on either leg by Schur's lemma. Thus each tested pair in either case has maximally mixed two-leg marginal, since the legs use different singlets. In the path, the three legs 123 all pair outside the triple, yielding I/d³ there.

A soft cut means highest weight at most the nonnegative integer K (use ceil(t)−1 if the intended cutoff is strictly below real t). Assume K≤n. For either pair the soft probability is
```
alpha = (floor(K/2)+1)^2 / d².
```
Indeed V_n⊗V_n=⊕_(j=0)^n V_(2j) multiplicity one, and the rank on the full pair is the sum of 2j+1, not the rank after embedding in the full singlet space. For the triple the probability is
```
gamma = d^(-3) sum_(0≤k≤K, k≡n mod 2) (k+1)^2.
```
The multiplicity is k+1 for k≤n of the correct parity: first couple two legs to even weight 2j, then require |n−k|≤2j≤n+k, giving k+1 admissible j with unit steps. The irrep rank factor contributes a second k+1.

All tree soft projectors commute: disjoint cuts act on disjoint legs, and nested cuts commute because the smaller Casimir commutes with every generator in the larger sum. Let P be their joint hard complement and p=〈Ω,PΩ〉. A union bound gives p≥1−3alpha or p≥1−2alpha−gamma, respectively. A sharper calculation uses that any tested pair of pair-projectors has joint soft probability exactly alpha². Its four-leg marginal contains one bridging singlet and two independent maximally mixed remaining legs. Trace the soft projector against the maximally mixed outer leg: the resulting operator on its bridge leg commutes with SU(2), hence is alpha I. Taking both traces proves the joint equality. In the claw the triple soft intersection costs at most alpha², so p≥1−3alpha+2alpha² by inclusion–exclusion. In the path, when 2K<n, a soft 12 pair cannot coexist with soft 123 because the latter has highest weight at least n−K>K. The same holds for 56 using the complementary triple in the exact full singlet space. Hence for the path p=1−2alpha−gamma+alpha² when 2K<n.

Whenever p>0, ψ=PΩ/sqrt(p) is an exact total Gauss singlet passing every fixed tree hard test. The untested crossing cut (13) for the claw or (14) for the path contains Ω in its **exact singlet** range. If Q is that singlet projector then
```
||Qψ||² >= |〈Ω,ψ〉|² = p .
```
At K/n→1/4, alpha→1/64 and gamma→1/384 (parity stride two). This gives crossing-singlet probabilities at least 1953/2048 (~95.36%) for the claw and 11875/12288 (~96.64%) for the path in liminf. Thus passing all three hard internal tree tests is quantitatively compatible with nearly unit soft weight on an untested cut. It is not necessary to posit that the crossing projector commutes with P. The result does not show what fraction of all states behaves this way; it constructs one state for either tree type. It needs no particular exterior spin network to make the local claim, and no global lattice energy conclusion is inferred.

## Verification and readiness

Separate internal referee checked both topologies, projector commutation, reduced states and inclusion–exclusion. [Exact arithmetic fixture](verify-virtual-tree-crossing-singlet.mjs) constructs the singlet using the bracket polynomial, applies true Lagrange projectors in the diagonal SU(2) Casimir on monomial coordinates, and checks 24 hard/crossing cases, 72 soft marginals, 48 joint pair intersections and nine exact path formulas. Finite computations support but do not replace the proof. The classical recoupling ingredients and virtual tree interpretation are prior art. This illustrates a nonimplication, not certified novelty, and leaves the distinctive dynamical estimate to be compared theorem by theorem.
