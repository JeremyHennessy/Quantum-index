# The first Gaussian chaos of the actual retained magnetic drift has no volume debit

December 15, 2026 UTC · Track A C/D1 · base f4af229362c72d2779f5a50c8512b6b8e0b71fb1. Same compact SU(2), filled periodic cubic tori, actual ordered Wilson hot Gibbs limit, same thermal period and \(4\mid L,\ L\ge8\) as the pressure-window theorem. Take sufficiently small fixed \(0<|z|\le z_*\). Set \(N=L^3\). All projections before the frequency window are exact conditional projections, not alterations of the ensemble.

**Claim.** Let \(J=Q_z L_z B_z=\{\mathcal W_z,C_z\}\) be the actual retained drift of the exact pressure \(B_z=Q_zP\), with \(C_z=B_z-2\mathcal W_z/z\), as in the [pressure-window proof](2026-12-15-wilson-hot-retained-pressure-window.md). Write \(\mathsf H_1\) for conditional orthogonal projection onto functions linear in the true Gauss momentum at each fixed compact connection \(U\). Then
\[
 \|\mathsf H_1 J\|_{L^2(\pi_z)}\le C |z|^5\sqrt N .
\]
This includes all position configurations with their actual Gibbs weights. There is no volume-dependent small-radius cutoff in this component. The remaining conditional odd chaoses of order at least three are not bounded here.

## 1. Four actual loops and an annealed conditional derivative bound

At a stored link \(e\), take all four elementary faces incident to it. The associated return cycles share just \(e\); their opposite witness edges have eight distinct endpoints. As in the [three-loop proof](2026-12-15-wilson-hot-three-cycle-angular-gradient.md), the four oriented, unit, horizontal loop vectors have \(e\)-coordinates \(n_i/2\), with \(n_i\) the adjoint axis of the corresponding rooted compact holonomy. Their Gram matrix is \(3I_4/4+A^{\mathsf T}A/4\) for \(A=(n_1,\ldots,n_4)\); hence its largest eigenvalue is at most \(7/4\). Orthogonal projection onto their span gives \(C_{U,e}\succeq cAA^{\mathsf T}\), where \(C_U=\mathsf P_U/2\) is the true constrained momentum covariance. In particular \(\det C_{U,e}\ge c^3 D_e^2\), with
\[
 D_e=\max\{|\det(n_1,n_2,n_3)|,|\det(n_1,n_2,n_4)|\}.
\]
Condition on the actual auxiliary radial environment and every link other than the four opposite witnesses, using the [actual radial-conditioned product-Haar domination](2026-12-14-wilson-hot-two-cycle-resonance.md). The interacting conditional density is bounded by a fixed tilt factor times the eight endpoint radial factors relative to four independent Haar links. Those eight factors are integrable uniformly by the existing radial moments and Hölder. Under that reference product, condition on the first two axes. Then \(D_e=\sin(\theta_{12})\max(T_3,T_4)\), where each \(T_i\) is independent uniform on \([0,1]\) (take absolute projection onto the unit normal). Thus \(\mathbb E[\max(T_3,T_4)^{-b}]=2/(2-b)\) for \(b<2\); the inverse sine factor is finite over the identical strict range. Integration in the true marginal yields \(\sup_e E_{\nu_z}D_e^{-b}<\infty\) for all \(0<b<2\). No true Gibbs axes are declared independent; the independence is only in the dominating reference.

Off the null degenerate set, Gaussian diagonalization and the arithmetic-geometric mean bound of the three-loop proof at \(s=2\) give
\[
 M_e(U):=E[|p_e|^{-2}\mid U]\le C(\det C_{U,e})^{-1/3}.
\]
In particular \(\sup_e E_{\nu_z}M_e^2<\infty\), using \(b=4/3<2\). For root derivatives \(E[|p_e|^{-1}|p_l|^{-1}\mid U]\le (M_e M_l)^{1/2}\), including \(e=l\); its squared integral is also uniformly bounded. The fourth inverse moment of the actual radius is not required and is infinite whenever \(C_{U,e}\) is nondegenerate. The distinction is between squaring a conditional integral and integrating the square.

## 2. First chaos of the original compact Poisson bracket

Use the exact exponentially decaying rooted expansion \(J=\sum_{e,R}J_{e,R}\) of the pressure-window theorem, with support cardinality and multiplicity at most \(d_R\le C(1+R)^3\). Its bounds are
\[
 |J_{e,R}|\le a_R |p_e|^{-1},\quad
 |\partial_{p_l}J_{e,R}|\le a_R(|p_e|^{-1}|p_l|^{-1}+
                 \mathbf 1_{l=e}|p_e|^{-2}),\quad
 a_R=C|z|^5e^{-cR}.
\]
Given \(U\), represent \(p=\mathsf P_U g/\sqrt2\) with standard Gaussian \(g\) in the ambient finite edge space; \(\mathsf P_U\) may be singular. Gaussian integration by parts gives the exact first-chaos projection of a root as \(m_{e,R}(U)\cdot p\), where \(m_{e,R}=E[\nabla_p J_{e,R}\mid U]\), supported on its original finite ball. One can first multiply the root by smooth even cutoffs equal to zero below \(\epsilon\) and one above \(2\epsilon\) for each supported length. At fixed nondegenerate marginal radii the cutoff derivative terms are bounded by \(C a_R|p_e|^{-1}|p_l|^{-1}\mathbf1_{\epsilon\le|p_l|\le2\epsilon}\) and tend to zero in conditional \(L^1\). Dominated convergence applies to everything else, using \(M_e,M_l<\infty\). The cutoff observables converge in conditional \(L^2\) by the first envelope. Writing the Gaussian integration by parts on \(g\) avoids any inverse of the full local or ambient covariance. The component in \(\ker\mathsf P_U\) is zero. This projection commutes with the gauge action, which acts on each conditional Gaussian by orthogonal maps.

Each supported coefficient obeys \(E_{\nu_z}|(m_{e,R})_l|^2\le C a_R^2\) by section 1. At a fixed radius let \(m_R=\sum_e m_{e,R}\). Pointwise Cauchy at each supported \(l\), followed by annealing, gives \(E_{\nu_z}\|m_R\|^2\le C N d_R^2 a_R^2\). Since \(0\preceq C_U\preceq I/2\), the corresponding linear Gaussian norm is at most \(C\sqrt N\,d_R a_R\). The exponential radius sum proves the claim. This is a signed norm estimate, not absolute summability of the positionwise covariance kernel.

## 3. What this pays in the exact source identity

On any strict original frequency band with \(|u|\ge\eta>0\), the exact \(2zB_z/\sqrt N\) identity contains the contribution
\[
 2z N^{-1/2} L_z^{-1}E_I\,\mathsf H_1(Q_z L_z B_z),
 \qquad
 \|\,\cdot\,\|_2\le C |z|^6/\eta.
\]
Use the multiplier only on \(I\); neither the chaos projection nor \(Q_z\) is commuted through the interacting generator. At \(\eta\asymp\sqrt{|z|}\) this particular piece costs \(O(|z|^{11/2})\) at arbitrary volume within the ordered regulator. The separately paid angular innovation still costs \(O(|z|^{5/2})\) there. The higher odd chaoses of the actual rooted force and the even retained terms in other exact source decompositions remain genuinely unpaid. The elementary Gaussian \(X^3-3X\) has zero first chaos but nonzero third chaos; projecting onto the first does not upper-bound the whole force. Maxwell, logarithmically soft spectra, hidden states and finite-temperature near-degenerate lines remain compatible. This estimate does not establish fixed-interaction deep-infrared decay, an inverse-5/2 moment or a mass gap.

[Verification fixture](verify-wilson-hot-odd-linear-chaos-2026-12-15.mjs): all 1,536 stored edge stars on the smallest declared torus, product-axis moment including the endpoint failure of the single-witness maximum, fractional negative-moment quadrature and exact Gaussian polynomial projection checks. The argument above, not the fixture, establishes the interacting bound.
