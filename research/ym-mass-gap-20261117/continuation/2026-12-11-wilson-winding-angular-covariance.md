# The retained winding angles give an exact nonzero plaquette covariance

December 11, 2026 UTC · Track A C/D1, fixed-lattice weak coupling · exact base a3f57882d062091a371d7f7a15c182ca66304b92.

**Result.** In the full fixed periodic four-dimensional SU(2) Wilson law, condition on the four actual rooted winding holonomies. For any two faces of the same orientation, at any two positions in that rectangle, the covariance of the conditional means of their thermal bare plaquette prices \(\beta h(U_p)\) tends to **\(5/(12V^2)\)**. More generally we compute the six-by-six orientation matrix. It is positive definite and detects every nonzero vector of signed orientation totals of a bare face-price stencil. This is the collective alignment that the [logarithmic winding exponent](2026-12-10-wilson-fixed-torus-log-winding.md) did not detect; it cannot be dismissed by centering the winding radius. The result is about the covariance of retained means, not a lower bound on the full connected native stress, a physical spectral threshold, or uniformity in the lattice and coupling together.

## 1. Normalize the actual harmonic curvature, not the auxiliary group dimension

Use the previous exact fixed-rectangle construction and notation. Let \(v_i\) be the imaginary part near the chosen center of the exact rooted winding \(g_i\), and set \(u_i=v_i/L_i\). Under fixed rectangular lengths, Haar in \(u\) tends to a constant density at the origin. In the quadratic minimized action the harmonic face array is constant, with value \(2u_i\times u_j\) on orientation \(ij\); its contribution is
\[
 Q(v)=2V\sum_{i<j}|u_i\times u_j|^2,\qquad H_{\beta,ij}=2\sqrt{\beta V}\,(u_i\times u_j).
\]
The choice of largest \(R=\max_i|u_i|\) instead of \(\max_i|v_i|\) changes the log exponent by \(O_\Lambda(1/\log\beta)\), and the same endpoint exhaustion works at fixed lattice. All central patches are equivalent under global center flips, including for gauge-invariant face prices. We are not taking a continuum Gaussian law for typical finite-volume nonabelian fields as an assumption.

In the middle logarithmic range choose the largest \(i\), put \(u_i=Rn\) for \(n\in S^2\), and parametrize the other three as
\[
 u_j=R a_j n +(\sqrt{\beta V}R)^{-1}y_j,\quad y_j\perp n,\quad a_i=1,\ y_i=0 .
\]
The normal factors and the radial density give a common constant times \((\beta V)^{-3}dR/R\) as before. The joint angular and normal density at leading order is proportional to
\[
 da_{\widehat i}\,d^6y\,d\Omega(n)\,
       \exp[-2\|a\wedge y\|^2],\qquad |a_j| \le 1,
\]
where all spin/color normal coordinates use Euclidean length, and \((a\wedge y)_{jk}=a_j y_k-a_k y_j\). The exact \(\Phi=Q(1+O_\Lambda(\max |v_i|))\) comparison is uniform in the middle annuli, including in thin near-commuting tubes, and gives an integrable Gaussian in \(y\) as in the previous proof. At this scale \(H_{\beta,jk}\) tends to \(2n\times(a\wedge y)_{jk}\); the term quadratic in \(y\) vanishes. The ordinary exact-curl Gaussian from integrating out selected plaquette coordinates is independent of these angular and normal coordinates in the limiting density.

For each of the two transverse color coordinates, \(y_{\widehat i}\mapsto a\wedge y\) has Gram \(G=|a|^2I_3-a_{\widehat i}a_{\widehat i}^T\), of eigenvalues \(1,|a|^2,|a|^2\). Integrating the two Gaussians therefore contributes \((\det G)^{-1}=|a|^{-4}\). Under \(p=a/|a|\) this is exactly the surface element on \(S^3\) in the chart \(p_i>0,\ |p_j|\le p_i\). The four such sectors cover the sphere modulo simultaneous sign, up to measure-zero ties. Reinstating the antipodal sign (which does not change \(p\wedge p^\perp\)) we can use a uniform \(p\in S^3\), independent of the uniform color axis \(n\). Here the compact Haar density is locally constant; the aspect ratio disappears only after the actual harmonic factors \(1/(L_iL_j)\) have been used. This conclusion is for the normalized limiting harmonic array, not uniform error constants in the nonlinear expansion.

For each \(p,n\), \(H\) is consequently a **standard real Gaussian on the rank-six subspace**
\[
 \big(p\wedge p^\perp\big)\otimes n^\perp \subset {\textstyle\bigwedge^2}\mathbb R^4\otimes\mathbb R^3 .
\]
Indeed the map above is onto this space and injective from the six anchored transverse variables. Its fixed Jacobian at given \(p,n\) is canceled by normalization, while the Gaussian exponent is exactly \(-\|H\|^2/2\). In particular \(\|H\|^2\) has the \(\chi^2_6\) law; none of its six active real directions is removed by the radius distribution. The independence from the logarithmic exponent follows from the common \(dR/R\) factor and the earlier endpoint exhaustion.

## 2. Actual winding-conditioned means and their signed covariance

Let \(\mathcal G\) be the sigma-field of the four actual winding holonomies in the root gauge and \(M_{\beta,f}=\mathbb E_\beta[\beta h(U_f)\mid\mathcal G]\). Denote by \(D\) the exact-curl derivative from the previous proof, and by \(\eta\) the independent Gaussian with inverse covariance \(D^TD\). On each fixed middle logarithmic annulus with bounded transverse \(y\), the conditional Gaussian limit is uniform for quadratic face prices. To see this directly, integrate only the selected variables at the exact minimizer for the given \(g\), set \(z=z_*+\eta/\sqrt\beta\), use the common strong convexity majorant and leave \(g\) fixed throughout the Gaussian integration. The face vector is \(D\eta+H_{\beta,\alpha}/\sqrt V+o(1)\) on face \(f\) of orientation \(\alpha\); its exact normalized price is half its squared length. The cross term averages to zero. Thus
\[
 M_{\beta,f}=k_{\Lambda,f}+\frac{|H_{\beta,\alpha}|^2}{2V}+o_{L^2(\mu_\beta)}(1),
 \quad k_{\Lambda,f}=\tfrac12\mathbb E|(D\eta)_f|^2
\]
at this fixed lattice. This \(L^2\) assertion needs more than joint weak convergence. Exhaust the middle ranges and transverse caps; on the omitted sets, conditional Jensen and \(\sup_\beta \mathbb E e^{\beta S/2}<\infty\) from the [periodic ratio](manuscript-partial-color/PERIODIC-WINDING-COMMUTATOR-DOUBLING-2026-12-10.md) give bounded fourth moments of \(M_{\beta,f}\). The fourth moments of \(|H_{\beta,\alpha}|^2\) are bounded too: the same winding-plane inequality gives \(Q(v)\le C_\Lambda S\) for all \(g\) directly from the quaternion cross-product identity. Hence the omitted \(L^2\) mass tends to zero with the omitted probability. Neither a changed measure nor unweighted weak approximation is used to assert conditional-mean covariance.

For \(\alpha=ij\) define \(W_\alpha=p_i^2+p_j^2\), and \(B_{\alpha\gamma}=(\iota_p e_\alpha)\cdot(\iota_p e_\gamma)\) in the standard orthonormal basis \(e_{ij}=e_i\wedge e_j\). Conditionally on \(p,n\), the Cartesian color covariance of the pair \(H_\alpha,H_\gamma\) is \(B_{\alpha\gamma}P_{n^\perp}\). The quadratic Gaussian identity gives
\[
 \operatorname{Cov}(|H_\alpha|^2,|H_\gamma|^2)
 =4\mathbb E B_{\alpha\gamma}^2+4\operatorname{Cov}(W_\alpha,W_\gamma).
\]
On \(S^3\), \(\mathbb E p_i^2=1/4\), \(\mathbb E p_i^4=3/24\), and \(\mathbb E p_i^2p_j^2=1/24\) for \(i\ne j\), obtained by dividing independent standard Gaussians by their radius. For identical faces \(W_\alpha\) is uniform on \([0,1]\) (ratio of independent \(\chi^2_2\) variables within their sum), giving \(5/3\). For orientations sharing an axis, \(B_{\alpha\gamma}=\pm p_r p_s\) for two distinct indices and the two \(W\)'s have zero covariance, giving \(1/6\). For disjoint orientations \(B=0\) and \(W_\gamma=1-W_\alpha\), giving \(-1/3\).

Let \(J\) be the all-ones six-by-six matrix and \(O\) interchange each orientation with its complementary orientation. The resulting covariance matrix is
\[
 C=\tfrac32 I+\tfrac16 J-\tfrac12 O,\qquad
 \lim_{\beta\to\infty}\operatorname{Cov}(M_{\beta,f},M_{\beta,f'})
       = (4V^2)^{-1}C_{\alpha(f),\alpha(f')}.
\]
Its eigenvalues are \(1\) twice and \(2\) four times: on the uniform line, on complement-pair-symmetric vectors of sum zero, and on pair-antisymmetric vectors use that \(J\) and \(O\) commute. Thus the signed *bare* local stencil \(\sum_f d_f\beta h(U_f)\) has retained conditional-mean variance tending to \(w^TCw/(4V^2)\), \(w_\alpha=\sum_{f\text{ of orientation }\alpha}d_f\). This term vanishes exactly for zero orientation totals in the leading fixed-lattice law, so exact contact/difference cancellation remains possible. A nonzero vector of totals cannot cancel by signs alone. The pure repeated fixed-orientation covariance is \(5/(12V^2)\), independent of where the two marked faces are located. For the sum of the six harmonic orientation energies, the covariance sum is \(12\), as required by \(\chi^2_6\).

## 3. Physical-scale inference and priority boundary

The displayed constant is for \(\beta h(U_f)\). If it is instead scaled to \(\beta a^{-4}h(U_f)\), the same-orientation retained covariance is \(5/[12(a^4V)^2]\) in the **iterated diagnostic** where weak coupling is taken at each fixed rectangle before assigning the sequence of smaller mesh sizes. At fixed physical four-volume this contribution does not tend to zero in that diagnostic by merely growing the number of sites or separating the faces. This is neither a lower bound on the complete connected law (the conditional mixed covariance is a separate contribution), nor a positive-frequency claim (the four windings include one around time), nor a statement along the interacting logarithmic-coupling trajectory. The finite-lattice error constants and the order of limits remain essential. No identification of the full renormalized native stress with bare squared faces has been made. Track A now has an explicit surviving *angular/commutator* source channel to control, not another measurement of its log radius.

Credit [Coste et al., §2 and §3.3, especially (3.23)–(3.24)](https://www.sciencedirect.com/science/article/pii/0550321385900641) for the periodic zero-momentum decomposition and critical small-coupling mechanism, and retain the [1981–85 priority correction](manuscript-partial-color/LITERATURE.md#december-10-closer-198185-precedent-for-the-four-dimensional-critical-winding-law). The elementary spherical and Gaussian identities are not novelty claims. The particular full-lattice winding-conditioned six-orientation covariance is the tested extension here; priority and separate referee review remain open. Maxwell, log-soft, hidden-state, coherent curvature, source normalization, rare-event, extensive thermal and magnetic controls are unchanged. Next investigate whether the explicit six-direction angular piece can be harmlessly separated **in the literal physical source and cutoff order**, rather than presupposing it is all static or that a thermally bounded proxy wins.

[Fixture](verify-wilson-winding-angular-covariance.mjs): 125 normal/angle Gram checks, 125 real projection tests, 36 exact orientation entries with the matrix polynomial certificate, and an independent seeded 105,000-draw Gaussian mixture checked against the analytic matrix (largest absolute covariance error 0.0418 or less). This is internal checking, not a Wilson Monte Carlo fit or independent external review.
