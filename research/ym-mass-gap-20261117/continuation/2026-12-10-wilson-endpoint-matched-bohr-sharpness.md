# Exact endpoint matching pays only one Bohr power for a class of true Wilson derivatives

December 10 UTC · Track A D1 · actual compact SU(2) fixed-spatial comparison. Even exact equality of the two action values at both ends of a coupling interval, exact first-order matching at its start, and the correct finite-coupling curvature scale do not guarantee more than the inverse-square payment on the previously identified soft bands. Two bona fide coupling paths with these properties through the **same** interacting Wilson kernel distinguish what was proved for a matched ray from what the complete native stress still needs.

## 1. Compare derivatives of two exact laws at the same page

Use the [actual Wilson transfer and full eight-fundamental cluster](2026-12-10-wilson-matched-ray-bohr-payment.md), spatial side seven, \(a=\beta^{-1}\), \(s=\beta^{-8}\), magnetic \(M_u=\exp(uV/2)\). All non-x temporal couplings stay at \(\beta\). Set, for \(0\le u\le s\),
\[
 p(u)=u^2(u-s)/s,\qquad f_\pm(u)=u\pm\beta p(u),
 \qquad T_\pm(u)=M_uK(\beta+\beta^2 f_\pm(u))M_u .
\]
\(K(x)\) here varies the common x-link temporal coupling only; \(K\) includes all Gauss projection and all other actual links. There is no transfer replacement. The paths satisfy
\[
 f_\pm(0)=0,\quad f_\pm(s)=s,\quad f_\pm'(0)=1,\quad
 f_\pm'(s)=1\pm\beta s,\quad |f_\pm''(u)|\le4\beta .
\]
They are increasing for sufficiently large \(\beta\); in particular they are admissible positive temporal couplings throughout the interval. The paths are fixed algebraically by \(\beta\), not by inspecting states or outcomes. They share the complete transfer at the measurement point, its physical energy bands, vacuum divisor, guards and original thermal distribution. Differentiating in the genuine physical direction \(u/a\), use \(J_\pm=T_\pm'(s)/\|T(s)\|\); differentiation of the vacuum divisor would only change a diagonal insertion. Exactly, not up to a secant error,
\[
 J_\pm=J_{\rm ray}\pm\beta s\,J_x,\qquad
 J_x=\beta^2 M_s(\partial_x K)(\beta+\beta^2s)M_s/\|T(s)\|.
\]
Thus both paths have the same initial direction and secant and attain the established \(O(\omega)\) upper bound on distinct-slope bands. We now show the two marked responses cannot both improve this power.

## 2. An off-diagonal matrix element that measures the mismatch

Use the two-strip witness in the [actual single-face comparison](2026-12-10-wilson-magnetic-derivative-low-band.md). Within the complete unperturbed slope matrix, its two-dimensional reducing block has \(D=\operatorname{diag}(6,9)\) and off-diagonal magnetic entry \(1/8\). The two distinct slopes have separation \(g_*=\sqrt{145}/4>0\). Let \(u_-,u_+\) be the exact slope eigenvectors. Independently compute \(\|[D,S]\|_{HS}^2=2(3/8)^2\); hence the squared matrix element of \(D\) between them is \(9/580\). The original band frequency is \(\beta s(g_*+o(1))\), with no zero-frequency atom in the pair.

Let \(u_{\pm,\beta}\) be the normalized projections of these vectors into their actual moving whole slope bands. Multiplicities need not be one. On the full cluster \(J_x\) converges in polar coordinates to \(D\): the same finite-beta derivative and \(O(\beta s)\) exterior leakage proved for the ray apply to its separate x term. Specifically, its P block is \(kD_\beta+O(\beta s)\) before dividing by \(\|T\|\to1\); the two bounded magnetic multipliers make an \(O(\beta s)\) operator error and the exterior kinetic derivative has norm \(O(\beta)\), preserves P and contributes \(O(\beta^3s^2)\). The finite-beta slope converges to \(D\) using the [fixed-label Bessel derivative](https://dlmf.nist.gov/10.40). Projection into the two actual slope bands converges in norm after polar identification, so
\[
 |\langle u_{-,\beta},J_xu_{+,\beta}\rangle|^2\longrightarrow9/580.
\]
In particular this is not a conjecture about the second-order expansion of the linear ray.

Use \(w_{ij}(J)=\lambda_i^{N-2}\exp(-2h_0a\omega_{ij})|J_{ij}|^2/Z_N\) from the previous exact original-period guard identity, with ordered lower/upper energy bands and \(Na\to B>0\). Restrict to those two whole bands. All weights multiplying the squared entries approach \(w_*=\exp(-12B)/Z_E(B)>0\) uniformly there. On this fixed finite-dimensional block, the guarded inverse-\(q\) weight of \(J\) is a squared norm with **identical** positive weights for the two sources. Thus, denoting its restricted value by \(I_q(J)\), the exact parallelogram identity gives
\[
 I_q(J_+)+I_q(J_-)
 =2I_q(J_{\rm ray})+2(\beta s)^2 I_q(J_x).
\]
The block Hilbert–Schmidt norm dominates the projected unit-vector matrix element just computed, so
\[
 \liminf_{\beta\to\infty} (\beta s)^{q-2}
   \bigl(I_q(J_+)+I_q(J_-)\bigr)
 \ \ge\ 2w_* g_*^{-q}(9/580) .
\]
For \(q=2\) this gives a nonzero inverse-square floor for the pair even though the ordinary response weight goes to zero. For every \(q>2\) the sum diverges at order \((\beta s)^{2-q}\); the reverse bound on this fixed block follows from the already established \(O(\omega)\) bound for each mark. By the unweighted matrix difference itself, one fixed sign has at least a constant times \(\beta s\) on an infinite subsequence; the same subsequence works for every fixed \(q>2\). This does not claim that both marks fail separately or that the undeformed linear ray fails. Equal-energy subtraction does not remove the tested weight.

## 3. What exact source qualification would have to pay

More generally, for two marks on this page differing by \(\delta_\beta J_x\) up to any term that is diagonal in the transfer spectrum, their difference has inverse-\(q\) block norm squared comparable to \(|\delta_\beta|^2(\beta s)^{-q}\). A necessary condition for *both* to be uniformly qualified on this block is \(\delta_\beta=O((\beta s)^{q/2})\). For \(q=2\) and a comparison with the genuinely paid ray this is also sufficient for bounded cost on the block, by the norm triangle inequality and the bounded moving cluster. This establishes a sharp robustness scale for the claimed comparison; a matching formal first derivative at the starting coupling or an unchanged underlying state and endpoint profile do not supply it. A better bound at \(q>2\) needs more than first-order source matching and the natural \(O(\beta)\) curvature bound.

The [fixed selected native trace](2026-12-09-native-choice-slot-credit-bohr.md) is not either of these uniform anisotropic derivatives. No assertion is made about its precise tangent, its ultraviolet normalization, or its full covariance of exterior means. A bound on this example's finite-period Bohr exponent \(q\) is **not** the native continuum mass-squared exponent \(5/2\); the [ordered source comparison](2026-12-04-native-ordered-bohr-limit-fixed-frequency-certificate.md) must be retained for that inference. Nevertheless the example is already gapped in its vacuum channel, interacting, and preserves strictly positive excited-to-excited transitions, proving that neither generic exact endpoint alignment nor a uniform gap in the vacuum can supply higher inverse powers from the matched-ray mechanism. It rules out a proposed inference rather than a mass gap. Maxwell, log-soft spectra, hidden states, vacuum/source and volume distinctions remain mandatory controls. Pivot from repeating local derivative matching to a weighted estimate for the literal, signed, spatially smeared source.

[Reproducible internal checks](verify-wilson-endpoint-matched-bohr-sharpness.mjs) reconstruct the exact coupling endpoints, initial and terminal derivatives, curvature bound, and the commutator quotient; additionally check the guarded weighted parallelogram and distinct power scaling. These support rather than replace the analytic comparisons and are not external or independent referee review.
