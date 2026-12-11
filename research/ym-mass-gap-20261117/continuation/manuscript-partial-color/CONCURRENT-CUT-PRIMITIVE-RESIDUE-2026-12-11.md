# Exact ranks and the first genuine syzygy of concurrent SU(2) cuts

December 11, 2026 UTC · Track B additive manuscript candidate · base 67cebe0fda6766d89c6b3b8c649a069c11d0c7ba. Frozen manuscript unchanged; separate referee and scientific priority open.

**Result.** Five mutually crossing soft pair cuts sharing one carrier have an exact additive rank at the usual linear quarter cutoff, although their ranges become nearly parallel and their hard union has no uniform frame cost. At the first possible excess of the one-carrier interpolation capacity, all actual invariant relations are classified by one primitive residue tuple and an explicit invariant multiplicity. In particular the loss of independence over the localized field does **not** imply loss on the physical invariant space.

## 1. Original multidegrees and the one-center interpolation capacity

Take six SU(2) highest weight slots with center 0 of weight n, leaf slots of weights n_i, and any remaining spectator slots of their original weights. Work in complex multihomogeneous binary spinors. Write [ij] for the determinant of slots i and j. This is the actual invariant realization of the Gauss-singlet Hilbert space, not a choice of random tensor components.

At each selected leaf j, a nonempty soft pair cutoff is the inclusive highest weight K_j. Let
\[
 m_j=\max\{0,\lceil(n+n_j-K_j)/2\rceil\},\qquad
 s_j=n-m_j+1,\qquad k=\#\{\text{selected nonempty pairs}\}.
\]
A cut with m_j>min(n,n_j) is empty and is discarded. Exact parity is kept: allowed pair highest weights are |n−n_j|, |n−n_j|+2,…,n+n_j. Multiplication by [0j]^{m_j} from bidegrees (n−m_j,n_j−m_j) is injective and SU(2)-equivariant; by multiplicity-free Clebsch–Gordan it selects exactly the retained lowest summands. Thus the physical pair range U_j consists **exactly** of polynomials at the original multidegree divisible by [0j]^{m_j}.

Temporarily retain the full fraction field K of all noncenter spinor coordinates, and view the collection as degree-n forms in slot 0. Put ℓ_j=[0j], a linear form in that slot. The localized test spaces B_j=ℓ_j^{m_j}Sym^{s_j−1}K² have dimensions s_j; the ℓ_j are pairwise nonproportional over K. Under the nondegenerate apolar pairing, B_j^⊥ consists of degree-n dual binary forms divisible by the linear factor of the point ℓ_j to power s_j. This follows by placing ℓ_j along the first coordinate and pairing monomials. Their intersection is divisible by the product of those powers, since the points are distinct. Consequently the sum of the B_j has rank min(n+1, Σ_j s_j). This is the two-variable Hermite interpolation case of known power-ideal/fat-point duality, not a new interpolation theorem; compare [Emsalem–Iarrobino, Theorem I](https://staff.math.su.se/shapiro/ProblemSolving/IarrobinoI.pdf) and [Migliore–Miró-Roig–Nagel, Theorem 3.3](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10).

If Σs_j≤n+1, then the original **physical** synthesis ⊕U_j→H is injective, since any actual invariant relation would localize to a relation in ⊕B_j. This proves exact rank equal to the sum of the genuine pair ranks at possibly unequal labels; each individual rank is obtained by the usual product of Clebsch–Gordan multiplicities across its complementary cut. No denominator is cleared in this direction.

For equal labels n, let q_j=⌊K_j/2⌋ (capped at n). Then s_j=q_j+1. In particular the five cuts at a common center are direct for the usual inclusive highest-weight cutoff ⌊n/4⌋ for all n≥11. This is inside the linear regime, not the earlier O(√n) all-cut frame. It makes no claim about cuts not incident to the center or the full 25-cut rank.

## 2. First localized overload: an exact polynomial generator with the right degrees

Assume k≥2 and Σs_j=n+2, the first excess. Over K the kernel of ⊕B_j→Sym^n K² has dimension one. It has this explicit generator. On P¹ for an auxiliary spinor z form the invariant rational differential
\[
 \omega(z)=\frac{[0z]^n[z,dz]}{\prod_{j=1}^k[jz]^{s_j}} .
\]
The auxiliary homogeneity is zero since [z,dz] has degree two; its only poles are at the distinct leaf lines. Let R_j be the residue at the j-th line. The projective residue theorem gives Σ R_j=0, and R_j is in B_j: in a chart z=u_j+t u_\ell the residue differentiates the numerator at most s_j−1 times, leaving [0j]^{n−s_j+1}. The term with all s_j−1 derivatives on the numerator has nonzero coefficient over K and proves R_j≠0, since [0j] and [0ℓ] are independent center forms. This is an identity of invariant rational functions, with no continuum or positivity assumption.

Define
\[
 D=\prod_{i<j}[ij]^{s_i+s_j-1},\qquad P_j=D R_j
\]
where all factors in D are between leaves. Each P_j is a polynomial. In the chart z=u_j+t u_ℓ, the denominator factors [jz]=t[jℓ], [ℓz]=[ℓ j], and [hz]=[hj]+t[hℓ] for the other leaves show directly that the residue has a pole along [jℓ] of order at most s_j+s_ℓ−1 and along [hj] of order at most s_j+s_h−1, with no other denominators. Differentiate at most s_j−1 times. This both gives denominator clearance by D and keeps the required [0j]^{m_j} divisor.

Each P_j has degree n in the center and, in **every** leaf h, degree
\[
 D_h=\sum_{\ell\ne h}(s_h+s_\ell-1)-s_h
      =n+(k-3)(s_h-1).
\]
Indeed R_j has degree −s_h in leaf h under rescaling, by invariance of the residue under a change of local coordinate. All P_j have degree zero in unused spectators. The tuple is SU(2)-invariant since both the differential construction and D are invariant.

**Primitivity, including collisions.** In the polynomial ring of noncenter variables the tuple has no nonconstant common factor across all its center coefficients. Away from leaf bracket zeros, every R_j is nonzero as a center form by its lowest [0j] coefficient. Any common irreducible divisor therefore must be a leaf bracket. For a specific pair (j,h), take generic affine coordinates with t_j→t_h and all other leaf differences nonzero. In R_j the highest pole δ^{−(s_j+s_h−1)} comes uniquely from differentiating the h-denominator s_j−1 times. Its leading coefficient is a nonzero binomial multiple of [0j]^n times the remaining nonzero factors. Thus P_j is nonzero modulo [jh] on this generic collision, so [jh] is not a common divisor. This checks the exact pole and rules out hidden rational poles in the inverse argument. Additional spectator variables do not introduce a common divisor.

Now any original relation is a K-multiple of P. If a reduced rational scalar A/B multiplies this primitive tuple into polynomials, every center coefficient must be divisible by B, so B is a unit. Hence the multiplier is a polynomial in the noncenter spinors. Its leaf degrees must be n_h−D_h, and its unused spectator degrees are unchanged. Since the tuple is invariant and nonzero, the scalar is invariant too (cancel one component in the integral domain); the converse is immediate by multiplication. Therefore the physical kernel at **exactly** Σs_j=n+2 is canonically the invariant multiplicity of the spectator list
\[
  (n_h-D_h)_{h\ {\rm selected}}\quad\text{and the remaining original weights},
\]
with any negative entry meaning zero. In particular the physical rank here is the sum of the individual pair ranks **minus this exact multiplicity**. This proves a multidegree statement, not just a generic rank of numeric coefficient matrices.

## 3. Three concrete consequences and the frame falsifier

1. **Three equal-label spokes on six equal slots.** If Σs_j=n+2, each D_h=n, so the multiplier depends only on the two unused weight-n slots and is proportional to their bracket to power n. Thus there is exactly one genuine original Gauss-singlet relation. Every two ranges at this threshold meet trivially: m_i+m_j=n+s_h>n by substituting Σs=n+2 with s_h the third capacity. Equivalently q_i+q_j=n−1−q_h<n. The relation is truly ternary, not inclusion/exclusion of pair intersections. For a larger excess on those three spokes choose reduced s_j (each ≥1) summing to n+2; the same witness proves non-independence in the larger cuts, not their exact rank.
2. **Four or five equal-label spokes at first overload.** If n>k−2, at least one s_h>1. Then D_h=n+(k−3)(s_h−1)>n, so no admissible scalar multiplier exists. Despite the one-dimensional localized kernel, the physical ranges remain independent at this first excess. If n=k−2 and all s=1, use the explicit multiplicity formula rather than extrapolating that exclusion. For unequal labels the same multiplicity handles both cases without a genericity assumption on actual spinor coordinates.
3. **No uniform hard frame despite linear directness.** At the equal-label five-spoke quarter cutoff the [exact crossing-angle control](PAIR-CUT-HANKEL-ANGLE-2026-12-10.md) supplies unit vectors in two of these same ranges with principal cosine→1. The synthesis operator U from their five-domain direct sum is injective. Its Gram U*U therefore has positive least eigenvalue, but testing the vector consisting of the two nearly opposite inputs divided by √2 bounds that eigenvalue by 1−cosine→0. The nonzero spectrum of ∑P_j=UU* on the hard range is the same. Thus the sharp rank cannot give a mesh-uniform form inequality R≤C∑P_j. This is an obstruction to transferring these linear-cutoff counts directly to the actual Wilson low band, not a claim of rank loss at quarter.

Apolarity and the residue theorem are established mathematics. The specific contribution is their exact degree-matched application to this simultaneous invariant rank and first primitive syzygy, with the failure of descent explicitly checked; nontrivial extension, priority and separate referee still open. There is no claim of all-cut linear rank, full higher-excess syzygies, physical spectrum, or a readiness upgrade. Multiple centers and triples require an actual multigraded quotient; localizing every spectator involved in some other cut can invert precisely the bracket that encoded that cut. The next useful manuscript test is a multigraded descent for two centers, not counting unrelated star increments.

[Exact algebra checks](verify-concurrent-cut-residues.mjs) independently verify Hermite ranks and cancelled residue identities including generic pair collisions modulo a large prime. The fixture checks 260 fiber ranks, 1,461 residue identities, 5,964 agreement cases between direct and cleared residues, 3,283 exact collision nonvanishings, and 1,988 degree identities. The characteristic-zero multigraded statements follow from the proof, not from those finite specializations.
