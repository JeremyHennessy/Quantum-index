# Wilson magnetic cubic returns: same-period increment pays the hard excursions

December 9 UTC · Track A D1/C. On the actual positive Wilson page, the cubic centered magnetic remainder admits a **soft–hard bound**: the component with both intermediate energies nearby has quadratic mesh-scaled detuning, and the rest is charged to a genuine local mark increment under the original positive Gibbs law. The bound does not infer a gain from the low external gap alone, and it does not identify this contrast with the complete normalized stress.

## Statement

Use the [actual reference-polar Wilson contrast](2026-12-09-wilson-centered-log-magnetic-detuning.md): normalized, positive, injective Wilson transfer \(A\), physical energies \(E_i=-a^{-1}\log\lambda_i\), period \(L=Na\), and real bounded gauge-invariant spatial multiplier \(V\). Write \(C_3=[s^3]\log(A^{1/2}e^{sV}A^{1/2})\), using the bounded relative log at zero, and denote the positive forward seminorm by
\[
 \|C\|_{\Omega,N}^2=Z_N^{-1}\sum_{0<E_j-E_i\le\Omega}\lambda_i^N |C_{ji}|^2,
 \qquad Z_N=\mathrm{Tr}\,A^N .
\]
For \(H>2\Omega>0\), \(1\le k<N\), put \(h=a(H+\Omega)\), \(g=a\Omega\), \(u=H-2\Omega\), and
\[
 \mathcal D_k(V)=\tfrac12\,\mathbb E_N[(V(U_k)-V(U_0))^2],\qquad
 \mathcal R_k(u)=\frac{2\mathcal D_k(V)}
 {(1-e^{-ka u})(1-e^{-(N-k)a u})}.
\]
Here \(\mathbb E_N\) is the **original full periodic Wilson measure**, not an auxiliary conditional measure. Then
\[
\|C_3\|_{\Omega,N}\ \le\
 e^{g/2}\|V\|^3\left(\frac{g^2}{12}+\frac{gh}{8}+\frac{3h^2}{16}\right)
 +\frac{e^{g/2}\|V\|^2}{3}\left(1+\sqrt2\,e^{L\Omega/2}\right)\sqrt{\mathcal R_k(u)}.
\]
No global low-energy ceiling or smaller thermal partition function enters the bound. It is an upper estimate of the actual cubic coefficient, not a proof that the complete finite-amplitude remainder carries this gain.

## Proof: the two-nearby-intermediate term

Use \(Y_t=A^{1/2}(A+t)^{-1}\) and \(J_t=A(A+t)^{-1}\). The third coefficient of the relative log series is
\[
 C_3=\int Y_t V B_t V Y_t\,dt,\quad
 B_t=(J_t-\tfrac12)V(J_t-\tfrac12)-\tfrac1{12}V,\qquad
 \|B_t\|\le\|V\|/3 .
\]
Expanding gives \(\mathcal A(V^3)/6-[\mathcal B(V,V^2)+\mathcal B(V^2,V)]/2\) plus the cubic resolvent term. The estimates in the preceding report justify the coefficient by weak integrals even with zero as a spectral accumulation point.

Partition source energies into \(I_n=[n\Omega,(n+1)\Omega)\). For columns in \(I_n\), the observed row energies lie in \(I_n\cup I_{n+1}\). Insert \(Q_n\), the spectral projection onto \(|E-n\Omega|\le H\), on both sides of \(B_t\). Fix a column \(i\) and rescale \(t\) by \(\lambda_i\); \(z=J_t(i)\) then ranges over the unit interval with \(Y_t(i)^2dt=-dz\). For \(0\le r\le1\), interpolate eigenvalue ratios using \(\log(\lambda_\ell/\lambda_i)\mapsto r\log(\lambda_\ell/\lambda_i)\) inside these multipliers only. Leave \(V\), \(Q_n\), the forward row projection and the full Gibbs weights unchanged.

On \(Q_n\), \(|\log(\lambda_\ell/\lambda_i)|\le h\). The first and second \(r\)-derivative norms of \(J_t\) there are at most \(h/4\) and \(h^2/4\). Thus on \(Q_n\), the first and second derivative norms of the sandwiched \(B_t\) are at most \(\|V\|h/4,\ 3\|V\|h^2/8\). On observed rows \(|\log(\lambda_j/\lambda_i)|\le g\). The ratio \(Y_t(j)/Y_t(i)\) and its first two derivative norms are bounded by \(e^{g/2}, e^{g/2}g/2,e^{g/2}g^2/2\), respectively. These bounds follow by differentiating the logistic multiplier and the log of the ratio. At \(r=0\) the integral of \(B_t\) on the reference column is zero because \(\int_0^1 [(z-1/2)^2-1/12]\,dz=0\). All first derivatives integrate to zero separately: the \(J_t\) derivative term is proportional to \((z-1/2)z(1-z)\), while the external ratio derivative multiplies the previous centered weight by \(1/2-z\). Both integrands are odd about \(1/2\). Apply the product rule and integrate the second derivative against \(1-r\) to obtain the first term of the claimed bound for every column. Squaring and summing the original column weights does not enlarge its constant.

## Proof: hard excursions and genuine Wilson input

Set \(R_n=1-Q_n\). Use \(B_t=Q_n B_t Q_n+B_t R_n+R_n B_t Q_n\). For the second term, apply the column bound \(\|V\|\|B_t\|\|R_n Ve_i\|\sup_{j:0<E_j-E_i\le\Omega}Y_t(j)/Y_t(i)\) inside \(\int Y_t(i)^2\,dt=1\). Thus it costs at most \(e^{g/2}\|V\|^2/3\) times the thermal root-mean-square hard norm. For the third term use its adjoint on each fixed bin: this puts \(R_n\) at the incoming edge, and the opposite external ratio obeys the same bound. Reindexing its weights costs \(\lambda_i^N/\lambda_j^N\le e^{L\Omega}\), and one row \(j\) belongs to the observation sets of at most two bins. For both hard edges, any retained far intermediate differs from its adjacent external energy by more than \(u\). The triangle inequality gives the factor \(1+\sqrt2 e^{L\Omega/2}\).

The actual site multiplication and transfer trace give the positive spatial-mark time increment exactly:
\[
 \mathcal D_k(V)=Z_N^{-1}\left[\operatorname{Tr}(A^N V^2)
                -\operatorname{Tr}(A^{N-k}VA^kV)\right]
 =Z_N^{-1}\sum_{i<j}(\lambda_i^k-\lambda_j^k)
     (\lambda_i^{N-k}-\lambda_j^{N-k})|V_{ji}|^2,
\]
with nondecreasing energy ordering. On an unordered hard pair the factor divided by \(\lambda_i^N\) is at least the denominator in \(\mathcal R_k(u)\), while the sum of the two directional weights is at most \(2\lambda_i^N\). Therefore \(\mathcal R_k(u)\) pays both signs of hard energy difference in the original thermal norm. The argument uses the positive original two-time Wilson measure, via actual trace/site multiplication, not independence or replacement of the temporal source.

For a single SU(2) spatial plaquette \(V=1-\mathrm{ReTr}(U_p)/2\), time-transport successive spatial links into the same gauges. The normalized quaternion chord on each transported edge is the square root of twice the paired temporal-plaquette action. Bi-invariance and the triangle inequality telescope the four edges over \(k\) rungs, and Cauchy–Schwarz gives \(\mathcal D_k(V)\le4k\sum_{r<k,\ell\in\partial p}\mathbb E_N[1-\mathrm{ReTr}(W_{\ell,r})/2]\). This is a local exact increment budget, not a favorable new fixed-physical-scale estimate; its naive bound grows as \(k^2\).

## Checks and limits

The [diagnostic](verify-wilson-magnetic-cubic-excursion.mjs) gives 2,722 numerical checks of the scalar soft kernel, positive original-period identity/tail, and bin coverage. The estimates themselves are analytic. The preceding three-level high-intermediate obstruction contributes to \(\mathcal R_k\); this proof does not suppress it for free. The same increment route works for positive gapless controls, including discretized transverse Maxwell; no step excludes logarithmically soft tails or hidden singlets. The cost \(e^{L\Omega/2}\) is explicit, and this is not a uniform zero-temperature argument at a fixed window. The time-increment needs a separately quantified estimate in the actual source normalization and physical limits; the full midpoint stress bridge, arbitrary higher nonlinear orders, inverse-5/2 moment, and common gap remain unresolved. Independent referee pending.
