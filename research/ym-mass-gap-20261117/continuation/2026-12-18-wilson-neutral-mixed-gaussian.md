# A neutral commutator-square proxy has ordinary gapless stress overlap

2026-12-18 UTC · Track A, C/D1 · vacuum, fixed lattice spacing and thermodynamic limit before small frequency. This is a falsification of a proposed inference from the preceding [genuine compact dynamical mark](2026-12-18-wilson-thermal-scale-neutral-commutator.md), not an estimate on the compact Wilson spectral measure.

## 1. Match the observable, not just its symmetries

Near the identity the exact quaternion commutator square is 4 Q(X,Y), where Q=|X|²|Y|²−(X·Y)² and X,Y are the imaginary parts of the two based plaquette holonomies. Under the ordinary thermal scaling the leading polynomial is the same with rescaled curvature; the intervening transport is identity at leading order around the flat background. This expansion identifies a comparator's mark only; no convergence of compact fields at large physical scales is assumed.

Take three independent transverse free lattice Maxwell fields, collected into a color triplet carrying a global rotation symmetry. Set X_a=B^a_{x,3} and Y_a=B^a_{x+d,3}, d a fixed nonzero lattice displacement (one longitudinal link for the parallel plaquettes). Their common one-color variance is v and covariance r. The one-color magnetic covariance has momentum density A_3(p)=ω(p)P_33(p)/2, dispersion and projection as in the [sharp Maxwell control](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md). Since its density is positive on an open set, |r|<v: equality in the Fourier triangle inequality would force exp(i p·d) constant on that open set.

This is a neutral polynomial in three Maxwell copies. It is **not** the actual group commutator of an Abelian gauge theory, which is identically trivial. The test separates the tensor carried by the observable from interacting dynamics. The comparator is explicitly massless.

## 2. An exact coefficient, with signed mixed frequency measure

Wick expansion of centered Q gives a normal-ordered quartic plus the second chaos
```
Q_2 = 2v(:|X|²: + :|Y|²:) − 4r :X·Y:.
```
For proof, the single pairings of the two X's and the two Y's in |X|²|Y|² contribute 3v times each remaining norm; there are four XY pairings giving 4r X·Y. In (X·Y)² the same-type pairings contribute v times each norm, and the cross pairings contribute (3+3+1+1)r X·Y. Constants are exactly removed by centering. Independent verification enumerates all single contractions before combining monomials. This uses the classical pair-contraction formula of [Isserlis, 1918, pp. 134–139](https://doi.org/10.1093/biomet/12.1-2.134).

Form homogeneous sums with volume^-1/2, and for a cubic scalar average over the three corresponding orientations of the pair. Up to this fixed scalar convention, at total spatial momentum zero and relative momentum p the quadratic mark has coefficient 4[v−r cos(p·d)] multiplying the unshifted B_3-square pair creation amplitude. The phase is cos because the two created bosons are interchangeable. This coefficient is strictly positive, with a uniform lower bound 4(v−|r|).

Use the free Maxwell homogeneous magnetic scalar S = volume^-1/2 times the sum of all magnetic component squares and colors, normal ordered. This is the free scalar/rest magnetic representative; it is **not** a claim that the conformal continuum Maxwell trace is nonzero. A total Hamiltonian addition does not contribute to the positive-frequency vacuum band. The normal-ordered quartic creates exactly four quanta and so contributes *exactly zero* to the mixed vacuum spectral measure with S, which creates two. The remaining signed mixed measure is actually positive in this example: at p,−p the contraction of B_3-square with the full scalar is proportional to
```
ω(p)² Σ_j |P_3j(p)|² = ω(p)² P_33(p).
```
The matrix identity P²=P checks this without assuming each coordinate real; negating p conjugates the symbols. Orientation averaging adds such nonnegative contributions. With ω≈|p| near zero, a transverse angular cone gives P_33 bounded below, so the mass of [η,2η] is bounded above and below by Cη⁵ and cη⁵, respectively, for all sufficiently small η. The lower bound can use ω(p) between 0.6η and 0.8η and directions in that fixed cone. Fourier Riemann sums converge at fixed η, then η tends to zero. In particular one has genuine mixed low-band overlap and a logarithmically divergent vacuum inverse fifth of the mixed measure in a completely gapless model. This is stronger as a countertest than merely putting the previous first moment at high energies.

## 3. What the subtraction can, and cannot, buy

Subtract 4(v−r) times the orientation-matched unshifted homogeneous square for each pair (all formulae here are for Q, not 4Q). The two-quantum coefficient then becomes 4r(1−cos(p·d))=O(|p|²). Its mixed mass with S is O(η⁷), hence its *absolute* inverse-fifth mixed contribution at zero is finite. The remaining quartic is irrelevant to this exact mixed vacuum statement, not to the full interacting transfer. In fact any fixed different constant leaves an η⁵ mixed term for a single orientation, since the mismatch has constant nonzero limit and the same positive angular weight. A stronger way to remove it is to subtract Q_2 exactly; then the Gaussian mixed measure vanishes in every band. Neither subtraction changes S or its η⁵ measure.

These are source-matched tests, not evidence that a compact Wilson subtraction gives the same gain. Free Gaussian two-/four-quantum orthogonality is not available for actual interacting transfer, and thermal common-energy transitions are not controlled by a vacuum particle-number argument. Neither an interacting nonzero mixed overlap, nor a small mixed overlap with a calibrated substitute, is by itself an upper bound on the full source. A separate upper estimate is needed for the genuine component and any signed residual, including both retained exterior terms. Do not use positive-frequency first moments or algebraic SU(2) color structure as surrogates. Hidden states and log-soft spectra remain separate controls. Next change mechanism: seek an interacting dynamical bound on the **unchanged** original stress, or a joint quantitative projection estimate with a certified residual, rather than increasing the list of mixed neutral marks.

[Exact contraction check](verify-wilson-neutral-mixed-gaussian-2026-12-18.mjs): 60,885 coefficient checks over 1–9 colors, positive integer variances and all admissible integer covariances, including degenerate endpoints. The phase-space orders and strict inequality for the chosen physical variance are proved in the text, not by the fixture. This Wick computation is a routine consequence of prior mathematics, not a manuscript priority claim.
