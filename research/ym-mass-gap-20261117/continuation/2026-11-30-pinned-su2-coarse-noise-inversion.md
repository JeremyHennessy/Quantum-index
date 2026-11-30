# Invert the last SU(2) coarse Haar noise on a selected finite source dictionary

**2026-11-30. Exact finite Wilson-history calculation. Uniform coefficients at fixed retained level and bounded representation degree. No inverse on unrestricted observables, no decay or mass-gap claim.**

After [masking the coarse collar](2026-11-30-masked-pinned-rg-fine-separator.md), one possible route is to compare the fine normalized trace response with coarse test functions supported on either side. This requires knowing what the noise, rather than the earlier shared-frame/tag average, obscures. For fundamental SU(2), last-step Haar noise can be removed exactly from finite spectral dictionaries. The resulting paired tests involve the actual pinned coarse law and do not require a perturbative expansion or a volume-wide inverse.

## Exact multiplier for the pinned noise

Use fundamental SU(2) with eigenvalues \(e^{\pm i\theta}\). [MatrixGroup.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Gauge/MatrixGroup.lean#L109-L118) gives price \(1-\cos\theta\), not twice that normalization. Given fine input and all actual frame and predictor tags, write Q for the final prediction and V for the final output. By [Block.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L44-L72), \(V_b=W_bQ_b\), where the \(W_b\) are independent of one another and of the input and tags, with central Haar density proportional to \(e^{c\cos\theta}\), \(c=\mathrm{penalty}\,\beta_{m+1}>0\).

By centrality and Schur's lemma the convolution acts by a scalar on every matrix coefficient of twice-spin \(n\). Central Haar angle density is \(2\sin^2\theta/\pi\) and the character is \(\sin((n+1)\theta)/\sin\theta\). Thus the scalar is
\[
 \lambda_n(c)=\frac{I_n(c)-I_{n+2}(c)}
 {(n+1)(I_0(c)-I_2(c))}
 =\frac{I_{n+1}(c)}{I_1(c)}.
\]
The first equality is the product-to-sum identity and [DLMF 10.32.3](https://dlmf.nist.gov/10.32.E3); the second uses the [modified Bessel recurrence](https://dlmf.nist.gov/10.29). Positivity and the bound
\[
 \lambda_n(c)\ \ge\ \frac{(c/2)^n}{(n+1)!}e^{-c^2/4}
\]
follow by keeping the first term for \(I_{n+1}\) and majorizing \(I_1\le(c/2)e^{c^2/4}\) in the [positive power series](https://dlmf.nist.gov/10.25.E2). Trivial representation \(n=0\) is fixed exactly.

For any set D of k selected bonds and a polynomial f with twice-spins \(n_b\le d\) on each bond, define \(\mathcal D_c f\) by dividing each product block by \(\prod_b\lambda_{n_b}(c)\). It has the same support and cutoff in representation degree; conditional expectation over the last noise is exactly f(Q). In Haar \(L^2\) its operator norm is at most
\[
 (\min_{0\le n\le d}\lambda_n(c))^{-k}.
\]
A uniform bound on the same product range for the supremum norm of the output is the \(L^2\) bound multiplied by \((\sum_{n=0}^d(n+1)^2)^{k/2}\), by the orthonormal Peter–Weyl basis and Cauchy–Schwarz at each evaluation point. The positive [coupling band](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L195-L218) puts c in a fixed compact subinterval of \((0,\infty)\) for fixed m, uniformly through the fine cutoff and period. The actual c may vary, so use its actual value in the test, not just its hatted proxy. Centrality gives commutation with independent left/right translations on bond arguments; reality and invariance under inversion follow from real scalars and the central inversion-symmetric noise. Consequently the inverse preserves lattice gauge invariance and a prescribed reflected pair, using the same c on both sides. This does not claim the tag-selected prediction has a simple pointwise reflection action in an arbitrary auxiliary sampling implementation.

## Which paired tests survive

Take any two functions f,g from such dictionaries on **disjoint** selected bond sets. The entire fine history and tag configuration can be conditioned on without splitting any shared tag. The two remaining independent groups of Haar-noise variables then give
\[
 E[(\mathcal D_cf)(V)(\mathcal D_cg)(V)]=E[f(Q)g(Q)],\qquad
 E[F(\mathcal D_cf)(V)]=E[F f(Q)]
\]
for every fine square-integrable mark F, including the same fixed normalized trace packet or time difference. The first identity also holds for connected pairs after centering by the respective actual finite means. The second holds even if F reads links in the final transition's fine input patch. Neither identity estimates a same-bond square of \(\mathcal D_cf\); for a coefficient with nonzero conditional noise variance its conditional second moment includes that additional variance. The identities do not approximate the conditional trace by the dictionary. They identify how to read uncontaminated cross moments with any such proposed test without replacing the interacting Wilson law.

Thus in the separated even-cut reflected norm, replacing an approximation f(Q) and its counterpart by deconvolved measurements gives the **same** finite mixed reflected residual pairing after expanding the two sides, whenever the two coarse dictionaries are disjoint. This only asserts equality of that separated pairing; it is not equality of the random residuals, their same-side norm, or convergence of the individual approximations along a cutoff-dependent inverse. A common rate still needs a uniform estimate on the true fine response left outside these tests.

## Checks and boundary

Direct 16,384-node Haar-angle midpoint quadrature of the character multiplier for \(c=1/2,2,8\) and \(0\le n\le6\) matched the independent positive series ratio to maximum absolute error \(2.8\times10^{-15}\). At fixed c there is no inverse bounded uniformly in n even for a single bond: the same power series gives \(I_{n+1}/I_1\le (c/2)^n e^{c^2/4}/(n+1)!\), which tends factorially to zero. An extended dictionary cannot invoke a degree-free bound, and many-bond inversion cannot invoke a size-free bound. The estimate removes only the last independent noise, not earlier coarse noise or the shared frame and predictor choice. Next test: whether a bounded dictionary of side-local gauge-invariant loops controls a nonzero part of the actual normalized separator response with uniformly controlled error. Nothing here establishes that approximation or a physical gap.
