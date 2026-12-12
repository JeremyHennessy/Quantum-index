# Paper I referee module: joint high-color Wilson bounds with the optimal one-face hardening

December 12, 2026 UTC · Track B · exact base 7358f585cba441499a1690aab8179ead4b783325 · additive internal manuscript companion only.

**Result.** On the uncut Gauss-invariant SU(2) Wilson space at the original reflected period, a specified high-color pattern across several bounding kinetic faces has a **product** upper bound. It does not require independence, disjoint star neighborhoods, a pressure estimate, or a heat-trace bound. The exact one-face hardening factor is optimized by a single scalar root independent of the starting coupling until it hits the no-change boundary. At one seam this yields product domination of all nonnegative increasing local label moments in the actual correlated law. This is a quantitative extension of the earlier single-link tail, not a rate for physical Bohr energies, an isotropic continuum estimate, or an established originality claim.

## 1. Precise reflected statement

Use the original [large-window Wilson setting](PAPER-I-REFLECTED-WILSON-HIGH-CUTOFF-2026-12-12.md#1-native-geometry-and-exact-statement). At a finite nonaliasing Wilson regulator with common \(\beta>0\), let \(L_F=K^{1/2} C_F K^{1/2}\) be its r-step positive-site half-history; \(F\) is bounded, nonnegative, physical, and does not depend on either bounding kinetic factor. The reflected half is its *actual* adjoint. There is no assumption about the pointwise sign of \(K^{1/2}\). The period is \(2rk\) for integer r,k≥1 and \(Z=\|L_F\|_{2k}^{2k}>0\).

At endpoint a=1,2 choose a finite set \(E_a\) of ordinary links, each with an integer high-label threshold \(J_{a,e}\ge1\). A link appears at most once per endpoint: impose the maximum threshold if someone writes two requests for the same link on that endpoint. A link may occur at both endpoints, which are distinct temporal face occurrences. Shared vertices are permitted. Define \(Q_a=\prod_{e\in E_a}\mathbf1_{\{j_e\ge J_{a,e}\}}\) and use \(Q_a=I\) if empty. In probability-Haar normalization,
\[
 k_b(g)=e^{-b(1-\tfrac12\Re\operatorname{Tr}g)}/z(b),\quad
 z(b)=2e^{-b} I_1(b)/b,\quad r_j(b)=I_{j+1}(b)/I_1(b).
\]
Then
\[
 0\le \frac{\|Q_1 L_F Q_2\|_{2k}^{2k}}{Z}
 \le \left[\prod_{a,e\in E_a}d_\beta(J_{a,e})\right]^k,\quad
 d_\beta(J)=\inf_{b\ge\beta}
     \frac{z(\beta)}{z(b)}
     \frac{r_J(\beta)}{r_J(b)}.
 \tag{1}
\]
No assumption is made that the ratio with both endpoints projected is an ordinary joint probability across two different Euclidean times. On a single seam the marginal is genuinely positive: set \(X=L_FL_F^*\), and for \(Q=Q_1\),
\[
 \frac{\operatorname{Tr}(Q X^k)}{Z}
 \le \prod_{e\in E_1} d_\beta(J_{1,e}),
 \tag{2}
\]
with \(X=L_F^*L_F\) at the other seam. Equation (2) does not claim the stronger kth power for the once-inserted marginal. The existing unmarked single-seam construction also extends (2) at any fixed positive integer original period, with \(X=K^{1/2}M^2K^{1/2}\) and \(k\) equal to that period; the cooled midpoint vacuum inherits it by the finite-regulator transfer spectral limit from the earlier proof.

## 2. All face prices paid in the unchanged positive source

For a fixed \(b\ge\beta\), \(r_j(\beta)/r_j(b)\) is nonincreasing in j, because \(I_{n+1}/I_n\) is increasing in its argument (Riccati proof in [the exact local debit module](PAPER-I-TORUS-LOCAL-WILSON-DEBIT-2026-12-12.md#1-independently-reconstruct-the-local-partition-inequality)). For each selected link replace its temporal coupling by an independently chosen \(b_{a,e}\ge\beta\) in an auxiliary kernel \(K'_a\). All K's and Q's preserve the full Gauss space. By functional calculus and the product over *distinct* links,
\[
 Q_a K^{1/2}=D_a(K'_a)^{1/2},\qquad
 \|D_a\|^2\le\prod_{e\in E_a}r_{J_{a,e}}(\beta)/r_{J_{a,e}}(b_{a,e}).
\]
Here \(D_a\) is defined by the bounded spectral ratios; writing an unbounded inverse on all vectors is unnecessary. Put \(L'_F=(K'_1)^{1/2} C_F (K'_2)^{1/2}\). The ideal property of the Schatten norm bounds \(\|Q_1 L_F Q_2\|_{2k}\) by \(\|D_1\|\|D_2\|\|L'_F\|_{2k}\).

Unfold \(\operatorname{Tr}[(L'_F(L'_F)^*)^k]\) along the exact original periodic lattice. Each changed endpoint factor appears in k full temporal faces after adjacent roots are combined, including r=1. All spatial factors, the 2k literal source values and the Gauss integrations remain the same. Each whole-step positive kernel is pointwise at most \(z(\beta)/z(b_{a,e})\) times its original value since its Wilson price is nonnegative. Multiply pointwise, integrate the actual unchanged nonnegative marked path, then divide by \(Z\) (not by an unmarked quantity). This gives (1); take the infimum independently for the finitely many changed faces. Positivity of the original full kernel is used after unfolding, not as an operator ordering of a noncommuting word.

For (2) use the exact positive environment \(Y=D^{1/2}(D^{1/2}K D^{1/2})^{k-1}D^{1/2}\) where \(X=K^{1/2} D K^{1/2}\) and \(D=C_F K C_F^*\) at endpoint 1. Cyclicity and \([Q,K]=0\) give \(\operatorname{Tr}(Q X^k)=\operatorname{Tr}[(K^{1/2}QK^{1/2})Y]\). Compare the single full K in positive operator order against \(K'\) by the product ratios, and unfold precisely that one occurrence with the same pointwise factors. The other endpoint exchanges C and its adjoint. This separate proof is necessary: specializing (1) is not by itself a proof of the once-inserted thermal marginal. Arbitrary signed F fails the unchanged nonnegative integrand step, and arbitrary nonreflected hard words remain outside the bound.

## 3. Optimize the factor exactly

For every \(J\ge1\), the objective in (1) at b is
\[
 e^{b-\beta}(b/\beta) I_{J+1}(\beta)/I_{J+1}(b).
\]
Its logarithmic derivative \(g_J(b)=1-J/b-u_{J+1}(b)\), where \(u_\nu=I_{\nu+1}/I_\nu\), follows from the [differentiation formula in DLMF §10.29](https://dlmf.nist.gov/10.29). The sign is negative near zero using the power series and positive at sufficiently large b using the fixed-order [§10.40(i) expansion](https://dlmf.nist.gov/10.40.i) (\(g_J=3/(2b)+O_J(b^{-2})\)). The Riccati derivative satisfies exactly
\[
 g'_J=\frac{3b-J(J+2)}{b^2}-(2+3/b)g_J+g_J^2 .
\]
At a first root below \(J(J+2)/3\) the derivative would be negative, impossible coming from negative values. At equality the derivative vanishes but the second derivative is \(3/b^2>0\), also impossible for the first root. Above it every root crosses strictly upward. This gives one root \(b_J>J(J+2)/3\), and the optimum is at \(b=\max(\beta,b_J)\). In particular d is exactly one for \(\beta\ge b_J\). At \(J=0\) set \(d_\beta(0)=1\), as the threshold then imposes no condition. For all J the bound is nonincreasing in J by the pointwise monotonicity in §2 and taking infima. The crude choice in the earlier hardening lemma still gives its stated exponential majorant when that is more convenient.

For the scale of the optimum, \(b_J/J^2\to1/3\). From the integer Fourier integral for \(I_{J+1}\), substituting \(\theta=u/J\) shows
\[
 J e^{-cJ^2} I_{J+1}(cJ^2)\to(2\pi c)^{-1/2}e^{-1/(2c)}
\]
uniformly on compact positive c intervals: \(1-\cos\theta\ge c_0\theta^2\) on \([-\pi,\pi]\), so Gaussian domination justifies the limit; the oscillatory frequency approaches one. The root already gives a positive lower bound on \(b_J/J^2\); the elementary \(e^{-b}I_{J+1}(b)\le e^{-b}I_0(b)\le C b^{-1/2}\) and the trial \(b=J^2/3\) bound it above. Hence any subsequential minimizer limits to the unique minimum \(c=1/3\) of \(c^{3/2}e^{1/(2c)}\). As a check, if \(\beta/J^2\to B>0\), the optimized debit tends to \((c/B)^{3/2}\exp(1/(2c)-1/(2B))\) with \(c=\max(B,1/3)\). This is an asymptotic of the proof factor, not an asymptotic equality for the Wilson tail.

## 4. What the joint result supplies and what it does not

At one seam, for increasing \(f_e:\mathbb N\to[0,\infty)\) write \(f_e(j)=f_e(0)+\sum_{m\ge1}[f_e(m)-f_e(m-1)]\mathbf1_{j\ge m}\). Applying (2) on every finite subset and monotone convergence gives the domination
\[
 E_{\rm original}\prod_e f_e(j_e)
 \le \prod_e\!\left(f_e(0)+\sum_{m\ge1}[f_e(m)-f_e(m-1)]d_\beta(m)\right).
\]
This is equivalent to comparison with independent **envelope** variables for such product tests only. The actual variables need not be independent, and there is no claim of negative association of the original law with its own marginals. For instance, the exact compact gauge-singlet Hilbert space of a single closed spatial cycle has one common irrep on all its links, so its two threshold events can coincide. In that control the product inequality can still hold because the individual majorants are not the actual marginal probabilities. The estimates also do not suppress the low collective Gauss singlets or prove any gap, including after cooling. No spacelike decay, stress normalization or physically accepted real-time window follows.

## 5. Theorem-level attribution and referee disposition

- [Draper–Gupta, §3.2 (42), (45)–(48), especially (47c)](https://arxiv.org/html/2610.23681v1#S3.SS2) gives the exact single-link projector kernel, probability and split **spatial** site-seam measurement. It includes native Wilson time periods and true interacting Gauss observables, so these are prior art. Its spatial half weights on the split U arguments are not the whole-step kinetic hardening identity in §2. This cut diagnostic does not itself provide the present multi-face normalized upper or optimize its coupling debit. [Existing exact site/midpoint audit](SITE-SEAM-MIDPOINT-PRIORITY-2026-12-09.md) gives a separate finite physical nonidentification example. Our bound is neither their numerical distribution nor a replacement for measuring it.
- [Tong–Albert–McClean–Preskill–Su, Quantum 6 816 (2022), Theorem 5 p. 24](https://preskill.caltech.edu/pubs/preskill-2022-provably-accurate.pdf#page=24) bounds real-time quantum-number leakage from a low-label initial window under their (24) increment condition. [Theorem 12 p. 40](https://preskill.caltech.edu/pubs/preskill-2022-provably-accurate.pdf#page=40) controls an isolated Hamiltonian eigenstate given a spectral isolation gap and finite first absolute moment. Those are rigorous prior high-label controls, not the actual periodic finite-regulator marked Wilson trace or a relative same-source moment. Neither follows from the other: this proof has no initial cutoff or isolation-gap hypothesis but supplies neither a real-time state-leakage bound nor a tail for every isolated eigenstate.
- The monotone Bessel input, Peter–Weyl, trace positivity, and ideal property are standard. The previously checked single-face hardening is reused; the multiplicative reflected bound, once-inserted positive environment with jointly hardened links, and optimized factor constitute a nontrivial extension of that *internal* module. The checked sources do not establish originality across the wider literature. Status B remains; no publication or external review.

[Fixture](verify-paper-i-joint-high-color-2026-12-12.mjs): independent positive-series and backward-recurrence agreement, scalar root and optimizer checks, and 3,780 reflected matrix-word comparisons in finite truncations of the compact cycle control, including 40 exact common-label cases (unmixed). These are algebra and numerical counterchecks, not the proof of (1), an infinite-volume computation, or external refereeing. Next hostile review should test whether this product assertion or an equivalent one-sided order already appears in the original-period lattice gauge rare-event literature, then attempt the signed source case only under an independently verifiable relative norm.
