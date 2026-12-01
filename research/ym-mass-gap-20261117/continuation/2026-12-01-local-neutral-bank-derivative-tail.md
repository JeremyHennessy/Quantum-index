# A spatial derivative tail for the exact neutral two-bank mark

The [previous localization](2026-12-01-local-bank-only-neutral-marks.md) approximated the exact mark by a local bank function. An \(L^2\) approximation of functions need not imply an approximation of derivatives. Here we prove a volume-free **deterministic-direction derivative** tail directly, without differentiating the chart's certificate indicator.

Let \(s=G_-+G_+\) be the full pair sum. For a real smooth bounded gauge-invariant slice mark f with support S, put \(M(s)=\mathbb E_s f(X)\), \(M=\|f\|_\infty\) when used as a bound, and \(L_f=\|df\|_\infty\). By differentiating the finite bridge integral, its exact derivative at link e is the real quaternion
\[
V_e(s)=\nabla_{s_e}M(s)=\sqrt\beta\,\operatorname{Cov}_s(f,X_e).
\]
In the true law write \(n_e=s_e/|s_e|\); the earlier vacuum/augmentation moments give \(\|X_e-n_e\|_p=O_p(\beta^{-1/2})\) at fixed p. Conditional expectation as contraction implies \(\|X_e-\mathbb E_s X_e\|_p\le 2\|X_e-n_e\|_p\). Thus for any e, conditional Hölder gives \(\|V_e\|_2\le C\|f(X)\|_4\).

## Tail through a frozen-exterior comparison

Choose a patch D around S for which e is outside D, with one-layer shell B and interior distance d as in the previous proof. Condition the exact bridge also on \(X_{D^c}\). With \(m_D=\mathbb E[f\mid s,X_{D^c}]\), the tower property gives \(\operatorname{Cov}_s(f,X_e)=\operatorname{Cov}_s(m_D,X_e)\). Subtract the bank-only reference \(M_D^0(s)\) from \(m_D\) in the covariance; this does not change it. The local proof also gives an \(L^4\) bound
\[
\|m_D-M_D^0\|_4
\le C L_f\sqrt{|B|}(2/3)^d
   +C M (|D\cup B|e^{-c\beta})^{1/4}.
\]
Indeed the interpolated chart mean difference is deterministic on passing exteriors. The discard/failed-check part is bounded by \(2M\) and its conditional discarded probabilities have the same first-moment estimate; its fourth power costs at most a constant times the first power of those probabilities. No regularity of the certificate as a function of s is used.

Now express the desired covariance as
\(\mathbb E[(m_D-M_D^0)(X_e-\mathbb E_s X_e)\mid s]\).
By conditional norm contraction and Hölder, the factor \(\sqrt\beta\) in the exact derivative is paid for by \(\|X_e-\mathbb E_s X_e\|_4\). Therefore
\[
\|V_e\|_2
\le C L_f\sqrt{|B|}(2/3)^d + C M(|D\cup B|e^{-c\beta})^{1/4}.
\]
This is an annealed response tail, not a conditional Lipschitz estimate on every bank background.

## Deterministic direction without volume loss

The bank law is invariant under spatial site gauges common to the two slices. Because f is invariant, \(V_e\) transforms as the quaternion link \(e=(u,v)\), i.e. \(r_u V_e r_v^{-1}\). For any distinct positively oriented edges e and f on the simple spatial torus (side length at least four), some endpoint site belongs to exactly one of the two edges. Multiplying that site by the center element \(-1\) flips just one factor in their gradient cross matrix. Hence \(\mathbb E[V_e\otimes V_f]=0\) off the diagonal. On the diagonal independent endpoint rotations give a scalar multiple of \(I_4\): left quaternion multiplication alone is transitive on the unit sphere, so the covariance quadratic form is radial. The gradient also has zero mean by the same center symmetry. A check averaged all independent center sign assignments of three sites in 72 exact assignments over edge pairs, obtaining zero for every distinct pair and preserving self powers.

For a deterministic real quaternion direction \(u=(u_e)\) supported outside D,
\[
\|dM(s)[u]\|_2^2=\tfrac14\sum_e |u_e|^2\,\|V_e\|_2^2 .
\]
Thus the previous tail controls the derivative against **all** spatially distant fixed directions of unit lattice \(\ell^2\) norm at once in operator-norm sense (supremum after averaging, not inside it). For a fixed source stencil and D of radius \(O(\beta)\) the tail vanishes exponentially in \(\beta\) up to polynomial factors, with a shrinking physical spatial footprint under logarithmic tuning. There is no claim of a uniform bound on \( \mathbb E \sum_e |V_e|^2\), or on an adaptive direction chosen using s. A gauge-covariant adaptive direction can correlate its coefficients with the gradient and defeat the off-diagonal center cancellation.

**Next test.** The derivative of the full mark, not just a truncated mark, responds locally to deterministic bounded-energy fields in this averaged sense. To make it useful for time decay, test a conditional transport that stays within such a fixed-direction class or explicitly controls adapted transverse fluctuations. The present derivative bounds are spatial only, with no estimate on the bank trajectory law, stress normalization or physical mass gap.
