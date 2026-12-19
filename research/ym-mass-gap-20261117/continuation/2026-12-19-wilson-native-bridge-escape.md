# Native Wilson bridge escape on strongly misaligned spatial links

December 19 UTC · Track A C/D1 · actual original-step isotropic compact SU(2) Wilson vacuum. A uniform conditional bridge estimate yields physical spectral exclusion on specified exceptional fields, not merely a probability bound for their occurrence. It does not cover all center defects, the unchanged scalar source, or the continuum infrared limit.

## 1. Actual bridge and spatial/temporal geometry

Use spatial periods at least three and fixed finite spatial regulator. Let $P$ be the vacuum Doob transform of the original Wilson transfer, on the actual stationary law $\pi=\Omega^2\,dU$, restricted to gauge-invariant functions. Write $P=e^{-hH}$ with original time step $h>0$ and vacuum-relative physical generator $H$. The positive transfer is the original one of [Lüscher](https://bib-pubdb1.desy.de/record/396349), not a heat-bath update kernel. Draw slices $X_{-1},X_0,X_1$ from the stationary process. Augment the two transfer edges by their temporal link variables. The resulting joint density, from the two gauge-integral kernels, contains vacuum factors only at the two endpoint slices, with the full spatial Wilson action at the middle slice (two half weights). Thus fixing the two outer slices, the temporal links on both edges, and all middle links except one, the remaining unit quaternion $q$ has exact spherical density proportional to $\exp(\beta q\cdot(s+t))$. Here $s$ sums its four spatial unit staples, and $t$ the two temporal unit staples, so $|s|\le4$ and $|t|\le2$. No approximation or gauge freezing is made.

For a fixed link, let $A_\rho$ be the gauge-invariant event $\operatorname{dist}(s,\mathbb R_+q)\ge2+\rho$, $\rho>0$, where the ray includes zero. Put $v=s+t$. Ray distance is 1-Lipschitz in its point, so $\operatorname{dist}(v,\mathbb R_+q)\ge\rho$. The square of that distance is at most $2|v|(|v|-v\cdot q)$: for nonnegative $v\cdot q$ factor the difference of squares; for negative $v\cdot q$ the closest point is zero. Hence $|v|-v\cdot q\ge\rho^2/12$. The integral of $\exp(\beta u\cdot v)$ over normalized quaternion Haar measure is at least $c(1+6\beta)^{-3/2}e^{\beta|v|}$: restrict to a spherical cap of geodesic radius $(1+6\beta)^{-1/2}$ at $v/|v|$ and use $1-\cos r\le r^2/2$. The case $v=0$ is immediate. Therefore the original conditional event probability, uniformly over these exterior data, is at most
$$
\epsilon_\rho=\min(1,C(1+6\beta)^{3/2}e^{-\beta\rho^2/12}).
$$
No smallness, independence or equilibrium concentration of the exterior is assumed.

A sharper separate center event is $B_\delta=\{q\cdot s\le-2-\delta\}$, $\delta>0$. Also expose the center quotient of the middle link. Its two signs have exact conditional probabilities proportional to $e^{\pm\beta q\cdot v}$. At most one sign satisfies $B_\delta$, and that sign has $q\cdot v\le-\delta$, so $\epsilon_\delta=(1+e^{2\beta\delta})^{-1}$ suffices without a polynomial prefactor.

## 2. Physical escape at the unchanged step

Write $A$ for either event and $\epsilon$ for its bound. Let $\mathcal G$ be the conditioning just used, including $X_1$, and let $f=1_A f$ be any physical slice function. Reversibility, nested conditioning, and conditional Cauchy–Schwarz give
$$
\|Pf\|_\pi^2=\|\mathbb E[f(X_0)\mid X_1]\|^2
\le\|\mathbb E[f(X_0)\mid\mathcal G]\|^2\le\epsilon\|f\|_\pi^2 .
$$
This is a bound on the actual $P$, not an inference from $\pi(A)$ or a site-update eigenvalue. Thus:

* $\|1_AP1_A\|\le\sqrt{\epsilon}$, and $\langle f,H f\rangle\ge(1-\epsilon)\|f\|^2/(2h)$ in the extended form sense, by $2hH\ge I-P^2$.
* For $E_\eta=1_{[0,\eta]}(H)$, $\|E_\eta1_A\|^2=\|1_AE_\eta\|^2\le e^{2h\eta}\epsilon$, by the spectral theorem. Every normalized low-band state puts at most $e^{2h\eta}\epsilon$ of its squared norm on the event. A bounded slice mark supported there has band weight at most $e^{2h\eta}\epsilon\,\pi(A)\|f\|_\infty^2$. No clock or source scaling has been changed.
* The intersection at $k$ prescribed links has the product of these probability bounds, if no original plaquette meets two selected links. Expose the complement and, in the sign case, their center quotients. The selected links are conditionally independent in the original bridge; each event depends only on its corresponding unexposed link. For a union, low-band squared localization is bounded by the sum of the individual squared bounds, not their product.

The [rare-memory control](2026-12-19-conditional-rare-memory-hides-soft-response.md) has rare static mass but no such bound on low eigenstate mass. Its centered slow eigenvector has squared mass $1-p$ on the rare state, and the uniform bridge probability hypothesis fails.

## 3. What survives and where to pivot

Negative plaquettes need not produce either event. On an $N^3$ periodic lattice, set all spatial links to (+I) except x-links in a consecutive y-stripe of width $k$, $2≤k≤N-2$, set to (-I), independent of x and z. Exactly the $2N^2$ xy boundary faces are negative. Every x-link meets at most one negative spatial face, y-links meet at most two, and z-links meet none. Each spatial staple is a signed copy of its link, so $s=(4-2n_-)q$ is always on the nonnegative ray. A neighborhood of these fields stays outside both events for fixed positive thresholds, so this is not an isolated point as an obstruction to event coverage. Static center costs or local antipodal escape therefore do not control coherent collective center patterns; no claim is made about their actual vacuum probability or excitation energy.

The source bound is frequency-independent as $η↓0$, and applies to supported same-slice marks, not the complete signed two-step stress insertion. It cannot pay inverse fifth, an extensive coherent sum with uncontrolled normalizations, or the ordinary retained neutral covariance. The massless Maxwell, log-soft and hidden-state controls remain in force. Fixed-regulator constants and the original-step relation do not assert a continuum or thermodynamic result. The useful next target is a genuinely source-weighted connected estimate on near-aligned retained fields, not enlarging this one-link rare threshold and treating the uncovered center configurations as absent.

[Reproducible cross-check](verify-wilson-native-bridge-escape-2026-12-19.mjs): 830,319 checks of the ray inequality, stripe construction and independent finite-state bridge contraction. Floating-point geometry and Markov checks are diagnostics; the Wilson transfer and spectral inequalities above are analytic. No external or priority claim.
