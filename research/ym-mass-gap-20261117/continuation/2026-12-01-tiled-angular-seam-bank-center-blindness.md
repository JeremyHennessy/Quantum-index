# Almost all auxiliary angles can be center-blind after removing a sparse transverse seam bank

**2026-12-01. Exact physical center symmetry plus the joint strip estimate. No claim for the full observation or for center-neutral states.**

The [single-strip joint twist estimate](2026-12-01-angular-strip-twist-joint-total-variation.md) can be combined across vertex-disjoint strips, even while retaining **all** radial data. The result narrows where any recoverable center-odd signal could reside: a vanishing fraction of transverse angular link observations, acting with the rest.

## Tile the actual spatial torus

Use a dyadic cubic spatial size \(L\asymp a^{-1}\), and choose a dyadic integer \(k\to\infty\) with \(k-1\le\beta^{1/32}\). Partition each transverse cyclic axis into consecutive \(k\)-vertex intervals (so \(k\) divides \(L\)). Keep the angles of all longitudinal links and all transverse links whose endpoints lie in the same transverse rectangle. There are \((L/k)^2\) vertex-disjoint observed strips, each with winding length \(L\) and transverse side \(k-1\) in link units. Omit only the interstrip angles; keep radii at every spatial link, including those omitted angles. Exactly \(2L^3/k\) of the \(3L^3\) link angles are omitted. This count is independent of the choice of transverse interval offsets.

Conditional on the entire adjacent-pair orbit \(O=[(X,Y)]\) and the full array of radii, the angle likelihood on the observed graph factors into the independent common vertex-gauge integrals on these vertex-disjoint strips. To see this, given \(X,Y\) and radii the angular heat baths are independent; unobserved angles integrate to one; and the laws of all radii depend only on \(|X_e+Y_e|\), leaving the common gauge Haar. This is a factorization only of the conditional angular likelihood. The physical orbit, radii, and strip data after forgetting the orbit can be strongly correlated.

Let \(\tau_{\rm obs}\) flip all observed longitudinal angles crossing the same first-direction center cut. Apply the conditional product bound for total variation and average over \(O,R\). The angular comparison in each term is exactly the one-strip result with the full radii present: as above, radii outside a strip cannot supply gauge frames and integrate back to its known marginal for the averaged error. Even after multiplying by the polynomial number of strips,
\[
 \operatorname{TV}(P_{O,R,n_{\rm obs}},\
      (\mathrm{id}_{O,R},\tau_{\rm obs})_\# P_{O,R,n_{\rm obs}})
    =o(a^q)\qquad\text{for every fixed }q.
\]
There is no independence or union assumption about the physical input on different strips.

## Convert auxiliary sign insensitivity into a physical posterior statement

The actual spatial torus has the exact global center flip \(\iota\) multiplying links across that cut by \(-1\). The Wilson spatial weight is unchanged since each plaquette sees an even number of such flips. The temporal kernel is invariant upon flipping both slices, so uniqueness of the vacuum makes the true adjacent stationary law invariant under the simultaneous flip. In the Gaussian augmentation the corresponding action on \(g\) flips the same link signs, leaving every radius intact. Thus the joint observed law is exactly invariant under \((\iota_O,\mathrm{id}_R,\tau_{\rm obs})\). Its near invariance under the angle-only operation above is equivalently near invariance under flipping the physical orbit **alone**.

For a gauge-invariant bounded test satisfying \(f(\iota X)=-f(X)\), write \(\mathcal G_{\rm obs}=\sigma(R,n_{\rm obs})\) and \(K_{\rm obs}f=\mathbb E[f(X)\mid\mathcal G_{\rm obs}]\). The observation marginal is unchanged under the orbit-only flip and the conditional mean of \(f\) changes sign exactly. Testing the two joint laws against \(f\) times the sign of its original conditional mean therefore gives
\[
 \|K_{\rm obs}f\|_1\le\|f\|_\infty\,o(a^q),\qquad
 \|K_{\rm obs}f\|_2^2\le\|f\|_\infty^2\,o(a^q)
\]
for every fixed \(q\). This holds for any bounded center-odd physical test, including wrapping half-trace loops, not only tests depending on a single strip. It also applies to tests with a fixed polynomial supremum bound by changing \(q\). It does not claim uniformly bounded suprema for arbitrary vacuum-normalized eigenvectors.

If bounded center-odd vectors had order-one variance and one-step Dirichlet tending to zero, the full \(Kf\) from the [exact latent factorization](2026-12-01-gaussian-latent-physical-transfer.md) would still carry their order-one variance. The law of total variance would then put it in the dependence on the omitted interstrip angles, conditional on all remaining data. This locates a potential information bottleneck rather than excludes it: the missing angle fraction \(2/(3k)\) tends to zero, but those links can connect the strips and complete cycles throughout the volume.

No information estimate for restoring these interstrip angles, no physical center-odd gap bound, and no estimate at all on the center-neutral stress sector follows. The full lattice mass-gap question remains open.
