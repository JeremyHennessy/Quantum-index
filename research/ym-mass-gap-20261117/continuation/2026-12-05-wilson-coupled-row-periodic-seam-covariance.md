# Two coupled Wilson rows carry thermal interface covariance at the original time period

December 5, 2026 UTC · Track A / C and D1. Couple the two spatial rows by their **actual common links**, not by multiplying independent strip laws. For a fully active open spatial 2×q patch, \(1\le q\le\beta^{1/16}\), two spatial faces sharing a common interior edge have a positive joint thermal covariance at the same time in the actual compact vacuum law, and in the original periodic trace whenever the period dominates the explicit finite-volume thermal error. At the same time the true scalar time-transfer ratios remain uniformly below one. This distinguishes a nonzero local seam signal from low-frequency weight of the full transfer.

## Couple the geometry before taking a limit

Use all Wilson faces of the spatial 2×q rectangle and all its genuine temporal plaquettes, at equal β, with periodic or vacuum time as specified below. The two rows of faces share the middle horizontal links. Fix a spatial tree including all verticals and the bottom horizontal row. The middle and top horizontal chords, \(2q\) in total, become independent Haar variables, with common root conjugation left. In each column take the two successive differences of these horizontal chord holonomies (bottom chord identity). The change is triangular and Haar-preserving, giving the face variables \(p_i\) with product Haar; the sandwich \(A_\beta\) on the physical scalar space uses the original spatial half-potential \(e^{-(\beta/2)\sum_i(1-W(p_i))}\) on each side. It is the actual projected time transfer, not the time evolution of a link-update chain.

Conditioned on the new tree increments the desired pair of face variables in a column first determines the desired chord pair by that same triangular inversion. Each private chord increment is then obtained by invertible Haar translations exactly as in the [single-row time-slice comparison](2026-12-05-wilson-time-slice-thermal-source-uniform-covariance.md). All required words contain \(O(q+1)\) factors. Their linearization on face logs gives the signed face-edge incidence matrix per color; adjoining faces have opposite coefficients on their shared link. Thus Gaussian kinetic increment covariance is \(C=4I-\mathrm{Adj}_{2\times q}\) on face indices (tensor identity on colors), not a block-diagonal covariance of separate rows. This agrees with the [rectangular Gaussian benchmark](2026-12-01-rectangular-wilson-patch-spectrum.md), which used the iterated limit at fixed rectangle.

## Relative growing-width comparison and true sources

Use the same cap \(\beta^{1/24}\) on individual endpoint and tree logs as in the one-row proof. The number of private factors, endpoints and tree increments is \(O(q+1)\). The residual scaled log error is \(O((q+1)^2 R^2/\sqrt\beta)\) with \(R=\beta^{1/24}\), and the summed log density error is bounded by
\[
 C_*\big((q+1)^4R^3/\sqrt\beta+(q+1)^5R^4/\beta\big)=O(\beta^{-1/8})
\]
on the cap; spatial potential and normalized Jacobian errors are smaller. As before the compact and Gaussian tails have embedded Hilbert–Schmidt norm \(\le C_0^q e^{-c_0R^2}\), also after a fixed polynomial weight on one endpoint face, because each private density is bounded by a constant times \(\beta^{3/2}\) and the two half-Haar factors cancel that power. This is negligible relative to the Gaussian top eigenvalue \(\Lambda_G\ge c_1^q\). The cap comparison is pointwise relative to the nonnegative Gaussian kernel. Therefore the full embedded relative norm error is \(O(\beta^{-1/8})\), also after multiplication on the left by the square or fourth power of the coordinate norm of one chosen face. For the weighted statement use the [dimension-free Gaussian Hermite bound](2026-12-05-wilson-time-slice-thermal-source-uniform-covariance.md): the Gaussian ground transform followed by coordinate power of degree k is bounded by a constant times \(\sum_m(m+k)^{k/2}\rho^m\) (fixed k), as each standardized coefficient vector has bounded norm.

The smallest eigenvalue of C is at least 1 and the largest at most 7, so the Gaussian step ratios on linear modes are bounded by \((3-\sqrt5)/2\); absence of invariant linear modes bounds the first scalar ratio by its square, strictly below 1/6. Relative norm comparison transfers an upper bound \(\rho=1/6\) to the actual scalar sector for large enough β uniformly in q. Its top positive unit ground vector differs from the Gaussian one by \(O(\beta^{-1/8})\) in the common embedding by isolation. Let \(F_i=\beta(1-W(p_i))\), and \(F_{G,i}=|x_i|^2/2\). Uniformly in all allowed q and i,
\[
 \|F_i\phi_\beta-F_{G,i}\phi_G\|_2=O(\beta^{-1/8}).
\]
To see the weighted estimate, subtract the two ground equations after applying \(|x_i|^2\), use the relative weighted transfer difference and the dimension-free bound of the weighted Gaussian transfer to pay the unweighted ground-vector difference. The extra cosine error is at most \(C |x_i|^4/\beta\) on the compact chart, with uniformly bounded fourth-power weighted norm of \(\phi_\beta\) by the same ground equation. Thus both the limiting upper normalized source budgets and the connected equal-time signal below carry to the actual compact law, without a full-volume expectation approximation.

## A nonzero interface contribution

The Gaussian ground state's equal-time covariance per color is \(S=\sqrt{C/(C+4I)}\). The scalar identity
\[
 \sqrt{x/(x+4)}=\frac1\pi\int_0^4\frac{x}{x+t}\frac{dt}{\sqrt{t(4-t)}}\qquad(x>0)
\]
follows from the substitution \(t=2+2\cos\theta\) and the elementary integral of \(1/(x+2+2\cos\theta)\). In particular for distinct face indices a,b,
\[
 S_{ab}=-\frac1\pi\int_0^4 t(C+tI)^{-1}_{ab}\frac{dt}{\sqrt{t(4-t)}} .
\]
The inverse has a convergent nonnegative walk series for every t≥0, since the grid adjacency norm is less than 4. For neighbors across the middle interface, the one-edge term alone gives \((C+tI)^{-1}_{ab}\ge(4+t)^{-2}\). Integrating, for example on [1,2], yields \(-S_{ab}\ge c>0\) with no dependence on q or the column. By the Gaussian fourth-moment identity and three independent colors,
\[
 \operatorname{Cov}_G(F_{G,a},F_{G,b})=\tfrac32 S_{ab}^2\ge c'.
\]
The weighted source comparison proves a strictly positive uniform lower bound for the same thermal covariance in the actual compact vacuum at sufficiently large β. The signal would be exactly zero for the two separate-row laws. This is a local interface effect; it is not propagation between faces held a nonzero physical spatial distance apart.

## Original period and near-degenerate response

Use the **same actual scalar transfer** at its original finite period P. With \(M=A_\beta/\Lambda_\beta\), \(\Pi=|\phi_\beta\rangle\langle\phi_\beta|\) and \(N=M-\Pi\), the exact normalized trace is
\[
 Z_P=\operatorname{Tr}M^P=1+\operatorname{Tr}N^P,\qquad
 \operatorname{Tr}N^P\le C_2^q\,6^{-(P-2)},\quad P\ge2.
\]
The bound uses the uniform scalar ratio and the squared Hilbert–Schmidt ceiling \(C_2^q\) after normalization (the same Gaussian envelope and vacuum eigenvalue lower bound). The equal-time periodic expectations are the vacuum expectations plus the positive excited-state mixture. For any bounded H their difference is at most \(2\|H\|_\infty\operatorname{Tr}N^P\). With \(0\le F_i\le2\beta\), the covariance difference is at most \(C\beta^2 C_2^q 6^{-(P-2)}\). Thus the same genuine seam signal persists whenever that error is sufficiently small, including \(P\) of order \(1/a\) at logarithmic coupling and the admitted q.

There is simultaneously a small upper bound on actual two-excited low-frequency thermal weight in this model. Put \(\omega_i=-\log\mu_i\) for positive eigenvalues \(\mu_i\) of M. The window \(0<|\omega_i-\omega_j|<\log 6\) excludes both vacuum legs. For the Hermitian scalar mark \(F\) with \(\|F\|_\infty\le2\beta\) the positive marked spectral weight in this window at spacing m and matched period P is at most
\[
 \frac1{Z_P}\!\sum_{i,j\ne0}\mu_i^{P-m}\mu_j^m\,|\langle i,Fj\rangle|^2
 \le 4\beta^2 C_2^q\,6^{-(P-2)},\qquad 0\le m\le P .
\]
Either restrict the displayed sum to positive eigenvalues or include zero eigenvalues with the usual endpoint convention. The inequality follows by the weighted arithmetic-geometric inequality with weights m/P and 1−m/P followed by the squared operator-norm row or column bound. This addresses the original trace, not a substituted normalized expectation on an infinite time interval. It does not assert that the finite-volume excited spectrum itself has no small Bohr differences.

Separate internal review checked the tree, weighted source comparison, inverse-matrix lower bound and original-period covariance. [Diagnostic fixture](verify-wilson-coupled-row-periodic-seam-covariance.mjs): 4,160 rate checks, 2,080 seam entry comparisons, 133,120 inverse inequalities, and 15,900 matched thermal-weight checks. The strip width and even its growing length shrink in physical units at logarithmic β. The full transverse neutral source and complete stress-trace inverse moment are unpaid. No proof of mass generation follows from a gap in this narrow geometry, and the Gaussian comparator has the same seam mechanism.
