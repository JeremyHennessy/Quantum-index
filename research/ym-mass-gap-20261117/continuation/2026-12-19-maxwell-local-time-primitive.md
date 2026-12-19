# A finite-order local time derivative cannot remove the calibrated Maxwell rest shell

December 19 UTC · Track A C/D1 · exact time-cancellation falsification control. This tests a route different from spatial tapering: can the full signed rest mark be canceled by the time derivative of a local gauge-invariant primitive? In the free transverse comparator, the best fixed-order correction leaves a strictly positive multiple of the critical shell even if its coefficients can be retuned on each shell. The issue is the missing inverse curl, not a poor choice of local coefficients.

## 1. Full signed source and the whole class of quadratic local primitives

Use free transverse Maxwell in three spatial dimensions, \(c=1\), and the literal, Wick-ordered spatially homogeneous scalar
\[
 S=\int :\!(E^2-B^2)\!:\,dx
\]
with rest-volume normalization understood. Treat the \(\mathbf P=0\) density as a vacuum energy-shell pairing, as in the [complete signed Maxwell phase-space calculation](2026-12-19-maxwell-signed-spatial-packet-sharp.md); the exact frequency density is \(C_{\rm M}\omega^4\), where \(C_{\rm M}>0\) is fixed. Any equal-time ultraviolet regularization may be removed after fixing the positive shell; no unsmeared total norm is claimed. This is not the identically zero Maxwell stress trace. For the underlying two transverse oscillators, see [Tong, §6.2.1](https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S6.html).

Allow any equal-time quadratic translation-invariant gauge-invariant candidate \(J\) made of E, B and finitely many constant-coefficient spatial derivatives, with no inverse differential operator. At each shell permit any choice of coefficients. We test \(S+\dot J\) where \(\dot J=i[H,J]\) in the vacuum pairing, not \(S\) after silently discarding an independent measured part. Spatial rotations and parity can be averaged without increasing the squared residual: they leave S and the shell projection invariant. Time reversal is antiunitary, preserves the real norm and the shell, sends \(E\) to \(E\), \(B\) to \(-B\), and changes the sign of i. It therefore selects the time-odd part of J when S is time-even, again without increasing the residual. On the integrated rest observable, integration by parts places all derivatives on one factor, and only the real, Hermitian \(E\)-\(B\) cross form remains after this projection.

A rotation-equivariant matrix polynomial in one momentum vector is a sum of scalar polynomials in \(P^2\) times \(I,\; \mathbf P\mathbf P^{\mathsf T},\; [\mathbf P]_\times\). One direct proof is to restrict to a coordinate axis, where the transverse block commutes with all plane rotations and the longitudinal axis is separate, then rotate back; polynomiality along that axis gives even scalar coefficients and an odd cross product coefficient. Parity requires the cross matrix between E (polar) and B (axial) to be odd in momentum, hence only curl times a Laplacian polynomial survives. The longitudinal piece would vanish anyway by transversality. If each allowable monomial has at most \(2m-1\) spatial derivatives in total, the scalar time-odd subspace is spanned, up to irrelevant constants, by
\[
 J_j=\tfrac12\int :\!(E\cdot\operatorname{curl}(-\Delta)^j B
                 +\operatorname{curl}(-\Delta)^j B\cdot E)\!:\,dx,
 \qquad j=0,\ldots,m-1 .
\]
No special trial coefficients of these primitives are assumed.

## 2. Exact time derivative and best possible shell improvement

Maxwell's equations \(\dot E=\operatorname{curl} B,\ \dot B=-\operatorname{curl}E\) and \(\operatorname{curl}^2=-\Delta\) on transverse fields give, after integrating by parts,
\[
 \dot J_j=-\int :\!(E\cdot(-\Delta)^{j+1} E-
                        B\cdot(-\Delta)^{j+1} B)\!:\,dx.
\]
At exact rest the two created photons have opposite momenta of magnitude \(\omega/2\). Hence every correction in this class changes the actual full signed amplitude by a polynomial with constant term 1 in \(\omega^2\); it does not permit choosing separately positive electric or magnetic pieces. With arbitrary retuning at each \(\eta\), the optimal squared band norm is exactly
\[
 C_{\rm M}\eta^5 d_m,\qquad
 d_m=\inf_{c_1,\ldots,c_m\in\mathbb R}
       \int_1^2 x^4\Big|1+\sum_{j=1}^m c_j x^{2j}\Big|^2\,dx .
\]
The factors of \(\eta\) and \(1/2\) in the original differentiated coefficient are absorbed into the freely chosen \(c_j\); this only makes the class of attempted corrections stronger. The infimum is strictly positive for fixed m by the positive Gram matrix of distinct powers on an interval, not by assuming a bound on the size of any coefficient. For monomial indices \(i,j=0,\ldots,m\), that matrix is exactly
\[
 G_{ij}=\frac{2^{2(i+j)+5}-1}{2(i+j)+5},\qquad
 d_m=(G^{-1})_{00}^{-1}.
\]

In fact \(d_m\asymp9^{-m}\) with constants independent of m. Change variables \(y=x^2\) and \(z=(2y-5)/3\); the measure becomes \((3/4)y^{3/2}\,dz\) with density between \(3/4\) and 6 on \([-1,1]\). The constraint on the residual polynomial becomes evaluation 1 at \(z=-5/3\). In unweighted \(L^2[-1,1]\) the minimum is the reciprocal of \(\sum_{j=0}^m (j+\tfrac12)P_j(5/3)^2\): use Cauchy–Schwarz in the orthonormal Legendre basis and the equality vector proportional to the evaluation functional. The [Laplace integral for the Legendre polynomial](https://dlmf.nist.gov/14.12) gives \(P_j(5/3)=\pi^{-1}\int_0^\pi (5/3+(4/3)\cos\theta)^j\,d\theta\). Its maximum is 3; quadratic comparison at zero gives \(P_j(5/3)\asymp3^j/\sqrt{j+1}\). An upper Gaussian bound on the full interval follows from \(1-\cos\theta\ge2\theta^2/\pi^2\); a lower bound follows on \(0\le\theta\le1/\sqrt{j+1}\). The resulting kernel is comparable to \(\sum_{j\le m}9^j\), proving the claimed rate. As a concrete scale consequence, if one retunes shell by shell with degree \(m_j\le\log(j+1)/\log9+O(1)\), even this best-case residual gives a nonsummable inverse-fifth dyadic lower budget. This necessary comparison does not approve scale-dependent transformations of the actual research source.

## 3. The exact primitive is nonlocal and retains the weighted obstruction

The missing correction is explicitly \(J_{-1}=\tfrac12\int :\!(E\cdot A_T+A_T\cdot E)\!:\,dx\) with \(A_T=(-\Delta)^{-1}\operatorname{curl}B\), the transverse potential obtained from B. Its derivative is \(-S\) exactly, but it contains the inverse spatial operator excluded above. More generally **any** primitive whose time derivative is \(-S\) in the positive vacuum spectral pairing must have squared source weight \(\omega^{-2}\) times that of \(S\) there, by the exact vacuum commutator identity. Thus its own inverse-third budget diverges logarithmically. Rewriting the source as one time derivative does not pay the inverse fifth unless its primitive is bounded in a stronger frequency-weighted norm than the free comparator permits.

This is a no-go for fixed-order **local quadratic improvements that are expected to carry through the free linear comparator**. It says nothing against an interacting-only identity involving the genuine non-Abelian projected law, a justified nonlocal primitive, or a direct suppression of the unchanged stress weight. It also does not classify nonlinear or nonlocal composite primitives. In the actual Wilson problem one must prove an interacting gain, not declare the first surviving perturbative term canceled because it is called a time derivative. No statement about a mass gap, continuum construction, or scientific priority follows.

[Verification](verify-maxwell-local-time-primitive-2026-12-19.mjs): 570 checks, including exact rational Gram minima and orthogonality through degree 14, and an independent Legendre recurrence check through degree 300. First normalized \(d_m\) values are approximately \(6.20, 0.402604, 0.0447079, 0.00528126\); the rigorous order estimate follows from the integral, not the numerical recurrence.
