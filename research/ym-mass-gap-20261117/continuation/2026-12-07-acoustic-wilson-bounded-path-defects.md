# A bounded number of actual Wilson path defects cannot remove the thermal acoustic logarithm

December 7 UTC · Track A C/D1. In the adjacent-path Wilson geometry, change the temporal price of every link on up to \(q\) chosen paths, including arbitrary interior paths. With \(q\) fixed and the new price factors bounded above and below, the optimal spatial–temporal balance still has exactly the earlier leading \(N^{-2}\log(h/N)\) coefficient. This is a change to the compact interaction, not to the measured source alone. It is an ordered compact result, not stability under dense perturbations or an ambient four-dimensional bound.

## Actual source and defect geometry

Start with \(h\) adjacent paths of length \(g\ge2\), \(h-1\) spatial faces, and the [compact path transfer](2026-12-06-isotropic-adjacent-path-full-log-score.md). Keep all spatial weights at β. On temporal links of path i replace β by \(\tau_i\beta\), with \(0<a\le\tau_i\le b<\infty\) and \(\tau_i=1\) except on at most \(q\) paths. Both the path choices and factors may vary with h. The spatial score is the total actual spatial log derivative, and the temporal score differentiates **all the existing path prices together** at fixed \(\tau_i\). This latter mark weights the link deficit by its actual price. An unweighted temporal deficit on the modified law would be a different source.

Let \(B\) map h path variables to their \(h-1\) successive differences. The actual normalized central convolutions on the paths compose as before, retain the simultaneous conjugation projection, and have the same magnetic multiplier. For each fixed h the weighted chart applies to this finite set of positive price factors; the limiting face increment covariance is
\[
C_\tau=g B\operatorname{diag}(\tau_i^{-1})B^\mathsf{T}.
\]
The Gaussian field conditionally projects the standardized link increments onto the constraints with Gram matrix \(C_\tau\); the leading price-weighted temporal score inserts a constant plus half the resulting inverse-Gram energy. The magnetic Hessian in face coordinates is still identity. Thus for the eigenvalues \(z_j\) of \(C_\tau\) the same simultaneous color-singlet oscillator decomposition and projected twist trace apply. No assumption that the exact finite-β compact modes are oscillator modes is needed.

## Control of the density of soft energies

In the homogeneous case \(z_j^0=4g\sin^2(\pi j/2h)\) in increasing order. With \(a_0=\min(1,1/b)\), \(b_0=\max(1,1/a)\), ellipticity gives \(a_0 z_j^0\le z_j\le b_0 z_j^0\) by min–max. Since \(C_\tau-C_1\) has rank at most q, rank interlacing gives \(z_{j-q}^0\le z_j\le z_{j+q}^0\) wherever the comparison index exists. This follows by applying min–max within the kernel of the rank-q difference, of codimension at most q, without requiring a sign for the defect. For \(\varepsilon_j=2\operatorname{arsinh}(\sqrt{z_j}/2)\) this gives uniform \(\varepsilon_j\asymp j/h\), and for \(2q<j\le h/N\)
\[
\varepsilon_j=(\pi\sqrt g\,j/h)[1+O_{g,a,b}(q/j+(j/h)^2)]
\]
in the reciprocal-energy sum, with constants enlarged at bounded j. More explicitly the lower interlacing bound and \((j-q)/j\ge1/2\) bound the reciprocal difference by \(C(h/j)(q/j+(j/h)^2)\). Thus
\[
\frac1{h-1}\sum_{j\le h/N}\varepsilon_j^{-1}
 =\frac{\log(h/N)}{\pi\sqrt g}+O_{g,a,b,q}(1).
\]
The first \(2q\) terms are bounded by ellipticity, and the errors above sum to a bounded normalized contribution. Moving a fixed defect between center and edge does not change the coefficient.

## Retain thermal normalization and optimize the source

Use \(b_j=e^{-N\varepsilon_j}\), \(v_j=\tanh(\varepsilon_j/2)\), and the exact positive Gauss-twist expectation \(\Gamma_j\) of the earlier calculation, now with the modified frequencies. The angle density and the conditional squeeze trace are exactly the same functions of the \(b_j\). Its second-moment estimate \(E\theta^2=O((N/h)^2)\) used only two-sided \(\varepsilon_j\asymp j/h\), so it remains uniform in the defect choices: lower-bound its normalization integrating on angles of order \(N/h\), and for the second-moment numerator retain the first four or more soft factors. Hence for \(j\le h/N\),
\(\Gamma_j=[6+O(j^{-2})]/(1-b_j)^2\), while the global bound \(2\le\Gamma_j(1-b_j)^2\le6\) remains exact. Thus the midpoint formulation and square completion in [optimal acoustic balance](2026-12-07-acoustic-wilson-optimal-thermal-balance.md) still hold, with weights
\[
w_j=\frac{b_j v_j^2\Gamma_j}{256(h-1)\varepsilon_j^5}.
\]
The balanced value is \(\sum w_j z_j^2=\frac{3}{512\pi\sqrt g}N^{-2}\log(h/N)+O_{g,a,b,q}(N^{-2})\): the \(j\le h/N\) modes contribute \(\frac{3}{512N^2(h-1)}\sum\varepsilon_j^{-1}\) up to \(O(N^{-2})\), the \(j^{-2}\) twist error is summable against \(1/j\), and the same exponential \(j>h/N\) bound pays the tail. Uniform ellipticity also preserves \(W_0=\sum w_j\asymp h^4/N^2\) and \(W_1=\sum w_j z_j\asymp h^2/N^2\). The optimal saving \(W_1^2/W_0\) is only \(O(N^{-2})\). This yields exactly the same leading logarithm in the infimum over the scalar coefficient, uniformly over the stated defect positions and prices.

For fixed h,N and \(\tau\), the compact cutoff quadratic form of both marked operators converges by the finite-price chart. Its D-component remains strictly positive in the limit, so minimizing the cutoff Schur complement before passing to the Gaussian limit yields the same ordered compact **lower** bound for any β-dependent scalar. There is no estimate on the β needed as h grows, and additional compact transitions need not be negligible. Neither a negative defect comparison nor a gap is inferred.

## Checks and limits

A separately coded Sturm bisection on the tridiagonal defect matrix tests both interlacing bounds and uniform ellipticity, and independent twist quadrature checks that the costs change only by bounded normalized amounts (23,538 checks at one and three defects). The results rule out removal of the thermal logarithm by finitely many bounded local path price changes in this strip. A massless comparator can share the obstruction. This does not pay coherent or dense changes, a spatially complete normalized stress-trace source, the finite physical clock, or the first required physical spectral moment. The next research step should leave fixed-rank perturbations and test a source with genuine overlap to the complete retained modes.

[Reproducible fixture](verify-acoustic-wilson-bounded-path-defects.mjs).
