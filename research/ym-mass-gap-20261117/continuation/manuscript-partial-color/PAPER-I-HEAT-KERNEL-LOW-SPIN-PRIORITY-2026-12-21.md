# Paper I priority: the earlier exponential low-spin conjecture has a polynomial obstruction

December 21 UTC · Track B1 · finite regulators only · internal theorem-level comparison, not priority certification.

## Exact prior and what it claims

[Cherrington, arXiv:0908.1893 v1](https://arxiv.org/pdf/0908.1893#page=5), §2 and §3.1 Eq. (14), uses the heat-kernel action in three Euclidean dimensions, with twice-spin label j=0,1,... and character coefficient (j+1) exp[-j(j+2)/(2 beta)]. It is not the original four-dimensional isotropic Wilson plaquette action. §4.3 Eq. (40), [Eq. (45)](https://arxiv.org/pdf/0908.1893#page=11), and [Conjecture 5.2 Eq. (51)](https://arxiv.org/pdf/0908.1893#page=13) posit a bound |Z*(f0)|/Z_V < exp[-mu beta A0(f0)] for any specified sub-asymptotic component, with fixed positive mu and A0 the number of frozen low-spin plaquettes. The sum in that argument includes N=|P|. A0 is not a count of kinetic-time midpoint star measurements. The subsequent Wilson-loop argument also uses separate asymptotic-worldsheet and signed-balance assumptions. This audit is of the explicitly cited preprint statement, not an assertion about every possible later reformulation.

## Full trivial component: exact contradiction for any fixed volume

Use normalized Haar and the heat-kernel time t=1/(2 beta) in the paper's convention. With n=j+1 and P the finite set of plaquettes,
```
 K_t(g) = sum_{n>=1} n exp[-t(n²-1)] chi_{n-1}(g),
 Z_V = integral product_{p in P} K_t(U_p) dHaar.
```
K_t is positive, and |chi_{n-1}|<=n gives K_t(g)<=K_t(e). For beta>=1, using x in [n-1,n] in each term gives
```
 K_t(e) <= exp(t) integral_0^infty (x+1)^2 exp(-t x²) dx
        = exp(t) [sqrt(pi)/(4 t^(3/2))+1/t+sqrt(pi)/(2 sqrt(t))]
        < 8 beta^(3/2).
```
Consequently Z_V <= (8 beta^(3/2))^|P|, independently of boundary cancellations in the character sum. For a fixed strictly positive low/high threshold choose the admissible f0 with every plaquette in the trivial irrep and the unique trivial edge intertwiners. In Eq. (40) the completion on its empty complement contributes the unit empty product; equivalently every character/wire factor remaining in the fully specified term is one. A0=|P|. Therefore
```
 |Z*(f0)|/Z_V = 1/Z_V >= (8 beta^(3/2))^(-|P|).
```
For each fixed mu>0, mu beta > log 8 +(3/2)log beta for sufficiently large beta. This contradicts the conjectured upper rate for the stated universal component class, even on a single fixed nondegenerate periodic lattice. Calling mu coupling-dependent of order at most log(beta)/beta would remove this particular contradiction but is not the fixed-mu claim. No thermo-dynamic limit, positivity of individual generic foam weights, approximation of a 6j symbol, or mass-gap hypothesis is needed.

## Nonempty-complement cross-check for the literal label-restricted sum

Choose the six faces of an elementary cube on a periodic side-length-at-least-three lattice, freeze every other plaquette to j=0, and require all six unfrozen labels >=J for a fixed J>=1. Define the numerator as the literal fully integrated character sum with those label constraints; this is the characteristic-label observable interpretation discussed directly below Eq. (51). Do not silently replace Eq. (40)'s convention for factoring boundary amplitudes by the literal one in a nonempty complement.

All links not on the sphere disappear. Each sphere edge sees two opposite orientations with trivial other incident labels. Schur orthogonality forces both nontrivial labels to agree. The six face dimensions, twelve edge integration denominators, and eight index loops give n^(6-12+8)=n². Equivalently convolution fuses the faces into a heat-kernel return at time 6t, with the same topological dimension factor as [Rusakov, Eq. (5)](https://arxiv.org/pdf/hep-th/9212090#page=3). The exact truncated numerator is
```
 sum_{j>=J}(j+1)^2 exp[-3j(j+2)/beta].
```
It is positive, and even its single j=J term gives a polynomial lower floor for the normalized literal restriction by the same full-volume bound. Thus merely insisting on a nonempty asymptotic region would not restore the claimed rate for literal label restrictions. More generally, if only an arbitrary set S is fixed to trivial representation with no restriction on the complement, replacing its K_t factors by 1 shows Z_S/Z_V >= K_t(e)^(-|S|) pointwise before integration. This last statement is not about exact-low-set constraints on the remaining labels.

## Consequence for attribution and Paper I

| Item | Earlier work | Exact relationship |
|---|---|---|
| Low-label rarity and signed effects | Cherrington's heat-kernel plaquette-sector proposal above | Conceptual antecedent. The fixed-mu exponential claim as written fails the trivial component test. No transfer kinetic midpoint, entire transfer low window or same-period signed marked comparison is proved there. |
| Compact group electric truncation | [Ciavarella–Burbano–Bauer v5 §III, §§III.1–4; §IV Eq. (21)](https://arxiv.org/html/2503.11888v5#S3), and their explicitly cited [Tong et al. 2110.06942](https://arxiv.org/abs/2110.06942) for general controlled truncation | High electric tails, plaquette-generated truncated basis at stated large-N order, or numerical correlation content do not provide small overlap with a *low joint proper-subset* projector placed at the original Wilson kinetic midpoint. No novelty for generic electric truncation, transfer methods or projection/min–max arguments. |
| Frozen Paper I Theorem 2 | Four-dimensional compact isotropic Wilson, separated outward partial-color stars, J+1<=gamma sqrt(beta), all low transfer levels and same-period signed marks with explicit costs | Proves a different m-exponential bound. c is fixed by a sufficiently small gamma (with thresholds/period hypotheses); no claim e^(-mu beta m). Physical labels and dual plaquette labels are not identified. The counterexample therefore does not challenge this theorem, and the theorem does not repair the dual conjecture. |

The Wilson-specific estimate remains a substantively different **candidate**, with worldwide priority unresolved. Scope is finite regulator; no continuum threshold, area law, suppression of hidden neutral excitations, or stress moment follows. The source identity, couplings and complete period must remain explicit. No retiming, rare-relative error, cancellation-based sign shortcut or raw perimeter observable is used in the contradiction.

## Reproduction

[Fixture](verify-paper-i-heat-kernel-low-spin-2026-12-21.mjs): 1,058 finite numerical checks of the heat-kernel sum against its integral envelope, the nonempty sphere-tail formula, and explicit logarithmic rate separations. The analytic character bound and exact Schur reduction establish the result; no numerical simulation or independent peer review is claimed.
