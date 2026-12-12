# The actual four-seam Wilson comparison at finite strength, paid by thermal seam moments

December 12, 2026 UTC · Track A C/D1 · base ea817ac8d12a4de881ec61da5d3a9965af70d804 · research only.

**Result.** The complete original-period Wilson marked-shell amplitude can be compared through a **finite** change on four actual magnetic seams using only true, centered thermal seam moments and separated signed-source norms. No uniform operator smallness of the seam tilt is required. For a bounded-strength translation-invariant *spatial average* of bare plaquette energies, the known native one-face tail pays this finite comparison at \(O(1/\beta)\) for a fixed physical period, guard, and band. With a genuinely unused inner source guard, the source norm along the interpolation is also bounded by a single original-law separated budget. This is a comparison, not an upper bound on the remaining interacting shell or its ambient neutral part.

## 1. Actual seams, normalization, and a signed marked core

Use exactly the [original four-seam geometry](2026-12-11-wilson-four-seam-signed-source.md). All compact links, action factors and Gauss projections apart from the four specified spatial seam weights remain the same. A physical cell has length \(\tau\), original period \(B=4\tau\), and \(C\) is the actual positive unmodified half transfer. For \(0\le\theta\le1\), use a bounded real gauge-invariant seam multiplier \(W\) at all four homologous seams, chosen invariant under spatial translations if a momentum comparison is needed. The actual cell and marked kernel are
\[
 T_\theta=C e^{\theta W}C,\qquad M_\theta=C e^{\theta W}D,\qquad
 Z_\theta=\operatorname{Tr}T_\theta^4.
\]
The literal complete signed source is on the unmodified side and has half-cell body \(D\), exactly as in the earlier construction. Thus \(D\) is unchanged, and spatial operators inside it are not moved through exponentials. The mark need not be self-adjoint: the reflected pair is \(M_\theta,M_\theta^*\). Let
\[
 H_\theta=-\tau^{-1}\log T_\theta,\quad K_\theta=H_\theta+B^{-1}\log Z_\theta,\quad
 Q_\theta(s)=e^{-sK_\theta},\quad
 b_\theta=Z_\theta^{-1/4}M_\theta,\quad
 z_\theta=Q_\theta(L)b_\theta Q_\theta(R),
 \quad L+R=\tau,\ L,R>0 .
\]
The anchor is precisely \(Z_\theta^{-1/2}e^{-LH_\theta}M_\theta e^{-RH_\theta}\); the physical right guard \(R\) is real. Use the genuine positive transfer on its injective physical support, which need not be bounded below. The known initial source normalization, degree, localization, and ordered continuum assumptions are retained and not inferred from the comparison.

Denote the actual one-seam marginal in this four-seam law by \(\pi_\theta\). Define
\[
 v_\theta=W-\pi_\theta(W),\quad m_{\theta,p}=\|v_\theta\|_{L^p(\pi_\theta)},\quad
 S_\theta=\|Z_\theta^{-1/8}e^{\theta W/2}D\|_8 .
\]
Here and below \(\|\cdot\|_p\) without a probability measure means Schatten. For \(f_\delta(x)=f(x/\delta)\) with \(f\) smooth compactly supported or Schwartz, let
\[
 A_\theta=\|\chi(P)^{1/2} f_\delta(\mathscr L_\theta-\omega_0(P))z_\theta\|_2,\qquad
 \mathscr L_\theta=R_{H_\theta}-L_{H_\theta}.
\]
\(0\le\chi\le1\) is a fixed momentum multiplier on the transferred momentum, and \(\omega_0(P)=|P|\) for the positive light front. Without spatial translation invariance, use a fixed scalar \(\omega_0\) and no momentum localization. \(A_\theta^2\) is the original positive oriented readout of the complete signed mark, with a genuine fixed right padding; on any fixed finite positive band an \(R\) bounded in physical units gives the familiar bounded conversion to the forward anchor. Neither heat is replaced by a vacuum or shortened-period ensemble.

## 2. The clock derivative is an average of the *true* centered seam

Put \(U_\theta=e^{\theta W/2} C T_\theta^{-1/2}\) on the dense positive range and extend by the polar decomposition. It is unitary: the bounded \(e^{\theta W/2}C\) is injective and has dense range, as does its adjoint. This never uses \(T_\theta^{-1/2}\) as a bounded operator. Both microscopic multiplication and Hilbert coordinates are accounted for. In particular for any bounded function \(g\),
\[
 \pi_\theta(g(W))=Z_\theta^{-1}\operatorname{Tr}[T_\theta^4 U_\theta^*g(W)U_\theta].
\]
Indeed \(U_\theta T_\theta^{1/2}=e^{\theta W/2} C\), and cyclicity gives exactly one marked multiplier at an original seam in the four-cell trace. Likewise \(Z_\theta'/Z_\theta=4\pi_\theta(W)\). The trace derivative is legitimate in trace ideals since \(C\in S_8\), \(T_\theta\in S_4\), and the four-cell trace is positive and finite at each regulator.

With \(\widetilde v_\theta=U_\theta^*v_\theta U_\theta\) the exact log-clock derivative is
\[
 \dot K_\theta=-\tau^{-1}\int_{\mathbb R}
       e^{it\log T_\theta}\widetilde v_\theta e^{-it\log T_\theta}
       \frac{\pi\,dt}{2\cosh^2(\pi t)}.                         \tag{1}
\]
For a pair of eigenvalues \(\lambda_i,\lambda_j\), the log divided difference after extracting the two square roots is \(\phi(\log(\lambda_i/\lambda_j))\) with \(\phi(x)=x/(2\sinh(x/2))\), continuously one on the diagonal. Its inverse Fourier measure is the positive probability shown in (1), by the Fourier transform of \(\operatorname{sech}^2\). Compare [Bhatia–Parthasarathy on positive-definite hyperbolic multipliers](https://doi.org/10.1112/S0024609399006797), and [Lüscher’s physical positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349).

For a domain justification differentiate \(\log(T_\theta+\eta)\) at \(\eta>0\) by the usual resolvent integral. The same formula holds with \(\log(T_\theta+\eta)\) and with the middle operator sandwiched by \((T_\theta/(T_\theta+\eta))^{1/2}\). The sandwich is a contraction tending strongly to identity, and the regularized imaginary powers converge strongly for each \(t\). Uniformity before integration follows from bounded \(W\) at this fixed page. The polar unitary is strongly continuous in \(\theta\): its norm-continuous regularized form \(e^{\theta W/2}C(T_\theta+\eta)^{-1/2}\) approximates it on every vector with a uniform local tail bound from a continuous spectral cutoff of \(T_\theta\) near zero. The adjoint is then also strongly continuous by unitarity. Integrating first in \(\theta\) and taking \(\eta\downarrow0\) gives the bounded difference of the true logs on their common form domain; the uniform strong derivative follows by continuity of the integrand. Equivalently the common closed form domain follows from \(e^{-|u|\|W\|}T_\theta\le T_{\theta+u}\le e^{|u|\|W\|}T_\theta\) and log monotonicity. The centered scalar shift exactly accounts for \(Z_\theta\). This argument does not insert a common-energy cutoff.

## 3. Charge the finite change to original-period seam moments

For \(p=B/s\ge2\), the [Araki–Lieb–Thirring inequality](https://doi.org/10.1007/BF01045887) with exponent \(p/2\) gives
\[
  \|\widetilde v_\theta Q_\theta(s)\|_p^p
  \le\operatorname{Tr}[|\widetilde v_\theta|^p e^{-BK_\theta}]
  =m_{\theta,p}^p.
\]
The same holds on the other side and after conjugation by any imaginary power of \(T_\theta\), because it commutes with the heat. Complex interpolation between the two placements, using unitarity of all imaginary powers on the true positive support, gives the same bound on \(Q_\theta(s-r)\widetilde v_\theta Q_\theta(r)\) for \(0\le r\le s\) in \(S_p\), also after those rotations. Formula (1) and same-law heat Duhamel therefore imply
\[
 \|\dot Q_\theta(s)\|_{B/s}\le(s/\tau)m_{\theta,B/s}.
\]
The time integral may first be tested against finite-rank trace duals and then extended by the uniform ideal norm, to avoid assuming a norm differentiability of unbounded generators.

For the marked derivative no new interior error appears. Since the normalization has fourth root, \(\dot b_\theta=Z_\theta^{-1/4} C e^{\theta W} v_\theta D\). Factor \(C e^{\theta W/2}=T_\theta^{1/2}U_\theta^*\), apply \(8,8,4\) Schatten Hölder, and charge \(v_\theta\) to its true marginal:
\[
 \|b_\theta\|_4\le S_\theta,\qquad
 \|\dot b_\theta\|_4\le S_\theta m_{\theta,8}.
\]
Because \(\|Q_\theta(s)\|_{B/s}=1\), this gives \(\|\dot z_\theta\|_2\le S_\theta[m_{\theta,8}+(L/\tau)m_{\theta,B/L}+(R/\tau)m_{\theta,B/R}]\).

To change the filter, differentiate its Fourier synthesis. In the unitary Duhamel integrand, charge the one \(\dot K_\theta\) on its own left or right guard. The intervening \(e^{it\mathscr L_\theta}\) factors into a left and a right unitary commuting with the corresponding heat; the shared momentum phase factors out because the compared transfers and their derivatives commute with translations. Equation (1), Schatten Hölder, and the two actual heat budgets thus bound \(\|\dot{\mathscr L}_\theta e^{it\mathscr L_\theta}z_\theta\|_2\) by \(S_\theta(m_{\theta,B/L}+m_{\theta,B/R})/\tau\), uniformly in real \(t\). The scalar derivative from the heat normalization cancels in the commutator, so \(K_\theta\) and \(H_\theta\) give the same clock.

Let \(C_f=\int |t|\,|\widehat f(t)|\,dt\) in the convention \(f(x)=\int e^{itx}\widehat f(t)dt\). Integrate along the actual finite interpolation. Taking \(\|f\|_\infty\le1\), the result is
\[
 \boxed{\displaystyle
 |A_1-A_0|\ \le\
 \int_0^1 S_\theta
   \left[m_{\theta,8}+
       \left(\frac L\tau+\frac{C_f}{\tau\delta}\right)m_{\theta,B/L}+
       \left(\frac R\tau+\frac{C_f}{\tau\delta}\right)m_{\theta,B/R}\right]d\theta .}
                                                               \tag{2}
\]
The same estimate holds for the norm of the difference of the two filtered vectors in the common exact site representation. No bound on any absolute unmarked heat trace, unweighted total variation, conditional source fourth moment, or high-common-energy cutoff is used. Both signed endpoints can be compared by polarization on \(X+Y,X-Y\) after their own marks are carried through the same true geometry; a signed cross measure itself is not substituted for a positive square.

## 4. A regime genuinely paid by native Wilson tails

Assume the original page has the [proved native bare one-face tail](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md): \(E_0 e^{c\beta h_p}\le C_0\), uniform in chosen face, for some fixed \(c>0\) and \(h_p=1-\tfrac12\Re\operatorname{Tr} U_p\). This holds on its qualified compatible native pages; no enlargement to unproved rectangular limits is needed. Take \(W=w\,|\mathcal F|^{-1}\sum_{p\in\mathcal F}h_p\) on a genuine spatial slice, with \(\mathcal F\) invariant under the retained translations and \(w\) real. Write \(\overline h_j\) for this nonnegative average at each of the four seams. Convexity bounds \(E_0e^{c\beta \overline h_j}\) and \(E_0e^{(c\beta/4)\sum_j\overline h_j}\) by \(C_0\), without independence. The exact tilted law has Radon–Nikodym weight \(e^{\theta w\sum_j\overline h_j}/E_0e^{\theta w\sum_j\overline h_j}\). For \(|w|\le c\beta/8\) the weight numerator's second moment is bounded uniformly; Jensen and \(E_0\overline h_j\le(\log C_0)/(c\beta)\) give a uniform lower denominator. By elementary exponential-moment estimates and Hölder on the original tiled law,
\[
 m_{\theta,p}\le C\,|w|\,\min(p/\beta,1)\qquad(p\ge2,\ 0\le\theta\le1).
\]
Centering costs at most two. This is an actual, all-field estimate at the changed seams. It allows the seam's pointwise oscillation to be \(O(1)\) even though its thermal debit is \(O(1/\beta)\) at fixed exponents.

The remaining \(S_\theta\) does not have to be assumed along all changes if there is a **genuine inner blank** of length \(\ell>0\) immediately on the source side of \(D\), with \(\ell<\tau/2\). Write \(D=T_0^{\ell/\tau}D_*\), where the fixed \(D_*\) includes the exact signed core with its remaining padding; \(\ell\) corresponds to actual blank steps in the unmodified half. Take \(p_*=B/\ell\), \(q_*=B/(\tau/2-\ell)\), so \(1/p_*+1/q_*=1/8\). Another Araki–Lieb–Thirring and Hölder application at \(\theta=0\) gives
\[
 S_\theta\ \le\
 (Z_0/Z_\theta)^{1/8}
 \big(E_0e^{p_*\theta W/2}\big)^{1/p_*}
 \|Z_0^{-1/q_*}D_*\|_{q_*}.
\]
The first factor is bounded by the Jensen partition lower bound just proved; the second is bounded by the **original single-seam** average tail when \(|w|p_*/2\le c\beta\). Thus a single original normalized separated Schatten budget at \(q_*>8\) suffices. It is an independent source input, requiring the actual separated higher-copy geometry or a qualified interpolation; it is neither a raw plaquette moment nor a gratuitous claim of uniformity. At fixed \(B,L,R,\delta,\ell\), once this original source budget is bounded, (2) is \(O(|w|/\beta)\). This pays a finite comparison previously only measured by a uniform oscillation norm of the change. In particular this weak averaged modification cannot remove an order-one physical shell signal at fixed physical resolution in the ordered refinement. It does not price an extensive seam deletion, one average with \(|w|\) of order the number of faces times \(\beta\), or an improved reference shell.

## 5. Falsification and next physical requirement

* The short right guard exponent \(B/R\) cannot in general be replaced in the underlying endpoint multiplication estimate by a fixed lower exponent. Take a reversible two-state positive diagonal thermal law with masses \(1-\epsilon,\epsilon\), an \(S_4\)-unit rank-one source \(|0\rangle\langle1|\), and seam projection \(|1\rangle\langle1|\). The right multiplication norm after full anchoring is \((1-\epsilon)^{L/B+1}\epsilon^{R/B}\), whereas the centered \(L^{p_0}\) moment is comparable to \(\epsilon^{1/p_0}\). For \(p_0<B/R\) their ratio diverges. This controls a step of the proof, not a Wilson near-cone countermodel or a sharp final spectral bound. Taking \(B\) large with \(R\) bounded still needs a truly paid high moment or an energy-difference localized alternative.
* The original source norm and the comparison keep the whole shared exterior, all physical modes, and the original period. Classical multiplier estimates cannot create actual four-dimensional decay; the [Wilson rotor control](2026-12-12-wilson-rotor-rescaled-separatrix.md), massless Maxwell, logarithmically soft spectra and hidden state controls remain compatible. A gapped extensive spectator can have a growing full partition; it factors and cancels from the normalized products when the mark and tilt are on the original factor. The counterexample to moving a change **inside** a signed core from the earlier four-seam report still applies.
* Next test a genuinely momentum- and source-conditioned bound for the short right-guard endpoint when increasing the original physical period, or a reference that actually changes the interacting near-null weight with a paid centered seam cost. Do not repeat operator-sup comparisons or infer a stress inverse moment from (2). The original trace inverse-5/2, exact null control, full dense-family threshold and existence remain open.

[Reproducible finite-range fixtures](verify-wilson-four-seam-thermal-debit.mjs) check 45 independent positive-kernel instances of the log, partition, signed mark and filtered amplitude derivatives, 45 genuine polar probabilities, six Fourier normalizations, and three short-guard counterexamples. These are algebra/normalization checks, not simulations or external review.
