# Paper I priority audit: a resonant SU(2) strand crosses every low partial-color cutoff

Track B · 2026-12-20 UTC · additive. No readiness change or worldwide originality claim.

## What the closest fragmentation estimate does and does not establish

[Ciavarella–Hariprakash–Halimeh–Bauer, arXiv:2508.00061v4](https://arxiv.org/html/2508.00061v4), §2.1, Eqs. (12), (15)–(17), uses a perturbative energy-denominator product for eigenstates below a high, initially admitted boundary of a Kogut–Susskind Hamiltonian. §2.2.1, Eqs. (29)–(38), develops a leading real-time leakage estimate for initially bounded local electric labels on a U(1) plaquette; the denominator in (36) is the positive adjacent-flux kinetic difference. §2.3, Eqs. (59)–(69), keeps the neighboring fluxes in the three-plaquette reduction of the U(1) ladder and explicitly assumes fragmentation above the chosen initial boundary in the link-occupation estimate. Their Schwinger application is §3. Credit the high-label estimate in its stated regime, the bounded-initial-support distinction, and the time-ordered divided-difference approach. Neither the abstract nor the illustrative numerical tests are a uniform theorem for every degenerate SU(2) intertwiner sector.

Paper I asks instead for actual low proper-subset color deletion on a compact SU(2) finite native Euclidean transfer, complete low physical-band preservation, and an original-period signed-source comparison. Narrower question: is moving a partial color one unit across the cutoff automatically nonresonant in the exact electric operator, so that the cited denominator mechanism works unchanged? The following actual cubic-lattice construction says **no at every cutoff**. It does not contradict the cited high-flux bounds with their assumptions, and Paper I does not imply those authors’ real-time simulation estimates.

## An equal-electric-weight matrix element on three paths

Take a finite spatial cubic torus with side lengths at least four. Between opposite vertices of an elementary plaquette let A and B be its two oriented length-two boundary paths, each from the same initial vertex to the same terminal vertex. Let C be an edge-disjoint path of length four from the same endpoints through the parallel neighboring plane in the third direction. The three paths have no shared internal vertices, and normalizing Haar on each link makes their product holonomies independent Haar. For example from (0,0,0) to (1,1,0), C goes up, then in the positive second and first directions, then down. Use all other original lattice edges as label zero for the two test vectors, **not** to remove any term from the Wilson action.

Write V_n for the SU(2) irrep of highest weight n. Let f and g be the two normalized trivalent theta spin networks, with respective labels
```text
             A path    B path    C path
     f         n+1        n        1
     g          n        n+1       1.
```
Each trivalent endpoint couples the three representations to a unique singlet. On each internal path vertex the two incident nontrivial legs are contracted invariantly. These are genuine physical vectors on the full lattice with chosen positive coefficient conventions: on independent path holonomies their expressions are sqrt(product of the three path dimensions) times the tensor representation matrix coefficient between the same unit invariant at both endpoints. Different path-label assignments make f,g orthogonal. At the internal vertex of A, choose the proper subset of incident ends consisting of one A link end and an inactive spectator; its fused label is n+1 on f and n on g. More inert ends can be added without changing this conclusion. In particular, for deletion of labels at most n, the removed projector P has Pf=0, Pg=g.

Let x_j=I_(j+1)(β)/I_1(β) be the normalized single-link native electric multiplier. The true gauge-invariant electric convolution satisfies
```text
K f = λ f,     K g = λ g,      λ = x_(n+1)^2 x_n^2 x_1^4 > 0.
```
The associated Kogut–Susskind electric Casimir sums are likewise exactly equal. This is equality for every β, not an asymptotic near-degeneracy. The relevant local magnetic multiplier is the unnormalized fundamental character χ_1(A B⁻¹). With V the sum of all plaquette fundamental characters on the original lattice, the exact crossed matrix element is
```text
<g,V f> = <g,χ_1(A B^-1) f> = 1/[(n+1)(n+2)].
```
Any other plaquette cannot change the label of all four A/B links: one unchanged link yields zero by Peter–Weyl orthogonality. This also avoids any assumed entrywise sign positivity of V.

## Normalization and independent coefficient check

Set d=n+1 and D=n+2. In the first endpoint coupling of V_(n+1) ⊗ V_n to spin 1/2, the highest vector has coefficients (-1)^j sqrt(2(d−j)/(dD)), j=0,…,n, where the high representation uses lowering index j and the low one index n−j. This follows from the raising-operator recurrence; the squared coefficients sum to one. The swapped target uses the coefficients (-1)^k sqrt(2(k+1)/(dD)) in lowering index k of the low representation, up to an overall phase. Multiply by the normalized singlet of the two fundamental auxiliary legs. Recouple the first pair to the lower of its two irreps and the second pair to the higher. For auxiliary first-leg lowering index i=0,1 the new first index is k=j+i−1. The ordinary spin-1/2 Clebsch–Gordan coefficients are, for i=0 and i=1 respectively, −sqrt(j/D), +sqrt((d−j)/D) on the lower (A) leg, and sqrt((d−j)/d), sqrt((j+1)/d) on the higher (B) leg. Combining the singlet sign and the two highest-vector signs gives the two contributions
```text
 +sqrt(2) j(d−j)/(dD)^(3/2),     −sqrt(2) (j+1)(d−j)/(dD)^(3/2).
```
Their sum over j is -1/sqrt(2dD), an endpoint overlap with genuine sign cancellation. Since the recoupling is equivariant, the scalar is the same on the two magnetic components after consistent phase choices, so attaching the unchanged C singlet does not alter it. The fundamental character on AB⁻¹ is twice the matrix coefficient of the normalized two-auxiliary-leg singlet. The same overlap occurs at both endpoints and the ratios of products of original and target path dimensions are one. Hence the normalized three-path matrix element is 2 times the squared endpoint overlap, giving 1/(dD). At n=0 the independent character convolution of the three fundamental loop traces gives 1/2 directly.

The [independent exact Racah-sum fixture](verify-paper-i-resonant-theta-2026-12-20.mjs) computes all five coefficients per term from integer factorial sums, uses exact square-root ratios and rational sums, checks both magnetic labels and both mirrors, and checks the original-clock derivative with several K weights/periods. It passed **21,052 checks** with 16,900 signed terms for n=0,…,64. This supports the explicit coefficient, not the infinite-volume dynamics.

## Native-period separation and remaining theorem gap

For the actual native site operator T(s)=exp(sV/2) K exp(sV/2) with magnetic strength parameter s, at s=0 the off-diagonal coefficient in the original N-step clock is
```text
(d/ds) <g,T(s)^N f> |_(s=0) = N λ^N /[(n+1)(n+2)]      (N≥1).
```
The kinetic-midpoint operator K^(1/2) exp(sV) K^(1/2) gives the same unperturbed derivative here because both weights are equal, not because arbitrary site and midpoint projectors are interchangeable. In the Hamiltonian interaction picture of the pure electric part the corresponding first-order phase is identically one; time integration gives the period length, not a reciprocal nonzero frequency. For the same reason an off-diagonal removal that solves a linear commutator equation with the electric operator cannot divide out this term: the (g,f) entry of any such commutator is zero whenever defined on these exact eigenvectors. A method that treats the degenerate block jointly is not ruled out.

Classification: representation arithmetic and degenerate perturbation are established tools; the explicit strand is a nonimplication witness for transferring a high-flux fragmentation method to low proper-color Wilson exclusion, not proof that the original cutoff is inaccurate. It is neither a bound at the physical isotropic strength s=β nor on the true interacting low physical band or stress response. In particular λ^N can be small in a family of physical periods; a nonzero derivative does not provide a normalized lower bound at fixed physical time. The interacting suppression, correctly clocked marked comparison and complete physical low-band guarantee remain distinct from the published fragmentation theorem. Readiness B; no external review. For Track A, the relevant next task is actual source-weighted dynamics within resonant or ordinary continuous sectors, not another denominator estimate that presumes them absent.
