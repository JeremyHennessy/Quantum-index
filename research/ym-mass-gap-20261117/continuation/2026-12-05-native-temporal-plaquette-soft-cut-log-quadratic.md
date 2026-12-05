# Actual SU(2) temporal plaquette: quadratic soft-cut cost up to a logarithm

December 5, 2026 UTC. Research only. Base 06483128ff7fb7411c8446c3d7bd7a16a611bf62. Work on finite compatible original isotropic Wilson pages with the actual kinetic midpoint \(T=R^*R\), \(R=C^{1/2}\Pi M\), \(Z=\operatorname{Tr}(T/\Lambda)^N\), \(z=Z^{1/N}\). This inserts a plaquette that crosses a **native temporal step**, not a multiplier on an auxiliary or ordinary spatial slice. No source slot is moved.

## Exact marked transfer, sign and Casimir bound

On the marked temporal link write \(h(g)=1-\operatorname{Re}g\). The central Fourier coefficient of the unnormalized \(e^{-\beta h}\) is \(c_n(\beta)=2e^{-\beta}I_{n+1}(\beta)/\beta\). Use the standard [Bessel derivative identities](https://dlmf.nist.gov/10.29). The thermal mark \(\beta h\) has kinetic coefficient \(-\beta c_n'(\beta)\) on this link. All other kinetic and magnetic factors and the actual Gauss averaging are unchanged. Its physical transfer insertion is exactly \(B=R^*D R/\Lambda\), where
\[
d_n=-\beta c'_n/c_n=\beta\left(1-\frac{I_{n+2}(\beta)}{I_{n+1}(\beta)}\right)-n
\]
are the signed multipliers of D. The kinetic smoothing makes the sandwich bounded on a fixed page. D is central at the marked link and commutes with its left and right actions separately, hence with the actual gauge projector and the posited compatible proper-subset midpoint projection Q onto the deleted sector. Q and D commute strongly, even though Q need not commute with the full vacuum-relative transfer. Writing \(P=I-Q\), the edited source is \(R^*PDP R/\Lambda\); the defect is exactly \(R^*Q D Q R/\Lambda\). Operator positivity is not asserted for B or the defect.

Define \(W_n=n(n+2)/(\beta+n+1)\). Then \(|d_n|\le C(1+W_n)\) for all \(\beta\ge1\). For clarity, let \(x=\beta,\ q=I_{n+2}(x)/I_{n+1}(x)\), \(a=n+3/2\), and \(g_b=x/(b+\sqrt{x^2+b^2})\). The ratio obeys \(q'=1-q^2-2a q/x\). At \(b=a\) the right-hand side at \(g_b\) vanishes and \(g_b'>0\), giving a strict upper barrier with larger slope at zero. At \(b=a+1/2=n+2\) the right-hand side is \(g_b/x>g_b'\); the slopes agree but the coefficient of x³ is \(-1/[8b^2(b+1)]\) for q and \(-1/(8b^3)\) for \(g_b\), so the lower barrier starts below q. First crossing comparison gives \(g_{n+2}\le q\le g_{n+3/2}\). Since \(x(1-g_b)-n=b-n-b^2/(\sqrt{x^2+b^2}+x)\), this gives \(C(1+n(n+2)/\beta)\) for n≤β. For n≥β, the bound \(0<q<1\) implies \(|d_n|\le \beta+n\), comparable to \(1+W_n\). This is a bound on a kinetic insertion, not on physical excitation energy.

## Original-period cost

Fix \(0<\delta\le1/2\), and strengthen just that kinetic link in a single true step to \((1+\delta)\beta\), obtaining \(T_+\). The [established actual coefficient comparison](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md) gives \(c_n(\beta)\le C_\delta e^{-c_\delta W_n}c_n((1+\delta)\beta)\) (including the unnormalized n=0 weights). Thus
\[
0\le R^*|D|1_{\{W>H\}}R
 \le C e^{-cH}T_+ .
\]
The high compressed positive part is no larger by strong commutation with Q. Low W≤H costs at most \(C(1+H)R^*QR\) in positive form order. The strengthened actual transfer is PSD and has nonnegative kernel bounded pointwise by that of T. Repeating the native kernel N times gives \(\|T_+\|_N\le\|T\|_N\); **no PSD order \(T_+\le T\)** is presumed. This comparison only estimates a norm; it does not change the denominator or the time clock. No separate thermal heat-tail assumption is made.

With \(u_Q=\|QR/\sqrt\Lambda\|_{2N}/Z^{1/(2N)}\in[0,1]\), the sign factorization and Schatten Hölder give
\[
\frac{\|R^*Q D Q R/\Lambda\|_N}{z}
 \le \frac{\|R^*Q |D|Q R/\Lambda\|_N}{z}
 \le C\big[(1+H)u_Q^2+e^{-cH}\big].
\]
Indeed write the signed defect as \(V^*\operatorname{sgn}(D)V\) with \(V=|D|^{1/2}QR/\sqrt\Lambda\); \(\|V\|_{2N}^2\) is the \(S_N\) norm of its positive comparison. At \(u_Q>0\) choose \(H=(2/c)\log(1/u_Q)\) to obtain \(C u_Q^2[1+\log(1/u_Q)]\); u_Q=0 is exact by the high bound with H→∞. For the original soft-sector projectors, \(u_Q\) is covered by the [actual geometric marked half-step estimate](manuscript-partial-color/BUFFERED-MIDPOINT-QUADRATIC-DELETION-2026-12-03.md). Thus the native thermal mark requires no explicit factor β in this error. The same high/low estimate with Q=I and H=0 bounds the unedited marked slot norm by Cz. The edited slot is also bounded by original positive absolute comparison, since \(P\) commutes with \(|D|\). Disjoint actual whole marked steps can be handled by telescoping and original-period Hölder with the corresponding marked or already verified source factors.

For a **fixed** product of k thermal marks at distinct links of the same step, differentiated kernels factor before gauge averaging. With \(W=\sum W_{n_e}\) their multiplier product is at most \(C_k(1+W)^k\) in absolute value. The same original coefficient comparison strengthens the k specified links, costs a constant depending on k, and gives an exponential tail in H. The result is \(C_k u_Q^2[1+\log(1/u_Q)]^k\). Repeated powers of one marked face and arbitrary nonlinear products spanning time are not included in that tensor argument.

## Verification and remaining gap

This controls a literal thermal temporal plaquette under the true finite-regulator Wilson law. It improves the explicit bare \(\beta\)-norm charge for this mark by using its signed kinetic multiplier and strengthened-link positive envelope. It does not bound the physically normalized full signed stress pair or surviving low-frequency weight. The \(\beta h\) normalization here is thermal, not the \(a\)-dependent native field normalization. The high electric mechanism gives no physical mass threshold, and none of the gapless, coherent curvature or hidden-state controls is thereby excluded. No originality claim.

A separate internal mathematical referee checked the Riccati boundary, commutation and original matched-period estimates. The [fixture](verify-native-temporal-plaquette-soft-cut-log-quadratic.mjs) gives 147,000 exact signed-cut finite matrix comparisons and 12,600 numerical Bessel bounds, not a proof of the physical limit.
