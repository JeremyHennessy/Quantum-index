# Endpoint fourth moments of the signed Maxwell energy density: a sharp time-guard test

December 11, 2026 UTC · Track A C/D1 · base f3192e77172a341a338ae06b72951864f12b5ccc.

**Result.** In the original periodic free transverse Maxwell comparator, the full signed electric-plus-magnetic energy-density insertion has an exactly computable conditional fourth-moment budget at the ends of a physical time slab. At fixed nonzero momentum its endpoint \(L^4\) norm grows like \(\min(\Lambda,\ell^{-1})^{1/2}\) as the time clearance \(\ell\) closes (spatial ultraviolet cutoff \(\Lambda\)). The magnetic-only square grows as the \(5/2\) power. Thus even the two-power cancellation in the complete opposing signs does not justify removing the time guard or relying on smooth spatial smearing alone. A bounded **actual time average** does give a uniform fourth moment in this comparator, even when its support touches an endpoint. This is a control for the energy-density route to the trace moment, not a computation of the interacting Wilson source, and not a gap estimate.

## 1. The full signed endpoint mark, under the true original period

Use the physical spatial torus of side L and an original Euclidean thermal period B. Fix a slab \([0,D]\) with \(0<D<B\), for definiteness \(B\ge 2D>0\). Keep the original joint law of both ends. Take all nonzero transverse modes \(k\in(2\pi/L)\mathbb Z^3\) with \(|k|\le\Lambda\), in the zero harmonic-flux/zero-mode fixed comparator. There is no restriction on thermal occupations of these modes. For each real transverse polarization the mode has oscillator frequency \(r=|k|\) and covariance
\[
 C_r(s)=\frac{e^{-rs}+e^{-r(B-s)}}{2r(1-e^{-rB})},\quad 0\le s\le B.
\]
This is the periodic Green function of \(-\partial_s^2+r^2\) with derivative jump \(-1\); its covariance at \((0,D)\), not a product of marginal endpoint distributions, is used below. The classical stress convention is \(\mathcal E=(|{\bf B}|^2-|{\bf E}_{\rm Eucl}|^2)/2\) up to an overall sign, with \({\bf B}=\nabla\times A\), \({\bf E}_{\rm Eucl}=\partial_s A\) in the physical transverse sector. This is the complete Gaussian energy density, not the identically zero free Maxwell trace. The role of a bounded full energy-density positive tube in the **interacting** trace problem is explained in [the native positive endpoint result](2026-12-10-native-positive-energy-density-shell.md); the continuum stress/projector convention there follows [Karateev §3.1, Eq. (3.49)](https://link.springer.com/article/10.1007/JHEP02%282022%29186).

Do not square a pathwise derivative of a Gaussian bridge. At fixed \(\Lambda\), use the symmetric finite difference \([A(s+\varepsilon/2)-A(s-\varepsilon/2)]/\varepsilon\) wholly inside the slab, Wick center both quadratic terms in the actual periodic law, and condition onto the endpoint sigma field \(\mathcal H\). **Then** take \(\varepsilon\to0\) at this fixed cutoff; for a time integral first trim \([0,\varepsilon/2)\) and \((D-\varepsilon/2,D]\). The centered conditional quadratic satisfies
\[
 \mathbb E[:XY:\mid\mathcal H]
   =:\mathbb E[X\mid\mathcal H]\,\mathbb E[Y\mid\mathcal H]:.
\]
Indeed the residual fields are centered Gaussian independent of the endpoint sigma field, and the residual covariance cancels exactly against the corresponding part of the original Wick centering. This is the usual Gaussian conditioning of Wick tensors (see [Janson, Gaussian Hilbert Spaces, chapters 3 and 9](https://doi.org/10.1017/CBO9780511526169.010)); the identity above already gives the elementary degree-two proof. At fixed \(\Lambda\) the projected mean is smooth in time; convergence of the conditional sources in \(L^4\) follows directly in finite Gaussian dimension. No unrestricted raw Euclidean electric-square random variable or simultaneous Wilson lattice limit is asserted.

The conditional mean of each transverse Fourier mode has an exact two-image representation:
\[
 m_k(s)=e^{-rs}L_k+e^{-r(D-s)}R_k,\quad
 (L_k,R_k)=\frac{(A_k(0)-e^{-rD}A_k(D),\ A_k(D)-e^{-rD}A_k(0))}
                   {1-e^{-2rD}}.
\]
This solves the true Dirichlet oscillator equation with the two prescribed endpoints. In the sum/difference polarizations of these **random** endpoint images, the covariance eigenvalues are
\[
 \lambda_\pm(r)=\frac{C_r(0)\pm C_r(D)}{(1\pm e^{-rD})^2}.
\]
For fixed B,D they are between \(c/r\) and \(C/r\) for \(rD\) larger than a fixed constant; at small r they are at most \(C/r^2\). For example \(C_r(0)-C_r(D)=(1-e^{-rD})(1-e^{-r(B-D)})/[2r(1-e^{-rB})]\). This comparison applies to the full two-side covariance, so it does not replace correlated endpoints by independent marginals.

## 2. Signed same-side cancellation and the positive fourth-moment test

For a real spatial probe \(\cos(q\cdot x)\) with allowed \(q\ne0\), use \(L^{-3/2}\) spatial Fourier normalization; equivalently compute a complex Fourier mode and take its real part. Write \(k+l=q,\ r=|k|,\ p=|l|\). Let \(\xi,\eta\) be transverse to \(k,l\) respectively. Within the same-side LL or RR image, the derivative signs are the same at the two slots. The exact scalar coefficient in the full energy-density quadratic, apart from its common factor \(1/2\), is
\[
 -(k\cdot l+rp)\,(\xi\cdot\eta)+(k\cdot\eta)(l\cdot\xi)
 =-\frac{|q|^2-(r-p)^2}{2}(\xi\cdot\eta)+(q\cdot\eta)(q\cdot\xi).       \tag{1}
\]
Thus it costs \(O(|q|^2)\), not \(O(|k|^2)\), without omitting a single transverse polarization. This is the exact electric-versus-magnetic cancellation. When \(q=0\) it vanishes. The LR and RL images have opposite derivative signs; their coefficient can be \(O(rp)\), but for \(r,p\) large and comparable their time factors \(e^{-rs-p(D-s)}\) and \(e^{-ps-r(D-s)}\) are bounded by \(e^{-c r D}\), uniformly in \(s\in[0,D]\). The q=0 cross image is exactly independent of s and exponentially filtered at high k. No q=0 bound is extrapolated to q≠0.

To test the full conditioned observable, let \(K(k,l;s)\) be its actual matrix on the two sides and transverse polarizations, with (1) and the cross-image coefficients including their stated exponentials. The Fourier Wick identity expresses the complex variance as
\[
 \frac{1}{2L^3}\sum_{k+l=q}
   \left\|\Sigma_k^{1/2} K(k,l;s)\Sigma_l^{1/2}\right\|_{\rm F}^2,        \tag{2}
\]
where the sum is over **ordered** retained pairs, \(\Sigma_k\) is the actual two-side covariance tensored with the transverse identity, \(K\) includes the unhalved tensor coefficients, and the \(1/2\) accounts for the two Wick contractions and the \(1/2\) in the energy. For a real cosine probe with \(q\ne0\), spatial translation invariance gives one half of the complex variance. In particular, the positive quadratic norm in (2) cannot hide destructive interference caused by discarding endpoint correlations: at high k covariance whitening is bounded above and below by the indicated multiples of \(1/\sqrt{|k|}\) in *all* endpoint directions. At fixed cutoff the real projected quantity is centered second Gaussian chaos. In its orthogonal diagonalization it is \(\sum_j \alpha_j(Z_j^2-1)\) with independent unit normal \(Z_j\). Its variance is \(2\sum_j\alpha_j^2\), and its fourth moment is \(12(\sum_j\alpha_j^2)^2+48\sum_j\alpha_j^4\). Thus its \(L^4\) lies between its \(L^2\) and \(15^{1/4}\) times that norm. This proof does not require a general hypercontractivity assumption.

## 3. Sharp guard scales and what a genuine time average pays

Write \(\ell=\min(s,D-s)>0\) and \(R=\min(\Lambda,\ell^{-1})\). First fix \(0<q_0\le |q|\le q_1\), D and B and take \(L\ge L_0>0\). At high \(r\ge C(1+|q|+D^{-1})\), \(p\asymp r\). The square in (2) is bounded by \(C[|q|^4 e^{-c r\ell}/r^2+r^2 e^{-c rD}]\). In three spatial dimensions radial lattice shell counts, after division by \(L^3\), give a bound \(C(1+R)\) for the sum (with constants uniform in the stated spatial volumes). Low modes are bounded using \(K=O(rp)\) and covariance eigenvalues at most \(C(1+r)/r^2\), so the zero-mode exclusion causes no spurious inverse low-energy estimate.

For a lower bound as \(R\to\infty\), select a shell \(r\in[R/8,R/4]\) in a cone with k nearly perpendicular to q. Then \(p\) remains in the cutoff and comparable to r, with \(|r-p|\le(3/4)|q|\) for all sufficiently large R. Take both polarizations along the unit vector normal to the \(k,l\) plane: the rank-one term in (1) vanishes but the first term is bounded below in absolute value by \(c|q|^2\). Select LL if the left endpoint is closest, RR otherwise; its heat factors are bounded below by a constant there. The full covariance lower bound and the \(c L^3R^3\) available lattice modes give a lower variance \(cR\). There is no cancellation with the other three images after taking the exact covariance norm in (2). Therefore at the fixed nonzero physical spatial scale
\[
 \|\mathbb E[:\mathcal E_q(s):\mid\mathcal H]\|_4\asymp R^{1/2}.
\]
Using the magnetic square without the opposing electric term leaves its same-side coefficient of size comparable to \(r^2\) on the same shell. The identical counting gives variance comparable to \(R^5\) and conditional \(L^4\) comparable to \(R^{5/2}\). At \(q=0\), the complete signed comparator remains uniformly bounded by the cross-image estimate instead. These statements concern the genuine normalized endpoint readout, not a pointwise supremum.

A smooth compact real spatial smear \(g\) with a nonzero Fourier component at a nonzero momentum has the same lower obstruction, not just a single plane wave: translation invariance makes the Fourier variances diagonal. For fixed compact g periodized on increasingly large boxes, its variance integrates that annulus with positive weights \(L^{-3}|\widehat g(q)|^2\). For the corresponding upper bound, the low region \(r,p\lesssim1+|q|\) costs \(O((1+|q|)^5)\) after mode counting, and the high bound above contributes at most the same polynomial times \(1+R\); rapid decay of the fixed spatial test makes the sum uniform. This extends the full signed result to genuine smooth compact spatial smearing as \(R\to\infty\), with sufficiently large physical spatial volume. It does **not** put a time-smear in an original mark that lacks one.

In contrast, take any fixed bounded time weight \(b(s)\) in the same slab (use a real reflection-even weight when required by the native test). Before the covariance contraction, integrate the **actual** two same-side time factors:
\[
 \left|\int_0^D b(s)e^{-(r+p)s}\,ds\right|
 \le \|b\|_\infty/(r+p)
\]
and the reflected bound. With the same covariance on both ends for the entire real smeared mark, the high same-side summand in (2) is now \(O(|q|^4/r^4)\) and is summable after spatial mode counting. Cross terms remain exponentially summable. Low modes and spatial smearing use the same polynomial bounds as before. Hence the full signed time-averaged comparator has original-law conditional \(L^4\) uniformly in \(\Lambda\), including when the time profile is nonzero right up to the ends, in the stated ordered definition. A fixed **positive** guard also pays the point-in-time comparator because R then stays bounded. The precise moment mechanism is a retained physical frequency suppression from the time support and signed tensor; using separate absolute magnetic and electric terms loses it.

**Sharp borderline for a localized time pileup.** More generally, if the genuine time profile is nonnegative and behaves as \(b(s)\asymp s^{-\alpha}\) on a fixed interval at one endpoint, \(0\le\alpha<1\), and is bounded away from there, its same-side Laplace factor scales as \(r^{\alpha-1}\) for \(p\asymp r\). Substitute \(u=(r+p)s\); comparison on a fixed interval of u gives a lower bound, and the convergent Gamma integral gives an upper bound. The mixed terms are still bounded by \(\|b\|_1 e^{-crD}\) times the old polynomial. Apply (2) on increasing ultraviolet dyadic shells in the same cone: each high shell at scale r contributes a variance comparable to \(r^{2\alpha-1}\). Thus the uniform endpoint \(L^4\) holds for \(\alpha<1/2\); for \(\alpha=1/2\) it grows as \(\sqrt{\log\Lambda}\); and for \(\alpha>1/2\) it grows as \(\Lambda^{\alpha-1/2}\). The assumption of sign/size near the endpoint is for the lower bound; the corresponding absolute envelope suffices for the upper bound. This is a **time-profile** threshold, not a claim about a logarithmically soft physical spectrum.

## 4. Controls, native limitation and next decisive check

A gapped extensive **massive transverse oscillator** comparator has the same ultraviolet conclusion: take \(\omega_k=\sqrt{|k|^2+m^2}\) and add \(m^2|A|^2\) to the magnetic-side density. The same-side scalar becomes \(-( |q|^2-(\omega_k-\omega_l)^2)/2\), with \(|\omega_k-\omega_l|\le|q|\); the direction-dependent term is unchanged. The high-frequency estimates and divergence at nonzero q are the same at any fixed m>0. This is a gap input for the control, not an identification with a full interacting Proca stress. Thus neither the above finite smearing budget nor its thin-guard obstruction distinguishes massless propagation from a massive theory. Low-energy splices, logarithmically soft spectra and hidden neutral weights remain unconstrained by this ultraviolet result. Coherent non-Abelian fields and magnetic sign cycles are absent from the Gaussian comparison, not controlled by it. Rare-field relative amplification and perimeter attenuation cannot be paid by an absolute Gaussian moment.

The [pinned actual grade-four selection and terminal normalization](2026-12-09-native-choice-slot-credit-bohr.md) and [literal energy-density packet](2026-12-10-native-mixed-annular-wrap.md#1-identify-the-two-complete-physical-marks-before-filtering) are not a hand-picked free Maxwell polynomial. The paired Wilson tensor, temporal connectors, actual terminal inverse and source normalization must be used. Existing geometry permits a padded midpoint-even physical body, but supplies neither (1) for its nonlinear conditional source nor a uniform original-law fourth moment of the difference. A Ward relation or covariance convergence for separated fixed tests alone is not this fourth-moment control. In the [same-period magnetic moment comparison](2026-12-11-native-wilson-original-period-magnetic-moments.md), even a bounded \(M_4\) would still need the actual small magnetic-action factor.

**Decision.** Preserve actual positive physical timing or the prescribed genuine time average when comparing the complete source, and never use separate electric and magnetic supremum budgets as a replacement for the signed conditional moment. The next test is whether the pinned finite-mesh *complete* native source has a Ward-preserving comparison with this genuinely time-smeared reference, in an endpoint \(L^4\) budget including the interacting remainder and actual exterior means. If the temporal terms or that remainder cannot be identified, keep the native estimate open rather than replacing the source. The inverse-5/2 trace moment, separate exact-null criterion, common dense physical threshold and manuscript priority remain open.

**Verification.** [Reproduction](verify-signed-maxwell-endpoint-fourth-moment.mjs) passed 320 tensor comparisons, 80 actual thermal endpoint/ordered velocity tests, 15 asymptotic shell controls, five zero-momentum comparisons, 160 gapped signed-mass controls, 25 boundary-profile Laplace checks and the exact one-mode fourth moment. Independent numerical shell sums at cutoffs 12 to 42 give signed variance divided by cutoff 0.348–0.379; magnetic variance divided by cutoff to the fifth 0.0385–0.0448; integrated shell variance times cutoff 6.02–6.48 (common spatial normalization omitted in these ratios). The proof, not the finite sample, establishes the asymptotic exponents. No separate referee.
