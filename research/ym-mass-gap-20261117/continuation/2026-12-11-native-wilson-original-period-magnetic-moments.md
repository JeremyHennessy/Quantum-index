# A same-period moment bound for the original oriented Wilson magnetic response

December 11, 2026 UTC · Track A C/D1 · base 2b669d5ba3b47990f1c752c0f0f2f7dd0d2501c9.

**Result.** The exact Wilson magnetic-clock derivative can be priced for the **original one-sided thermal source**, without deleting hot states, changing the period, imposing exterior independence or requiring the raw source supremum. The new bound uses moments of the actual magnetic perturbation under the original site law and moments of the complete signed slab mark after conditioning on its actual endpoints. An explicit gain on rare fields holds for the interior clock pieces, with a separate endpoint term. The physically normalized source moment and the small integrated magnetic-response estimate still have to be proved. There is no mass-gap claim.

## 1. Keep the actual oriented thermal vector

At a fixed regulator let T be the genuine positive, injective Wilson transfer on its physical support, with positive path kernels in the assessment's site realization and gauge projection. Let h be the physical clock interval in steps, d the length of a genuine marked body, and N the original integer period. Assume N≥4 max(d,h). Put \(Z=\operatorname{Tr}T^N\), let \(\mu_N\) be its one-site law, and let \(\nu_{N,d}\) be its actual two-endpoint marginal:
\[
  \nu_{N,d}(dx,dy)=Z^{-1}T^d(x,y)T^{N-d}(y,x)\,dx\,dy.
\]
All expectations use the same unmodified period. Keep every mark within the body and its actual positive gluing (including a kinetic half-layer if required). If \(G(x,y)=\mathbb E_N[\text{signed body mark}\mid x,y]\), the genuine marked kernel is \(P=T^dG\), by which we mean pointwise kernel multiplication, not operator composition. Its positive-frequency oriented vector is
\[
 z=T^{N/2-d}P/\sqrt Z.
\]
In the current native setup d=h. This is the actual [one-sided vector of the physical-shell comparison](2026-12-11-wilson-relative-clock-intertwining.md#1-a-relative-clock-whose-denominator-contains-the-real-high-common-energy-cost), not a symmetric warm replacement. Bounds are proved at each interpolated transfer whose body has this actual positive-kernel readout. No source matching between transfers, or between site and midpoint realizations, is inferred just from equality of their spectra.

For the derivative of [the exact site magnetic congruence](2026-12-11-native-wilson-magnetic-clock-derivative.md), use \(T_\theta=e^{\theta V/2}T_0e^{\theta V/2}\) and a real bounded gauge-invariant slice multiplier \(V\). Suppress \(\theta\) and write \(Q=(X-Y)/(X+Y)\), with \(X=L_{T^h}\), \(Y=R_{T^h}\). In a T-eigenbasis let \(w_{ij}=h(\log \tau_i-\log \tau_j)\). The filter \(F_t\) acts entrywise by \(f_t(w)=e^{tw}/(1+e^w)\), and the derivative is
\[
 Q'=2\sum_{j=0}^h{}' F_{j/h}[V,\,\cdot\,]F_{1-j/h}.
\]
Prime puts half weight at both endpoints. This is the clock derivative on a given vector, not the derivative of the vector or of its normalizing physical body.

## 2. Filter lemma and actual physical time allocations

For \(2\le q\le4\) set \(k_q=2^{1-2/q}\). A left-minus-right half-plane mask \(1_{\ell_i-r_j>b}\) (weak inequality likewise) is a rectangular corner of a single ordered triangular matrix after merging two ordered lists; ties can realize either convention by using separate copies. The \(S_2\) norm is at most one. If \(Y\) is the upper triangle of \(A\), then on the upper triangle \((Y^*Y)_{ij}=(Y^*A)_{ij}\), including or excluding the diagonal in \(Y\) according to the same convention. Hermiticity and ordinary Schatten Hölder imply
\[
 \|Y\|_4^4=\|Y^*Y\|_2^2\le2\|Y^*A\|_2^2\le 2\|Y\|_4^2\|A\|_4^2 .
\]
Compression of the doubled rectangular representation preserves the bound. Complex Schatten interpolation gives \(k_q\) for either half-plane; multiplying two masks gives \(k_q^2\) for a bounded interval. A real nonnegative unimodal function with interval superlevel sets therefore has multiplier norm at most \(k_q^2\) times its sup. A monotone function taking values in \([0,1]\) costs at most \(k_q\). These facts follow from layer cake and are classical triangular projection and interpolation, not a priority claim; see [Kwapień–Pełczyński, Studia Math. 34 (1970), 43–67](https://www.impan.pl/en/publishing-house/journals-and-series/studia-mathematica/all/34/1/97410/the-main-triangle-projection-in-matrix-spaces-and-its-applications). The estimates are uniform under increasing finite spectral compressions and define the same entrywise multiplier on the full ideals by density. In particular \(F_1\) costs at most \(k_q\); \(F_t\) costs at most \(2 m_t\) on \(S_4\), where \(m_t=\sup_w f_t(w)\le1\) (including endpoints, where \(\sqrt2\) also works).

Let \(c\) be any real constant, \(W=V-cI\), and write
\[
  D_p=\|W\|_{L^p(\mu_N)},\qquad M_q=\|G\|_{L^q(\nu_{N,d})}.
\]
Use the single-site and genuine body estimates of the [original-period endpoint ideal bound](manuscript-partial-color/ENDPOINT-LP-SIGNED-PERIOD-PRIORITY-2026-12-11.md), with [Araki's trace-power inequality](https://doi.org/10.1007/BF01045887). N≥4d pays the upper neighboring even guard \(4d\le N\) for every \(q\in[2,4]\). The estimate uses the conditional **signed** \(G\), not an absolute value substituted into P.

For the **left** action use the exact factorization
\[
 \sqrt Z\,WF_tz=(WT^{N/4})\,F_t(T^{N/4-d}P).
\]
Its two \(S_4\) factors cost \(Z^{1/4}D_4\) and \(2m_t Z^{1/4}M_4\). No split of the physical source is made.

For the **right** action use a different split, depending on the actual clock piece:
\[
 g_t=h(1-t),\quad a_t=N/2-d-g_t\ge0,\quad
 p_t=N/g_t,\quad q_t=N/(N/2-g_t),\qquad
 \sqrt Z\, (F_tz)W=F_1(T^{a_t}P)(T^{g_t}W).
\]
This identity follows entry by entry since \(f_t(w)\exp(g_tw/h)=f_1(w)\). It spends genuine left blank time and permits real positive powers only inside trace ideal bounds, not fictitious fractional position kernels. Here \(1/p_t+1/q_t=1/2\), \(2\le q_t\le4\); at \(t=1\) use \(p_t=\infty\), \(q_t=2\). The two factors cost \(k_{q_t}Z^{1/q_t}M_{q_t}\) and \(Z^{1/p_t}D_{p_t}\). Thus
\[
 \boxed{\displaystyle
 \|[V,F_t z]\|_2\le 2m_t D_4 M_4+k_{q_t}D_{p_t}M_{q_t}. }\tag{1}
\]
The **same** constant c is subtracted on the two sides. The original \(Z\) cancels separately for each clock piece. No inverse heat or inverse-\(T\) power, relative lower bound on common energies, dimensions, or independence of exterior fields occurs. Put (1) directly into the sharp relative row bound or the triangle bound from the exact derivative. A raw commutator on the unfiltered source does not suffice, because the filters can regenerate a nonzero filtered commutator even if the raw one vanishes.

For the **exact oriented source restricted to a fixed interval** \(I\) of w, the same algebra also lets the right split use \(g=N/4\) at every t. There is still \(a=N/4-d\ge0\); the right filter is now \(1_I(w)f_{t+N/(4h)}(w)\). It remains unimodal on I (the logarithm has nonpositive second derivative); its \(S_4\) bound is at most \(2e^{N\sup_{w\in I}w_+/(4h)}\). The left bound still costs at most \(2D_4M_4\). This separate frequency-restricted result pays **both** sides by fourth moments, with a real period-dependent exponential factor. It cannot be inserted uniformly as the period increases, cannot replace the full oriented bound, and does not give freely bounded sharp joint momentum masks.

## 3. Rare fields in the actual averaged law

At a fixed assessed transfer the derivative identity is linear in V. For a localized contribution \(W_E\) supported on a genuine gauge-invariant slice event E, put \(D=\|W_E\|_\infty\), \(\pi=\mu_N(E)\in(0,1)\) and \(L=\log(1/\pi)\). Do not condition the ambient ensemble onto the complement. Its true norms obey \(D_p\le D\pi^{1/p}\), and \(M_{q_t}\le M_4\) because the source endpoint law is a probability measure. At \(t=1-j/h\) the right cost is at most \(\sqrt2 D M_4 e^{-Lj/N}\), while the left cost is at most \(2D M_4\pi^{1/4}\). Each outer HS filter has norm at most one. The derivative controlled by \(W_E\) therefore satisfies
\[
 \boxed{\displaystyle
 \|Q'[W_E]z\|_2
 \le D M_4\left[4h\,\pi^{1/4}
       +2\sqrt2\left(\tfrac12+\min\{h,N/L\}\right)\right]. }\tag{2}
\]
Indeed the primed geometric sum is bounded both by h and by \(1/2+\int_0^\infty e^{-Lx/N}dx\). Its endpoint term is explicit. In the finite original physical-period regime \(N/h\) fixed, (2) is \(o(hDM_4)\) as rarity tends to zero and h grows: a genuine relative suppression of the otherwise linear-in-h debit, including the averaged exterior. It is not necessarily a small **absolute or physically normalized** estimate. The size of \(D M_4\) and the endpoint term matter jointly; at fixed N/h, polynomially rare events alone buy at best the logarithmic factor from this bound, not a physical power. Tiny absolute event probability without the signed source moment has not paid relative error. The preceding bandlimited fourth-moment variant instead buys the \(\pi^{1/4}\) cost for both terms, with its explicitly different period dependence. Neither statement equates conditioning away a collective component with controlling it.

## 4. Adversarial controls and exact remaining need

- **Hot extensive degrees:** In an independent genuine thermal tensor spectator the same original-period norms are unchanged for an active mark (the conditional mean ignores the spectator endpoints). Any attempt to balance the same formula with a shorter and longer period pays a different trace ratio: for a gapped two-level spectator with eigenvalues \(1,r\), \(0<r<1\), \((1+r^{N-2h})(1+r^{N+2h})/(1+r^N)^2>1\) by strict convexity, exponentially costly for many independent spectators. No such ratio is in (1).
- **Gapless transverse Maxwell:** A nonzero transverse Fourier polarization of free Maxwell is a harmonic oscillator of frequency \(\omega\to0\). In its original physical period B set \(r=e^{-B\omega}\); express its magnetic coordinate in units of its actual thermal standard deviation. The centered square \(M=(b+b^\dagger)^2/[(1+r)/(1-r)]-1\) then has moments of a centered square of a unit Gaussian at all finite orders. A reflection-midpoint body insertion of M has \(M_4\) bounded by conditional Jensen; a bounded clip of a centered square for V has uniformly bounded site moments. Yet the genuine oriented positive \(n\longrightarrow n+2\) branch of the untruncated source has total weight \(2e^{-2\omega ad}/(1+r)^2\longrightarrow1/2\): under the normalized geometric law, \(\mathbb E[(n+1)(n+2)]=2/(1-r)^2\), and the d-step midpoint supplies the indicated heat anchor (here a is the step size and b is the annihilation operator). The body mark extends by the \(L^4\) closure, so bounded moment budgets are entirely compatible with soft thermal spectral weight. This is a particular Maxwell source mode, not a physical identification of the full interacting stress.
- **No unfiltered shortcut:** A strictly positive two-state heat with unequal eigenvalues suffices. In its eigenbasis take \(z=uu^*\), \(u=(\sqrt3/2,1/2)\), and \(V=vv^*\), \(v=(-1/2,\sqrt3/2)\). Rotate to the V-eigenbasis and choose the sign of its second vector so the heat kernel is strictly positive. Then \([V,z]=0\) but \(F_{1/2}\) attenuates the off-diagonal and not the diagonal by the same factor, so \([V,F_{1/2}z]\ne0\). At any fixed such regulator, this z can be produced by a signed finite body kernel using the inverse finite-dimensional blank factor and dividing pointwise by the positive body heat. This is a finite control, not a uniform inverse assumption in (1).
- **Other required controls:** No estimate of the unchanged two-source exterior-mean covariance, collective coherent curvature, neutral low-frequency channels, or hidden states follows. The bounds are compatible with a logarithmically improved gapless source, do not undo perimeter attenuation, and are blind to the magnetic sign cancellations that can improve or hinder the true signed \(G\). The norm of a signed sum of actual magnetic changes must be assessed before taking fieldwise absolute values if cancellations are needed. The physical normalization belongs inside \(G\), not in a later harmless prefactor.

**Decision.** For a genuine relative magnetic path this removes a normalization obstacle for the fully oriented source: the right endpoint has a finite-cost assigned family of actual thermal moments except at one explicitly isolated clock endpoint. Formula (2) gives a source-weighted way to charge selected exceptional fields without replacing the whole kernel by unmarked averages. Next prove or falsify a physically sized \(M_4\) and small regular/envelope error for the actual complete normalized stress body, and bound the remaining worst clock endpoint using its real source support (not a larger period by fiat). Joint matching, original native shell decay, the inverse-5/2 moment, separate null exclusion and the common dense threshold remain open. No change to manuscript scope or scientific priority.

**Verification.** [Fixture](verify-native-wilson-original-period-magnetic-moments.mjs): 2,160 triangular masks, 14,400 ideal/filter checks, 2,520 original-period moment checks on 112 finite cyclic Wilson rotor fixtures with a nonconstant magnetic multiplier, 1,008 exact algebraic time-allocation checks at numerical tolerance, 112 capped controls, 486 rare sums, 100 hot spectator controls, nine independent Maxwell thermal sums and one filter-regeneration control. The analytic argument, not the numerical fixture, supplies the uniform inequalities. No separate referee.
