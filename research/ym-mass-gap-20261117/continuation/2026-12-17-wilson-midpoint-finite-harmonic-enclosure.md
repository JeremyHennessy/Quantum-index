# A finite-harmonic enclosure for the original Wilson soft-transition norm

December 17 UTC · Track A D1 · fixed spatial Wilson regulator, continuous ordered time, original period \(B\) and actual normalized homogeneous signed rest mark. This gives a quantitative **finite-data error bound** for a positive, UV-suppressed soft-transition norm using only measured nonzero harmonics. It is not an upper bound on the intrinsic infrared source or permission to vary the period, action or source. It removes an uncontrolled tail in the frequency readout, not the physical gap obstruction.

## 1. Original response and positive midpoint target

Use the prior source and conventions, with the actual Gibbs oriented measure \(\mu_B\), \(m_1(B)=\int_0^\infty w\,\mu_B(dw)\), and \(r=2\pi/B\). Divide the usual susceptibility by its conventional factor of two so the contact-free harmonic datum is
\[
 R_j=\int_{(0,\infty)}{w\over w^2+j^2r^2}\,\mu_B(dw).
\]
An additional common frequency-independent contact is allowed; it will cancel exactly. At strictly positive frequency the original signed scalar has exactly the matrix elements of the normalized rest mark \(M\) from the [original first-moment bound](2026-12-17-wilson-weak-rest-fsum.md). No common-energy cut is taken.

Set \(x=(w/r)^2\), \(P_N(x)=\prod_{j=1}^{N}(1+x/j^2)^{-1}\) and \(P_\infty(x)=\pi\sqrt x/\sinh(\pi\sqrt x)\) by the classical [Euler product, DLMF §4.36.1](https://dlmf.nist.gov/4.36.E1). The target is \(\mathcal D_B=\int w P_\infty((w/r)^2)\,\mu_B(dw)\). With \(p_i=Z^{-1}e^{-BE_i}\), detailed balance gives exactly for a line \(w=E_j-E_i>0\)
\[
 wP_\infty((w/r)^2)(p_i-p_j)=B w^2 \sqrt{p_i p_j}.
\]
Thus \(\mathcal D_B=(B/2)\|\rho_B^{1/4}[H,M]\rho_B^{1/4}\|_{\mathrm{HS}}^2\): both orientations are counted in the norm. The Gibbs spectral expression establishes the finite-box equality by positive summation and the first-moment bound. It includes all common thermal energies and excludes every truly stationary pair, not only a single vacuum diagonal. The basic product and detailed-balance formula are classical; the deliverable here is the controlled finite-harmonic evaluation, including the numerical conditioning bound below.

## 2. Certified finite scheme with no low-frequency denominator

The tail \(\phi_N(x)=P_\infty(x)/P_N(x)\) is the Laplace transform of \(Y_N=\sum_{j>N}Z_j/j^2\), where the \(Z_j\) are artificial independent mean-one exponentials **only for this scalar proof**. It is not an independence assumption on Wilson fields. The sum is finite almost surely because its mean \(T_N=\sum_{j>N}j^{-2}\le1/N\). Put \(h_k=\mathbb E Y_N^k/k!\), \(h_0=1\). Expansion of the scalar exponential product gives the complete homogeneous coefficient and the recursion \(k h_k=\sum_{\ell=1}^k h_{k-\ell}\sum_{j>N}j^{-2\ell}\), with \(h_k\le T_N^k\).

The alternating Taylor truncations \(Q_k(x)=\sum_{\ell=0}^k(-x)^\ell h_\ell\) bound \(e^{-xY_N}\) in expectation for all \(x\ge0\): odd orders are lower and even orders upper. This is the sign of the integral Taylor remainder, not a small-\(x\) approximation. Adjacent orders \(k-1,k\) yield an enclosure of width
\[
 |\mathcal B_{N,k}-\mathcal B_{N,k-1}|
 =h_k\int w x^k P_N(x)\,\mu_B(dw)
 \le (k!)^2 N^{-k}\,m_1(B),
 \quad \mathcal B_{N,k}=\int w P_N(x)Q_k(x)\,\mu_B(dw),
\]
since \(x^kP_N(x)\le(k!)^2\) using just the first \(k\) factors. For example, \(k=2, N=32\) gives a width at most \(m_1/256\), with the preceding odd order as the lower endpoint, independent of volume and of any gap or upper energy cutoff. The controlled Wilson first-moment constant pays this error in the same lattice units at the stated cold weak-coupling regime. Any rigorous certified estimate for the true \(m_1\) also applies.

For \(N\ge k+2\), exact partial fractions give
\[
 \mathcal B_{N,k}=\sum_{j=1}^{N}d_{Njk}R_j,\qquad
 d_{Njk}=2r^2(-1)^{j-1}j^2\,{(N!)^2\over(N-j)!(N+j)!}
                        \sum_{\ell=0}^{k}j^{2\ell}h_\ell.
\]
Evaluate the rational residue at \(x=-j^2\); the polynomial part vanishes. Its decay \(O(x^{-2})\) or faster gives \(\sum_jd_{Njk}=0\), so the contact cancels in both bounds. Only nonzero original-period modes enter, with no fictitious values between the modes. Coefficients can be computed without huge factorials via a consecutive positive product; the \(h_\ell\) can be enclosed by summing finite tails and bounding remainders between \(\int_{M+1}^\infty t^{-2\ell}dt\) and \(\int_M^\infty t^{-2\ell}dt\).

For \(|\widehat R_j-R_j|\le\epsilon_j\), enlarge each bound by \(\sum_j|d_{Njk}|\epsilon_j\). The factorial ratio equals \(\prod_{i=1}^j (N-i+1)/(N+i)\le e^{-j^2/(2N)}\). Using \(h_\ell\le N^{-\ell}\) and summing a fixed-order Gaussian polynomial proves \(\sum_j|d_{Njk}|\le C_k r^2 N^{3/2}\) for fixed \(k\). Thus algebraic accuracy can be improved without exponential amplification in \(N\). Rounding interval widths and time-mesh error in obtaining the \(R_j\)'s still have to be certified. This statement is not an analytic continuation of noisy incomplete data.

## 3. Quantified resolution and limits

The limiting filter is positive and decreasing, so
\[
 \int_{0<w\le r} w\,\mu_B(dw)\le {\sinh\pi\over\pi}\mathcal D_B,\qquad
 \int_{w\ge Lr} wP_\infty((w/r)^2)\,\mu_B(dw)
     \le {\pi L\over\sinh(\pi L)} m_1(B).
\]
These bounds certify a genuinely soft window and exponential rejection of hard differences for the measured quantity. They do not impose a cutoff on the individual Gibbs energies. They are directly usable to challenge proposed original-law estimates against finite harmonic data. They do not resolve how weight is distributed far below the fundamental \(r\): for \(w\ll r\) the filter is \(1-O((w/r)^2)\). An arbitrarily soft line with fixed first moment is indistinguishable at leading order while its inverse-fifth contribution can diverge. Stationary torus modes vanish exactly, but surviving Maxwell or logarithmically soft measures need not satisfy any small-\(r\) norm target. Hidden physical states can remain invisible to this source. The finite-\(N\) control cannot be transmuted into a continuum estimate by ignoring source normalization, local cooling radius, finite native time spacing or the order of limits.

Independent verification: 17,914 pointwise and spectral assertions for partial fractions, both alternating bounds, the harmonic contact cancellation, detailed balance and the filter tail. All identities use the actual finite-volume Gibbs spectral measure analytically; numerical checks are scalar, not simulations. Next obtain a Wilson-specific upper bound in the shrinking original-period window (or use this enclosure to falsify it); the inverse-5/2 moment, a common positive threshold and the mass gap remain open.
