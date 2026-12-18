# Exact quartic stress test for the neutral Wilson near-crossing

December 18, 2026 UTC · Track A/C–D1. The [actual quadratic crossing](2026-12-18-wilson-diagonal-E-crossing.md) makes an energy-spacing-only argument untenable. This note derives the exact next **signed original-source matrix** from the true Wilson Hamiltonian, including both eliminated bands and the normalization correction. It also gives a falsification showing that a nonzero quartic coupling would not automatically be harmless. The decisive Wilson matrix element has not yet been evaluated.

## 1. Exact finite-volume coefficients through both eliminations

Use \(T=K-uW\) in the fixed even periodic compact SU(2) physical space, \(K=-\frac12\sum_e\Delta_e\). Scalar action and vacuum shifts can be restored and do not affect positive-frequency matrix elements. Let \(P=P_9\) be the entire bare six-loop cluster, \(Q=1-P\), and \(R=Q(9-K_Q)^{-1}Q\). On \(P\), define
\[
 M=-PWP,\quad B=PWRWP,\quad C=-PWRWRWP,\quad
 D=PWRWRWRWP,\quad N=PWR^2WP.
\]
Let \(0\) and \(o\) denote respectively the zero and all nonzero slope subspaces of \(M\). The restriction \(M_o\) is invertible. Subscripts below are exact blocks, not a cutoff on large Gibbs energies.

For an energy \(z=9+u^2 e\) with \(e\) bounded at fixed box, the first Feshbach Schur map on \(P\) is
\[
 9I+uM+u^2B+u^3C+u^4(D-eN)+O_L(u^5).
\]
This follows by expanding the actual \(Q\)-resolvent \((z-K_Q+uW_Q)^{-1}\); the energy shift gives the negative \(e R^2\) term. Eliminating the nonzero slopes from this bounded matrix uses
\[
 (z-H_{oo}^{\rm F})^{-1}
 =-u^{-1}M_o^{-1}+M_o^{-1}(B_{oo}-e I)M_o^{-1}+O_L(u).
\]
The zero-slope cubic term is \(C_{00}-B_{0o}M_o^{-1}B_{o0}\). Both summands are odd under the center involution, which acts as \(+I\) on the bare zero-slope space, so it vanishes exactly. The resulting equation, after removing \(9I\) and dividing by \(u^2\), is
\[
 (A+u^2 K_4)v=e(I+u^2 N_*)v+O_L(u^3)\|v\|,\qquad A=B_{00},
\]
where
\[
\begin{split}
 N_*&=N_{00}+B_{0o}M_o^{-2}B_{o0},\\
 K_4&=D_{00}-C_{0o}M_o^{-1} B_{o0}-B_{0o}M_o^{-1}C_{o0}
          +B_{0o}M_o^{-1}B_{oo}M_o^{-1}B_{o0}.
\end{split}
\]
In particular, neither the bare four-step path nor merely iterating the three-loop sign diagram is the desired physical coefficient.

## 2. Correct finite-volume frame and the original signed source

Use the [two parallel transports](2026-12-18-wilson-six-loop-center-even.md) as a single isometry \(J(u)\) from the bare zero-slope sector into the full physical space. Each stage has zero compressed connection; hence the composite also satisfies \(J^*J'=0\). The first-order component of \(J\) consists of \(-RW\) into \(Q\) and \(-M_o^{-1} B_{o0}\) into \(o\). They are orthogonal and their squared Gram is \(N_*\). Consequently \(P_0 J=I-\frac12u^2N_*+O_L(u^3)\) in the identified bare space, by differentiating the parallel-frame identity. Normalizing the generalized eigenvalue equation in that frame (or applying its residual to each exact eigenvector and summing over the fixed finite rank) gives the **actual** canonical expansion
\[
 G(u)=9I+u^2 A+u^4 D_*+O_L(u^6),
 \qquad D_*=K_4-\tfrac12(AN_*+N_* A).
\]
Evenness of \(G\) supplies the sixth-order remainder after identifying the fourth coefficient. This is not an arbitrary similarity that could change the differentiated source. [Kato's transport construction](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=122) is the standard analytic input; the two eliminated physical sectors and signs above are retained explicitly.

The original rest source is \(2uG'/\sqrt V\) up to sign in this frame. Its exact commuting subtraction gives
\[
 uG'-2(G-9I)=2u^4 D_*+O_L(u^6).
\]
This determines which finite-regulator matrix must be evaluated between the actual nearly crossing eigenspaces. For eigenvectors of \(A\) with energies \(e_i,e_j\), the normalization term is \(-\tfrac12(e_i+e_j)(N_*)_{ij}\), which need **not** vanish when their difference is small. The continuous quadratic crossing cosine is not an allowed periodic momentum in any finite box. The formula above applies to the actual momenta in each box; a statement at the crossing itself needs an independently controlled symbol or limit for the **quartic** source. Finite-range quadratic locality cannot be assumed for that normalized coefficient without checking connected cancellations.

## 3. Falsification: quartic source order is not enough near an avoided crossing

Set \(t=u^2\). As a comparator only, consider \(G=9I+t[(t b)\sigma_x+(x+t c)\sigma_z]\), with real constants \(b\ne0,c\) and detuning \(x\). Its positive separation is \(2t|v|\) with \(v=(t b,0,x+t c)\). At fixed \(x\), the exact off-diagonal magnitude of \(uG'(u)\) is \(2t^2 |v\times\partial_t v|/|v|=2t^2 |xb|/|v|\) (the part proportional to the Hamiltonian vanishes off diagonal). On the annulus \(x=t y,\ 1\le y\le2\), the original source before its constant volume normalization and the Bohr separation both have order \(t^2\). With a vacuum spectator and fixed original positive period the Gibbs weights stay nonzero and the KMS factor pays exactly one frequency power. The resulting reduced pair cost per detuning is \(\Theta(t^{-4})\); integrating only that comparison annulus of length \(t\) gives \(\Theta(t^{-3})\). This is **not** a Wilson lower bound, a true continuum momentum integral, or a finite-box sample count: the known strong-electric coupling window does not justify a Riemann-sum replacement on a \(t\)-wide arc. It shows why absolute quartic smallness is not a relative source estimate near this resonance.

Next evaluate or bound the mixed \(D_*\) coefficient on the genuine Wilson near-crossing pair, checking the \(K_4\) and \(N_*\) terms jointly. The physical weak-coupling calibration, actual center spectral weight, and complete inverse stress moment remain open. No mass-gap conclusion in either direction.

[Independent exact coefficient fixture](verify-wilson-quartic-signed-source-2026-12-18.mjs) checked 6,000 rational characteristic coefficients in a four-state center-even model that includes both Feshbach eliminations and a nonzero metric correction. The general matrix reduction and the original-source identity are analytic.
