# Genuine Wilson split-site versus midpoint: opposite magnetic exposure on two squares

December 14, 2026 UTC · Track B1 · exact base 284577ad4bcd8fb44d8c2df020c95f8c3e23dce7. Additive research. No continuum or priority claim.

**Result.** The slot nonidentity is now a theorem on an actual untruncated compact SU(2) Wilson regulator, not only an abstract positive matrix. Take two unit spatial squares meeting at one vertex, open outside, and the original periodic time of any fixed integer length N≥2. For the same proper-subset spin-zero projector P, the split-site soft occupation is strictly smaller than the kinetic-midpoint occupation at sufficiently small nonzero spatial coupling for every fixed positive temporal coupling. On the isotropic strong-coupling diagonal β→0 the complementary losses have different leading powers: β²/8 at the split site and β⁶/512 at the kinetic midpoint. This is not a claim about the weak-coupling continuum.

## 1. Wilson operators and the common P

Use the 1/2 fundamental trace convention in the plaquette weight. The two squares (e.g. the northeast and southwest xy unit squares sharing the origin) include only their eight distinct edges and the two faces, extruded periodically in time. Each square's Wilson loop variable U or V starts at the common vertex on one selected edge; after the peripheral Gauss constraints, the Hilbert space is L²(SU(2)²) under simultaneous conjugation. The remaining Haar measures are independent, by elimination of a spanning tree. Write χ_n for highest weight n, d_n=n+1, and choose t=β_s/4, W=χ_1(U)+χ_1(V), and M=exp(tW). The normalized temporal convolution eigenvalue on one link is I_(n+1)(β_t)/I_1(β_t). The temporal operator K on the block with square labels n,m is k_n k_m, where k_n=[I_(n+1)(β_t)/I_1(β_t)]⁴: bivalent vertices force the same n on all four edges. Its physical block has dimension min(n,m)+1. K is trace class by the factorial Bessel bound; normalizing by the omitted scalar link factors has no effect on a ratio.

The two selected outgoing edges define a nonempty proper subset of two among four at the root. Averaging simultaneous left multiplication of U,V gives the spin-zero projector there; on the conjugation-invariant space it has one normalized line φ_n=χ_n(U⁻¹V) if n=m, zero otherwise. This follows by coupling the two left carriers to a singlet, and then the two remaining right carriers to a singlet by Gauss invariance. P commutes with K. Write Q=I−P. Let A=MKM, J=K^(1/2)M²K^(1/2). With Z=Tr A^N=Tr J^N by the shared nonzero spectrum, put p_A=Tr PA^N/Z and p_J=Tr PJ^N/Z. Only the actual magnetic and kinetic slots differ.

## 2. Pairwise second-order identity, without finite truncation

For any bounded self-adjoint W and orthogonal P commuting with a positive compact trace-class K, use a simultaneous eigenbasis with eigenvalues a_i and membership bits in P. In the present setting all traces and derivatives below converge absolutely. The coefficient of t² in the unnormalized A minus J difference restricted to diagonal i is
```
sum_l |W_il|² [(a_l−a_i) N a_i^(N−1)
               +(a_i−a_l)² sum_{d=0}^{N−2} (N−1−d) a_i^(N−2−d) a_l^d]
 = sum_l |W_il|² (a_l^N−a_i^N).
```
Indeed diagonal second-order coefficients of A and J differ by Σ_l(a_l−a_i)|W_il|². Their first-order entries are respectively (a_i+a_l)W_il and 2 sqrt(a_i a_l) W_il, giving the second term by counting locations of two insertions. The last identity is the elementary telescoping polynomial, including equal and zero eigenvalues. Terms in the trace with both i,l in P cancel exactly. The zeroth and first order differences vanish. It follows that the coefficient c in Z(p_A−p_J) is precisely Σ_(i∈P,l∉P)|W_il|²(a_l^N−a_i^N). This also proves the formula by trace-class approximation or direct product differentiation; absolute summability follows from the bound 2||W||² Tr K^N on the absolute double sum. In the two-square model a center flip on one edge of each square takes W→−W and commutes with K,P, so both traces are even. The remainder is O(t⁴) for each fixed N, uniformly on bounded β_t intervals, because M is entire bounded locally in t and the trace-class K bounds are uniform there. K itself is not expanded in this section.

## 3. All temporal couplings: strict sign of the leading coefficient

Multiplication by χ_1(U) from φ_n reaches only U-label r=n±1 with V-label n. These destinations all lie outside P. Its squared norm projected into that block is d_r/(2d_n). To see this, expand φ_n as Σ_ab conjugate(D^n_ab(U)) D^n_ab(V), expand χ_1(U) in its two diagonal indices q, and apply the unitary Clebsch–Gordan projection of V_1⊗V_n onto V_r on both matrix indices. Orthogonality on U and V yields the squared Hilbert–Schmidt norm of Tr_(V_n) Π_r divided by d_n d_r. Schur gives Tr_(V_n) Π_r=(d_r/2)I_2. Self-duality gives the same formula for complex-conjugate U. The second square supplies the same weight and distinct destinations from each fixed φ_n. In particular each n's weights per square sum to one, including n=0. No closure of a chosen singlet basis under multiplication is assumed.

Pair the two directions of each neighboring label pair. With x=k_n^N, y=k_(n+1)^N, and ρ=d_(n+1)/d_n,
```
c = sum_{n≥0} [ρ(xy−x²) + ρ⁻¹(xy−y²)]
  = −sum_{n≥0}(x−y)(ρ x−ρ⁻¹ y) < 0 .
```
For β_t>0, I_(j+1)/I_j is the expected value of s under density proportional to exp(β_t s)(1−s²)^(j−1/2) on [−1,1] for j≥1, by the integral representation and one integration by parts. This expectation is strictly between zero and one. Thus all k_n are positive and strictly decreasing. The sign is a genuine interacting magnetic coefficient of the full Gauss-projected transfer, not a claim that the transfer becomes diagonal. It directly shows the split-site trace cannot be identified with the corresponding midpoint trace by moving K through P.

## 4. The isotropic contrast, with positive β and all levels retained

At β_s=β_t=β, t=β/4, k_1=(β/4)⁴(1+O(β²)). The vacuum Ω=φ_0; for every fixed N≥2 the coefficient above tends to −2, with error O(β^(4N)), by the Bessel series. Also Z=1+O(β²). So p_A−p_J=−β²/8+O(β⁴).

To get the sharper direct loss at J, split Ω⊕Ω⊥, and write J=[α,b*;b,D]. Here α=1+O(t²), ||D||_1=O(β⁴), and ||b||=O(β³), by the bounds on K off Ω and M²−I. QΩ=0. In Tr QJ^N, the path staying in Ω⊥ contributes O(β^(4N)). The term visiting Ω with exactly two crossing entries and no D is α^(N−2)||Qb||². Remaining terms with two crossings and at least one D cost O(β¹⁰); with four or more crossings they cost O(β¹²), using finite N trace norm and the rank-one crossings. Parity under the simultaneous center flips makes ||Qb||² even in t. Expand b=(I−|Ω><Ω|)K^(1/2)M²Ω; the first term is 2t K^(1/2) WΩ. Both single-plaquette characters lie in Q, are orthonormal, and have K eigenvalue k_1. Hence ||Qb||²=8t² k_1+O(t⁴β⁴); uniform remainder follows by bounding K^(1/2) on Ω⊥. Dividing by Z yields
```
1−p_J = β⁶/512 + O(β⁸),
1−p_A = β²/8 + O(β⁴).
```
The absolute difference is small but the ratio of complementary occupations diverges as 64 β⁻⁴. N=1 is not covered by this power statement (the D-only term can dominate). No estimates uniform in increasing N, geometry or the weak-coupling regime are asserted.

## 5. Theorem-level comparison and adversarial boundaries

- [Draper–Gupta, §3.1 (38)–(42), §3.3 (49)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS3): the positive Wilson split and finite-period singlet measurement are already present. In their (53c) the two spatial half-actions sit on different split-site configurations; (53d) selects the intertwiner and (54) divides by the original partition. Sum over an adapted basis and all carrier labels to obtain the present P measurement in the site slot. Nothing in their measurement is invalidated. The sign and small-β power comparison concern the *same* P in two distinct slots with the same unmodified Gibbs period, and are not an inference from the anisotropic SU(3) data or from their Hamiltonian limit. Generic functional calculus is not being claimed as novel.
- [Baez, spin networks on fixed graphs](https://arxiv.org/abs/gr-qc/9411007), [Zache–González-Cuadra–Zoller, model and App. A](https://arxiv.org/html/2304.02527v2), and the [Bessel integral](https://dlmf.nist.gov/10.32.E2) supply standard graph bases, recoupling, and integrals. A known singlet seam or internal coupling label is not the quantitative distinction. Relative to the audited prior, the actual finite-regulator same-projector two-slot calculation is a supported nontrivial distinction; overall priority remains unresolved.
- An abstract example of differing slots was already recorded in [the prior single-seam audit](PAPER-I-ONE-SEAM-BALANCED-2026-12-14.md). The present example adds an analytic sign and distinct powers for the genuine local SU(2) observable. A fixed two-face graph cannot stand in for large-volume weak coupling, or replace the separate true-site estimates of the same weak-coupling exponent. The physical low-band and original-period signed-source comparisons continue to require their actual repeated-cut inputs. Opposite magnetic insertions are retained in the sum, not discarded. The fixed-volume difference also does not rule out factor cancellation in a commuting or massless control. A passive hidden-state factor can be appended without altering either fraction, so the difference is no scalar gap criterion.
- [Exact fixture](verify-paper-i-actual-slot-sign-2026-12-14.mjs) checks 360 truncated products with noncommuting fixtures, zero and degenerate kinetic levels; 81 independent exact ladder-coefficient recouplings; and 150 signed pair identities, plus the two isotropic coefficients. Independent mathematical routes are the transfer-word expansion and the Schur/ladder contractions. This is internal verification, not external referee acceptance. Readiness B and frozen manuscript unchanged.
