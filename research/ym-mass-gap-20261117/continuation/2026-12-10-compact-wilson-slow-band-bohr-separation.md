# A compact Wilson slow sweep band with an empty physical infrared window

December 10, 2026 UTC · Track A D1/C · Base 091cb225bce7bc24960e68b546ddec963f88ebab.

**Result.** The all-window auxiliary slow-band charge in the [guarded original-law bath theorem](2026-12-10-native-wilson-bath-sweep-null.md) is not a fixed-window infrared estimate, even for exact interacting compact Wilson measures. On a genuine two-dimensional periodic SU(2) Wilson lattice at fixed physical circumference and period, four reflection-compatible baths on the **raw links** preserve a guarded center-even source in the complete normalized physical transfer. The source has no equal-energy matrix elements and no positive Bohr weight below a fixed threshold (including between arbitrarily excited states). Nevertheless its ambient sweep spectral mass in \([1-\gamma,1]\) is bounded below by a positive constant in the refinement limit for **every** \(\gamma/a^2\to\infty\). This is stronger than the preceding Gaussian check: the result uses the full compact Wilson law, no linearization or rare-field deletion, and every relevant normalization is held fixed. It falsifies extrapolating the unconditioned all-band estimate to frequency-specific infrared suppression. It is not a four-dimensional claim about the stress trace.

## 1. Exact physical law, including arbitrarily high states

Use a spatial circle of even \(m\ge4\) links, and time period \(N=4h\) with \(h\) a positive multiple of 32 and \(a=1/h\); the physical time period is 4. Use the action \(\sum_p\beta(1-\cos\theta(U_p))\) with unnormalized positive single plaquette weight \(v_\beta\), Haar normalizer \(z_\beta\), and \(\beta=m/(\kappa a)\), \(\kappa>0\) fixed. All expectations are in the original periodic probability law \(W\). Constants used below are uniform in \(m\); in particular one may take \(ma\to L>0\), in which case \(\beta\) has the usual area scaling \(L/(\kappa a^2)\). There are no spatial plaquettes in this two-dimensional comparator. The setup is not the logarithmically coupled four-dimensional regulator.

Fix temporal gauge inside one elementary stripe before averaging the final spatial gauge transform. Bare spatial links change by independent central increments of density \(v_\beta/z_\beta\); temporal-link integration implements the physical gauge projection and repeated stripes give the periodic trace. On the physical Hilbert space on the circle, gauge-invariant functions are class functions of its spatial holonomy \(g\), with normalized orthonormal characters \(\chi_j(g)\), \(j\ge0\) the highest weight (spin \(j/2\)). For each increment the representation integral is scalar by conjugation invariance, so multiplication of the \(m\) independent matrices gives eigenvalue \(\rho_j(\beta)^m\) on \(\chi_j\). Haar integration, \(\chi_j(\theta)=\sin((j+1)\theta)/\sin\theta\), and \(I_j-I_{j+2}=2(j+1)I_{j+1}/\beta\) give
\[
 \rho_j=\frac{I_{j+1}(\beta)}{I_1(\beta)},\quad
 z_\beta=e^{-\beta}\frac{2I_1(\beta)}{\beta},\quad
 Z_{\rm bare}=z_\beta^{mN} Z,\qquad Z=\sum_{j\ge0}\rho_j^{mN}.
\]
Thus the physical positive one-step operator \(A\) in vacuum units has eigenvalues \(e^{-a E_j}=\rho_j^m\); \(E_0=0\). The strictly positive spectrum is supported by the characters. This is the usual character solution in this dimension; compare [Diakonov and Petrov, eq. (11) and §4, eqs. (21)–(23)](https://arxiv.org/pdf/hep-th/9912268#page=9) for the Wilson character mechanism and [Lüscher's original transfer construction](https://bib-pubdb1.desy.de/record/396349) for the gauge-projected transfer setting. Neither is cited as a source for the joint sweep comparison below.

Let \(q_\nu=I_{\nu+1}/I_\nu\) for integer \(\nu\ge1\). Positivity and \(q_\nu<1\) follow from the positive power series and the Riccati equation \(q'_\nu=1-q_\nu^2-(2\nu+1)q_\nu/\beta\): near zero \(q_\nu=\beta/(2\nu+2)+O(\beta^3)\), and the derivative at a potential crossing of 1 is negative. At a zero of \(q'_\nu\), differentiating the equation gives \(q''_\nu=(2\nu+1)q_\nu/\beta^2>0\), so the initially positive derivative cannot have a first zero. For \(\mu>\nu\), \(q_\mu<q_\nu\) initially and at a point of equality \(q_\mu'-q_\nu'<0\), so they cannot cross. Hence
\[
 \rho_j\le q_1^j,\qquad E_{n+2}-E_n\ge E_2>0.
\]
For fixed \(j\), the fixed-order Bessel expansion \(\rho_j=1-j(j+2)/(2\beta)+O_j(\beta^{-2})\) gives \(E_j\to E_j^*=\kappa j(j+2)/2\), uniformly over the specified \(m\)'s as \(a\to0\). In particular \(E_2^*=4\kappa\). Also \(E_j\ge jE_1\) and \(E_1\to 3\kappa/2\); the geometric bound on actual thermal occupancies gives \(Z\to Z_*=\sum_{j\ge0}e^{-4E_j^*}<\infty\) by dominated convergence. No upper-energy cutoff has been assumed. For an even character, the center transformation \(g\mapsto-g\) gives zero matrix elements between different parities. Thus all nonzero Bohr differences for such an insertion are at least \(E_2\) in absolute value, not just at low incoming energy.

## 2. Exact raw-link sweep at the original period

The four masks consist of spatial links on even time slices, spatial links on odd time slices, temporal links at even spatial sites, and temporal links at odd spatial sites. Each plaquette contains exactly one member of each mask. Product Haar and the original plaquette factors make each mask conditionally independent given its full raw complement. All masks are invariant under site reflections: for a temporal link one restores the orientation after reflection; its spatial site is unchanged. Real conditional innovations of all four masks then have zero reflected norm when the two guarded temporal supports involve disjoint free links. Concretely, \(R=U-P_iU\) has zero conditional mean, its reflected copy has the same property, and the conditional product factors. The exact positive-period identity
\[
  E_W[R\,\vartheta R]=Z^{-1}\operatorname{Tr}(A^{N-2h} L_R^\dagger L_R)
\]
then forces the supported insertion \(L_R\) to vanish (all eigenvalues of \(A\) on the physical Hilbert space are strictly positive). This applies to each actual conditional projection \(P_i\), not to an independent re-fit of a marginalized action. Each conditioning expands temporal support by at most a constant number of fine steps. Consequently for any fixed strictly interior physical support there is \(c_0>0\) such that for \(0\le \ell\le c_0/a\) the palindrome \(H^\ell=(Q^\dagger Q)^\ell\), \(Q=P_4P_3P_2P_1\), leaves the supported insertion unchanged inside the same original period and normalization.

## 3. \(a^2\) Dirichlet scale for a time-smeared holonomy

Let \(F=a\sum_{t=1}^{h-1} w_t\,\chi_j(g_t)\), where \(\sup|w_t|\le C_w\); center subtract if necessary. The expectation of \(\theta(U_p)^2\) is \(O(1/\beta)\) under the **ambient** Wilson law, uniformly in \(m,N\). In fact translation invariance and differentiation give
\[
 E_W(1-\cos\theta(U_p))
 = -\frac{\partial_\beta\log Z_{\rm bare}}{mN}
 = (1-q_1)-\frac{\partial_\beta\log Z}{mN}\le 1-q_1=O(\beta^{-1}).
\]
Termwise differentiation is valid at each finite \((m,N)\) by factorial decay of the \(I_{j+1}\) power series and its derivative locally in \(\beta\); \(\partial_\beta Z\ge0\) by the strict coupling monotonicity above. Use \(\theta^2\le (\pi^2/2)(1-\cos\theta)\) on \([0,\pi]\). This bound includes exceptional configurations; no discard or relative-error assertion is used.

For either spatial mask, freeze its complement and independently replace one selected spatial link by its conditional copy. The only altered term of \(F\) is the one at that time. By bi-invariance of the group angle metric and the Lipschitz property of the fixed character, the absolute change is bounded by \(a|w_t| C_j\) times the distance between the two link values. Choose one incident plaquette, whose other links are retained. The old and new plaquette holonomies are isometric images of those two link values; the triangle inequality at the group identity bounds the distance by the sum of their angles. Both marginals are the true original Wilson plaquette law, so the squared difference integrated over the unreplaced law and replacement is at most \(4a^2|w_t|^2 C_j^2 E_W\theta(U_p)^2\). Conditional product variance (the [Efron–Stein mechanism](https://doi.org/10.1214/aos/1176345462), also obtained by telescoping the product martingale) bounds the expected conditional variance by half the sum of these replacement squared differences. Temporal masks have zero initial Dirichlet cost because \(F\) only uses spatial links. Therefore
\[
 \sum_{i=1}^{4}\|(1-P_i)F\|_W^2
 \ \le\ C_j' a^2 m\,\beta^{-1}\sum_t w_t^2
 \ \le\ C_{j,w,\kappa} a^2.
\]
The factor \(m\) from the whole winding observable cancels against \(m/\beta=\kappa a\). This is not an estimate for pointwise truncation errors or for the unscaled variance of a single raw plaquette. Its gain requires the fixed physical smearing and a bounded Lipschitz character.

To pass to the full sweep, write \(F_i=P_iF_{i-1}\), \(F_0=F\), and \(r_i=\|(1-P_i)F\|\). Projection contraction gives \(\|F_{i-1}-F\|\le\sum_{k<i}r_k\). Pythagoras gives
\[
 \langle F,(1-H)F\rangle
 =\sum_i\|F_{i-1}-F_i\|^2
 \le \sum_i(\sum_{k\le i}r_k)^2\le16\sum_i r_i^2.
\]
For the full positive ambient spectral measure \(\nu_F\) of \(H\), without removing any typical joint variables,
\[
 \nu_F([0,1-\gamma))\le C_{j,w,\kappa}\,a^2/\gamma .
\]
Indeed the integral of \(1-\lambda\) is exactly the Dirichlet form. The same form gives \(\|F\|^2-\|H^\ell F\|^2\le 2\ell C a^2\) for every \(\ell\ge0\), by \(1-\lambda^{2\ell}\le 2\ell(1-\lambda)\); the identification of the *physical insertion* still needs the guard, unlike this ambient inequality.

## 4. Remove the whole plateau and keep real physical weight

Choose fixed even \(j\ge2\), \(d=h/8\), and an even nonnegative continuous bump \(\psi\not\equiv0\) with support in \([-1/32,1/32]\). Set \(b_k=\psi(ak)\) and
\[
 w_t=b_{t-h/2-d}+b_{t-h/2+d}-b_{t-h/2-2d}-b_{t-h/2+2d}.
\]
These weights are exactly midpoint even, strictly interior to the same unit physical block, and sum to zero on the grid. Time stationarity gives \(E_WF=0\). At every energy with \(E_u=E_v\), the summed insertion is zero because the two flanking transfer powers have product independent of \(t\). This also cancels the entire static piece of the physical two-insertion measure at the original period; it is not a mere subtraction of a global mean.

Let \(M_j\) multiply by \(\chi_j\) on the class functions. Then
\[
 L_F=a\sum_t w_t A^{h-t}M_j A^t .
\]
The vacuum-to-\(j\) matrix element of \(M_j\) is exactly 1. Factor the sum to find
\[
 (L_F)_{j0}=2e^{-E_j/2}
 \big(a\sum_k b_k e^{aE_j k}\big)
 [\cosh(E_j/8)-\cosh(E_j/4)] \ \longrightarrow\ \ell_j\ne0.
\]
The bracket is strictly negative at \(E_j^*>0\) and the Riemann integral of the bump is strictly positive after tilting. The original reflected norm is at least \(|(L_F)_{j0}|^2/Z\), by retaining the vacuum column (the mark is midpoint even). Since \(E_W[F\vartheta F]\le\|F\|_W^2\),
\[
 \liminf_{a\downarrow0}\nu_F([1-\gamma,1])
 \ \ge\ |\ell_j|^2/Z_* >0
 \quad\text{if }\gamma/a^2\to\infty .
\]
Together with the parity rule in §1, for small \(a\) the genuine positive physical window \((0,3\kappa]\) is **exactly empty** for this source, although the referenced \(K a\log(1/a)\) sweep band retains this strictly positive signal. Every fixed positive even highest weight supplies the same separation at its own actual finite physical excitation. Constants may depend on the chosen weight; this is not uniformity as \(j\to\infty\).

**Extensive gapped check.** Take any number of independent copies of the gauge system and use the source on just one copy. The partition factors for the others cancel in normalized correlations and original-frequency weights; an identity insertion on those copies changes no labels, even if total energies elsewhere become degenerate. The simultaneous product baths leave the source's \(H\)-spectral measure unchanged. Thus the obstruction does not require a small global normalized heat trace. Maxwell/logarithmically soft gapless and hidden-state controls remain required for actual four-dimensional work; this gapped compact example independently rules out interpreting the all-window slow band as a physical infrared band, even after exact plateau cancellation. No positivity of neutral magnetic matrix entries has been assumed.

## 5. Research decision

Do not spend another cycle trying to make the **entire** auxiliary slow band small by improving universal local sweep estimates. Even at the finer scale above, in this compact comparator that would incorrectly discard normal nonzero-frequency signal. The exact guarded transfer identity remains valid and useful. The next approach must track a specified *physical frequency window* or directly control the connected retained neutral interaction under the actual Wilson law, in the literal normalized four-dimensional source units. We do not conclude that the four-dimensional stress has such a floor, that a Wilson-specific filtered estimate is impossible, that the first inverse-5/2 moment is finite, or that the Clay problem is solved.

[Reproducible fixture](verify-compact-wilson-slow-band-bohr-separation.js): 1,666,570 exact support, weight and mask checks; 3,363 numerical Bessel order/coupling, Haar quadrature, finite-period and insertion cross-checks. Both axes refine at fixed physical scales in the final family: \(a=1/512,m=512,\kappa=1\), \(E_2=4.0000076294\) and vacuum-column reflected lower bound \(1.2350\times10^{-5}\) for the test bump. Numerical checks illustrate the exact formulas; they are not a sampling experiment, a separate referee, or a novelty certification.
