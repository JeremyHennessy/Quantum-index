# Original Wilson one-step adjoint error: a local relative Dirichlet estimate

December 19 UTC · Track A C/D1. Actual isotropic SU(2) Wilson ensemble, one specified spatial plaquette. There is a relative dynamical suppression of the squared-deficit correction in the **local one-step Dirichlet norm**, with no spatial-volume factor. This is neither infrared improvement nor control of the complete signed rest source.

## 1. Set up the native one-step form

At fixed finite spatial regulator let \(P=\Omega^{-1}T(\Omega\,\cdot)/\lambda_0\) be the true vacuum Markov operator, \(\pi=\Omega^2dU\), and \({\cal E}(F)=\langle F,(1-P)F\rangle_\pi\). For a fixed spatial plaquette \(p\) put \(D=1-\operatorname{tr}_{1/2}U_p/2\), \(A=(3-\chi_1(U_p))/8\) and \(Q=D^2/2\). Then \(D=A+Q\) exactly. The original two-slice joint vacuum law gives \({\cal E}(F)=\frac12\mathbb E[(F(U_1)-F(U_0))^2]\). It is the fixed-spatial-regulator limit of the corresponding periodic Wilson two-slice marginal as the number of steps tends to infinity along allowed periods. This follows from the simple strictly positive vacuum and the compact trace-class transfer powers, with the original physical clock held fixed. Use sides divisible by eight and the original Wilson trace normalization.

## 2. Uniform nonzero local reference form, not an assumed static denominator

In a periodic four-dimensional Wilson measure, fix all link variables except one spatial link of the specified plaquette in slice zero. Slice-one plaquette value is then fixed. In quaternion coordinates the omitted \(u\in S^3\) has conditional Haar density proportional to \(e^{t\,u\cdot e}\) for some unit \(e\), with \(0\le t\le6\beta\) (the six staples each have unit quaternion norm; opposite orientation is still linear). The fundamental half trace of the specified plaquette is \(u\cdot a\) with a unit \(a\); no alignment with \(e\) is required. Uniformly over directions and all \(t\ge0\),
\[
 \operatorname{Var}(u\cdot a\mid e,t)\ge c(1+t)^{-2}.
\]
For detail, put \(w=(1+t)^{-1/2}\), write \(u=(\cos\theta,\sin\theta\,\nu)\) along \(e\), with \(\nu\) uniform on \(S^2\). The angular density is proportional to \(\sin^2\theta\,e^{-t(1-\cos\theta)}\) on \([0,\pi]\). Its integral is at most \(Cw^3\): for \(t\ge1\), use \(\sin^2\theta\le\theta^2\) and \(1-\cos\theta\ge2\theta^2/\pi^2\); for \(t\le1\), use the fixed interval and \(w\ge1/\sqrt2\). The intervals \([w/4,w/2]\) and \([3w/4,w]\) each have numerator at least \(cw^3\), since \(\theta\le1\), \(\sin\theta\ge c\theta\) and \(t(1-\cos\theta)\le1/2\) there. Their axial coordinates differ by at least \(c w^2\) (integrate \(\sin\theta\) from \(w/2\) to \(3w/4\)), so two independent draws give \(\operatorname{Var}(\cos\theta)\ge c w^4\). The transverse covariance is exactly \(\mathbb E\sin^2\theta/3\ge c w^2\) in every perpendicular direction and the mixed covariance is zero by the independent uniform \(\nu\). This proves the minimum bound, including \(t=0\). Consequently the conditional variance of \(D(U_1)-D(U_0)\) gives
\[
 {\cal E}(D)\ge c_1(1+\beta)^{-2}
\]
after taking the fixed-spatial-regulator vacuum limit. The conditioning argument and constant do not count the other links in the box.

## 3. The squared-deficit correction has a uniformly small relative form

For a plaquette deficit threshold \(\varepsilon>0\), run the [same original site-reflection chessboard proof](2026-12-19-wilson-ambient-sign-screening.md), with the all-block event requiring one strictly interior plaquette with \(D>\varepsilon\) in each block. Replace the per-block deficit one by \(\varepsilon\); the partition lower bound is unchanged. The bound on either true slice marginal is \(\mathbb P(D>\varepsilon)\le\min(1,C_2\beta^{1536}e^{-\beta\varepsilon})\) for \(\beta\ge1\) (if the event is impossible the bound is trivial). No independence of the two slices is needed. Where both deficits are at most \(\varepsilon\), the exact identity \(Q_1-Q_0=(D_1-D_0)(D_1+D_0)/2\) gives a factor at most \(\varepsilon^2\) in squared difference. On the complement the squared difference is bounded by an absolute constant. It follows that
\[
 \frac{{\cal E}(D-A)}{{\cal E}(D)}
 \le \varepsilon^2+C_3(1+\beta)^2
          \min(1,C_2\beta^{1536}e^{-\beta\varepsilon}).
\]
Take \(\varepsilon=1544\log\beta/\beta\) for all sufficiently large \(\beta\); the ratio is \(O((\log\beta)^2/\beta^2)\) with constants independent of spatial volume. The centered Markov form of \(A\) therefore differs from that of \(D\) in **seminorm** by relative \(O(\log\beta/\beta)\) via the reverse triangle inequality. The same statement holds if both form energies are divided by \(h\). This does not identify \((1-e^{-h\omega})/h\) uniformly with \(\omega\).

## 4. What is paid and what is not

This is an actual interacting, vacuum-first estimate for a single spatial magnetic multiplication observable. It quantifies a relative comparison rather than inferring it from the smallness of rare states or division by an unspecified source norm. It does **not** show pointwise proportional shell weights. For a shell below energy \(\eta\), the form multiplier \(1-e^{-h\omega}\) tends to zero, so this debit cannot pay inverse-fifth low-frequency weight. Nor can the estimate be summed over all signed plaquettes without a connected comparison, or transferred to native time-straddling electric insertions without an additional proof. The preceding [nonlinear Maxwell control](2026-12-19-wilson-adjoint-proxy-maxwell-soft-weight.md) explicitly allows a small coefficient but critical infrared scaling; no contradiction. Rare-relative amplification, correlated neutral modes, and high-to-low and coherent cross terms in the full normalized scalar remain open. A gapped extensive system can also satisfy this local form comparison; no thermal trace closeness is required and no mass gap follows. Next test a Wilson-specific connected weighted comparison of the local form differences at fixed physical separation, or their contribution in a directly localized original signed spectral shell.

The [exact fixture](verify-wilson-local-adjoint-dirichlet-debit-2026-12-19.mjs) checks the algebra and cutoff inequalities for paired rational deficits, and elementary annulus separations. The conditional Haar variance, native transfer and trace-limit statements are analytic, not simulation output.
