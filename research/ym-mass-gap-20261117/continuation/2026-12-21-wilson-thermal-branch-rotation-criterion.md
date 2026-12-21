# The signed Wilson trace needs eigenbranch rotation suppression, not just analytic symmetry

December 21 UTC · Track A2/C/D1 · Original homogeneous rest source, fixed finite spatial regulator, continuous time and the original finite thermal period. No continuum or mass-gap claim.

## Actual Wilson criterion at a finite collision

Take the compact physical Gauss sector and the analytic type-(A) Wilson family \(H(g)=K+gV\), \(V\) the bounded sum of actual plaquette multiplications in fixed electric units. The compact rotor kinetic operator has compact resolvent; bounded \(V\) preserves its domain, and the heat trace is finite and locally continuous at positive period \(B\) by eigenvalue comparison with \(K\). The exact homogeneous signed scalar \(S=(K-gV)/\sqrt{\mathcal V}\) has positive-frequency matrix elements of \(-2gV/\sqrt{\mathcal V}\) after subtracting the stationary \(H/\sqrt{\mathcal V}\), as in the [native two-square calculation](2026-12-21-wilson-hamiltonian-two-square-bright-resonance.md). Neither the magnetic nor electric part is discarded independently.

On a real-analytic eigenbranch of any isolated finite cluster, differentiate the actual eigenvalue equation and project onto a distinct branch. With \(\omega=E_j-E_i>0\), this gives
\[
 \langle i,Vj\rangle=\omega\langle i,\partial_g j\rangle,\qquad
 \frac{(p_i-p_j)|S_{ij}|^2}{\omega^5}
 = \frac{4g^2}{\mathcal V}p_i\,\frac{1-e^{-B\omega}}{\omega}\,
 \frac{|\langle i,\partial_g j\rangle|^2}{\omega^2}.
\]
Analytic branches follow from [Kato, analytic eigenvalues and eigenvectors](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=86); the derivative identity is ordinary differentiated eigenvector perturbation theory, not a novelty claim. For multiplicities, sum squared block entries: rotations inside an individual branch eigenspace do not change that block norm between distinct eigenvalues, since the derivative of the basis transformation acts inside its own block. Identically coincident branches have no positive line.

For an isolated pair at \(g_0\), write \(m\) for the vanishing order of the positive frequency and \(q\) for the vanishing order of the cross-branch rotation. At finite \(B\) and fixed finite regulator the pair's inverse-fifth cost is of order \(|g-g_0|^{2(q+s-m)}\) with \(s=1\) at zero and \(s=0\) otherwise; if the rotation is identically zero the line is dark. Consequently analyticity alone does not pay even a linear collision away from zero. Exact symmetries only force zero between distinct sectors; the estimate must still control rotation **within each common multiplicity sector**. This is a criterion for individual collision lines, not for the sum over growing clusters, and the Gibbs prefactor is not asserted uniform in regulator.

## Explicit higher-order negative control with the same affine and parity structure

On a real six-dimensional cell, let the ground level \(0\) be invariant and the remaining block be
\[
 H(g)=4I+\begin{pmatrix}0_{2\times2}&gC\\gC^T&D\end{pmatrix},\quad
 D=\operatorname{diag}(1,4,9),\quad
 C=R\sqrt D,\quad R=\tfrac13\begin{pmatrix}1&2&2\\2&1&-2\end{pmatrix}.
\]
Here \(V=\partial_gH\) is bounded and the same nonzero-frequency signed derivative is \(-2gV\). The fixed unitary \(+I_2\oplus-I_3\) changes \(g\) to \(-g\), not a symmetry at fixed nonzero \(g\). All states may carry the trivial fixed spatial/internal symmetry; the low states are not separated by any imposed conserved representation. The vacuum gap stays \(>3\) for sufficiently small \(g\).

With \(x=E-4\), \(y=g^2\), eliminate the high components exactly. The low vector satisfies
\[
 xp=-y[I+xM_2+x^2 M_3+O(x^3)]p,\qquad
 M_2=RD^{-1}R^T,\quad M_3=RD^{-2}R^T .
\]
The common order-\(y\) shift is \(-y\); the two separated order-\(y^2\) slopes are the eigenvalues of \(M_2\). In exact integers,
\[
 324M_2=\begin{pmatrix}88&74\\74&169\end{pmatrix},\quad
 11664M_3=\begin{pmatrix}1684&2690\\2690&5329\end{pmatrix},\quad
 [324M_2,11664M_3]_{12}=51840.
\]
Writing \(d>0\) for the \(M_2\) gap and \(c=|\langle v_-,M_3v_+\rangle|>0\), dividing the nonscalar Schur part by \(x\) shows the unit low directions rotate as eigenvectors of \(M_2-yM_3+O(y^2)\). Their cross derivative in \(g\) has absolute leading term \(2|g|c/d\). Restoring the high component \(-g(D-x)^{-1}C^Tp\) gives no cross correction at that order, since its leading contribution is \(g\langle v_-,M_2v_+\rangle=0\); the unit-norm factors differ from one by \(O(g^2)\), and their derivatives have no leading off-diagonal term. Thus the full eigenvectors have the same leading rotation. The frequency is \(d g^4+O(g^6)\) and the **complete** signed derivative has absolute leading amplitude \(4c|g|^6\) at unit normalization. The dissipative inverse fifth diverges like \(16 B p_4 c^2\,d^{-4}|g|^{-4}\) at fixed positive \(B\), where \(p_4=e^{-4B}/Z(0)>0\) is the weight of one low level. At \(g=0\) the line lies at zero and is excluded, not counted as positive weight.

Translation-invariant independent copies on a periodic lattice retain that exact finite-temperature positive line for the normalized sum: distinct sites give zero connected time covariance and \(1/\sqrt{\mathcal V}\) cancels the number of sites in the same-site sum. The product vacuum is uniformly gapped, with strictly onsite connected correlations. This is an **affine gapped comparator, not a Wilson lattice realization**. It rules out inferring the missing gain from the signed derivative form, \(g\)-parity, analyticity, a uniform vacuum gap, or purely spatial clustering, even all together. It does not show higher-order collisions of this type along the actual Wilson physical path.

## Decision

The finite-regulator native reduction now specifies the missing mechanism: a bound on the rotation between almost coincident branches, weighted over the actual thermally occupied, symmetry-allowed pairs, or another direct estimate on the same normalized spectral weight. The [first-plaquette band](2026-12-21-wilson-first-band-all-momentum-selection.md) escapes this comparator via its particular second-order classification, not through parity alone. Do not enumerate further finite clusters without a mechanism for regulating the entire thermal sum. The interacting fixed-physical-scale inverse moment and common gap remain open.

[Replay](verify-wilson-thermal-branch-rotation-criterion-2026-12-21.mjs): independent exact integer checks of the Schur moments and commutator, plus six numerical reconstructions directly from the original block's eigenvectors and \(V\). The asymptotic claims use the analytic argument above, not the numeric trend. Internal verification only.
