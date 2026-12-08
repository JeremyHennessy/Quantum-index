# Smooth many-anchor Wilson probes pay a genuine guarded neutral variance

December 8 UTC · Track A C/D1 · actual compact isotropic SU(2), unchanged original law, specified guard geometry. The [exact two-anchor Gram projection](2026-12-08-wilson-neutral-gram-derivative.md) removed common-endpoint dependence but had a sharp fourth-moment derivative obstruction. A different probe averages unnormalized rank-one residuals **before** dividing by their total. This gives a bounded collectively regular multianchor statistic and pays its conditional variance at rate \(1/k\) in a real signed native-source comparison. The rate is sharp for this statistic. It is neither an approximation of the exact rank-two projection nor an identification of the unmodified native stress trace.

## 1. Ratio of sums, original endpoints, and uniform negative moments

Use the existing [private-corridor geometry](2026-12-08-wilson-neutral-bundle-connected-zeros.md), with original retained staple exterior \(\mathcal H\), one anchor word \(A\), \(k\) distinct private words \(B_i\), and a probe word \(X\). Conditional on \(\mathcal H\) their true Wilson law has density \(1\pm\epsilon\) relative to independent normalized SU(2) Haar, uniformly in \(\mathcal H\); assume \(\epsilon\le1/4\). Each direct derivative of a word can be taken on one of its own private original links, with the other words fixed. Here \(k\) may grow within the previously qualified guarded geometry; no independent assumption is made on the full exterior.

Identify words with unit quaternions. Let \(a=\langle A,X\rangle,\ X'=X-aA,\ Y_i=B_i-\langle A,B_i\rangle A,\ D_i=\|Y_i\|^2,\ S=\sum_i D_i\). On the real three-plane \(A^\perp\) set
\[
M=\frac{\sum_iY_iY_i^{\mathsf T}}{S},\quad
H=M-I_{A^\perp}/3,\quad
T_k=a^2+(X')^{\mathsf T}M X',\quad
T_\infty=a^2+(1-a^2)/3.
\]
The formula is invariant under common quaternion conjugation; \(M\ge0\) and \(\operatorname{tr}M=1\), so \(T_k\in[0,1]\). The ratio degenerates only if every \(D_i=0\). In the Haar reference, at fixed \(A\), the \(D_i\) are independent Beta(3/2,1/2), each with density \(2\sqrt d/(\pi\sqrt{1-d})\). At fixed \(p>0\), for all sufficiently large \(k\),
\[
E_0[S^{-p}]\le C_p k^{-p}.
\]
To see this, use the Gamma integral for \(S^{-p}\) with \(\varphi(t)=E e^{-tD_i}\). On \(0\le t\le1\), the inequality \(1-e^{-tD_i}\ge tD_i/2\) gives \(\varphi(t)\le e^{-ct}\). On \([1,T]\) use a uniform bound \(\lambda<1\). For \(t\ge T\), the radial density on \([0,1/2]\) and the elementary exponential bound on the complement give \(\varphi(t)\le C t^{-3/2}\); choose fixed T large so the integral there is geometrically small in \(k\), with \(3k/2>p\). The first interval is \(O(k^{-p})\). The actual ratio bound transfers these moments, with uniform constants, to the exact conditional Wilson law.

## 2. Real collective regularity and the surviving covariance

At a unit-speed tangent variation of \(B_j\) with \(A,X\) fixed, the numerator of the ratio has derivative bounded by \(2\sqrt{D_j}\), as does \(S\); the dimensionless ratio is bounded by one. Thus
\[
\|\nabla_{B_j}T_k\|\le C\sqrt{D_j}/S,\quad
\left(\sum_j\|\nabla_{B_j}T_k\|^2\right)^{1/2}\le C/\sqrt S.
\]
Changing \(A\) varies its projection and every \(Y_i\) by at most a fixed multiple of the tangent length; directly \(\|\nabla_A T_k\|\le C(1+k/S)\). Each derivative in a designated original private link has the same norm as the corresponding word derivative, since the word contains that link once with the rest fixed. It follows that the fourth norms are \(O(k^{-1})\) per private \(B_j\), \(O(k^{-1/2})\) for their collective scaled-free Euclidean norm, and \(O(1)\) for the common anchor. These are values of actual compact link derivatives, not an auxiliary energy or a physical derivative with a hidden lattice-spacing factor.

In the Haar reference with fixed \(A,D_i\), the orientations \(v_i=Y_i/\sqrt{D_i}\) are independent uniform points on \(S^2\subset A^\perp\). For \(w_i=D_i/S\), \(H=\sum_i w_i(v_i v_i^{\mathsf T}-I/3)\). Thus
\[
E_0[\|H\|_F^2\mid A,D_i]=(2/3)\sum_iw_i^2,
\qquad \frac1k\le\sum_i w_i^2\le S^{-1}.
\]
The lower bound is Cauchy–Schwarz, and the upper bound uses \(D_i^2\le D_i\). More generally the centered bounded independent summands in this fixed nine-entry matrix give \(E_0[\|H\|_F^{2j}\mid A,D_i]\le C_j(\sum_i w_i^2)^j\), for fixed integer j. Expand one matrix entry at a time: a nonzero mixed moment uses each index at least twice, so after summing distinct or unrestricted indices each exponent pattern is bounded by \((\sum_iw_i^2)^j\), using \(\sum_iw_i^m\le(\sum_i w_i^2)^{m/2}\) for \(m\ge2\). Finite dimension and the preceding negative-moment bound yield \(\|H\|_{2j}=O(k^{-1/2})\). The same upper bounds hold under actual Wilson. In particular the **value** estimate \(\|T_k-T_\infty\|_4=O(k^{-1/2})\) does not by itself pay all native prefactors.

## 3. Conditional averaging pays \(1/k\), not just \(k^{-1/2}\)

For fixed reference \(A,\mathbf B\) and \(a\), write \(X'=\sqrt{1-a^2}u\) with uniform \(u\in S^2\). The difference is \(\Delta=(1-a^2)u^{\mathsf T}Hu\). Since \(\operatorname{tr}H=0\), \(E_0[\Delta\mid A,\mathbf B,a]=0\). For every \(\phi\in C^2([0,1])\), the first-order Taylor term therefore cancels **conditionally**. The fourth angular moment gives \(E(u^{\mathsf T}Hu)^2=2\operatorname{tr}H^2/15\), and \(E(1-a^2)^2=5/8\) by the quaternion radial moments. In particular
\[
E_0[T_k^2-T_\infty^2\mid A,\mathbf B]=\operatorname{tr}H^2/12,\qquad
\left|E_0[\phi(T_k)\mid A,\mathbf B]-I_\phi\right|
\le \|\phi''\|_\infty\,\operatorname{tr}H^2/24,
\]
where \(I_\phi=E_0\phi(T_\infty)\) is independent of all the endpoints. The quadratic response is nonnegative and has exact reference mean at least \(1/(18k)\); the previous bounds supply its matching \(O(1/k)\) upper bound. This is not an exact independence claim for the smoothed statistic. The quadratic mean differs by at most epsilon under the original law, since the difference of the two squared values is bounded by one. Hence the sharp reference order survives when epsilon is smaller than a constant times 1/k, as in the admitted logarithmic-coupling window.

Under the original Wilson law, condition also on the actual \(A,\mathbf B\). Dividing the joint density bound by its endpoint marginal gives a conditional \(X\) ratio between \((1-\epsilon)/(1+\epsilon)\) and \((1+\epsilon)/(1-\epsilon)\). Thus the actual \(\bar Q=E_W[\phi(T_k)\mid\mathcal H,A,\mathbf B]\) differs from \(I_\phi\) pointwise by \(C\epsilon\|\phi\|_\infty+\|\phi''\|_\infty \operatorname{tr}H^2/24\). Taking the original-law fourth norm uses the eighth moment of \(H\) and yields
\[
\|\bar Q-I_\phi\|_4 \le C\left(k^{-1}\|\phi''\|_\infty+\epsilon\|\phi\|_\infty\right).
\]

## 4. What the original signed guard actually receives

Put the entire mark and its qualified staple halo on the allowed side of the [native four-source forward-window guard](2026-12-08-native-antipodal-guard-forward-bohr-bound.md). Let \(F\) be the *complete* unchanged normalized signed native source, independent of the selected private probe pivots because its support and the physical kernel endpoints are retained as required. Conditioning on those pivots proves exact original half-kernel equality \(H_{F\phi(T_k)}=H_{F\bar Q}\), tested against arbitrary physical cut functions. Applying the original four-factor Hölder inequality to \(\bar Q-I_\phi\) gives
\[
\sqrt{W_f(H_{F\phi(T_k)}-I_\phi H_F)}
\le C\|f\|_\infty^{1/2}e^{ah\Omega/2}M_4^{1/4}
\left(k^{-1}\|\phi''\|_\infty+\epsilon\|\phi\|_\infty\right)
\]
in the same bounded genuine forward band and pad convention, with all common thermal energies retained. No original endpoint measure, transfer, sign or source coefficient is changed. This is a positive source-weighted estimate for an **explicitly dressed probe**, not for the entire untreated scalar remainder. At logarithmic running and \(k=O(1/a)\), the geometric error is superpolynomial but the leading rate is only \(O(1/k)\); no hidden normalization can be divided out. In the Haar comparator the same angular mechanism already exists, so it cannot distinguish a common gap or rule out Maxwell, log-soft or hidden physical sectors. The native inverse-5/2 moment remains open. The next decisive work is identifying a true native source contribution with this regular neutral structure, or proving its coefficient already pays the algebraic rate.

[Arithmetic verification](verify-wilson-many-anchor-neutral-variance.mjs) reproduces 81 exact radial moments, 4,497 weighted tensor identities, 2,998 explicit angular and quadratic identities, 15,749 private derivative checks and 1,499 collective derivative budgets. Separate mathematical referee pending.
