# Sharp growing partial-color cutoff cost in the genuine Wilson transfer

December 11, 2026 UTC · Track B with Track A compression control · base a559510fdfdbeb8c672102f2e942cb78d85e406a · frozen manuscript unchanged.

**Result.** A positive central minorant upgrades the [actual interacting partial-singlet floor](ACTUAL-WILSON-SOFT-SINGLET-LOWER-2026-12-11.md) to all growing cutoffs. On the same original Wilson Gibbs period, the discarded mass for the simultaneous specified proper-subset cuts has, up to constants per mark, weight \(\prod_i \min(1,d(J_i)\beta^{-3/2})\), with \(d(J)=\sum_{n=0}^J(n+1)^2\). On the qualified upper-bound geometries this matches the full cutoff **rank** dependence as well as the coupling power, and the true interacting vacuum projection has the same squared order. A hard midpoint deletion loses at least this weight in the original-period partition. This rules out treating a fixed number of thermal-size proper-color deletions as a vanishing perturbation, but does not identify that projection with the raw swap labels or determine the physical stress signal.

## 1. A nonnegative actual SU(2) kernel below the hard cut

In probability Haar, set \(D_j(h)=\sum_{n=0}^j(n+1)\chi_n(h)\) with \(\chi_n\) the real SU(2) character of highest weight n, and \(\Phi_j(h)=D_j(h)^2/d(j)\). This is a nonnegative central inversion-symmetric probability density, by orthogonality of the characters. Given target \(J\ge0\) use \(j=\lfloor J/2\rfloor\). The Clebsch–Gordan character product rule implies all its character coefficients are nonnegative and supported at highest weight \(\le2j\). For any unitary partial-rotation action \(L_h\) (on a fixed subset of incident links of a star), the group average
\[
 F_j=\int\Phi_j(h)L_h\,dh
\]
is central. On irrep n it is the scalar \(t_n=(n+1)^{-1}\int\Phi_j\chi_n\,dh\); from the coefficient positivity \(t_n\ge0\), and from \(|\chi_n|\le n+1\) and probability normalization \(t_n\le1\). Therefore
\[
                  0\le F_j\le P_{\le J}.
\tag{1}
\]
This construction uses standard Peter–Weyl theory and the elementary tensor-product rule. The square is pointwise on the group, not an operator square of a signed cutoff. It is essential to replace the signed Dirichlet kernel by a **nonnegative density with a spectrally dominated operator**; a lower bound on an integral of the signed projector kernel outside a cap would not follow. Each average commutes with the full Gauss projection by conjugation invariance and with the temporal kinetic convolution by bi-invariance. For distinct vertices the partial group actions all commute, including their opposite ends of a shared link. The products in (1) preserve order by functional calculus of the commuting positive operators; no simultaneous statement for several incompatible cuts at the same star is used.

## 2. Exact Wilson seam and uniform lower bound

Use \(A=K^{1/2}M^2K^{1/2}/\Lambda\) on the physical support, with the original compact link kinetic \(K\), complete spatial weight \(M^2\) and top eigenvalue \(\Lambda\), as in the [exact partial-singlet trace](ACTUAL-WILSON-SOFT-SINGLET-LOWER-2026-12-11.md#1-genuine-compact-wilson-trace-with-partial-group-rotations). In the trace at period N, the true phase-inverted group integrals with weight \(\prod_i\Phi_{j_i}\) can still be put at the closing kinetic seam. The original site spatial weights and full Gauss factor stay untouched. Apply the same independent-inversion Jensen estimate **pointwise in every unmodified Wilson path**. For a star with \(d_i^{\rm link}\) selected incident links at most six, write
\[
 L_j(\lambda)=\int \Phi_j(h)e^{-\lambda(1-\operatorname{Re}\operatorname{Tr}h/2)}\,dh .
\]
The regularized insertion, which has a positive path density for this purpose, has normalized trace at least \(\prod_i L_{j_i}(\beta d_i^{\rm link})\). This only uses inversion symmetry and positivity of each \(\Phi_j\). Apply (1) and positivity of the true \(A^N\) to transfer this bound to the hard projector's Gibbs weight. An unchanged nonnegative path weight can also be inserted in the **regularized** comparison at the same pointwise step; this does not assert a hard signed-path ordering.

For angles \(0\le\theta\le r=c\min((j+1)^{-1},\lambda^{-1/2})\), \(\lambda\ge1\), the sine formula for characters gives \(\chi_n(\theta)\ge(2/\pi)(n+1)\) for every \(n\le j\) when c is small. Thus \(\Phi_j\ge (2/\pi)^2 d(j)\) on the cap, the Wilson exponential is bounded below, and its Haar mass is at least a constant times \(r^3\). Conversely \(\Phi_j\le d(j)\) everywhere and its integral is one. Together with the elementary Wilson Haar integral \(I_\lambda\asymp \lambda^{-3/2}\) this proves
\[
 c_1\min(1,d(j)\lambda^{-3/2})\le L_j(\lambda)
           \le\min(1,d(j)I_\lambda).
\tag{2}
\]
Since \(d(\lfloor J/2\rfloor)\) and \(d(J)\) are uniformly comparable for integers \(J\ge0\), (2) applies to the desired scale. In particular, with \(P=\prod_i P_{\le J_i}\), \(Z_N=\operatorname{Tr}A^N\), and \(R_i=\min(1,d(J_i)\beta^{-3/2})\),
\[
 \boxed{\quad p_N=\operatorname{Tr}(P A^N)/Z_N\ \ge\ c_2^m\prod_i R_i.\quad}
\tag{3}
\]
All constants in (3) are independent of \(N,\beta\ge1,J_i\), and finite spatial volume. It is valid for distinct marked stars, including selected shared links. On the separated compatible geometries of the [rank-sensitive upper estimate (4)](RANK-SENSITIVE-WILSON-MIDPOINT-2026-12-11.md), with its original-period condition, \(p_N\le C_2^m\prod_i R_i\). To cap individually, omit any high marks with \(d(J_i)\beta^{-3/2}\ge1\) before using that upper estimate on the remaining subset; the full product of projectors is below the subset product. Take \(N\to\infty\) at each fixed spatial regulator and coupling for the unique actual physical vacuum, as in the singlet argument. Then \(\|P\psi_{\rm mid}\|^2\) has the lower order (3); the previously proved low-band upper estimate applies on its own geometry and includes the vacuum. In particular the full low-band norm at fixed band parameter u including vacuum has the same cutoff-factor order after taking the square root (with the existing upper \(e^{u/2}\) factor). This is not a uniform statement about every low excited vector separately.

## 3. A necessary price for actual hard deletion, not a stress estimate

Let \(Q=I-P\) and \(Z_Q=\operatorname{Tr}(Q A Q)^N\) on the compressed support (the site-side equivalent has the same nonzero spectrum). Evaluating scalar Jensen in the eigenvectors of \(Q A Q\) gives \(Z_Q\le\operatorname{Tr}(Q A^N)\), so \(1-Z_Q/Z_N\ge p_N\). The earlier trace-convexity upper estimate is \(1-Z_Q/Z_N\le Np_N\); the new lower holds even if Q and A do not commute. Therefore a **fixed** number of cutoffs with \(J_i+1\) each comparable to \(\sqrt\beta\) has an order-one floor (with constants depending on those comparability ratios and m), for both true vacuum exclusion and same-period partition loss. More separated marks can still make the product small. The loss floor for the unnormalized partition does **not** force a matching difference in normalized observables; indeed even multiplying a transfer by a common scalar changes the partition without changing those normalized observables. The hard signed marked-amplitude budget is separate.

The finite projector multiplication, SU(2) spectral minorant, Haar cap and trace ingredients are classical. The quantitative matching statement uses the genuine original Wilson periodic midpoint and its exact kinetic sign-average, not an independent electric law. [Draper–Gupta §§3.2–3.3](https://arxiv.org/html/2610.23681v1#S3.SS2) show the applicable representation/seam construction and measure anisotropic examples; that construction alone does not give (2)–(3) in the actual isotropic Gibbs law. The new floor, together with the previous original upper estimate, is a substantive extension of the project's result, not an assertion of worldwide priority. Preserve readiness B, separate referee, and the frozen manuscript. The cutoff floor cannot explain a physical threshold, signed-stress overlap or the inverse-5/2 moment; massless and hidden-state controls still apply.

[Fixture](verify-growing-cutoff-wilson-sharpness.mjs): 3,136 exact character-coefficient inequalities, 60 growing-cutoff Haar quadratures, 5,488 exact ordered/compressed trace inequalities. These corroborate the finite derivation, not a continuum simulation or independent referee.
