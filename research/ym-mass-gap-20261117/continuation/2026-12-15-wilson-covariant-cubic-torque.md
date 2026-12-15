# Compact Wilson torque: an exact covariant cubic defect bound

December 15, 2026 UTC · Track A C/D1 · exact base 206844e2d231168a1cee3dd5419a45dcdd05c2e1 · research only.

**Result.** For the original SU(2) energy current at zero momentum on a periodic spatial cubic lattice with nondegenerate elementary faces, the previously identified magnetic multiplication commutator satisfies
\[
 |[bP,I_\nu](U)|\le C b\sum_p (2h_p(U))^{3/2},\qquad h_p=1-\operatorname{Re}U_p.
\]
There is a local gauge-invariant representative of the total torque whose absolute value at each site is at most a fixed sum of these cubic plaquette defects in its neighborhood. This is a global-in-configuration identity and bound: no gauge fixing, small links, \(\log U_p\) branches, typical-field restriction, or volume-dependent constant. It concerns the **magnetic multiplication part**, not the kinetic commutator, thermal spectral weight or a continuum-normalized response.

## 1. Exact reduction before estimating

Write \(T_j f(x)=\operatorname{Ad}_{U_j(x)} f(x+\hat j)\) on site Lie-algebra vectors (use the same notation on quaternions), \(D_j=1-T_j\), \(S=1+T_\nu^{-1}\), and \(F_{ij}=\operatorname{Im}U_{ij}(x)\). The plaquette is based at \(x\); the \(ji\) order is the inverse, so \(F_{ji}=-F_{ij}\). The periodic shift \(T_j\) is unitary in the real trace inner product. The signed upper gradient is minus the backward-transported \(F\); the lower gradient is \(F\) itself. Thus on a link beginning at \(x\), the coefficient of the magnetic force is \(\sum_j D_j^*F_{ij}\), and that of the current is \(S F_{i\nu}\). The literal gradient formula is the one in [the exact cubic nonconservation calculation](2026-12-15-wilson-total-current-torque.md). This fixes all orientation signs even with non-flat backgrounds.

Move \(D_j\) across the summed inner product, use antisymmetry, and let
\[
 E_{ij}=D_jF_{i\nu}-D_iF_{j\nu}-D_\nu F_{ij}.
\]
Then the entire torque divided by \(b\) is the sum over sites and unordered pairs \(i<j\) of
\[
 \left\langle F_{ij},
    S E_{ij}+[D_j,S]F_{i\nu}-[D_i,S]F_{j\nu}\right\rangle.
\]
Indeed the only deleted term is the paired diagonal \(\langle F_{ij},S D_\nu F_{ij}\rangle\) **summed over sites**, zero because \(S D_\nu=T_\nu^{-1}-T_\nu\). At the site level the deleted term is a discrete divergence, not pointwise zero. This step is for the homogeneous total current; the same identity at nonzero momentum has a separate derivative-on-test-function term.

## 2. Pay the two genuinely nonlinear terms

Let \(\delta_p=\|U_p-1\|=\sqrt{2h_p}\). For distinct \(i,j,k\), comparing the products of links along \(ijk\) and \(kji\) by adjacent swaps gives the exact cube identity
\[
 U_{ij}(T_j U_{ik})U_{jk}=(T_iU_{jk})U_{ik}(T_kU_{ij}).
\]
For instance the swaps on the first route pass through \(jik,jki\); those on the second pass through \(ikj,kij\). This is equality of the entire quaternion products, not an additive Bianchi assumption. Expand each product about 1 and take its imaginary part. The linear difference is \(D_kF_{ij}-D_jF_{ik}+D_iF_{jk}\). The remaining terms contain at least two local plaquette deviations. Since every \(\delta\le2\), their norm is at most a fixed sum of pair products of plaquette deviations on that cube. Set \(k=\nu\) to bound \(E_{ij}\); if an index repeats, \(E_{ij}=0\) identically.

Likewise \([D_j,S]\) is, up to sign, the difference of the covariant shifts along \(+\hat j,-\hat\nu\) and \(-\hat\nu,+\hat j\), evaluated on the same transported endpoint. Their transporters differ by conjugation by the intervening elementary plaquette (possibly inverted/base shifted). On a unitary quaternion adjoint action \(\|(\operatorname{Ad}_g-1)v\|\le2\|g-1\|\|v\|\), so the commutator costs one local \(\delta\) times one \(|F|\). The \(j=\nu\) commutator is zero. These bounds hold independently of the signs or magnitudes of individual links.

Finally \(|F_{ij}|\le\delta_{ij}\). Apply \(abc\le(a^3+b^3+c^3)/3\) to each exact product of three local defects. Each plaquette occurs only a bounded number of times in the site sum. This yields the theorem. All terms in the local representative are gauge-invariant inner products at the same site. The commuting tangent Maxwell term is identically zero; the exact three-link witness has \(\delta=O(t)\) and \(T_\nu=2t^3+O(t^4)\), excluding a generic uniform pointwise **quartic** replacement for this same total current.

## 3. Source weighting and its limit

For any probability law on links and any integrable \(W\) for which the right side exists, the same pointwise identity gives
\[
 |\mathbb E(W [bP,I_\nu])|\le C b\sum_p\mathbb E(|W|\delta_p^3).
\]
For a local representative \(R_x\), the sum can be restricted to its fixed finite stencil. The inequality holds without discarding exceptional fields and for the actual Wilson coordinate marginal; a quantum insertion may use this form only once its legitimate multiplication representation or diagonal density is identified. It does not supply a uniform *relative* source estimate without bounding the weighted right side. In particular, even if unweighted \(\mathbb E\delta^3=O(b^{-3/2})\), summing the absolute bound is extensive. It supplies neither \(\operatorname{Cov}(R_x,R_y)\) at physical separation nor a calibrated stress response. Coherent aligned residuals, rare source enhancement, logarithmically improved gapless spectra, hidden excitations and surviving neutral modes remain admissible controls. The inverse-\(5/2\) moment and physical threshold remain open.

**Literature and verification.** [Boguslavski, Lappi, Peuron and Singh, §3.2, Eqs. (51)–(52)](https://link.springer.com/article/10.1140/epjc/s10052-024-12725-6) distinguish the multiplicative cube law from an unavailable exact differential Bianchi identity for momentum conservation. The present estimate uses the former with an explicit quadratic defect, for the previously fixed quantum magnetic torque; it does not claim exact conservation or novelty over all lattice-stress literature. The independent [quaternion fixture](verify-wilson-covariant-cubic-torque-2026-12-15.mjs) compares literal tangent derivatives to the compact shift formula, both cube paths to the direct link-path ratio, and the reduced torque to the complete unmodified sum. It passed 440,892 scalar identity comparisons in 68 fields across four periodic sizes, including pure gauge, rough center configurations, noncommuting fields and 12 cubic witness checks (including after a gauge change). Fixtures do not replace the all-field argument.

**Next:** pay the original Wilson Gibbs covariance of this cubic representative in the actual source-weighted test (including the derivative-on-test term), or isolate the first covariance contribution that defeats local moment control. Do not reuse linear cancellation as a spectral estimate.
