# Exact vacuum-relative Wilson edge-source split and a two-energy remainder bound
December 19 UTC · Track A C/D1 · original compact Wilson time step, exact original period

The [all-spin coupling-score bound](2026-12-19-wilson-coupling-score-transfer-log.md) controls all common energies but uses the **unsubtracted** transfer logarithm. Here a different argument gives a genuinely vacuum-relative bound for the **edge remainder** of the unchanged temporal mark. Its amplitude pays a factor from each true endpoint excitation, and vanishes exactly when either is the vacuum. Its complementary term is the **interacting vacuum-conditioned temporal mean**, which is not suppressed by this estimate. All signs and original time placements are retained.

## 1. Ground transform of the actual Wilson edge

Let \(T=MKM\) on \(L^2(G^{E_s})\), \(G=SU(2)\), for the usual compact one-step Wilson time kernel, \(M=e^{-kW/2}\), and \(K\) the original product temporal convolution of coupling \(z\), normalized by the trivial coefficient. Use the full configuration space for the kernel computation. It is compact, strictly positive and self-adjoint, with positive simple top eigenvector \(\Omega\) and eigenvalue \(\lambda_0>0\). Uniqueness and commutation with gauge transformations make \(\Omega\) gauge invariant. Thus its vacuum also is the physical vacuum; all subsequent spectral sums restrict to invariant functions. There is no use of gauge fixing or of a product law for the vacuum.

Put \(\pi(dx)=\Omega(x)^2\,dx\), with \(\|\Omega\|_2=1\), and
\[
 P(x,dy)={T(x,y)\Omega(y)\over \lambda_0\Omega(x)}\,dy,\qquad
 J(dx,dy)=\pi(dx)P(x,dy).
\]
This is the exact stationary reversible vacuum edge of the original time step. \(P\) on \(L^2(\pi)\) is unitarily equivalent to \(T/\lambda_0\), including the complete physical spectrum if restricted to invariants. Write eigenvalues \(r_a=e^{-x_a}\), \(x_a=h(E_a-E_0)\ge0\), where \(h\) is the original clock. Positivity of \(T\) as an operator gives \(0<r_a\le1\); \(x_0=0\), \(f_0=1\). Vacuum normalization is an **exact** part of this comparison.

For a real link weight vector \(c_\ell\), use the original bounded, symmetric edge mark
\[
 a(x,y)=z\sum_{\ell\in E_s}c_\ell\left(1-\tfrac12\operatorname{Re}\operatorname{tr}(x_\ell y_\ell^{-1})\right),\qquad
 m_a(x)=\int P(x,dy)a(x,y).
\]
Uniform weights give the action derivative's raw temporal term of the full spatially summed mark. A nonuniform weight may be localized to actual links without modifying the construction. It is gauge invariant under simultaneous gauge transformations on the two slices; the mark respects the physical subspace. Centering by a constant \(c\) changes the transfer insertion \(Q_a f(x)=\int P(x,dy)a(x,y)f(y)\) by \(cP\), stationary on the measured band. Neither normalization nor centering replaces the actual edge law.

## 2. Positive two-endpoint control of the nonstationary remainder

Set \(L=I-P\), \(B_a=M_{m_a}-Q_a\). For all complex physical \(f,g\),
\[
 \langle f,B_a g\rangle_\pi
  =\tfrac12\int J(dx,dy)a(x,y)
       [\overline{f(x)-f(y)}]\,[g(x)-g(y)] .
\]
This follows by expansion and symmetry of \(J\,a\); the analogous form with coefficient 1 is exactly \(L\). If \(C=z\sum_\ell |c_\ell|\), choose the midpoint \(c=z\sum_\ell c_\ell\), so \(|a-c|\le C\). Let \(\bar B=B_a-cL\), \(\bar m=m_a-c\). The exact split is \(Q_a-cP=M_{\bar m}-\bar B\). It gives
\[
 -CL\le\bar B\le CL,\qquad \bar B\,1=0,\qquad
 \bar B=L^{1/2} B_* L^{1/2},\quad \|B_*\|\le C .
\]
For the last statement use the bounded form on the range of \(L^{1/2}\) and extend by zero on its kernel; on that range the displayed quadratic bounds for the self-adjoint form give norm \(C\). This incorporates all covariances in the original edge measure and does not use a volume-wide upper bound on an absolute vacuum energy. The constant is nevertheless extensive for a homogeneous extensive source.

The complete site-centered Wilson mark in these units is \(P(kW)P\pm\{P,Q_a\}/2\), ignoring only exactly stationary scalars and with \(V^{-1/2}\) included below for the homogeneous observable. It has its two original time placements at the exact couplings. For nonzero transfer-frequency differences, its normalized entry is
\[
 F_{ab}^{\pm}
   ={1\over\sqrt V}\left[(kW)_{ab}
     \ \pm\,{r_a^{-1}+r_b^{-1}\over2}(M_{\bar m}-\bar B)_{ab}\right].
\]
The same-sign Euclidean choice corresponds to action deficits of equal sign; the opposite sign is anisotropy. This sign convention uses the raw temporal deficit, not its negative normalized kernel derivative. Only the decomposition changes, not the measured source or its separation from the magnetic insertion.

Fix an original step band \(0<x_b-x_a\le\eta\) and a common endpoint ceiling \(x_a,x_b\le b\). Let \(F^{\rm edge}_{ab}=(r_a^{-1}+r_b^{-1})\bar B_{ab}/(2\sqrt V)\) be the term being charged. Its squared row sum over this band is bounded by
\[
 \boxed{\quad
 \sum_b|F^{\rm edge}_{ab}|^2
  \le {C^2 e^{2b}\over V}(1-e^{-x_a})(1-e^{-(x_a+\eta)}) .
 \quad}
\]
Indeed on the row one right \(L^{1/2}\) contributes the first factor, the norm of the selected column multiplier gives the second, the coefficient is pointwise at most \(e^b\), and Parseval uses the bounded \(B_*\). This is valid for any physical basis in every repeated-energy subspace, any finite spatial volume, and any original period after summing against the exact stationary weights \(r_a^N/\operatorname{Tr}P^N\). One can charge the dissipative version as well, since \(1-e^{-N(x_b-x_a)}\le1\). The edge term vanishes for **every** vacuum entry (at both endpoints in the Hermitian relation) even without the ceiling. At a bounded common physical energy and physical frequency the right side gains the two relative factors \(\le h^2(E_a-E_0)(E_a-E_0+\eta/h)\); the original source normalization still must be paid. Higher common energies are not dropped: this comparison by itself does not charge that part uniformly and one can retain the earlier absolute all-spin bound there.

## 3. What survives and cannot be inferred

Off vacuum, the exact scalar amplitude still includes the full relative sign between \(kW\) and the conditioned mean. In a vacuum row in particular it is **exactly**
\[
 F_{0b}^{\pm}
   =V^{-1/2}\left[(kW)_{0b}\ \pm\frac{1+e^{x_b}}2
                        \langle m_a-\pi(m_a), f_b\rangle_\pi \right],
 \qquad x_b>0 ,
\]
for a real orthonormal basis (or the corresponding sesquilinear entry). Neither the spatial mean, the temporal conditioned mean nor their cross term may be paid by a bound on the edge remainder. The conditional mean uses the actual exterior-dependent interacting ground state. For uniform temporal weights the derivative of the vacuum eigenvector also identifies \(m_a-\pi(m_a)=-(1-P)\partial_{\log z}\log\Omega\): differentiate the simple ground eigenrelation at fixed spatial coupling, divide by \(\lambda_0\Omega\), use the sign of the raw temporal deficit and remove the scalar normalized-convolution derivative. This identity supplies **no** a priori bound on the projected vacuum tangent.

For a sharp generic falsification, let \(P=\begin{pmatrix}1-\delta/2&\delta/2\\ \delta/2&1-\delta/2\end{pmatrix}\) with \(0<\delta\le1/2\), uniform \(\pi\), and take \(a\) to be the indicator of the \((0,0)\) edge. This strictly positive reversible transfer has excited eigenvalue \(1-\delta\). It is a genuine smooth marked kernel locally at zero source: \(P_t(x,y)=P(x,y)e^{t a(x,y)}\), which is positive definite for a neighborhood of \(t=0\). Here \(B_a=0\) identically, since the nonzero \(a\) lives on a self-edge. Yet \(m_a=(1-\delta/2,0)\), with vacuum-to-excited amplitude \((1-\delta/2)/2\), staying positive as \(x=-\log(1-\delta)\downarrow0\). The midpoint weight is a factor \((1+e^x)/2\) and cannot repair the obstruction. This is not Wilson dynamics; it shows why a mechanism controlling only the relative edge debit cannot control the complete scalar. The [actual Maxwell scalar remainder](2026-12-19-maxwell-signed-exterior-rest-gram.md) independently saturates the gapless inverse-fifth test while the energy direction cancels. No moment closure, continuum calibration, dense-family gap, or novelty claim follows.

The decisive next target is a Wilson-specific connected bound on the **actual vacuum-conditioned** temporal mean jointly with the spatial mark (or its projected vacuum coupling tangent), not another estimate on the annihilated edge term. This leaves the established coherent, rare-field, log-soft, hidden-state and extensive-gapped tests in force.

[Exact finite fixture](verify-wilson-vacuum-relative-edge-debit-2026-12-19.mjs) verifies the symmetric edge algebra, relative form inequalities, and a family of positive, soft two-state controls. The operator derivation above is independent of the finite fixture.
