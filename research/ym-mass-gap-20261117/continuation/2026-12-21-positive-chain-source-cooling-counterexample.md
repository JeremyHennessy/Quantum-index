# A uniformly gapped positive local chain can fail source-local cooling

December 21 UTC · Track A1/A3/C/D1 · **Falsifier, not Wilson data.** The previous [two-slice bridge test](2026-12-21-wilson-two-slice-retained-bridge-comparison.md) showed that a joint source-local likelihood is sufficient and that the global heat trace is unnecessary in a product control. This batch tests whether a uniform vacuum gap, locality and strictly positive heat kernels alone could supply a usable version of that sufficient condition. They cannot, even for a centered one-site signed source at a fixed nonzero time separation.

## 1. Exact interacting comparator

On an \(m\)-site ring (\(m\ge3\)) take site states \(A,B_+,B_-\), let \(b_i=1\) in either \(B\) state and \(0\) in \(A\), and set the diagonal energy
\[
 H_0=\sum_{i=0}^{m-1}\mathbf1_{b_i\ne b_{i+1}}+b_0 .
\]
The boundary pin is explicit; it is not a homogeneous-model result. The \(A\)-product is the only zero-energy state. An all-\(B\) string costs one, and every mixed string has at least two walls. The free \(B\) color therefore gives \(2^m\) states at energy one despite a volume-independent unique-vacuum gap. Now set \(H_m=H_0-m^{-2}\sum_i K_i\), where the local matrix \(K_i=(\mathbf1\mathbf1^\top-I)/2\) acts on site \(i\); \(\|K_i\|=1\). This is nearest-neighbor plus on-site and genuinely noncommuting, with a volume-vanishing transverse coefficient. Do not claim a result with fixed transverse coupling. For every \(t>0\), \(e^{-tH_m}\) is strictly entrywise positive: shift \(-H_m\) by a scalar to get a nonnegative matrix, and its one-site moves connect every pair. The power series proves strict positivity. Min-max gives the vacuum-relative gap at least \(1-2/m\). If \(\phi_m\) is its normalized ground state and \(Q\) projects off the all-\(A\) state, the projected eigen-equation gives \(\|Q\phi_m\|\le 1/(m-1)\), since \(|E_0(H_m)|\le1/m\) and \(H_0|_Q\ge I\).

## 2. Thermal bulk is a different phase in the volume-first order

At period \(B>0\), \(t=e^{-B}\), the exact diagonal spin weights are encoded by
\[
 T=\begin{pmatrix}1&\sqrt2t\\\sqrt2t&2\end{pmatrix},\quad D=\mathrm{diag}(1,t),
 \quad p_{m,B}(j)=\frac{\mathrm{Tr}(DT^j P_B T^{m-j})}{\mathrm{Tr}(DT^m)},\quad P_B=\mathrm{diag}(0,1).
\]
The \(\sqrt2\) shares site color multiplicity equally across both neighboring edges; \(D\) charges precisely the single pin. Write \(T/\lambda_+=rr^\top+\kappa(I-rr^\top)\) with \(r\) unit Perron vector. \(\lambda_+\ge2\), \(0\le\lambda_-\le1\), hence \(0\le\kappa\le1/2\); also \(r_A/r_B=\sqrt2t/(\lambda_+-1)\le\sqrt2t\). The denominator after division by \(\lambda_+^m\) is at least \(t\). Expand the two powers in the numerator: the three remainders each have trace against \(D\) at most their product of eigenvalue factors, because the two rank-one spectral projectors and \(P_B\) have norm at most one, the product has rank at most one, and \(\|D\|=1\). The denominator remainder is likewise at most \(\kappa^m\). With \(l=\min(j,m-j)\),
\[
 |p_{m,B}(j)-r_B^2|\le 4\,2^{-l}/t,\qquad r_B^2\ge 1-2t^2.
\]
Thus at the opposite site, taking \(m\to\infty\) and then \(B\to\infty\) yields occupation one, not the vacuum occupation zero. The same failure holds along \(B=\log m\). Taking \(B\to\infty\) **first at fixed \(m\)** instead gives the unique vacuum.

## 3. Centering does not repair the original-period two-point comparison

At \(j=\lfloor m/2\rfloor\) let \(F(A)=0\), \(F(B_\pm)=\pm1\). Both \(H_m,H_0\) commute with exchange of the two colors at \(j\); the thermal mean vanishes and the unique positive vacuum is even, so its mean vanishes as well. For \(0<d<B\), with \(Z_s=\mathrm{Tr}\,e^{-BH_s}\), \(H_s=H_0+s(H_m-H_0)\), define the actual signed two-marker expectation
\[
 C_s(d)=Z_s^{-1}\mathrm{Tr}\big(e^{-(B-d)H_s}F e^{-dH_s}F\big).
\]
In the diagonal case \(C_0(d)=p_{m,B}(j)\), since \(F^2=P_B\). Differentiate the two exponentials by Duhamel. Each trace with inserted \(H_m-H_0\) is bounded by \(Z_s/m\) by Schatten Hölder: the heat factors' nonnegative durations add to \(B\), and each multiplier contributes its ordinary operator norm. The two integrals' lengths add to \(B\); the derivative of the original partition contributes at most another \(B/m\) since \(|C_s|\le1\) by the same Hölder calculation. Integration gives \(|C_1(d)-C_0(d)|\le 2B/m\), uniformly over \(0<d<B\). The vacuum two-point is at most \(\|F\phi_m\|^2\le (m-1)^{-2}\), because \(F\) kills the all-\(A\) state and the vacuum-normalized semigroup has norm one. Hence for fixed \(d>0\) the discrepancy tends to one in the volume-first order and along \(B=\log m\); the signed expectation cannot be recovered from small source-local likelihood using only a vacuum gap, locality and positivity. Even the one-time compressed likelihood fails: its \(L^2\) distance from one is at least \(|\mathbb E_B F^2-\mathbb E_\infty F^2|/\sqrt{\mathbb E_\infty F^2}\) by Cauchy–Schwarz (the strictly positive vacuum gives full support). The one-time thermal \(F^2\) discrepancy has the same bound by the Duhamel argument with one mark. Marginalization then rules out small joint \(L^2\) likelihood.

This is an obstruction already for a centered exact-coordinate source; it does **not** prove failure of the plateau-subtracted strictly positive-frequency inverse moment, nor does it give a counterexample within Wilson. It does not assert ordinary spatial clustering, a unique thermodynamic phase, or a positive lower bound on the transverse coupling. The source sees extensive low-cost entropy of a competing local sector. For background on asymmetric phase free-energy competition see [Borgs–Kotecký](https://doi.org/10.1103/PhysRevLett.68.1734); the finite-chain calculation above uses only a two-state transfer and does not require their phase-expansion hypotheses. The existing gapped product control, Maxwell, logarithmically soft spectra and hidden-state controls address different failure modes. **Pivot:** use original Wilson dynamical/soft-shell control or first establish a genuinely Wilson-specific bound against competing source-bearing thermal sectors; do not try to obtain source-local cooling from general gap or heat positivity alone.

[Exact internal fixture](verify-positive-chain-source-cooling-counterexample-2026-12-21.mjs) enumerates finite diagonal configurations against integer transfer products, checks the unique diagonal vacuum and first excitation, and checks explicit pinned bulk bounds at decreasing temperature. Analytic perturbation and original-period trace bounds are proved above, not inferred from the fixture. No external referee review.
