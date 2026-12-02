# A scalar-only Euclidean window for the first missing inverse mass moment

2026-12-02 UTC (December 1 Halifax). This isolates the specific scalar obstruction without boosts, tensor-sector projection, or coincident insertions. It is an observation protocol and an exact estimate of its kernel, not a newly established rate of the Wilson measure.

## One fixed finite window is an allowed Wilson observable

Use the same normalized trace label Θ and ordered hierarchy as in [the fixed-delay result](2026-12-01-pinned-mixed-trace-fixed-delay-retention.md). Work with the positive scalar invariant-mass-squared measure σ(ds) of its phase-vacuum-orthogonal part, or the average of these positive measures. Translation invariance gives a constant phase mean, and the [Ward result](2026-11-30-trace-ward-inverse-mass-moment.md) excludes the nonzero momentum null orbit for this trace and gives finite \(\int_{(0,1]}s^{-2}\sigma(ds)\). The relevant source declarations state convergence for each fixed compact pair at noncoincident points and in the [mesh-then-period subsequence order](https://alexisdpc.github.io/yang-mills/references/assessment-1-2026-11-10.pdf), §§4.3–5. No continuum assertion about growing R at finite cutoff is used.

Take a nonzero real compact smooth spatial profile g with ∫g=0, let \(g_R(x)=g(x/R)\), and take a nonnegative compact smooth unit-integral time profile a supported in \([\delta,D]\), \(0<\delta<D<\infty\). Write \(A(e)=\int a(v)e^{-ve}dv\). Reflect one trace packet in time and translate the other to increase their separation by \(t\ge0\). Scale their correlation by \(R^{-3}\), and denote the result by \(C_R(t)\). The signed spatial weight kills every phase vacuum term exactly, irrespective of which phase was used to center the label. It does not difference the time signal or couple to tensor channels. The positive spectral expression, in a fixed consistent Fourier convention, is
\[
 C_R(t)=\int_{(0,\infty)}\sigma(ds)\int_{\mathbb R^3}d^3q\,
           |\widehat g(q)|^2 A(E_R)^2\,\frac{e^{-t E_R}}{2E_R},
 \qquad E_R=\sqrt{s+|q|^2/R^2}.
\]
The two spatial Fourier factors contribute \(R^6\), the momentum Jacobian \(R^{-3}\), and the explicit normalization \(R^{-3}\). In particular \(\widehat g(0)=0\) only kills a point mass at the vacuum; the integrated Fourier norm is positive, so the normalized packet has not thrown away a neighborhood of zero physical momentum.

Define the diagonal window \(D_R=\int_0^R t^3 C_R(t)\,dt\) for \(R\ge1\). It is a single compact separated joint test for each fixed R: the positive-side time weight is the convolution of a with \(t^3\mathbf1_{[0,R]}(t)\), still smooth, compact and above the time cutoff δ. Its partner stays below −δ. No pointwise lattice approximation or simultaneous growing-time convergence is assumed. Unlike the full T00 charge test, this one uses only the already identified source label for the trace itself.

## Exact monotonicity and diagonal radius cutoff

Write the scalar weight in \(D_R\) as \(K_R(s)\). Because \(A(e)\ge0\) decreases in e and \(E_R\) decreases with R, the integrand increases pointwise with R, as does the time window. Therefore \(D_R\) is nondecreasing in the ordered continuum, not asserted to be monotone at a finite box or mesh. Tonelli and monotone convergence give the exact extended limit
\[
 \lim_{R\to\infty}D_R=
 3\|\widehat g\|_2^2\int_{(0,\infty)} A(\sqrt{s})^2 s^{-5/2}\sigma(ds).
\]
The high-mass integral is finite by positive time clearance and temperedness. The A factor is bounded below for s≤1. Thus a uniform upper bound for these actual scalar, compact-source \(D_R\)'s is equivalent to the first missing inverse moment and the finite third right derivative in [the spatial test](2026-12-01-pinned-trace-spatial-analyticity-threshold.md). This is an ordinary positive integral and requires no continuation of noisy finite samples onto the complex momentum plane.

More quantitatively, on \(0<s\le1\),
\[
 c(s+R^{-2})^{-5/2}\ \le K_R(s)\ \le C(s+R^{-2})^{-5/2}
\]
with positive constants independent of s and R. For the lower bound take a fixed annulus away from q=0 with \(\int|\widehat g|^2>0\). Then \(E_R\asymp h=\sqrt{s+R^{-2}}\), \(R E_R\) is bounded below and \(E_R\) is bounded above there. Use \(\int_0^R t^3 e^{-tE_R}dt=E_R^{-4}\int_0^{R E_R}x^3e^{-x}dx\) and positive lower bounds on both the truncated gamma integral and A. For the upper bound when \(s\ge R^{-2}\), extend time to infinity and use \(E_R\ge\sqrt{s}\). When \(s<R^{-2}\), bound the time integral by \(R^4/4\) and \(1/E_R\le R/|q|\), which is integrable with \(|\widehat g(q)|^2d^3q\) in three spatial dimensions. The tail \(s>1\) is bounded uniformly by clearance.

## Ward supplies a sublinear upper only

Writing \(\lambda(ds)=s^{-2}\sigma(ds)\) for the finite low-mass Ward measure, \(D_R/R\to0\): the ratio of the kernel upper to R after taking the s² into account is bounded by a constant times \(y^4/(1+y^2)^{5/2}\), \(y=R\sqrt{s}\); it is bounded and goes to zero for fixed s>0. This actual \(o(R)\) conclusion does not furnish boundedness. The shell model \(\lambda(ds)=ds/(2\sqrt{s})\) yields \(D_R\asymp\log R\), while \(\lambda(ds)=ds/[s(1+\log(1/s))^2]\) gives \(D_R\asymp R/\log^2R\). For the latter, the mass range \([R^{-2},2R^{-2}]\) gives the stated lower order; upper bounds in \((0,R^{-2}]\), \([R^{-2},R^{-1}]\), and \([R^{-1},1]\) follow from the kernel sandwich, bounding the last interval by \(O(\sqrt R)\). Both are scalar spectral controls, not Wilson examples.

An internal independent check confirmed the scaling, monotonicity, compact-smearing realization and sublinear implication. A separate 350-point kernel grid with a definite positive clearance found no monotonicity violation and the expected bounded kernel ratio on its fixed annulus. The inequalities, not the grid, prove the claim.

## What is left

This yields one scalar-only route for the first missing derivative; it eliminates false rejection from extra null or tensor sectors of the full local charge. The actual unresolved estimate is bounded \(D_R\) as physical size and delay increase together, with the two Wilson limits taken first at every fixed R. Existing fixed-window convergence, a nonzero lower anchor, and sublinear growth do not establish it. The next useful check is for a Wilson-specific bound on dyadic increments or on the zero-spatial-momentum trace that survives this diagonal window. A finite third derivative still would not imply a positive threshold, much less a full mass gap.
