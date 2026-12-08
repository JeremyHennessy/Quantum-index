# Connected neutral bundles have genuine conditional Wilson zeros at inverse channel count

December 8 UTC · Track A C/D1 · original compact isotropic SU(2), selected guarded probe. The [parallel neutral bundle](2026-12-08-wilson-parallel-neutral-bundles.md) bounded the unconnected product but did not pay connected subtraction. In the same genuine guard geometry, the **connected** coefficients of repeated two-edge channels at one common endpoint need not be small. The actual conditional tilted partition function has a zero at \(s_k/k\) per channel, with
\[
s_k=i j_{1,1}\left(1+\frac{1}{2k}\right)+O(k^{-2}+\epsilon)
\]
in the stated growing regime. This is a finite regulating-page obstruction to a zero-free per-channel neighborhood based merely on the number of parallel washed corridors. The earlier [linked Wilson Gevrey estimate](2026-12-03-connected-wilson-gevrey-and-bare-source.md) gave an abstract factorial counterexample; this is an actual guarded Wilson obstruction for a different, explicitly nonlocal family of probes, not a failure of the earlier local-source bound. It is neither a physical spectral singularity nor a claim about analyticity of the untouched native trace.

## 1. Exact same-exterior law, actual perturbations

Use the guarded compact Wilson network of the [parallel-bundle result](2026-12-08-wilson-parallel-neutral-bundles.md), with \(k+2\) distinct corridor holonomies \(G_0,G_1,H_1,\ldots,H_k\) and all marked pivots private. Given the exact retained Wilson exterior \(\mathcal H\), their full conditional joint density with respect to independent normalized SU(2) Haar is within \(\epsilon\) of one in sup norm, uniformly in the exterior. Here \(\epsilon\le (1+\delta)^{k+2}-1\), \(\delta\le C\exp[-c/(a(1+\beta))]\). No exterior or source normalization is replaced. The actual channel marks are
\[
P_j=\chi_1(G_0^{-1}H_j)\chi_1(H_j^{-1}G_1),\qquad |P_j|\le 4,
\qquad Z_{\mathcal H}(\mathbf t)=\mathbb E_W[\exp(\sum_j t_jP_j)\mid\mathcal H] .
\]
They use the undivided fundamental character convention \( \chi_1(g)=2\operatorname{Re}g \) (Haar \(L^2\)-norm one). They are real gauge-invariant class products at the common base, not fits to a physical transfer eigenmode. In the Haar reference fix \(g=G_0^{-1}G_1\), \(y=\operatorname{Re}g\). Independence of the interiors given both endpoints is now exact. In quaternion coordinates with \(g=y+\sqrt{1-y^2}\,i\) and Haar \(x\in S^3\),
\[
P=4x_0\big(yx_0+\sqrt{1-y^2}\,x_1\big),\quad
\mathbb E[P\mid y]=y,\quad
\mathbb E[P^2\mid y]=\frac23+\frac43y^2 .
\]
The equalities use \(E x_0^2=1/4,\ E x_0^4=1/8,\ E x_0^2x_1^2=1/24\), and odd monomials vanish. The average over \(y\) is the semicircle law with density \(2\sqrt{1-y^2}/\pi\) on [-1,1].

## 2. The connected coefficient survives, with a uniform relative budget

For distinct marks and every \(S\subseteq\{1,\ldots,k\}\), Haar gives \(E\prod_{j\in S}P_j=E y^{|S|}\). Thus the \(k\)-fold mixed derivative of \(\log Z\) at zero (each parameter differentiated once) is the ordinary \(k\)-th cumulant of \(y\), not its \(k\)-th moment. Its moment generating function \(M(s)=2I_1(s)/s\) follows from \(E y^{2b}=\mathrm{Catalan}_b/4^b\). By the [NIST Bessel product, equation 10.21.15](https://dlmf.nist.gov/10.21.E15), or by taking the circular Bessel product at \(is\), the normalized product is \(M(s)=\prod_{m\ge1}(1+s^2/j_{1,m}^2)\), with simple zeros at \(\pm i j_{1,m}\). Therefore
\[
\kappa_{2b}=2(-1)^{b-1}(2b-1)!\sum_{m\ge1}j_{1,m}^{-2b},\qquad \kappa_{2b+1}=0.
\]
There is an independent exact verification via \(sM''+3M'=sM\). If \(M'/M=\sum_{b\ge1}(-1)^{b-1}c_b s^{2b-1}\), then \(c_1=1/4\), \(c_b=(\sum_{i=1}^{b-1}c_i c_{b-i})/(2b+2)>0\). The even coefficients grow factorially before the Taylor factorial is divided out. For even \(k\) the product is also unchanged by central flips of either common endpoint (the individual tilted variables need not be).

For the actual connected derivative, use \(|t_j|\le 1/(16k)\); both conditional \(Z\)'s then satisfy \(|Z-1|\le e^{1/4}-1<1/2\). Their difference is at most \(e^{1/4}\epsilon\), and the unique anchored logarithms differ by at most \(3\epsilon\) on that polydisc. Multivariate Cauchy gives for the actual mixed derivative \(K_{\mathcal H}\)
\[
|K_{\mathcal H}-\kappa_k|\le 3\epsilon(16k)^k .
\]
For even \(k\), \(|\kappa_k|\ge 2(k-1)!j_{1,1}^{-k}\); using \(k!\ge(k/e)^k\) gives uniform relative error at most \(\tfrac32 k(16e j_{1,1})^k\epsilon\). At logarithmic coupling, any growing even \(k\le c_*/[a(1+\beta)]\) with a sufficiently small fixed \(c_*>0\) pays this error faster than any mesh power under the existing guard geometry. The log error cannot simply be multiplied by the bare \(k^{-3/2}\) full-product factor. Conversely, the numerical size of \(K_{\mathcal H}\) is not a raw smallness statement unless the actual multipliers and expansion factorials are specified.

## 3. Actual diagonal zeros and their first shift

For \(\mathbf t=(s/k,\ldots,s/k)\) and bounded complex \(|s|\le R\), the conditional expectation under reference Haar, given \(y\), is \(E[e^{(s/k)P}\mid y]^k\). Its inner logarithm is analytic near 1, uniformly in \(y\) for large \(k\). With the two exact moments above,
\[
E[e^{(s/k)P}\mid y]^k
=e^{sy}\left[1+\frac{s^2}{6k}(2+y^2)+O_R(k^{-2})\right].
\]
The uniform remainder follows directly from \(|P|\le4\), the third-order Taylor bound and the log expansion in a fixed disk around 1. Integrating gives
\[
Z_{\mathcal H}(s/k,\ldots,s/k)
=M(s)+\frac{s^2}{6k}(2M(s)+M''(s))+O_R(k^{-2}+\epsilon)
\]
since the original conditional density changes the diagonal expectation by at most \(e^{4R}\epsilon\). Write \(s_0=i j_{1,1}\). It is simple, \(M''(s_0)=-3M'(s_0)/s_0\) by the ODE, and the displayed \(1/k\) term at \(s_0\) is \(-s_0 M'(s_0)/(2k)\). By Rouché on a small fixed circle around \(s_0\), each typical-or-exceptional exterior in the admissible geometry has exactly one nearby zero once \(k\) is large and \(\epsilon\to0\). For the first shift, expand uniformly in a small fixed disk: \(M\) factors \((s-s_0)\) times a nonvanishing analytic function, which first bounds \(|s_k-s_0|=O(k^{-1}+\epsilon)\); insert this bound in the analytic Taylor expansion to obtain \(s_k=s_0(1+1/(2k))+O(k^{-2}+\epsilon)\). All statements use the **original** conditional Wilson tilt, not a modified comparison period. A uniform per-mark complex zero-free radius on this unweighted family cannot hold; small total activity is not ruled out.

## 4. Complete native-source comparison where defined

\(K_{\mathcal H}\) is a real exterior-measurable multiplier supported in the same enlarged local staple halo, because the private-pivot conditional law on this geometry depends only on that data. It is not assumed to be the selected native polynomial or the cumulant of the physical insertion. If the complete signed normalized source \(F\) is qualified in the [antipodal guard](2026-12-08-native-antipodal-guard-forward-bohr-bound.md), dressing it by \(K_{\mathcal H}/\kappa_k\) for even \(k\) changes its bounded forward-window square-root norm by at most the same original four-source/short-pad prefactor times the uniform relative bound in section 2. This is the allowed real guard comparison after the derivative has already been taken, not a reflection argument with a signed complex Gibbs law. It retains actual physically normalized positive-frequency weight of any nonzero admitted \(F\) in this band, no division by a Wilson-loop perimeter amplitude. The zeros are not evidence for hidden physical energies; they also occur in the reference Haar endpoint integral and therefore cannot distinguish Maxwell, a logarithmically soft comparator, or a true physical gap. Repeating added corridors or closer apparent local smoothness is not a route to the unpaid exterior-mean covariance. The next decisive use is to locate an actual native cancellation or prove its scalar connected contribution carries a small physical coefficient, not to transfer the auxiliary zeros to the stress spectral measure.

[Exact arithmetic fixture](verify-wilson-neutral-bundle-connected-zeros.mjs) corroborates these with 322 quaternion moment checks, 90 cumulant matches to a distinct partition recurrence, 90 coefficient lower bounds, 179 differential identities, 1,350 finite-product coefficients and 1,160 simple-zero shift checks. The dependence on complex Bessel zeros and uniform analytic convergence is proven above, not inferred from finite sampling. Separate referee pending; the inverse-5/2 moment and common threshold remain open.
