# Native mixed-stress annular filter with an exponentially small period image

December 10 UTC · Track A D1/C · base 8c20e28e3ea68247be7528a947288c215ef8fc5f.

**Result.** The normalized energy-density endpoint needed by the [mixed trace annulus](2026-12-10-annular-stress-spin-separation.md) is already available as a fixed native diagonal stress label in the assessed reconstruction. Its joint two-source extension uses the **original** compact Wilson path law, not a pressure or plaquette proxy. A Chebyshev-controlled polynomial filter then cancels the complete equal-energy term exactly and suppresses the reverse-period image exponentially, with filter degree of order inverse tube width times log inverse error. This is an advance in finite-period measurement, not an interacting bound on the source weight left in the tube.

## 1. Identify the two complete physical marks before filtering

The [existing grade-four diagonal lift](2026-12-04-native-magnetic-stress-bridge-ordered-commutator.md#2-both-native-diagonal-directions-are-nonzero-in-the-assessed-stress-sector) supplies fixed real reference vectors
\[
 v_0=u1+c_eE+c_dD_0,\qquad v_\Theta=\sum_{b=0}^3 v_b=4u1+4c_eE .
\]
Use those actual representatives and no running fit of their fixed coefficients. In the [pinned continuation conventions](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Tensor.lean), these represent \(T^{00}\) and \(\Theta\) respectively. This relies on the assessed grade-four stress and fixed-token separated limits, not on treating the upstream theorem's hypotheses as proved here. The underlying [native cylinder map](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Construction.lean#L74-L128) retains linearity, the signed coordinate symmetries and reality on every admissible page. Keep its actual inverse terminal map, section and normalization, including distinct scalar and diagonal-traceless factors. The local stencil can lie in the same padded unit physical block as in the [Bohr recovery construction](2026-12-04-native-ordered-bohr-limit-fixed-frequency-certificate.md#1-native-source-and-original-clock). Each vector is even under time reflection; the same real midpoint-even profile on both gives self-adjoint signed insertions \(X=P(v_0)\), \(Y=-P(v_\Theta)\). The fixed grading and finite stencil give the same polynomial absolute envelope used previously for spatial quadrature, by the same inverse-coordinate norm bound for a fixed grade-four vector. The unit token contributes only at equal energy. Replacing the native token by a classical anisotropy derivative is neither necessary nor justified by this argument. Compare the distinct lattice Ward normalization problem in [Giusti–Pepe, §2–3](https://arxiv.org/pdf/1503.07042).

At each actual original period \(N_{\rm slices}=Mh\) with \(ah=1\), let \(A\) be the positive, vacuum-normalized Wilson one-step transfer, \(Z=\operatorname{Tr} A^{Mh}\). Keep the actual physical momentum label in the [ordered joint spectral recovery](2026-12-10-native-joint-momentum-cone.md). For each unordered pair with \(\lambda_i>\lambda_j>0\), assign the real signed weight
\[
 Z^{-1}\lambda_i^{(M-2)h}\operatorname{Re}\!\left(X_{ij}\overline{Y_{ij}}\right)
\quad\text{at}\quad (r,p)=((\lambda_j/\lambda_i)^h,p_j-p_i),
\]
evenized in \(p\). Equivalently this is one fourth of the difference of the measures of \(X+Y\) and \(X-Y\). Let \(\mu_{XY}\) be this measure, \(D_{XY}\) the signed equal-energy measure, and \(C_l^{XY}(x)\) the correspondingly polarized, spatially even, original separated two-mark expectation. On the full spectrum, including common high thermal energies,
\[
 C_{m+1}^{XY}(x)=\int\cos(p\cdot x)\,D_{XY}(dp)
       +\int [r^m+r^{M-2-m}]\cos(p\cdot x)\,\mu_{XY}(dr,dp).
\]
The signed measure has total variation at most \(\sqrt{\mu_{XX}(1)\mu_{YY}(1)}\le\sqrt{C_1^{XX}(0)C_1^{YY}(0)}=:H\), by Cauchy–Schwarz on actual pairs; here \(\mu(1)\) denotes total mass, not a unit-r atom. The anchors are genuinely separated tests with bounded ordered tails from the inherited convergence. No coincident norm is used. Degeneracies contribute to \(D_{XY}\), and exact zero transfer modes are killed by original blank guards. For fixed compact even tests the joint recovery proof applies to the two fixed combinations \(X\pm Y\), now with actual sources on the same clock; it yields the mixed continuum measure described by the previous annulus report without setting finite-period thermal signs positive.

## 2. Exact plateau-free polynomial measurement

At each momentum choose \(Q_p(r)=\sum_{j=0}^L a_j(p)r^j\), with bounded even real coefficients and \(Q_p(1)=0\). On the finite spatial torus each such multiplier is implemented by the discrete inverse cosine Fourier transform of the spatially resolved \(C_{j+1}^{XY}\). In the full continuum comparison one can use fixed smooth momentum approximations and the established compact real-space test procedure. Summing the exact identity in §1 gives an original-period signed measurement of
\[
 Q_p(r)+R_p(r),\qquad R_p(r)=r^{M-2}Q_p(1/r),
\]
with \(D_{XY}\) canceled exactly at **every** momentum. Do not identify this cancellation with removal of the positive-energy null shell. Unlike treating the reverse piece as a plateau atom, it suffices to design one high-order zero and bound the image itself. Here is a uniform construction.

Fix \(b<1\) such that all interior target windows fit in \([0,b]\), set \(\ell=(1+b)/2\), \(d=1-\ell>0\). For integer \(K\ge1\) define the common cutoff
\[
 B_K(r)=\sum_{k=0}^{\lfloor \ell K\rfloor}\binom Kk r^k(1-r)^{K-k}.
\]
On \([0,1]\) this is in \([0,1]\). On \(r\le b\), \(1-B_K\le e^{-2(\ell-b)^2K}\) by the one-sided binomial tail inequality (the integer threshold on the rejected side is strictly greater than \(\ell K\)); it has a zero of order at least \(dK\) at 1. Direct reciprocal evaluation yields
\[
 |r^K B_K(1/r)|\le2^K(1-r)^{dK}\quad(0<r\le1).
\]
If \(F_p\) is any degree-\(K\)-or-lower polynomial bounded by one on \([0,1]\), its expansion in \(T_j(2r-1)\) has coefficients bounded by 2 in magnitude (constant by 1). As \(2/r-1\ge1\), \(r^j|T_j(2/r-1)|\le4^j\) and hence \(|r^K F_p(1/r)|\le3\,4^K\). Let \(Q_p=B_KF_p\), degree at most \(2K\). For \(M\ge2K+2+\lceil cK\rceil\), where \(c=d(16^{1/d}-1)\) is one sufficient fixed constant,
\[
 \sup_{p,r\in[0,1]}|R_p(r)|\le
 3\,8^K\sup_{r\in[0,1]}r^{cK}(1-r)^{dK}
 \le3\,2^{-K}.
\]
For the last inequality use the maximizing \(r=c/(c+d)\) and \((d/(c+d))^d=1/16\). The estimates extend by continuity at endpoints. This constant can be large near \(b=1\); no practical optimum is asserted. The physical period correction to the actual filtered mixed measurement is at most \(3\,2^{-K}H\) under a spatial multiplier of sup-norm at most one. This excludes a requirement for a small global heat trace or removal of thermally occupied low-gap pairs. It does **not** remove their forward weight from \(\mu_{XY}\).

## 3. Obtain the tube at the inverse-width degree scale

For a target \(r\)-interval \([l(p),u(p)]\subset[0,b]\), turn \(r=(1+\cos\theta)/2\). On the circle the associated even indicator has boundary points \(\pm\arccos(2l-1),\pm\arccos(2u-1)\). At \(r\)-distance at least \(\zeta\) from both endpoints, circular boundary distance is at least \(2\zeta\), since \(|dr/d\theta|\le1/2\). The convolution with the normalized degree-\((n-1)\) Fejer kernel is even and in \([0,1]\), thus is a polynomial \(G_p\) in \(r\). Away from the endpoints its error is bounded by \(\pi/(2n\zeta)\): the integral outside distance \(t\) is at most \(\pi/(nt)\), by the bound \(\sin(|\theta|/2)\ge|\theta|/\pi\) for \(|\theta|\le\pi\). Take \(n=\lceil4\pi/\zeta\rceil\) (preliminary error at most \(1/8\)). Compose \(G_p\) with the probability of strict majority in odd \(m\) Bernoulli trials. It remains in \([0,1]\), has degree at most \(m(n-1)\), and the interior and exterior error is at most \(e^{-9m/32}\), since the probability parameter is at least \(3/8\) from \(1/2\) in those regions. Use this as \(F_p\) with \(K=m(n-1)\) and multiply by \(B_K\). On the internal smaller window \(Q_p\ge1-e^{-9m/32}-e^{-2d^2K}\); outside the padded window \(0\le Q_p\le e^{-9m/32}\). No estimate on mass *in* the boundary margins is assumed. The classical filter ingredients are Fejer approximation and [Hoeffding's bounded-sum inequality](https://doi.org/10.1080/01621459.1963.10500830); the relevant new bound is how they combine with the two-direction periodic Wilson response.

For \(s=\omega^2-|p|^2\) in a dyadic interval of scale \(\delta\) at fixed nonzero physical \(|p|\), \(r=e^{-\omega}\) has a derivative in \(s\) bounded above and bounded away from zero on that compact region. Choose the target nested around the desired shell with margins proportional to \(\delta\), all on \(s>0\). In this regime \(K=O(\delta^{-1}\log(1/\epsilon))\) works for fixed annulus constants and error \(\epsilon\), increasing \(m\) by an annulus-dependent constant if necessary for the cutoff. At fixed error the order \(\delta^{-1}\) is unavoidable for bounded polynomial probes whose transition is \(\asymp\delta\) in the interior: the classical Bernstein derivative bound \(|Q'(r)|\le L/\sqrt{r(1-r)}\) and the mean-value theorem give \(L=\Omega(\delta^{-1})\). This is an improvement on both the inverse-square width of bare Bernstein smoothing and the generic \(O(L/M)\) bound for an arbitrary degree-\(L\) bare monomial clock probe. The result is only for the constructed filtered tests.

One pays for polynomial recovery: \(\|B_K\|_{\ell^1({\rm monomials})}\le3^K\); from the Chebyshev recurrence, \(\|T_j(2r-1)\|_1\le7^j\); thus \(\|Q_p\|_1\le3\,21^K\). If unfiltered errors are bounded by \(\eta\) for each tested lag and momentum *uniformly in the applicable multiplier dual norm*, an absolute upper via these coefficients can cost \(3\,21^K\eta\). Exact finite-volume DFT is not a proof of uniform continuum estimates with increasingly narrow, lag-dependent multipliers. Fixed \(\delta\) can be held until after the ordered limits; a simultaneous rate needs actual uniform data, not just fixed-test convergence.

## 4. What the result pays and what survives

The continuum mixed measure is nonnegative on the positive-mass annulus, costs one power of \(s\) less than trace variance and kills the trace-free null contribution under the assessed conservation/covariance. The constructed positive scalar filter cannot improve that Ward power on a gapless log-soft continuum comparison: it is near one throughout the shell interior. Nor does it prevent a finite-thermal positive forward contribution. For example an abstract normalized positive transfer with physical eigenenergies \(0,E_*,E_*+\sqrt{q^2+s}\) and two coincident real, purely excited-to-excited marks with the selected momentum \(q\ne0\) has a known vacuum gap but nonzero forward thermal tube weight. Our filter sees it as designed even when the reverse image is negligible. The actual free massive quartic control in the [previous annulus paper](2026-12-10-native-joint-momentum-cone.md#4-thermal-costs-of-that-annular-test-with-a-known-gap-as-control) independently shows timelike thermal leakage after the elastic part has left the cone. No source blindness, Maxwell suppression, or hidden-state exclusion follows.

The [exact fixture](verify-native-mixed-annular-wrap.mjs) performs 39,847 exact rational/integer checks of the forward and reciprocal cutoff, zero multiplicities and signed periodic trace identity with a deliberately degenerate energy, significant diagonal weights and two momentum labels; 5,546 floating checks exercise the Fejer tail, majority amplification and reciprocal bound. Mathematics here is not inferred from the fixture. No full Wilson simulation, absolute interacting mixed tube bound, inverse-5/2 moment or common mass gap was obtained; separate mathematical review remains open.

**Next decisive step.** Attack the **forward** mixed spectral shell via a Wilson-specific sign/contact or source-weighted suppression estimate. The original-page T00 mark and reverse image are no longer the first missing interfaces. A bound of order \(\delta^{3/2+\epsilon}\) (or a summable dyadic substitute) is still needed, with common thermal energies, signed source weights, source normalization and neutral components retained. Do not spend another cycle optimizing filter constants in lieu of that estimate.
