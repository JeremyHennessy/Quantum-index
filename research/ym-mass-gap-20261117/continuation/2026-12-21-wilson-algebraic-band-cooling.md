# Joint Wilson thermal cooling across an arbitrary fixed algebraic band

December 21, 2026 UTC · Track A C/D1 · base a19d29f75df289d55f5de4c09ce34fb04f277069. Compact SU(2) Wilson Hamiltonian in electric units at fixed spatial regulator, bounded-degree spatial lattice family, exact Gauss subspace and complete signed rest source. The [proportional-window result](2026-12-21-wilson-joint-thermal-window-cooling.md) advances to an entire band with an algebraically smaller lower endpoint.

**Theorem.** Fix p>1, 0<a<b and δ>0, and take the band I_g=[a g^p,b g], with g sufficiently small, B large and Bg≤c_*. Let Λ>0 be the uniform auxiliary electric Gauss floor in the preceding activated-variance theorem, for example the first one-link electric energy. The following implications hold uniformly in spatial volume, with the original Gibbs weights and no common-energy cutoff:

    B ≥ ((4p−4)+δ) log(1/g)/Λ   ⇒   ∫_(I_g) ω^(-5) μ_diss(dω) → 0;
    B ≥ ((5p−4)+δ) log(1/g)/Λ   ⇒   ∫_(I_g) ω^(-5) μ_fwd(dω) → 0.

Here B→∞, g→0 jointly under the displayed upper restriction Bg≤c_*. These are sufficient conditions, not sharp thresholds. In particular g^p is much smaller than the original proportional scale g, but p is fixed before g shrinks. The theorem does not control (0,a g^p), the fixed-g B→∞ regime, the actual calibrated continuum limit, or the physical mass gap.

## 1. Finite order chosen for the intended frequency band

For each fixed integer L≥2, perform the finite electric averaging construction of the [uncut normal form](2026-12-15-wilson-uncut-submagnetic-rest-bound.md) through degree L instead of five. At step j, conjugate by exp(g^j I V_j), where V_j is the remaining Hermitian coefficient, I is the bounded periodic electric inverse on the off-diagonal part, and [K,I V_j]=(1−E)V_j on D(K). The generators are gauge invariant with finite supports at every fixed j. The exact transformed Hamiltonian is

    H' = K+D+R,   D=Σ_(1≤j≤L)g^j D_j,   [K,D]=0,
    ||D||_loc≤C_L g,   ||R||_loc≤C_L g^(L+1).

For clarity on the extension in L: each new generator has fixed diameter, support cardinality, local incidence and norm for that L. In each nested commutator only the next support intersecting the current union contributes. At depth n this allows O_L(n+1) choices, and the Taylor factorial cancels the corresponding chain product. For the product of the finitely many conjugations, the multinomial sum accounts for the different generator lengths, still bounded by an exponential in total depth for small enough g. The root count and any preassigned exponential support-size weight cost at most an additional exponential in that depth. For the unbounded K, integrate the bounded [I V_j,K] under its conjugation; do not assume higher K commutators. This gives a local absolutely convergent expansion for each finite construction, with all constants allowed to depend on L; no limit as L→∞ at fixed g is claimed. Applying the same degree bookkeeping to the bounded magnetic source, the signed nonzero pair amplitude before volume normalization is

    2Q + 2J + 2T_o + 2E_0,
    Q=H'−D,   [H',Q]=[D,R]=O_loc(g^(L+2)),
    J=O_loc(g²),  E(J)=J,   E(T_o)=0,   E_0=O_loc(g^(L+1)).

At first degree the two diagonal magnetic coefficients cancel exactly. Taking the electric average separately on supported summands of D and J preserves the coefficients, gauge invariance, support and local norms, and gives a decomposition termwise commuting with its local K.

## 2. Three off-electric solves; no repeated domain assumption

Set Y_0=T_o. For j=1,2,3, solve [K+D,Y_j]=Y_(j−1) through degree L by determining the coefficients in ascending degree: at a given degree invert by I the known RHS after moving previously determined D commutators to the RHS. The space E=0 is invariant under [D,·], so no unwanted electric diagonal needs to be inverted. Each Y_j is O_loc(g); each polynomial coefficient has exactly one bounded K commutator by its outer I, and Y_j alternates between Hermitian and anti-Hermitian. The exact form equations are Y_(j−1)=[H',Y_j]+E_j, with E_j=O_loc(g^(L+1)) because the unmatched polynomial terms and the commutator with R have that bound. Thus on a positive **physical** difference ω,

    (T_o)_mn = ω³(Y_3)_mn + (E_1)_mn + ω(E_2)_mn + ω²(E_3)_mn.

This writes exact matrix entries; it does not assert that an arbitrary local operator admits three bounded commutators with K. The identity also preserves signs before norm comparison: the triangle inequality is on the original common weighted pair array. The [finite-order prethermal method](https://arxiv.org/abs/1509.05386) is context, not an imported theorem about compact unbounded links.

## 3. Integrate the band in one pass, without a dyadic logarithm

The earlier activated polymer proof for any electric-diagonal bounded source gives in H' (exact Gauss Gibbs state)

    Var(J)/N ≤ C_L g^4 [exp(−Λ B) + B g^(L+1)].

The first term marks a true nonvacuum Gauss electric component; the second is analytic continuity from D to the true R in the same period. The proof's small parameters remain exp(−B_0 k_min), B||D||_loc and B||R||_loc, with fixed large B_0; choose c_* and g_* for this L. For every other bounded O_loc(g^m) term the full Gauss polymer variance is O(g^(2m)) per site. Each variance controls the total positive forward weight of its transition amplitudes, not only one shell; this remains true for complex or anti-Hermitian terms by ordered covariance, or separating real and imaginary parts. Constants in Q estimates use the bounded [H',Q] and divide by the true ω>0 on I_g only. The total integrated inverse-fifth with forward weights is at most a constant times

    g^(4−5p)[exp(−ΛB) + B g^(L+1)]
       + g^(2L+4−7p) + g^(2L+2−5p) + g³.                     (F)

Indeed the J and E terms cost a supremum of ω^(-5), the Q term gains one ω^(-1) in amplitude before squaring, and the squared ω³ multiple of Y_3 supplies ω^6, which leaves one positive ω power against ω^(-5), bounded by b g. The Q cost is paid using one bounded form, never by repeated division of the original unbounded K.

For the dissipative integral apply the exact detailed-balance gain at each ω, at most Bω, before the supremum. Its upper bound is

    B {g^(4−4p)[exp(−ΛB) + B g^(L+1)]
       + g^(2L+4−6p) + g^(2L+2−4p) + g⁴}.                   (D)

The Y term now leaves ω². These estimates keep the same unweighted electric vacuum subtraction as in the prior bound and require no "number of shells" factor. Some error bounds would already work with two off-electric solves, but for the forward integral at p≥2 the resulting worst term g^(2−p) would not vanish.

Take L=ceil(5p)+1, and shrink the permitted g bounds for this finite L. With B≤c_*/g all polynomial remainder terms in (F) and (D) vanish by a strictly positive exponent. For the thermal term in (F), the stated log-cooling condition gives O(g^δ). In (D), use that B exp(−Λ B) is decreasing for B≥1/Λ; the supremum from the stated lower log endpoint is O(log(1/g)g^δ) after its g^(4−4p) normalization. In particular no crude replacement B≤c_*/g is needed for this activation term. This proves both conclusions.

## 4. Controls, limitation and pivot

Fixed-B connected bright witnesses at ω proportional to g do not contradict this result: they escape the assumed cooling conditions. The argument is independent of the volume but depends on p and does not bound spectra with appreciable source weight at superalgebraically small frequencies, or an uncovered near-zero interval at each fixed g. One may put positive spectral mass at exp(−1/g) without touching any fixed algebraic test band once g is sufficiently small; a finite inverse moment cannot be inferred from these band limits even if every fixed p is paid. Same-period detailed balance, heat activation and three off-electric equations do not give exponential clustering of the continuum vacuum or dense physical overlap. Maxwell and logarithmically soft spectra remain governing negative controls for that step. Do not push L indefinitely as a substitute for a bound at zero; pivot to the complete signed vacuum source or a genuine retained-sector physical uncertainty/correlation inequality below the excluded interval.

[Exact exponent and omitted-tail checks](verify-wilson-algebraic-band-cooling-2026-12-21.mjs) verify the combined powers with rational p, including cases where two inversions fail. These checks do not replace the operator proof or the original full Gauss polymer analysis.
