# The bare continuous Wilson quotient can destroy physical transfer positivity

December 11, 2026 UTC · Track A C/D1 · exact base b6e34f054a4e3c355356ee9b9584241f266e186b · research only.

**Decision.** The actual projected Wilson law must not be given a transfer interpretation by simply replacing its local action with the dominant positive-lift plaquette weight. Even on the smallest Gauss-invariant cylinder the replacement has negative reflected pairings, for every coupling. The first problematic odd representation dimension is \(1.50887956\ldots\,\beta +(\log\beta)/(2\operatorname{arsinh}(1.50887956\ldots))+O(1)\). The sharp magnitude of the negative transfer spectrum is established below, and the optimal one-seam stochastic positivity repair is explicit. This falsifies a particular reduction of the continuous problem; it does not bound the surviving ambient continuous covariance.

## 1. True even Wilson transfer versus the bare quotient

Use normalized Haar, the standard \(SU(2)\) Wilson factor \(e^{\beta\cos\theta}\), \(\theta\in[0,\pi]\), and the actual even (center-invariant) boundary functions. The comparison under test is \(K_+(\theta)=e^{\beta|\cos\theta|}\), the candidate bare action discussed in the [actual continuous quotient Hessian calculation](2026-12-01-actual-quotient-effective-hessian.md). The small annealed local force defect in that result does not imply exact transfer positivity of a surrogate.

There is a gauge-invariant one-seam test: take one spatial loop at each end of an open time strip and a temporal link between their basepoints. Integrate the temporal link \(u\) with Haar; the seam kernel on class functions is \(\int K(guh^{-1}u^{-1})\,du\). On the character \(\chi_{m-1}(\theta)=\sin(m\theta)/\sin\theta\) it acts by \(m^{-1}\int K\chi_{m-1}\), by irreducible character orthogonality and conjugation averaging. Work with odd \(m\) so the observable descends to \(SO(3)\). On this sector replacing the original \(K\) by \(2\cosh(\beta\cos\theta)\) changes no normalized eigenvalue, because summing the signs of the original unconstrained one-seam lift gives exactly that even kernel. No such factorization is used for the four-dimensional quotient, where the sign-lift constraints are coupled.

Write \(D_m=4m I_m(\beta)/\beta\), the unnormalized coefficient of that \(2\cosh\) kernel. Weyl integration, the [Bessel integral](https://dlmf.nist.gov/10.32.E3), and the \(I_{m-1}-I_{m+1}\) recurrence give \(D_m>0\). The exact coefficient of the proposed surrogate is
\[
 A_m=D_m-B_m,\qquad
 B_m=\frac4\pi(-1)^{(m-1)/2}
 \int_0^{\pi/2} e^{-\beta\sin x}\cos x\,\cos(mx)\,dx. \tag{1}
\]
Indeed \(2\cosh(\beta\cos\theta)=e^{\beta|\cos\theta|}+e^{-\beta|\cos\theta|}\), and for the last term one can set \(x=\pi/2-\theta\) on the positive half of the symmetric integral. The surrogate's normalized transfer eigenvalue is \(\lambda_m=A_m/(m A_1)\), with \(A_1>0\) and \(\lambda_1=1\). A negative \(\lambda_m\) is an explicitly negative reflection form of a one-sided, real gauge-invariant character, not just a wrong derivative sign.

For any fixed \(\beta>0\), let \(g(x)=e^{-\beta\sin x}\cos x\). Twice integrating by parts, \(g(\pi/2)=0\), \(g'(0)=-\beta\), and \(\cos(m\pi/2)=0\) for odd \(m\) give
\[
 \int_0^{\pi/2}g(x)\cos(mx)\,dx=\beta/m^2+o(m^{-2}).
\]
The remaining integral of \(g''\cos(mx)\) tends to zero. The native \(D_m\) decays faster than any power at fixed \(\beta\), e.g. by the positive power series for \(I_m\). Thus for every \(\beta>0\) all sufficiently large \(m\equiv1\pmod4\) are negative and all sufficiently large \(m\equiv3\pmod4\) are positive.

## 2. Sharp first negative band

Put \(r=m/\beta\), \(F(r)=\sqrt{1+r^2}-r\operatorname{arsinh}r\), and let \(r_*>0\) be the unique zero of \(F\). Here \(F'(r)=-\operatorname{arsinh}r\), \(F(0)=1\), and \(F(r)\to-\infty\). The endpoint integral in (1), after \(y=\beta x\), gives
\[
 B_m=(-1)^{(m-1)/2}\frac{4}{\pi\beta}
 \left\{\frac1{1+r^2}+O(\beta^{-2})\right\}. \tag{2}
\]
The error is uniform in \(r\): on \(0\le y\le\pi\beta/2\), both exponentials are bounded by \(e^{-2y/\pi}\) and their difference is at most \(e^{-2y/\pi} y^3/(6\beta^2)\). Also \(1-\cos(y/\beta)\le y^2/(2\beta^2)\), and the omitted tail of \(e^{-y}\) is negligible. The main term is its ordinary cosine transform. An independent bound, useful for unbounded \(r\), is \(|B_m|\le 4(1-e^{-\beta})/(\pi\beta)\), by integrating without the last cosine.

For \(r\) in any fixed compact interval in \([0,\infty)\),
\[
 I_m(\beta)=
 \frac{\exp[\beta F(r)]}{\sqrt{2\pi\beta\sqrt{1+r^2}}}(1+o(1)). \tag{3}
\]
This is the standard [large-order Bessel expression](https://dlmf.nist.gov/10.41.E3); here a direct uniform proof also covers \(r=0\). Shift the periodic Fourier integral for \(I_m\) by \(-i\operatorname{arsinh}r\). After removing \(\exp[\beta F(r)]\), the integrand is
\(e^{-\beta\sqrt{1+r^2}(1-\cos t)}e^{im(\sin t-t)}\).
On the Gaussian scale \(t=y/\sqrt{\beta\sqrt{1+r^2}}\) the phase tends uniformly to zero for bounded \(y\) and compact \(r\); the elementary lower bound on \(1-\cos t\) over \([-\pi,\pi]\) supplies uniform Gaussian domination. This proves (3), including the small fixed \(m\) normalizer.

For \(r\) near \(r_*\), \(m\equiv1\pmod4\) gives \(B_m>0\), and (2)–(3) imply
\(\log(D_m/B_m)=\frac12\log\beta+\beta F(r)+\log c(r)+o(1)\)
with \(c(r)>0\) continuous. More explicitly \(c(r)=\pi r(1+r^2)^{3/4}/\sqrt{2\pi}\). Let \(a_*=\operatorname{arsinh}r_*\). At \(m=r_*\beta+(\log\beta)/(2a_*)+v\), bounded \(v\), the log ratio is \(-a_*v+\log c(r_*)+o(1)\); uniform bounds on \(\log c\) and monotonicity of \(F\) give the strict signs outside a fixed-width interval around that center. The other residue has \(B_m<0\) uniformly in this compact neighborhood. To exclude a hidden earlier negative, choose any fixed cutoff \(0<r_0<r_*\) inside that neighborhood. For odd \(m\le r_0\beta\), the positive recurrence makes \(I_m\) at least \(I_{m_0}\), where \(m_0\) is the largest odd integer below the cutoff. Equation (3) makes this exponentially large, uniformly dominating the absolute endpoint bound even with \(m/\beta\ge1/\beta\). Therefore the first negative \(m\) obeys the stated formula, with the bounded error including parity rounding. No auxiliary stochastic eigenvalue was equated to a physical Hamiltonian energy.

## 3. Sharp negative size and a minimal single-seam repair

The native normalizer asymptotic from (3) and the bound on \(B_1\) give \(A_1\sim 4e^\beta/(\sqrt{2\pi}\beta^{3/2})\). Let \(\epsilon_\beta=\sup_m[-\lambda_m]_+\), the negative spectral radius on the class-function transfer. Then
\[
 \epsilon_\beta\sim
 \frac{\sqrt{2\pi}}{\pi r_*(1+r_*^2)}\,\beta^{-1/2}e^{-\beta}.
 \tag{4}
\]
For the upper bound use that the first negative \(m/\beta\) tends to \(r_*\), and bound \([B_m-D_m]_+\le |B_m|\). Equation (2) on compact ratios gives the maximum at the least ratio in the limit because \(1/[r(1+r^2)]\) decreases. For ratios above \(R\), the absolute endpoint bound gives a scaled error \(O(1/R)\), so no high-spin tail changes the constant. For the lower bound choose the \(1\bmod4\) dimension closest from above to \(r_*\beta+(\log\beta)/(2a_*)+\sqrt\beta\). Then \(r\to r_*\) and \(D_m/B_m\to0\), proving the same constant.

The positive-kernel, self-adjoint, probability-preserving operator \(P_+\) with eigenvalues \(\lambda_m\) satisfies \(-\epsilon_\beta I\le P_+\le I\). Thus the probability-preserving lazy operator
\[
      P_{\rm lazy}=(P_++\epsilon_\beta I)/(1+\epsilon_\beta)
\]
has nonnegative spectrum and has distance exactly \(\epsilon_\beta\) from \(P_+\) in \(L^2\)-operator norm. No positive-semidefinite operator can be closer: test its quadratic form on the most negative eigencharacter. The distance is attained on that same character. This is an admissible Markov kernel with an atom in the holding step, **not** the original Wilson action, and no assertion of its locality as a four-dimensional Euclidean action is needed.

The different natural repair that uses the **genuine one-seam** even Wilson kernel has eigenvalues \(p_m=I_m/I_1\), with \(0<p_m\le1\). Its distance from the surrogate instead satisfies
\[
 \|P_+-P_{\rm even}\|_{2\to2}
 \sim \frac{4}{3}\frac{\sqrt{2\pi}}{\pi}\,\sqrt\beta\,e^{-\beta}. \tag{5}
\]
In fact each difference is \((p_m B_1-B_m/m)/(D_1-B_1)\). At \(m=1\) it is zero. At \(m=3\), \(p_3\to1\) and \(B_3/B_1\to-1\), giving \(4/3\) in units of \(B_1/(D_1-B_1)\). For \(m\ge5\), the absolute bound and (2) at \(m=1\) give a uniform upper bound of \(1+(1+o(1))/5\) in those units. This checks that restoring the actual coefficients and buying operator positivity alone carry measurably different costs. A product of \(N\) normalized seam contractions can use \(N\epsilon_\beta\) for the lazy replacement by telescoping. This says nothing about the vacuum-relative full transfer, a source-normalized signed product or a four-dimensional polymer marginal without their own comparison.

## 4. Decision, limitations and checks

The result concerns the bare *continuous* shortcut and exact gauge-invariant Wilson seam comparisons, not a second removal of center signs. Smooth seams in the transverse Maxwell or massive Gaussian controls may already be positive; positivity or an exponentially small repair does not resolve mass generation in either comparator. Gauge-singlet magnetic transmission, coherent curvature, rare source amplification, and logarithmically soft or hidden spectral weight remain possible. In particular, at logarithmic coupling even an exponentially small per-seam debit is only a fixed power of the mesh; neither the time/volume multiplication nor the actual source normalization has been paid here. Preserve all exact affine lift weights. Neither the lazy repair nor the full one-seam even kernel can be substituted for the full continuous law merely because it is positive.

The companion [script](verify-wilson-bare-quotient-seam.mjs) uses independently implemented direct Haar quadrature, the positive Bessel series and the shifted Fourier integral. It checked 42 Haar coefficients, 100 independent Bessel logarithms, 40 uniform endpoint controls, 16 alternating signs, eight onset and sharp-scale sweeps, six lazy-operator checks and four even-Wilson checks. These are floating-point internal corroboration, not the proof, a four-dimensional simulation, an independent external referee or a novelty claim. The proof directly handles all stated quantifiers. The inverse-5/2 trace moment, exact null exclusion and common gap remain open.
