# An exact secondary Wilson frequency window without a long-time trajectory shadow

December 15, 2026 UTC · Track A C/D1 · base 041250b71aeaad453c02cc729e9a4cb0331963a9. Same \(L=8\) compact SU(2) spatial torus, ordered original-period time-then-hot reduction, true Gibbs dynamics and complete signed zero-momentum source as the [secondary-band construction](2026-12-15-wilson-hot-secondary-band.md). The pendulum used below is the ordinary rotation of [DLMF §22.19(ii)](https://dlmf.nist.gov/22.19.ii); the transfer from this pendulum to the signed source requires an additional estimate.

**Result.** For every fixed \(0<b_1<b_2<\infty\), there is \(c>0\) such that
\[
 N^{-1}\|E_{[b_1 z,b_2 z]}S_{\rm rest}\|_2^2\ge c z^5
\]
for small \(z>0\). On the isolated regular chart the same smooth window multiplier has a locally matching \(O(z^5)\) squared mass bound, with quantitative detuning leakage. The upper concerns the filtered observable restricted in **initial state**, not the entire physical spectrum. This improves the previous polynomial-width window without changing the Hamiltonian or presuming uniform shadowing at growing times.

## 1. Long guard, short shadow

Keep the already verified two-stage normal form and its exact physical signs. Write \(\mathcal L''_z=\{\cdot,H''_z\}\), \(\mathcal L_0=\{\cdot,K\}\), and \(H_2=H_{2,0}+h+\bar h+J\) with \(J\) the guarded nonresonant second harmonics. On the chart \(\mathcal L''_z-\mathcal L_0=O(z^2)\) as a smooth first-order operator; \(H''\) is conserved. For \(B=S_{\rm rest}-H_z+\mathrm{const}\), globally \(\|B\|_\infty\le C_L z\), while its conjugate on the chart is
\[
 B''=-2zV-4z^2(H_{2,0}+h+\bar h+J)+O(z^3).
\]
Use an inner compact free-angular-saturated neighborhood \(G\) separated from the outer boundary of the guard. Such a guard can be measured by a smooth free-invariant cutoff equal to one on \(G\) and zero outside a compact subset of the outer guard; obtain it by averaging a cutoff over the compact free axial rotations. Along the exact transformed flow, the cutoff changes by at most \(Cz|s|\) in slow time \(s=zt\), until leaving the guard. Thus every path starting in \(G\) remains guarded on \(|s|\le 2z^{-1/2}\) for small \(z\). This does **not** approximate its angles for that long. The \(O(z)\) pendulum shadow is used only on each fixed finite slow window as in the preceding proof.

Let \(g\) be a Schwartz slow-time test with \(\widehat g\) smooth compactly supported away from zero. Put \(R=z^{-1/2}\), multiply by a smooth temporal cutoff \(\eta(s/R)\) equal to one for \(|s|\le R\) and zero for \(|s|\ge2R\), and set \(g_R=g\eta\). Every fixed weighted derivative norm needed below is bounded uniformly in \(R\). The tail of the **true**, unconjugated flow, divided by \(z^2\), is bounded by \(C_L z^{-1}\int_{|s|\ge R}|g(s)|ds=O(z^2)\) using a sufficiently high Schwartz moment. Equivalently use the globally conjugated pullback of the exact \(B\), which has the identical supremum bound. A fixed slow-time truncation alone would lose a factor \(z^{-1}\); the growing guard is essential.

## 2. Pay the entire signed fast tail before taking the shadow limit

On the cutoff time support, for each primary character \(F\) of \(V\) use the exact identity
\[
 \frac{d}{ds}\left(\frac{F}{\mathrm i\lambda_F}\right)
 =\frac{1}{z}F+O(z).
\]
The once-divided function has the same character and the same uniform first-order guard. Applying the identity to it a second time yields
\[
 \left|\int g_R(s) F(\Phi''_z(s/z)x)\,ds\right|
 \le C z^2\big(\|g_R\|_1+\|g'_R\|_1+\|g''_R\|_1\big).
\]
The true \(O(z)\) error in the first primitive is not differentiated. One integration pays \(J\) by \(O(z)\). Moreover \(H_{2,0}\) is exactly free-invariant, so its drift in this interval is \(O(z|s|)\); subtract its initial constant, use \(\int g=0\), and estimate the tiny cutoff-mass loss. The expansion remainder and these fast errors are all \(O(z)\) **after** dividing the signed response by \(z^2\). In particular,
\[
 \frac{1}{z^2}\int g(s) B''(\Phi''_z(s/z)x)\,ds
 = -4\int g_R(s)(h+\bar h)(\Phi''_z(s/z)x)\,ds+O(z).
\]
All constants here are uniform in \(x\in G\) at this fixed torus.

Now restrict to a bounded \(y=\lambda_k/z\) slice. On \(|s|\le S\) for a fixed \(S\), the prior exact shadow and modulus control identify \(h+\bar h\) with its pendulum value at error \(O_S(z)\). For \(S<|s|<2R\) the integrand \(h+\bar h\) is bounded on the guard, independent of \(z\); give both actual and pendulum tails the debit \(C\int_{|s|>S}|g(s)|ds\). It can be made arbitrarily small by selecting \(S\) once. No uniform long-time shadow or cancellation in an unguarded tail is used.

## 3. A prescribed window and a local matching upper

For the pendulum let \(\theta=\arg h-\pi\), \(\kappa=4|k|^2|h(0)|\). The positive rotation with energy \(E>\kappa\), started at \(\theta=0\), has period
\[
 T(E)=\int_0^{2\pi}\frac{d\theta}{\sqrt{2(E+\kappa\cos\theta)}}.
\]
This strictly decreases from infinity to zero, by monotonicity and the separatrix singularity at \(\theta=\pi\). Thus choose \(v=2\pi/T(E)\) strictly inside \((b_1,b_2)\). The first cosine harmonic of \(\cos\theta(s)\) is strictly positive: on the first half-period both \(\cos\theta(s)\) and \(\cos(vs)\) strictly decrease, the latter has zero mean, and the double-integral covariance is strictly positive; the other half duplicates that integral by symmetry. Choose a real even smooth spectral test supported in neighborhoods of \(\pm v\) inside the desired two-sided scaled band, nonzero at \(\pm v\) and missing all other harmonics. Its inverse transform \(g\) has nonzero pairing with the original orbit signal. A smaller open family of initial \(\phi,y\) and transversal coordinates retains a common pairing by finite-window continuity followed by the already bounded tails. This slice has true Gibbs measure \(\ge c z\), by the same transverse coarea, and hence squared filtered norm \(\ge c z^5\). The spectral theorem and symmetric measure for real \(B\) give the stated positive window. A small fixed requested \(b_1\) is allowed, but constants can deteriorate without bound as the window varies.

There is also an upper for **this localized window**, not just the selected slice. Put \(d=|\lambda_k(x)|\) at initial \(x\in G\). The same guard gives \(|\lambda_k(s)-\lambda_k(0)|\le C z|s|\). For \(d/z\) larger than a fixed constant, restrict the resonant integral further by a smooth cutoff on \(|s|\lesssim r\) where \(r=c\min(R,d/z)\) and \(c>0\) is small enough to keep the whole cutoff support at \(|\lambda_k|\ge d/2\). The extra tail is \(O(r^{-2})=O(z+(z/d)^2)\). Now the single primitive \(h/(\mathrm i\lambda_k)\) gives the main \(O(z/d)\) cost; the perturbation contributes \(O(z^2(d^{-1}+d^{-2}))\) since \(\mathcal L_0\lambda_k=0\). The derivative of the secondary cutoff is \(O(r^{-1})\) and costs at most a constant times the same \(O(z/d)\). When \(d/z\) is bounded, simply bound \(h\) directly. Combining the two regions gives the pointwise bound
\[
 |\widehat g(A_z/z)B(x)|\le C z^2\left[(1+d/z)^{-1}+z\right]
\]
in the transformed chart, with the sign convention for the even filter immaterial. Integrating in the smooth transverse detuning on \(G\), \(\int (1+|\lambda|/z)^{-2}\,d\lambda=O(z)\), proves the matching \(O(z^5)\) squared norm there. If **all** secondary frequencies are strictly guarded on a compact subset of the primary complement, the same primitive proof with no retained \(h\) gives the pointwise \(O(z^3)\) estimate for the filtered signed source. Neither estimate commutes chart restriction with spectral projection or treats other charts as negligible.

## Limits and next test

The conclusion recognizes an actual low-frequency channel of the interacting **ordered hot** problem, well below \(\sqrt z\), in every fixed multiple-of-\(z\) window. It is not a fixed-\(z\) upper as frequency tends to zero. No estimate covers intersecting secondary slabs, all primary-resonant regions, or an increasing spatial torus. It gives no physical continuum trace-sector upper, ambient exterior-mean bound, inverse-5/2 moment or common gap. Maxwell's absence of this particular magnetic coupling cannot imply a gap; log-soft and hidden-state comparators can carry still slower frequencies. The estimate is in the original signed source normalization, not an absolute perimeter error, independence of coherent curvatures or a global heat-trace conclusion. Next determine whether exact higher-order coincidences are required to control the chart complement in volume; do not extend the isolated proof by independent-mode counting.

[Independent arithmetic and rotation fixture](verify-wilson-hot-secondary-exact-window-2026-12-15.mjs): 169 exact exponent/debit identities and 39 illustrative two-grid rotation checks. The quadrature checks are not the proof; the exact period integral and covariance sign are analytic. No external referee or scientific priority claim.
