# Paper I companion: a finite ordered sweep of incompatible Wilson midpoint cuts

December 18, 2026 UTC · Native isotropic Wilson regulator · Track B. This is an actual ordered product of local keep projections, not a joint spectral projection. The original Wilson midpoint, physical Gauss sector, period, kinetic cutoff and signed-source support restrictions are those of the [frozen Theorem 2](MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion), with its allowed marked pages. The result is an additive method for finite-run attenuation; it contributes no new claim to the frozen manuscript.

## 1. Directional disturbance and sharp single-test constant

Let \(P_i\) be genuine local reject projections, \(Q_i=I-P_i\), and \(K=Q_m\cdots Q_1\) with any declared finite order at one midpoint. Let \(x_0=x,\ x_i=Q_i x_{i-1}\), \(v_i=P_i x_{i-1}\), \(d=x-Kx=\sum_i v_i\), \(L=\|x\|^2-\|Kx\|^2=\sum_i\|v_i\|^2\), and \(S=\sum_i\|P_i x\|^2\). Since \(v_i=P_i v_i\),
\[
 L+\|d\|^2=2\operatorname{Re}\langle x,d\rangle=2\sum_i\operatorname{Re}\langle P_i x,v_i\rangle .
\]
In particular an exact identity gives the constant one for amplitude disturbance:
\[
 S-\|d\|^2=\sum_i\|P_i(x-x_{i-1})\|^2\ge0 .
\]
Also \(L+\|d\|^2\le2\sqrt{SL}\), so \(L\le4S\). In form order this is
\[
 (I-K)^*(I-K)\le\sum_iP_i,\qquad
 0\le I-K^*K\le4\sum_iP_i .
\]
The reverse order proves the left-direction counterpart \((I-K)(I-K)^*\le\sum_iP_i\). A single projection saturates the amplitude constant. These are statements for any vector in the complete physical space, not just the thermal average and not conditional on a successful sweep.

## 2. Original Wilson norm and low-level comparison

Let \(A\) be the original normalized positive midpoint with \(\|A\|=1\), \(Z_N=\operatorname{Tr}A^N\), \(p=N/\ell\ge2\) for a blank of \(\ell\) actual steps, and \(\Pi_u=\mathbf1_{[e^{-u},1]}(A)\). For each admitted individual cut write \(r_i\) and \(s_i\) for proved bounds on \(\|P_i A^\ell\|_{S_p}^2/Z_N^{2/p}\) and \(\|P_i\Pi_u\|^2\). For example the [incompatible-effects result](PAPER-I-INCOMPATIBLE-CUT-EFFECTS-2026-12-18.md) gives the conservative singleton choices \(r_i=4r\) and \(s_i=(1+e^{u/2})^2r\), \(r=e^{-2c/63}\), where its shape and period hypotheses hold. No product bound at one star is assumed.

Sandwich the amplitude form inequality by \(A^\ell\), use positive Schatten monotonicity at exponent \(p/2\ge1\) and its triangle inequality:
\[
 \frac{\|(I-K)A^\ell\|_{S_p}^2}{Z_N^{2/p}}\le\sum_i r_i,\qquad
 \|(I-K)\Pi_u\|^2\le\sum_i s_i .
\]
The same holds for \(K^*\). For an actual signed trace with the sweep replacing the identity on the boundary of that original blank, put the difference entirely in \((I-K)A^\ell\), and use the frozen signed-window Hölder allocation on the other factors; their contribution is the product of the original bounded source envelopes. This bounds the normalized single-blank substitution error by \(\sqrt{\sum_i r_i}\) times those envelopes; taking adjoints supplies the mirrored blank. Every source remains on its original steps. Multiple eligible separated blanks telescope by the same method because each \(K A^\ell\) has Schatten norm at most that of \(A^\ell\). This is a signed comparison, not pointwise positive kernels for \(K\).

The positive auxiliary midpoint \(A_K=K^*AK\) permits an independent spectrum check. With eigenvalues in decreasing order and \(\delta=\sqrt{\sum_i s_i}\), whenever \(\lambda_j(A)\ge e^{-u}\),
\[
 \big(\sqrt{\lambda_j(A)}-\delta\big)_+^2\le\lambda_j(A_K)\le\lambda_j(A).
\]
For the lower bound, \(A^{1/2}K\) differs in norm from \(A^{1/2}\) by at most \(\delta\) on the full original top-\(j\) space; use the singular-value min–max, including multiplicity. For the upper bound use \(s_j(A^{1/2}K)\le s_j(A^{1/2})\|K\|\). With \(\delta< e^{-u/2}\) this gives a relative-to-the-new-top energy error in units of the original step between \(2\log(1-\delta)\) and \(-2\log(1-\delta e^{u/2})\) for those levels. A physical rescaling must still divide by the actual time step; it is **not** automatically a uniform physical energy error. \(A_K\) is only a positive comparison, not the native unmodified transfer.

## 3. Why a finite sweep is not hard deletion

In the two-line block of two noncommuting keep projections, take keep vectors \(e_1,b_\theta=(\cos\theta,\sin\theta)\), and repeat the sweep \(m\) times. On \(e_1\) it gives
\( (Q_2Q_1)^m e_1=\cos^{2m-1}\theta\, b_\theta\).
For \(\theta>0\) their common keep space is zero on this block. A single pass has squared amplitude disturbance \(\sin^2\theta\), but attaining a fixed reduction in kept norm requires \(m\asymp\theta^{-2}\) as \(\theta\downarrow0\), where the additive input \(m\sin^2\theta\) reaches order one. The [actual adjacent color-cut positive-edge obstruction](PAPER-II-LITERAL-QUARTER-ADJACENT-FRAME-2026-12-15.md) already supplies near-parallel blocks in a six-carrier Gauss singlet; no claim of low interacting energy for those vectors is implied. This safeguards the distinction between finite ordered attenuation and a uniform hard keep-space cutoff. Extensive sequences pay the full sum of individual debit bounds; increasing volume can exhaust the estimate. No non-Abelian infrared decay, normalized stress inverse moment, hidden-sector exclusion or mass gap follows.

## 4. Theorem-level attribution

- [Gao, Theorem 1](https://arxiv.org/pdf/1410.5688) gives the \(4S\) failure inequality for arbitrary ordered projections. It is not an invention of the Wilson construction.
- [Khabbazi Oskouei–Mancini–Wilde, proof of Lemma 4, Eq. (3.22)](https://arxiv.org/pdf/1804.08144#page=6) writes exactly the algebra behind \(S-\|(I-K)x\|^2\), with \(\|(I-K)x\|\) understood. Their Theorem 2 gives an endpoint-weighted failure bound. The constant-one absolute amplitude form follows directly from that existing identity; normalized conditional fidelity and absolute unnormalized displacement are different, but the identity already implies the latter.
- [Draper–Gupta, §3.3](https://arxiv.org/html/2610.23681v1#S3.SS3) defines site-singlet expectation measurements with replicated degrees of freedom. This supplies context for the local measurement, not a noncommuting sequential same-period signed blank estimate or a statement preserving every low native Wilson level. Conversely our bounds do not give their representation distributions. The separate strict difference is the Wilson input and its propagation to the original signed period, not the projector inequality.
- **Classification:** projector inequality is a direct consequence of established mathematics; the ordered Wilson comparison is a useful application of the project's scoped Wilson estimate, not a standalone originality claim. The primary originality claim, if eventually supportable, must come from the Wilson input and source construction, not this composition lemma.

[Internal verification](verify-paper-i-ordered-cut-sweep-2026-12-18.mjs): 7,948 checks, exactly rational for the finite projection algebra and floating-point for rotations. The fixture does not certify Wilson spectral dynamics. Readiness B and frozen manuscript unchanged.
