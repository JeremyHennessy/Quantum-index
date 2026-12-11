# A low stochastic filter need not preserve physical reflection positivity

December 11, 2026 UTC · Track A C/D1 · base 070b62121e02ab06d3378cba1980a243dac98561.

**Finding.** A hard low cutoff in the reversible stochastic generator produces an exactly negative reflected pairing even on a neutral, zero-spatial-momentum cubic-scalar Gaussian source supported strictly in the positive-time half. Its original reflected pairing is strictly positive. This holds at the growing diffusive-band order singled out by the [actual Wilson exterior comparison](2026-12-11-native-wilson-signed-diffusive-exterior-cutoff.md), with only polynomial source and first-derivative costs. The comparator can have a positive transverse physical mass. Reflection symmetry of a filter is not enough to use it as a positive physical transfer projector.

## 1. Use the original periodic law and distinguish its two clocks

Fix an original period \(Na=B\), even \(N\), and a nonzero fixed physical spatial lattice momentum along a coordinate axis. Take one real transverse Gaussian quadrature, reconstructed from its spatial curl by its nonzero lattice momentum; it is gauge-invariant and even under site time reflection \(j\mapsto-j\bmod N\). The genuine periodic Gaussian law in this sector has quadratic multiplier
\[
 \lambda_j=\beta\{\widehat k_a^2+a^2M^2+4\sin^2(\pi j/N)\}.
\]
Here \(\widehat k_a^2\asymp a^2|k|^2\) and \(M=0\) for the transverse Maxwell control, or \(M>0\) for the massive transverse comparator. \(\lambda_j\) is also the eigenvalue of the actual reversible scalar Ornstein–Uhlenbeck generator on the first-chaos temporal mode j, not a physical transfer energy. On the second chaos the eigenvalues are sums. Positive-gap \(M>0\) gives a genuine massive transverse comparator after refinement; no massive term in Yang–Mills is assumed.

For the original law the reflected covariance matrix for \(0<j,k<N/2\) is a positive multiple of
\[
 r^{j+k}+r^{N-j-k},\qquad
 r+r^{-1}=2+\widehat k_a^2+a^2M^2,\quad 0<r<1 .
\]
This follows by solving the cyclic second-order covariance recurrence and is a sum of two positive rank-one matrices. Related periodic positive Gaussian kernels appear in [Klein–Landau, Proposition 2.1 and Corollary 4.4](https://msp.org/pjm/1981/94-2/pjm-v94-n2-p12-s.pdf); lattice gauge reflection positivity is a statement about the **one-sided observable algebra**, as in [Osterwalder–Seiler](https://doi.org/10.1016/0003-4916(78)90039-8) and [Brydges–Fröhlich–Seiler I, Theorem 2.8](https://repo-archives.ihes.fr/FONDS_IHES/I_Prepublications/FROHLICH/1978-1980/P_78_237/P_78_237_web.pdf#page=37). No novelty is claimed for Gaussian positivity or the Fourier interpolation used below.

## 2. Kill the wrong parity on an actual one-sided mark

As a transparent fixed-band check, for a period divisible by 8 take times \(N/8,N/4,3N/8\) with coefficients \(1,-2,1\). This linear mark \(X\) kills the constant and the first temporal cosine, but retains the first sine, with coefficient proportional to \(\sqrt2-2\). Let \(Y\) be the coordinate at \(N/8\), and take the centered Wick product \({:}XY{:}\). The stochastic cutoff at \(\lambda_0+\lambda_1\) leaves exactly the odd first sine times the even constant mode, while the original mark lies strictly in the positive half.

The effect also holds at a **growing** cutoff. Choose a positive integer \(m\) with \(N\ge 16(m+1)\), let \(h=\lfloor N/(8m+8)\rfloor\), and set \(\theta=2\pi h/N\). Put
\[
 p_0(z)=z\prod_{j=-(m-1)}^{m-1}(z-e^{ij\theta}).
\]
It has real coefficients, supported powers 1 through \(2m\), and all the intended roots, including the constant temporal mode. At \(z_m=e^{im\theta}\) its value is nonzero and \(\sin(m\theta)\) is bounded below by \(\sin(\pi/16)\). There exist real \(A,B_1\), with uniformly bounded \(|A|+|B_1|\), such that \(p(z)=p_0(z)(A+B_1 z)\) obeys \(p(z_m)=i|p_0(z_m)|\). Indeed represent the unit complex number \(i\overline{p_0(z_m)}/|p_0(z_m)|\) in the real basis \((1,z_m)\). The signed coefficients of \(p\) therefore define a linear mark \(X\) at times \(h,2h,\ldots,(2m+1)h\) (all strictly in the positive half) with zero time harmonics \(|j|<m\), zero cosine at \(m\), and nonzero sine at \(m\).

Let \(q_j\) be the real quadrature with standard discrete temporal eigenmode normalization and define \(q'_j=\sqrt{N\lambda_0}\,q_j\). Its constant first-chaos coefficient is precisely one; its sine and cosine coefficients at harmonic \(m\) have factor \(\sqrt{2\lambda_0/\lambda_m}\). Use the coefficients of \(p\) on \(q'_j\), rescaling \(X\) by the signed reciprocal of its nonzero sine coefficient so that it is exactly one. Let \(Y=q'_h\). Set \(\Lambda=\lambda_m+\lambda_0\) with the endpoint included. By the strictly increasing temporal eigenvalues up to the Nyquist frequency, in the second chaos of \({:}XY{:}\) the index contributed by \(X\) must be \(|j|\ge m\); the only budget-compatible such choice is harmonic \(m\) paired with harmonic zero of \(Y\). Orthogonal Gaussian chaos removes the Wick constant, so the exact projected mark is the product of two independent unit Gaussians \(\xi_{\sin,m}\xi_0\). Orthogonal untouched modes outside this spatial channel cannot appear. Equivalently use any cutoff above this eigenvalue and below the next eligible sum. The projection is odd under reflection, and
\[
 \big\langle P_\Lambda{:}XY{:},\,\Theta P_\Lambda{:}XY{:}\big\rangle=-1 .
\]
The original reflected norm is strictly positive: Wick gives \(C_\Theta(X,X)C_\Theta(Y,Y)+C_\Theta(X,Y)^2\). The second factor \(C_\Theta(Y,Y)>0\), and the first cannot vanish because \(p(r^h)\) and \(p(r^{-h})\) cannot both vanish (all roots of \(p_0\) lie on the unit circle and the extra real factor is linear). Rescaling \(X\) does not change either conclusion.

To make the source a spatial scalar with exactly zero spatial momentum, sum the same normalized Wick product in both real sine/cosine spatial quadratures, both transverse polarizations, and all three coordinate directions at the same \(|k|\), and divide by the square root of the number of real independent components. Translations rotate each pair of quadratures and cubic symmetry preserves the summed polarization/direction subspace. Gaussian independence makes the original reflected norms add and gives the same projected reflected norm \(-1\). This is a gauge-invariant neutral scalar comparator, not the literal stress trace of Maxwell (which is classically zero in four dimensions), and its spatial support is the finite torus. Temporal one-sidedness is all that this reflection counterexample requires.

## 3. The growing-band result survives polynomial source normalization

Since \(\theta\ge\pi/[8(m+1)]\) and the relevant angular differences stay below \(\pi\), the chord estimate yields
\[
 |p_0(e^{im\theta})|\ \ge\
 \frac{(2m-1)!}{[4(m+1)]^{2m-1}}\ \ge\ (8e)^{-(2m-1)} .
\]
The coefficient \(\ell^1\) norm of \(p_0\) is at most \(2\cdot4^{m-1}\). The additional factor has a uniformly bounded \(\ell^1\) norm. Also \(\lambda_m/\lambda_0=O(1+m^2)\) at fixed physical torus. Consequently the coefficients of the marks after making the retained sine amplitude one cost at most \(C(1+m)e^{Cm}\), not a superpolynomial lattice loss when \(m\) is proportional to \(\log(1/a)\). The pointwise-in-time \(\|q'_j\|_2^2=\sum_j\lambda_0/\lambda_j\) is uniformly bounded by comparison with the summable \((1+j^2)^{-1}\) tail (use periodic signed frequency indices). A single \(q'_j\) has configuration gradient norm \(\sqrt{N\lambda_0}\) in unit spatial Fourier coordinates. Thus the \(L^2\) norm and first configuration derivative of the Wick product have polynomial envelopes at logarithmic coupling. With \(m\asymp\log(1/a)\) the selected cutoff has \(\Lambda\asymp\beta a^2\log^2(1/a)\), showing the reflected failure is not confined to a one-mode toy cutoff.

The additional damping in the Wilson exterior reduction gives the same **sign** and multiplies this projected norm by \(e^{-T\Lambda}\). This may be tiny; the result does not contradict the controlled signed approximation to the uncompressed covariance. Amplifying the mark to compensate that particular damping spends a corresponding source norm and cannot keep the prior remainder bound fixed for free. The counterexample rules out an automatic positivity theorem for the filtered object, not a small-error estimate on any specified actual stress observable.

**Strategic decision.** Auxiliary low-band translation or reflection **symmetry**, even with an original physical mass and an exactly neutral cubic scalar, does not justify an Osterwalder–Schrader spectral inference. If exploiting auxiliary heat, preserve or independently recover positive-half support and pay its boundary error, or estimate the signed cross pairing directly before making any physical inference. This counterexample does not evaluate the interacting normalized stress trace, the physical inverse-5/2 moment, or the four-dimensional gap. Hidden states, log-soft tails, rare-field relative effects and coherent curvature remain required controls. No manuscript or release change.

[Fixture](verify-diffusive-auxiliary-reflection-obstruction.mjs): 2,208 exact original reflected Gaussian positivity checks from the rational rank-two kernel, 253 factored interpolation checks, and 253 signed-frequency isolation checks. These corroborate the arithmetic and parameter placement; they are not a continuum simulation or separate referee.
