# A single fixed smooth Wilson field mark defeats the two-link L⁸ endpoint

December 15, 2026 UTC · additive Track B, Paper I · base ed68b3cf8dbd2591ad8c4e664a25d6764e4b834d. Same fixed fundamental SU(2) compatible four-torus, actual repeated two-link cut list \(J\), original action and normalization as the [compact endpoint tube](PAPER-I-TWO-LINK-ENDPOINT-TUBE-2026-12-15.md). No frozen-manuscript changes.

**Theorem.** There exists one nonnegative, bounded, gauge-invariant \(C^\infty\) function \(M(U)\) of the original compact link fields and an increasing sequence \(\beta_n\to\infty\) such that, with \(m=|J|\) and the same Haar-integrated twist likelihood \(R_{J,\beta}\),
\[
 \frac{\langle M,R_{J,\beta_n}\rangle_{\mu_{\beta_n}}}
      {\|M\|_{L^8(\mu_{\beta_n})}}
 \ \ge\ c_\Lambda\beta_n^{-3m/2}
                 \frac{\beta_n^{7/32}}{(1+\log\beta_n)^{7/8}}.
\]
The function is fixed before any of these comparisons is made. It may depend on the fixed torus and cut pattern, and is flat to every differential order on the zero-action set. This removes the need for a different mark at each test coupling. It does **not** produce a fixed indicator, a simple local Wilson polynomial, an all-coupling lower, or a volume-uniform mark.

## 1. Localize the verified endpoint lower on disjoint action shells

Write \(q=8/7\), \(S_0\ge0\) for original action and \(\mu_\beta=Z_\beta^{-1}e^{-\beta S_0}dU\). In the prior positive-Haar tube restrict the null parameter to \(a\beta^{-1/4}\le t\le b\beta^{-1/4}\) with fixed \(0<a<b\) small, leaving the normal directions at \(O(\beta^{-1/2})\). The length of the allowed \(t\)-interval still has the full \(\beta^{-1/4}\) scale. On its centerline at \((b_{\rm flat},t)\), the exact plaquette angles are \(tY\) with \(Y\ne0\), so \(S_0\asymp_\Lambda t^2\) uniformly in the fixed regular flat patch. Off the centerline the \(\ell^2\) chord array changes by \(O_\Lambda(\beta^{-1/2})=o(t)\), by smooth compact words in local coordinates. Thus the entire smaller tube lies in a shell
\[
 d_1\beta^{-1/2}\le S_0(U)\le d_2\beta^{-1/2}
\]
for fixed \(0<d_1<d_2\). This assertion is gauge invariant, even if the original witnesses were written in tree gauge. The endpoint first-variation proof, \(O(\beta^{-1/2})\) twist balls and the [matching compact normalization](PAPER-I-PERIODIC-COMPACT-NORMALIZATION-REFEREE-2026-12-15.md) give exactly the old localized lower
\[
 \int_{\rm tube} R_{J,\beta}^{q}\,d\mu_\beta
 \ \ge\ c_\Lambda\beta^{-3m q/2}\frac{\beta^{1/4}}{1+\log\beta}.
\]
No union over couplings has yet occurred, and the lower bound does not use a favorable strict action sign at nonzero amplitude.

## 2. Uniform smooth packet and moving Gibbs norm

Take \(0\le\chi\le1\) smooth of compact support in \((d_1/2,2d_2)\), equal to one on \([d_1,d_2]\). Set
\[
 f_\beta(U)=e^{-2d_2\sqrt\beta/7}\chi(\sqrt\beta S_0(U))R_{J,\beta}(U)^{1/7}.
\]
On the support, \(R_{J,\beta}=\int e^{\beta(S_0-S_h)}dh\le e^{\beta S_0}\), since \(S_h\ge0\), so \(0\le f_\beta\le1\). All operations in its definition are smooth on the original compact links for finite \(\beta\), and preserve gauge invariance: the cutoff is a scalar gauge-invariant action, while twisting and applying a gauge transformation only conjugates each Haar twist variable. In fact for each fixed \(j\), \(\|f_\beta\|_{C^j}\le C_{j,\Lambda}(1+\beta)^j\). To see this, differentiate \(R_{J,\beta}\) under the compact integral. Smooth bounded derivatives of the action difference give \(|D^k R_{J,\beta}|\le C_k(1+\beta)^k R_{J,\beta}\); the chain rule then gives the same proportional bound for derivatives of \(R_{J,\beta}^{1/7}\). The scaled cutoff has derivatives \(O((1+\beta)^{k/2})\); normalization absorbs the common supremum on support. This works without a global lower bound for \(R_{J,\beta}\).

Since \(\chi^8\le\chi\), the numerator and denominator of the packet give
\[
 \frac{\langle f_\beta,R_{J,\beta}\rangle}{\|f_\beta\|_8}
 =\frac{\int \chi(\sqrt\beta S_0)R_{J,\beta}^{q}\,d\mu_\beta}
        {(\int \chi(\sqrt\beta S_0)^8R_{J,\beta}^{q}\,d\mu_\beta)^{1/8}}
 \ \ge\ (\int_{\rm tube}R_{J,\beta}^q\,d\mu_\beta)^{7/8}.
\]
The packet norm itself is bounded below by \(c_\Lambda(1+\beta)^{-K_\Lambda}e^{-C_\Lambda\sqrt\beta}\) by the same tube. Its subexponential lower bound, not merely existence of norm-dual maximizers, is the key to keeping one smooth function when the Gibbs measure changes.

## 3. Make one \(C^\infty\) function by comparing the three scales

Construct \(M=\sum_{n\ge1} a_n f_{\beta_n}\). At step \(n\) first pick \(0<A_n\le 2^{-n}\min(1,\min_{i<n}\eta_i)\), with no inner minimum for the first step, where \(\eta_i=a_i\|f_{\beta_i}\|_{L^8(\mu_{\beta_i})}>0\) is already fixed. Put \(a_n=A_n(1+\beta_n)^{-n}\) when choosing \(\beta_n\).

Choose \(\beta_n\) large enough that its support shell is strictly below every earlier shell, and that
\[
 \|M_{<n}\|_{L^8(\mu_{\beta_n})}\le \eta_n/4 .
\]
The latter is possible: \(M_{<n}\) is bounded and supported on \(S_0\ge\delta_n>0\), so its norm is \(O(Z_{\beta_n}^{-1/8}e^{-\delta_n\beta_n/8})\); the verified polynomial partition lower and the subexponential norm lower in §2 make this negligible compared to \(A_n(1+\beta_n)^{-n}\|f_{\beta_n}\|_8\). Later packets cost at most \(\sum_{j>n}a_j\le\eta_n\sum_{j>n}2^{-j}\le\eta_n/2\) in **the old** Gibbs norm by their supremum bounds. Thus \(\|M\|_{8,\mu_{\beta_n}}\le 2\eta_n\). For each \(j\), the \(C^j\) tail is summable by \(a_n\|f_{\beta_n}\|_{C^j}\le C_j 2^{-n}\) for \(n\ge j\). This proves global smoothness, and every derivative on \(S_0=0\) is zero by uniform termwise convergence. No point on the compact configuration manifold is assigned a coupling-dependent rule once \(M\) is constructed.

Positivity is essential: with trivial masks \(R_{J,\beta_n}\ge0\), so the pairing of the full mark is at least \(a_n\langle f_{\beta_n}, R_{J,\beta_n}\rangle\). Combine its lower with the bound on \(\|M\|_8\) and §2. The scalar series weights cancel, retaining exactly the endpoint power and logarithm up to a constant. Thus the original \(\beta^{-3m/2}\) upper fails even on the singleton of this fixed smooth mark, including any fixed extra logarithmic pressure factor.

## Attribution, adversarial checks and remaining scope

The diagonal assembly is a gliding-hump argument in the style of [Banach–Steinhaus (1927)](https://cybra.lodz.pl/pl/dlibra/publication/17044/edition/13716/content), not a new general uniform boundedness principle. Direct application of that principle to unrelated \(L^8(\mu_\beta)\) spaces would not justify a smooth fixed mark; the shell-based support and subexponential bounds pay that difference. The earlier [Coste et al.](https://www.sciencedirect.com/science/article/pii/0550321385900641) and [Asano–Nishimura §3–4](https://arxiv.org/pdf/2303.01008#page=8) zero-mode logarithm is credited as already known; the [fixed compact normalization companion](PAPER-I-PERIODIC-COMPACT-NORMALIZATION-REFEREE-2026-12-15.md) makes that logarithm rigorous in this exact partition. [Draper–Gupta §3.2–3.3](https://arxiv.org/html/2610.23681v1#S3.SS2) use anisotropic split-site irrep/singlet probabilities (47c)–(48), (49)–(54), not a fixed original-field \(L^8\) relative-moment upper on the repeated proper-subset cut. This is a substantiated internal extension of the counterexample; scientific priority not independently established. Readiness stays B.

The smooth mark is deliberately shell-engineered, not analytic at the zero-action set, not a fixed indicator, and not the complete physically normalized stress trace. No conclusion about the restricted one-link endpoint, standard SO(3), sufficiency for \(p>8\), or any physical spectral gap. The proof uses the actual rare-field amplification rather than replacing it by small total variation. The lower does not extrapolate beyond the fixed lattice or across the positive real coupling axis outside the selected sequence.

[Independent arithmetic fixture](verify-paper-i-fixed-smooth-endpoint-mark-2026-12-15.mjs): 576 exact future-packet tail checks, 324 polynomial smoothness/debit checks, and the exact endpoint scaling on three compatible volumes. These checks support the analytic infinite construction, not a numerical search for the sequence, external peer review or originality certification.
