# The actual anchored transfer-difference measure converges weakly to the spatial trace measure

2026-12-02 UTC. This identifies the **aggregate, source-weighted** transfer-difference law in the prescribed ordered limits. It does not identify the finite-regulator vacuum or give convergence of the missing unbounded inverse moment.

## Tightness with the same actual native source

Use the [native spatial commutator](2026-12-02-spatial-trace-transfer-commutator.md) and its [positive thermal difference measure](2026-12-02-spatial-transfer-anchor-and-low-difference-test.md), with even integer physical anchors \(2s<r_1<r_0=2n_0\). Write \(\eta_{N,p}=k_{r_0}\rho_{N,p}\) for the anchored finite measure. Its total mass is at most the actual separated source \({\cal B}_{N,p}(r_0)\). Its large-d tail is controlled by the earlier anchor on the **same** regulator:
\[
 \eta_{N,p}([D,\infty))
 \le (r_0/r_1)^2 e^{-(r_0-r_1)D}{\cal B}_{N,p}(r_1).
\]
Here \(k_{r_0}/k_{r_1}\) is bounded by the exponential ratio already proved; no shifting of the partition function is needed. At the small-d endpoint the Ward consequence is
\[
 \limsup_{p\ {\rm selected}}\limsup_N\eta_{N,p}((0,\epsilon])
 =o(\epsilon^8).
\]
Thus bounded-mass weak clusters on \([0,\infty]\) in the ordered tails have no atom at zero or infinity and obey \(\eta((0,\epsilon])\le C\epsilon^8\) for small \(\epsilon\). One can use a slightly larger interval and the open-set Portmanteau inequality to avoid requiring continuity at a chosen endpoint.

For every fixed even integer \(r\ge r_0\), \(g_r=k_r/k_{r_0}\) is bounded continuous on the compactification; at zero its value is \((r/r_0)^2\) and at infinity zero for \(r>r_0\), while \(g_{r_0}=1\). The [ordered wrap removal](2026-12-02-spatial-trace-wrap-vanishes-in-ordered-limit.md) and the actual fixed-test convergence give the same data on every such cluster:
\[
 \int g_r(d)\,\eta(dd)={\cal B}(r).
\]
Here a cluster is obtained by a diagonal choice with p along the selected tail and each inner N chosen deep enough for the successively longer finite list of **fixed** tests and tail estimates. This does not assume that an arbitrary simultaneous path \(N,p\to\infty\) has the same limits.

## The even displacement data determine the weak cluster uniquely

Only *after* forming a weak cluster define
\[
 \nu(dd)=\eta(dd)/(1-e^{-r_0d})^2 .
\]
It is finite: near zero sum the dyadic \(\epsilon^8\) mass bound against an \(O(d^{-2})\) factor, giving \(\nu((0,\epsilon])\le C\epsilon^6\); elsewhere the denominator is bounded below. No such bound on the unbounded integral for every finite \(\eta_{N,p}\) is claimed.

Push \(\nu\) to the compact interval by \(q=e^{-2d}\), and put \(F_m=\int q^m\,d\nu\). At \(r=r_0+2m\) the data are exactly
\[
 {\cal B}(r)=F_m-2F_{2m+n_0}+F_{3m+2n_0}.
\]
If two candidates have the same data, use their signed difference for \(F_m\). Its total variation in small d is also \(O(\epsilon^6)\); the Laplace tail integral gives \(F_m=O(m^{-6})\) for \(m\ge1\). Hence \(K=\sup_{m\ge1}m^6|F_m|\) is finite and the homogeneous recurrence implies
\[
 K\le(2/2^6+1/3^6)K .
\]
Thus every positive-index moment is zero, and the equation at m=0 gives \(F_0=0\). Polynomial density in continuous functions on \([0,1]\) makes the signed difference zero. Equality of the original \(\eta\)'s follows. This uniqueness uses the Ward low-end bound; equal-energy cancellation alone would not supply it.

## Identification with the matched continuum spatial spectrum

Let \(\mu_{\rm sp}\) be the positive continuum spatial Laplace spectral measure of the same nonnegative compact packet paired with its geometric spatial reflection. In the assessed mixed hierarchy, its nonvacuum correlation is
\[
 C_{\rm nv}(r)=\int e^{-rE}\,\mu_{\rm sp}(dE),\qquad r>2s.
\]
In the scalar shell representation used for the earlier spatial test, this follows by Fourier-transforming tangential coordinates on the separating hyperplane, with energy \(\sqrt{|k|^2+s_{\rm mass}}\), measure \(d^3k/(2E)\,\sigma(ds_{\rm mass})\), and the squared Fourier–Laplace transform of the fixed packet. The smearing factor can grow at high E but the separated anchor \(r_0>2s\) is finite. The phase constants disappear in the double shift. The continuum candidate
\[
 \eta_*(dE)=e^{-r_0E}(1-e^{-r_0E})^2\,\mu_{\rm sp}(dE)
\]
is finite, gives the same \(g_r\) data, and has the same low-end bound by applying the Ward r⁵ sum to its positive kernel on a fixed dyadic window. It has neither endpoint atom. The uniqueness just proved therefore identifies all ordered weak clusters with \(\eta_*\).

More explicitly, for any bounded continuous g on \([0,\infty]\),
\[
 \lim_{p\ {\rm selected}}\limsup_{N\to\infty}
 \left|\int g\,d\eta_{N,p}-\int g\,d\eta_*\right|=0.
\]
Otherwise choose a violating subsequence of selected p, successively large enough for longer finite prefixes of the fixed test and high/low tail bounds, and for each choose arbitrarily deep violating N satisfying that prefix. Finite masses give a weak subsequence on the compactification. Every fixed datum and endpoint bound passes to it, contradicting uniqueness. This is an averaged source-specific identification of aggregate energy **differences**; it makes no assertion about which initial thermal states carry those weights.

In particular bounded or positive-energy truncated tests of the normalized trace spectrum can be studied through this actual finite-regulator measure. The remaining step for a ninth inverse moment is tightness in that **unbounded** weight or a direct continuum upper; bounded weak convergence cannot provide it. The gapless controls and hidden-state/neutral-channel caveats remain. Independent internal review checked the ordered compactness, recurrence and scalar spectral comparison.

The [fixture](2026-12-02-anchored-spectrum-and-deep-halo-fixture.mjs) checks the even-distance moment algebra on exact finite rational data.
