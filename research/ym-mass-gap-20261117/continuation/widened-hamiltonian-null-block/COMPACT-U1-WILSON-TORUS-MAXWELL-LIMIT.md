# Compact U(1) Wilson curvature converges to projected white noise on the unit torus

Scope: periodic four-dimensional Abelian Wilson law, on a fixed unit physical torus and in the joint regime β≥B log L for sufficiently large B. The result is Gaussian, with its harmonic mode removed. It does not assert a fixed-β limit, infinite-volume reconstruction, a mass gap or an SU(2) result.

For each site x in the periodic fine torus of side L, let F_{μν}(x) be the positive-oriented principal plaquette angle. For u in the half-open cell x/L+[0,1/L)^4 define the step two-form
$
Y_L(u)=L^2\sqrt\beta\sum_{\mu<\nu}F_{\mu\nu}(x)\,du_\mu\wedge du_\nu .
$
For every s>2, Y_L converges in law in H^(−s)(T⁴;Λ²) to projected real white noise W_ex. Its Fourier projector at n≠0 is
$
\Pi(n)=\frac{n^\flat\wedge \iota_n}{|n|^2},
\qquad \Pi(0)=0 .
$
Equivalently, for real square-integrable test two-forms g,h the Gaussian covariance is ⟨g,Πh⟩. This is the Gaussian Maxwell curvature covariance on exact two-forms in this normalization. See [Driver's electromagnetic scaling limit](https://mathweb.ucsd.edu/~bdriver/DRIVER/Papers/Drivers_Papers/A1-U%281%29_4-Lattice.pdf) for earlier, differently formulated compact U(1) scaling results. No literature-priority claim is made.

## Fourier comparison

Cell averaging gives a weight vector l_L(g) with entries L² ∫cell g_{μν}(u)du, so ⟨Y_L,g⟩=√β⟨l_L(g),F⟩. Cauchy–Schwarz on each cell gives ||l_L(g)||₂≤||g||₂. For real scalar linear combinations of finitely many Fourier tests, [signed-angle comparison](COMPACT-U1-WILSON-SIGNED-ANGLE-CANCELLATION.md) approximates their characteristic functions, with error tending to zero, by that of the finite exact lattice projector P_L. To identify its limit, give Λ² the coordinate norm with one entry per positive orientation and use the unitary lattice Fourier transform with normalization L^(−2). At mode n the symbol of D is exterior multiplication by q, where q_i=e^(2πin_i/L)−1. For q≠0 the projector onto its image is (q∧)(q∧)* / ||q||², with the adjoint equal to contraction by conjugate q in the bilinear exterior convention. Indeed q∧ and its adjoint anticommute to ||q||² times identity. At the zero mode the image is zero. At each fixed n≠0, Lq→2π i n, yielding Π(n). The cell-average phase factor tends to one for each fixed Fourier mode. Thus the lattice covariance converges on finite Fourier families. More generally the embedded step profile L² l_L(g)(x) converges in L² to g, because it is the ordinary cell-average approximation.

A useful varying-weight version is this: if the embedded vector profile L² l_L(x) converges strongly in L² to g, then ||P_L l_L||₂²→⟨g,Πg⟩. In fact a fixed Fourier coefficient of that step profile is the unitary lattice coefficient multiplied by ∏_i ∫₀¹ exp(−2π i n_i t/L)dt, tending to one. Its L² norm equals the lattice norm. On centered lattice frequency representatives, subtracting finitely many fixed coefficient contributions from Parseval shows the remaining lattice mass is uniformly small in the limiting tail. The projectors are contractions, so fixed-mode convergence and this tail bound prove the assertion. The continuum pairing uses the real field or equivalently conjugate paired complex Fourier coefficients.

## Tightness without assigning moments to winding events

Use the high-probability event A={all principal angles small and F in the zero sheet} established in the signed-angle note. Set Z_L=1_A Y_L. For any real L² test g we have
$
\mathbf E|\langle Z_L,g\rangle|^2
\le 2\beta\,\mathbf E|\langle l_L(g),\sin F\rangle|^2
 +2\beta\,\mathbf E[1_A |X_{l_L(g)}|^2]
\le C\|g\|_2^2 .
$
The first term uses the compact sine exponential bound (or its second derivative at zero), and the second uses the centered L² bound and the exact vanishing of the conditional mean on A. The complex case follows by testing real and imaginary parts. Summing over the normalized Fourier test basis shows that E||Z_L||_{H^(−s')}² is uniformly bounded whenever s'>2. For any s>2 take 2<s'<s: the inclusion of H^(−s') into H^(−s) is compact, so Markov gives tightness. Since Y_L=Z_L off an event of probability tending to zero, Y_L is asymptotically tight and has the same limits. Finite Fourier test laws determine probability measures on the separable H^(−s) space, and projected white noise exists there since the same Fourier trace sum is finite. This yields the claimed convergence. It does not bound all moments of the untruncated sequence.

## Nondegenerate fixed-size observables of the actual cutoff map

Fix a dyadic α∈(0,1/4] and level b=αL, and a fixed anchor a in the α-grid of the chosen blocking phase. For orientation μν put s=u−a modulo one, and T_α(t)=max(0,min(t,2α−t)) on [0,1). The associated test form g has only a μν entry,
$
g_{\mu\nu}(u)=\alpha^{-4}T_\alpha(s_\mu)T_\alpha(s_\nu)
\prod_{j\notin\{\mu,\nu\}}1_{[0,\alpha)}(s_j).
$
Indeed the arithmetic block weight is b^(−4) times the product of the two triangular integer counts and the transverse indicators. Multiplying this lattice weight by L² and identifying it with a step function yields g almost everywhere and strongly in L² by bounded convergence at fixed α. The squared norm of g is 4/9, agreeing with the discrete norm limit. Its projected norm is strictly positive: at n=e_μ the projector fixes the μν component, and the Fourier coefficient is nonzero since the α-interval transform at frequency 1 is nonzero, the triangle is its convolution with itself, and the remaining integrals are α. In a fixed finite family, mixed covariances follow by polarization. Thus [the actual cutoff comparison](COMPACT-U1-WILSON-MACROSCOPIC-CUTOFF.md) and the varying-weight argument show the √β-rescaled actual blocked angles converge jointly Gaussian with covariance ⟨g_i,Πg_j⟩. The map identification is a high-probability identity, not an assumption that the blocked law is itself Wilson. Tightness in H^(−s) alone would not justify testing with these nonsmooth profiles; the separate varying-weight calculation supplies that step.
