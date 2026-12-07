# Acoustic Wilson strip: sharp source-relative correlation across growing separated blocks

December 7 UTC · Track A C/D1. Replace the previous two single-face insertions by two growing intervals of faces separated by a fixed fraction of the strip. In the ordered compact vacuum chart, their whitened canonical cross-correlation is of order \(\ell_A\ell_B/h^2\), and the full connected response of even block sources has a sharp bound of its square. The bound survives arbitrary separate even nonlinear block weights with a controlled relative second moment. This is genuinely growing support and includes bounded observable-dependent nonlinear actions on those supports, but does not assert joint compact control or pay an unbounded coherent tilt.

## Actual compact scope and ordered field covariance

Use the [homogeneous adjacent-path compact Wilson vacuum law](2026-12-06-isotropic-adjacent-path-full-log-score.md) and the [actual face chart](2026-12-07-acoustic-spatial-exterior-covariance-cancellation.md). Let A,B be two intervals of \(\ell_A,\ell_B\) faces in the strip of width h, all entries a fixed positive fraction away from its two endpoints, and with mutual distance at least \(\epsilon h\). The two intervals need not stay of fixed size. For each fixed h, gauge-invariant marks and weights on those blocks can be realized on the exact compact rooted face variables (principal logarithms transform under common conjugation). We require the limiting weights and marks to be even under simultaneous sign reversal within their entire respective block. Gauge invariance alone does not imply this evenness. Bounded chart-continuous versions carry to the compact model with its ground-law normalization at each h. Quadratic marks follow by the same weighted moments. All results below take this compact limit first.

For each color the Gaussian covariance V has Dirichlet sine eigenvectors and eigenvalue symbol \(v(\theta)=\sqrt g\sin(\theta/2)/\sqrt{1+g\sin^2(\theta/2)}\). From the Fourier coefficient argument in the preceding spatial covariance proof, \(V_{ij}\) is negative and \(-V_{ij}\asymp_{\epsilon,g}h^{-2}\) uniformly on such separated blocks. Denote the covariance blocks by \(U=V_{AA}, W=V_{BB}, Q=V_{AB}\). They are positive definite on their own supports and the cross block is not an auxiliary electric-mode norm.

## Uniform whitening and a sharp collective lower witness

For any vector f supported on an interval of \(\ell\) faces, any unit sine vector has squared overlap at most \((2\ell/h)\|f\|^2\), by the pointwise sine bound and Cauchy–Schwarz. Modes with index below \(h/(8\ell)\) therefore hold at most a quarter of its mass. The remaining modes have \(v(\theta)\gtrsim_g1/\ell\), even when the cutoff lies below the first lattice index. Thus the principal covariance on the block satisfies \(U\gtrsim \ell_A^{-1}I,\ W\gtrsim \ell_B^{-1}I\), with no minimum eigenvalue assumption on the full-width matrix. Together with the entrywise cross estimate this gives
\[
 s_*=\|U^{-1/2}QW^{-1/2}\|_{\rm op}
 \ \le\ \|U^{-1/2}QW^{-1/2}\|_{\rm HS}
 \ \lesssim_{\epsilon,g}\ \frac{\ell_A\ell_B}{h^2}.
\]
Three independent color copies have the same operator norm.

For sharpness take nonnegative normalized Dirichlet first-sine profiles f,g on the intervals, extended by zero. (These letters denote profiles here, not the fixed path length.) They have sums \(\asymp\sqrt{\ell_A},\sqrt{\ell_B}\); their Dirichlet gradient energies are \(O(\ell_A^{-2}),O(\ell_B^{-2})\). Since \(V\preceq C\sqrt{D}\) for the full spatial Dirichlet difference matrix D, the spectral Cauchy–Schwarz inequality gives variances \(O(\ell_A^{-1}),O(\ell_B^{-1})\), with matching lower bounds just proved. The cross entry sign gives \(|\langle f,Qg\rangle|\asymp \sqrt{\ell_A\ell_B}/h^2\). The normalized collective linear fields thus attain \(s_*\asymp\ell_A\ell_B/h^2\). Their squared radii summed over colors are gauge-invariant even block observables; after variance normalization their connected covariance equals \(6\rho^2\) for per-color coefficient \(\rho\asymp-s_*\). This is not an inference from a bare field that is not a gauge singlet.

## A source-relative combined estimate after nonlinear block reweighting

For centered even functions under the separate Gaussian marginals, their full cross pairing obeys \(|E[FG]|\le s_*^2\|F\|_2\|G\|_2\). To see this, whiten each side and rotate the two coordinate systems into canonical pairs by the singular-value decomposition. Each higher Hermite contraction is a product of singular values. Centering removes degree zero and evenness removes all odd degrees; Cauchy–Schwarz bounds the rest by \(s_*^2\), uniformly in block dimension.

Now impose actual independent-in-definition but jointly normalized intrablock weights \(w_A,w_B\ge0\), not necessarily products across faces or quadratic. Normalize each W by its own original marginal expectation and put \(L_i=\|W_i-1\|_2\), \(M_i=\|W_i(f_i-E[W_i f_i])\|_2\). Here \(W_i\) denotes the relative weight, not the covariance block written above. Assume the weights, sources, and displayed products are even and square integrable as applicable, and \(s_*^2 L_A L_B\le1/2\). Then \(Z=E[W_AW_B]\ge1/2\). The connected determinant for the actual reweighted law has first numerator \(E[(W_A\tilde f_A)(W_B\tilde f_B)]/Z\), and subtracts the product of the two reweighted means. Each mean numerator is a centered cross pairing with the other block's \(W-1\). Consequently
\[
 |\operatorname{Cov}_{\rm tilted}(f_A,f_B)|
 \le (2s_*^2+4s_*^4 L_A L_B)M_A M_B
 \le 4s_*^2 M_A M_B .
\]
This bound works for growing support, integrates the full joint law before centering, and does not assume Gaussian conditional residuals after tilting. For example, it permits a quartic penalty on the variance-normalized collective radius in either block with bounded strength: each individual normalizer and its relative moment are uniformly controlled by the fixed-dimensional Gaussian bump projection. For this latter example the [two-variable nonlinear calculation](2026-12-07-nonlinear-compact-endpoint-tilt-source.md) shows that the squared-distance response is still attained up to a nonzero constant. But the inequality does **not** pay weights with diverging relative moments or a correlated joint tilt of the two regions. Nor does it claim to control arbitrary nonlinear changes of the ambient typical exterior.

## Independent check and limit

Direct sine sums and Cholesky whitening independently check the collective and whitened scales for asymmetric growing supports through width 1024 (144 checks). The analytical proof uses the short-support uncertainty estimate and the exact weighted Gaussian cross contraction, not a numerical eigenvalue bound. Fractions \(\ell_i/h\) can be fixed and small in the ordered result; then the bound is a small support-to-distance ratio, not decay at an arbitrary fixed ratio. The next real gap is establishing such a source-relative bound in a **joint compact, typical nonlinear exterior** with the signed physical stress normalization. Massless controls permit the same ordered rate. No four-dimensional continuum bound or mass gap follows.

[Independent calculation](verify-acoustic-wilson-growing-block-canonical-bound.mjs).
