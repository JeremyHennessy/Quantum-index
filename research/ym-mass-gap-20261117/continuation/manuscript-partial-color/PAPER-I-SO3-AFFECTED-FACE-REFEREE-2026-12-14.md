# Paper I normalization referee: SO(3) also pays the actual affected faces

December 14, 2026 UTC · Track B1 · exact base d4c9996886c6366ef925823b029f00869545937b. Additive theorem and internal adversarial reconstruction of the normalization module of Paper I. Frozen manuscript unchanged. This is not an external referee or priority statement.

**Outcome.** The original-clock affected-face bound does not depend on the fundamental SU(2) Bessel-ratio proof alone. For the faithful three-dimensional SO(3) Wilson action, the genuine electric convolution has an analogous positive order under weakening, uniformly in representation. An absorbing nearest-neighbor chain on the integer spin labels proves the normalized coefficient monotonicity. This pays the actual exposed Wilson witness in SO(3) with no finite-size pressure factor. The exact exponent \(3/2\) with constant one from fundamental SU(2) does **not** transfer to SO(3). The useful bound is a uniform logarithmic derivative, so infinitesimal charges remain infinitesimal. A jump of length two in mixed SU(2) fusion breaks the total-positivity argument, not necessarily the desired order.

## 1. Local comparison for the actual SO(3) action

Let \(w(g)=1-\chi_1(g)/3\) for the standard faithful SO(3) representation. The original kernel is \(k_\beta(g)=e^{-\beta w(g)}\) on probability Haar. Integer spins \(l\ge0\) have real characters \(\chi_l\) and dimensions \(d_l=2l+1\). The positive-transfer multiplier is \(\lambda_l(\beta)=\int k_\beta\chi_l\,dg/d_l\); the dimension divisor must not be removed from the physics.

Independently expand the action in the infinite character basis. Multiplication by \(\chi_1\) is the symmetric matrix with nearest-neighbor entries \(1\), diagonal \(1\) for \(l\ge1\) and diagonal \(0\) at \(l=0\): \(1\otimes l=(l-1)\oplus l\oplus(l+1)\) for \(l\ge1\), while \(1\otimes0=1\). Thus with \(Q=-I+M_{\chi_1}/3\), the **undivided** coefficient is
\[
 c_l(\beta)=d_l\lambda_l(\beta)=(e^{\beta Q})_{0l}.
 \tag{1}
\]
This is a bounded symmetric Jacobi matrix, with off diagonals \(1/3\) and diagonals \(-2/3\) in the interior, \(-1\) at zero. It is a killed birth–death generator. The extra boundary killing matters; using a reflecting boundary would give another action. For every \(\beta>0\), all \(c_l>0\) by the positive series for \(e^{\beta(Q+I)}\) and the existence of the path from 0 to \(l\).

Let \(P_t=e^{tQ}\). All its \(2\)-by-\(2\) ordered minors are nonnegative. For a self-contained proof first truncate Q on a finite interval retaining the diagonal (thus more killing at the far wall). The infinitesimal action on the ordered two-carrier wedge has nonnegative off diagonals: a hop by one cannot exchange the order; collisions vanish. Diagonals do not need to be nonnegative. Adding an adequate scalar and expanding the semigroup shows it has nonnegative entries, which are exactly the ordered two-by-two minors of \(P_t\). The truncation disappears entrywise by the bounded Taylor series, since each coefficient of fixed degree stabilizes as the wall tends to infinity. This is the usual [Karlin–McGregor non-coincidence determinant, introduction (1)](https://msp.org/pjm/1959/9-4/pjm-v9-n4-p13-p.pdf#page=1) at order two, not a new positivity principle.

For \(l,j\ge0\), ordered positivity with rows \(0,j\) and columns \(0,l\) gives
\[
 \frac{P_t(j,l)}{P_t(0,l)}\ge\frac{P_t(j,0)}{P_t(0,0)}
\]
(with equality on coincident rows/columns). Multiply by \(P_s(0,j)\ge0\), sum and use the exact semigroup. Thus \(c_l(t+s)/c_l(t)\ge c_0(t+s)/c_0(t)\). The dimension factors cancel in this ratio. Equivalently the actual convolution operators satisfy, for \(0<\beta'\le\beta\),
\[
 0\le K_{\beta'}\le \frac{\lambda_0(\beta')}{\lambda_0(\beta)}\,K_\beta .
 \tag{2}
\]
This is operator order, not pointwise domination of path densities by that ratio. The same nearest-neighbor reasoning also reconstructs the normalized ratio for the fundamental SU(2) fusion half-line with hopping weight \(1/2\), without its earlier Riccati comparison. This is not an assertion about an SU(2) mixed action.

## 2. The precise trivial-mode price and a failed extrapolation

On the SU(2) double cover write the class angle as \(\theta\), with pullback \(\chi_1=1+2\cos(2\theta)\) and Weyl density \(2\sin^2\theta/\pi\). Set \(b=2\beta/3\), \(u=1-\cos(2\theta)\). The actual trivial coefficient has
\[
 \lambda_0(\beta)=\frac1\pi\int_0^2 e^{-bu}\sqrt{\frac{u}{2-u}}\,du,\qquad
 0\le-\beta\partial_\beta\log\lambda_0=b\,E_b u\le C_* .
 \tag{3}
\]
For \(b\le1\) the bound is \(2\). For \(b\ge1\) integrate \(0<u<1/b\) for a lower of order \(b^{-3/2}\). Splitting the numerator for \(E_b u\) at 1 bounds its first part by \(C b^{-5/2}\) and its second part by \(C e^{-b}\): the endpoint singularity is integrable. This proves the uniform logarithmic derivative, and its integral gives \(\lambda_0(\beta')/\lambda_0(\beta)\le(\beta/\beta')^{C_*}\). This is the needed bound **without** an arbitrary multiplicative constant per tiny source tilt.

Do not substitute \(3/2\) with constant one in this last assertion. Setting \(y=bu\) in (3) and expanding \((2-y/b)^{-1/2}\) on \(0\le y\le b\) shows
\[
 b^{3/2}\lambda_0(\beta)
 = \frac{\Gamma(3/2)}{\pi\sqrt2}
   \left(1+\frac{3}{8b}+O(b^{-2})\right);
\]
the remaining \(y>b\) integral is exponentially small up to a polynomial even at the integrable edge. Hence at large \(b\) the ratio for \(b,2b\) is strictly greater than \(2^{3/2}\). The direct check \(b=5,10\) gives approximately 2.97817. The sign is opposite to the fundamental SU(2) trivial normalization, despite the same Lie dimension.

## 3. Original-period price for the actual face set

Let the nonaliasing periodic rectangular SO(3) lattice have positive Wilson coupling depending only on face orientation. First weaken an arbitrary collection of plaquettes with common direction \(\mu\) by relative amounts \(\epsilon_p<1\), and use \(\mu\) as time. A temporal plaquette at one link and step corresponds to one unnormalized central convolution at that step. The full Gauss projector commutes with the central kernels, including site-dependent weakening at fixed step. The spatial half-actions are unchanged for this first comparison, so time stationarity of the original orientation couplings supplies one positive reference step \(T\). Formula (2) and (3), tensorization on links, and unchanged positive spatial sandwiches give
\[
 0\le\widetilde T_t\le T\,\prod_{p\;\mathrm{altered\ at}\;t}(1-\epsilon_p)^{-C_*}.
\]
On the actual full physical space use eigenvalue monotonicity for each *positive* sandwich, then original-\(N_\mu\)-factor Schatten Hölder for the cyclic trace. No order between the heterogeneous products themselves is used. This yields the product price \(\widetilde Z/Z\le\prod_p(1-\epsilon_p)^{-C_*}\) for that class.

For a completely arbitrary face set assign each face to the smaller of its coordinate directions, with \(L\) nonempty classes (\(L\le3\) in four dimensions). Apply scalar Hölder under the **single unchanged periodic** Wilson law then the corresponding one-direction comparison with \(L\epsilon_p\) inside each class. For \(L\epsilon_p<1\),
\[
 E\exp(\textstyle\sum_p\epsilon_p\beta_p w_p)\le
 \prod_p(1-L\epsilon_p)^{-C_*/L}.
 \tag{4}
\]
The physically same partition is expressed in different coordinate clocks, never at a different temporal length in its respective transfer. The condition “depends only on orientation” is essential to the stationary sandwich argument. The proof retains the full SO(3) gauge integration and periodic boundary conditions of the Wilson model; no claim here relates continuum bundles or selects a continuum topological sector.

Finally, the original Paper I unmarked witness uses the literal six-face chord inequality with the same faithful Hilbert–Schmidt distance in the standard representation. Within a strip the witnesses are face-disjoint, shared original spatial faces cost at most twice, and single exposure is unchanged. Charge sufficiently small fixed weakening at each counted occurrence; (4) costs \(C^m\) in the repeated-step trace normalization and no \(H\) factor. The exact positive factorization and heterogeneous Hölder then give \(Z^{-1}\int W(U;h)\,dU\,dh\le C^m\beta^{-3m/2}\) on the isotropic admitted witness geometry. Taking a bounded unchanged original mark \(F(U)\) outside the *conditional* Fourier-estimate step is legitimate; contour translations act only on \(W(U;h)\), not the measurement. Thus the consolidated absolute signed-path finite-mask and factorial far-tail bounds now have **no finite-size pressure factor for this SO(3) action**, under exactly their old exposed-witness hypotheses. The center of SO(3) is trivial, so this comparison does not import any SU(2)-specific central hard lower. Nor does this normalize arbitrary lifted marks, assert kinetic slot equals split site, or pay an unbounded calibrated stress.

The [original-action envelope proof](PAPER-I-ORIGINAL-ACTION-MARKS-2026-12-14.md) is also insensitive to the Pauli convention: use \(\sqrt w=\|I-\rho(g)\|_{\rm HS}/\sqrt{6}\) in its triangle and reverse chord charge. Its unequal end-factor \(2N\)-Schatten comparison now has (4) on its repeated positive reference steps. This transfers that bounded per-face-tilt module to the same SO(3) geometry, with different constants but identical original-clock guard. No changes to lower results or to the frozen paper are implied.

## 4. Exact precedents and limitation of the proof

[Drouffe–Zuber §3.2, (3.24), (3.28)–(3.31)](https://www.lpthe.jussieu.fr/~zuber/MesPapiers/dz_PR83.pdf#page=31) already describe the SO(3) Wilson coefficients \(e^{-b}(I_l(b)-I_{l+1}(b))\) after removing the action constant, and discuss their normalized behavior with coupling. We do not claim the coefficients or their monotonic behavior as an original theorem. The killed-walk derivation is a direct application of classical nearest-neighbor fusion and Karlin–McGregor; the actual affected-face normalization together with the original signed edited-path witnesses is the paper-level conclusion being checked. [Faria da Veiga–O’Carroll Theorem 4, §V](https://arxiv.org/pdf/2205.07376#page=30) gives local generating-function controls by reflection, not this weakened arbitrary-face contraction followed by an absolute signed projector-path estimate. The [finite SU(2) certificate](PAPER-I-SU2-TRANSFER-NORMALIZATION-2026-12-13.md) and [Lassalle's classical contour mechanism](https://www.numdam.org/article/AIF_1978__28_1_115_0.pdf#page=13) remain explicitly credited. This is a substantive scoped extension, with scientific priority unresolved.

Nearest-neighbor order is a real gate. In the **faithful mixed** SU(2) Wilson kernel with positive spin-half and positive spin-one coefficients, label irreps by integer highest weight \(n=2j\). Then \(Q_{0,2}>0\) is a direct jump. At small positive \(t\) the ordered minor with rows \(0,1\), columns \(1,2\) is
\[
 (e^{tQ})_{0,1}(e^{tQ})_{1,2}-(e^{tQ})_{0,2}(e^{tQ})_{1,1}
 =-tQ_{0,2}+O(t^2)<0 .
\]
Thus simply assuming a positive transfer or a bounded-degree tensor graph does not justify this proof. This does not show its normalized Weyl ratios are nonmonotone; it fails only the proposed total-positivity mechanism. No extension to arbitrary compact representations or groups, low physical Bohr weights, inverse-5/2, common threshold or publication claim follows.

Separate reproducibility script: 200 independent Weyl/quadrature/Bessel/fusion checks, 12,960 finite ordered minors, 680 normalized ratios, five character-summed weakened two-dimensional periodic partitions and four mixed-action negative minors. These are not a replacement for the general killed-walk and cyclic trace arguments. **Editorial decision:** Paper I can present one common tridiagonal normalization lemma with distinct SO(3) and fundamental SU(2) constants; preserve the existing compact-group fallback when the tridiagonal gate fails. Only the normalization module has this internal referee scope. The larger manuscript remains readiness B.
