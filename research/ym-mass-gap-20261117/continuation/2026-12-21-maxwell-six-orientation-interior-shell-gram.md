# Six-orientation physical shell falsifier for interior face cancellation

December 21 UTC · Track A A1/C/D1 · exact transverse spatial lattice Maxwell comparator, continuous time. The [isolated Wilson face probe](2026-12-21-wilson-opposite-center-interior-face-echo.md) motivates testing whether differently oriented interior marks could cancel the complete scalar. In the massless model the exact rest-shell Gram on all six electric and magnetic squares has only the conserved-energy null direction on a nonzero sufficiently soft shell. Every scalar component survives; changing the split between constant orientation weights cannot hide it in anisotropies. This extends the earlier [four incidence-mark spatially integrated Gram](2026-12-19-maxwell-signed-exterior-rest-gram.md) to all six canonical marks and exact positive physical differences at the spatial regulator. It is not an interacting Wilson estimate.

## 1. Exact signed pair amplitudes

Use the transverse two-polarization free quadratic Hamiltonian at spatial spacing \(\ell\) (the electric and magnetic canonical separation is the quadratic comparator of [Kogut–Susskind](https://doi.org/10.1103/PhysRevD.11.395)). In link/face-centered Fourier coordinates write \(\hat k_j=2\ell^{-1}\sin(\ell k_j/2)\), \(w=|\hat k|\), \(\nu=\hat k/w\). Work first on a cubic periodic box, away from zero and spatial Nyquist modes, then remove the box at fixed nonzero shell; remove the spatial regulator only where explicitly stated. At exact total spatial momentum zero the half-coordinate phases cancel between \(k\) and \(-k\) on each oriented square. The rest source uses inverse square root spatial-volume normalization.

Denote the restriction of the coordinate vector \(e_i\) to the plane \(\nu^\perp\) by \(t_i\), and define on that plane \(U_i=t_it_i^\top\) and \(V_i=(\nu\times t_i)(\nu\times t_i)^\top\). The two-excitation coefficients of the Hermitian electric square and magnetic square are respectively proportional to \(-w U_i\) and \(+w V_i\), with a single common positive normalization before the signs. Indeed \(E_i(k)\) uses the oscillator momentum with a factor \(-i\) in the two creation/annihilation ladder convention; its two creation coefficients square to a minus. The magnetic Fourier derivative has factors \(i\hat k\) and \(-i\hat k\) at the paired momenta and gives a plus. The number-preserving pieces have exactly zero energy difference, including cross-polarization terms, and are discarded only by the positive-frequency shell. No mode degeneracy is treated as a positive frequency. Wick's oscillator computation gives one common positive radial Bose factor \(1+2/(\exp(Bw)-1)\) in the odd thermal weight at \(\omega=2w\); both degenerate polarizations have the identical original period. On the vacuum replace this factor by one. Thus all angular Gram identities below are unchanged by any common retained positive radial weight on a nonzero shell, with all original free occupations included.

Choose the three signed marks \(E_i^2-B_i^2\) and the three energy-like marks \(E_i^2+B_i^2\); ignore a common minus in amplitudes. Their matrices are respectively
\[
 M_i=U_i+V_i=(1-\nu_i^2)I_2,\qquad L_i=U_i-V_i.
\]
The \(L_i\) are traceless, so the cross blocks vanish **pointwise in momentum**, even before any angular integration. Also \(\sum_i M_i=2I_2\), \(\sum_i L_i=0\). Opposite signs in the Euclidean and Hamiltonian electric continuations are not interchanged, and this nonvanishing scalar quadratic mark is not the trace of free Maxwell.

## 2. Positive lower bound for every non-energy combination

Factor out the full common radial shell mass and use angular expectation with the normalized positive shell weights. For a cubic-symmetric shell put \(u=\mathbb E\nu_1^4\), \(b=\mathbb E\nu_1^2\nu_2^2=(1-3u)/6\). The normalized \(M\) block has entries \(2(1-\nu_i^2)(1-\nu_j^2)\) averaged in the angular law. Its scalar eigenvalue is \(8/3\), independent of \(u\). Its two anisotropy eigenvalues are \(2(u-b)=3u-1/3\). Indeed the row sums equal \(4\,\mathbb E(1-\nu_i^2)=8/3\). The \(L\) block has entries \(4(t_i\cdot t_j)^2-2(1-\nu_i^2)(1-\nu_j^2)\); equivalently use the quarter-turn conjugation identity on the transverse plane. Its scalar eigenvalue is zero, and both anisotropy eigenvalues are \(1+3u\) because its row sums vanish and its diagonal is \(2(1/3+u)\). These eigenvalues refer to coefficients in the displayed **unscaled** six signed/energy-like mark basis, after the common radial mass is extracted.

In infinite spatial volume at fixed small \(w>0\), change variables \(r=\hat k\), whose local Jacobian is
\[
 \mathcal J(r)=\prod_j(1-\ell^2r_j^2/4)^{-1/2}.
\]
The quadratic term in \(\log\mathcal J\) is radial, and the first directional term is \((\ell w)^4\sum_j\nu_j^4/64\). Therefore the normalized fourth direction moment is
\[
 u(w)=\tfrac15+\frac{(\ell w)^4}{6300}+O((\ell w)^6).
\]
For the constant, use \(\mathbb E_{\mathbb S^2}\nu_1^8=1/9\) and \(\mathbb E\nu_1^4\nu_2^4=1/105\). The covariance of \(\nu_1^4\) with \(\sum\nu_j^4\) is \(16/1575\), then divide by \(64\). The Taylor remainder is uniform on the full angular sphere for sufficiently small \(\ell w\). For a soft annulus take the positive radial average of this angular formula; the leading result and uniform error order are retained. Near the continuum soft shell the five nonstationary eigenvalues approach \(8/3,\ 4/15,\ 4/15,\ 8/5,\ 8/5\). Finite cubic boxes have the exact formulas with their sampled \(u\), but the positive lower bound for the anisotropy blocks is asserted only after angular coverage, not for a single finitely sampled diagonal direction.

## 3. What this falsifies

A combination with nonzero complete scalar mean in the \(M\) coefficients always incurs its unchanged squared scalar lower bound: the \(L\) and anisotropy blocks cannot cancel it by any constant reweighting of the orientations. For translated face/edge stencils at exact total momentum zero, fixed spatial offsets leave these leading rest coefficients unchanged apart from the summed weights. Subtractions that set the scalar coefficient to zero instead remove the target signal. This specifically disallows orientation-only cancellation, or changing the energy-like complement, as the missing Wilson mechanism. A genuine interacting effect could change the spatial or spectral covariance; none is proved by a Gaussian comparator. A massive comparator can agree at ultraviolet scales; this result concerns the massless continuum shell and gives neither a Wilson inverse moment nor a positive physical threshold. Comparisons may not rely on a free stress trace called nonzero.

[Replay](verify-maxwell-six-orientation-interior-shell-gram-2026-12-21.mjs) checks 4,865 exact rational spherical moments and integer transverse Gram identities. The next pass must target an actual interacting scalar-weight suppression or signed spatial mechanism, not optimize orientation angles again.
