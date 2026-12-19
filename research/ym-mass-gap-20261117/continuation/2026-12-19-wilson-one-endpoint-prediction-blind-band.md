# The original Wilson bandpass loses an extra clock power when only one endpoint is retained

December 19 UTC · Track A C/D1. The actual source-weighted bridge energy can be concentrated where each endpoint by itself predicts almost nothing. We prove a period-uniform upper bound on that one-endpoint prediction, with two extra powers below period resolution, and exhibit why this cannot pay the missing full source moment. This is for the **original signed two-step Wilson mark**, not an assumed one-slice multiplication surrogate.

## Actual two-endpoint law and native bandpass

Use the exact construction in the [same-period bandpass result](2026-12-19-wilson-bandpass-bridge-forward-moment.md): \(N=2L\), \(d=L-2\), and \(C=C_k\) from the unchanged \(J\) and its eight reflected placements. Set \(D=T^L\), \(Z=\operatorname{Tr}D^2\), \(Q(dx\,dy)=D(x,y)^2dx\,dy/Z\). All kernels are real in the original Wilson representation; \(C\) is antisymmetric and Hilbert–Schmidt. The strictly positive original kernel \(D\) makes \(S(x,y)=C(x,y)/D(x,y)\) well-defined, with
\[
 \|S\|_Q^2=\|C\|_{\mathrm{HS}}^2/Z,\qquad
 Q_X(dx)=D^2(x,x)\,dx/Z.
\]
The proof also applies to a spectral pair restriction \(C_B\) of the same numerator, keeping both orientations whenever \(0<h(E_b-E_a)\in B\). This is a projection for the estimate, not a changed observable advertised as the output. Its Hilbert–Schmidt norm and score are well-defined even if a restricted score is only square-integrable. In the result below \(C\) can be either the full numerator or such a restriction.

Let \(q(x)={\bf E}_Q[S(X,Y)\mid X=x]\). The other endpoint predicts \(-q(y)\); both have zero total mean. No pointwise estimate dividing by \(D\) will be used. In a real transfer eigenbasis with \(T\) eigenvalues \(r_a=e^{-hE_a}\) put \(t_a=r_a^L\). For any bounded real test \(F\) on the slice (multiplication), by the true endpoint law,
\[
 \langle q,F\rangle_{Q_X}=Z^{-1}\sum_{a<b}C_{ab}(t_b-t_a)F_{ab},
 \quad
 \|F\|_{Q_X}^2=
 Z^{-1}\Big[\sum_{a<b}(t_a^2+t_b^2)|F_{ab}|^2+
                 \sum_a t_a^2 |F_{aa}|^2\Big].
\]
The first formula is the trace diagonal pairing of \(C D\) with \(F\); choosing the opposite sign convention for \(C\) changes only its sign. It uses both orientations and every common thermal energy. The products are integrable by Hilbert–Schmidt Cauchy–Schwarz; one can first truncate in spectral indices and pass in the pairing with bounded \(F\). Bounded tests are dense in the endpoint \(L^2\) space. One weighted Cauchy–Schwarz therefore gives
\[
 2\|q\|_{Q_X}^2\le
 \frac{2}{Z}\sum_{a<b}|C_{ab}|^2
                 \frac{(t_a-t_b)^2}{t_a^2+t_b^2}.
\]
The complete two-endpoint norm is \(2\sum_{a<b}|C_{ab}|^2/Z\). Grouping by transition frequency, the added multiplier is
\[
 \frac{(1-e^{-Lh\omega})^2}{1+e^{-2Lh\omega}}
 =1-\operatorname{sech}(Lh\omega)
 \le \min\{1,(Lh\omega)^2\}.
\]
This bound is independent of volume, coupling, operator norm of the normalized source, and common energy. It holds in the actual finite-period conditional law, not in a fictitious endpoint product. For a below-resolution restriction \(0<h\omega\le\eta\) the two one-endpoint squared predictions together are bounded by \((L\eta)^2\) times the full same-band bridge energy. Equivalently at least \(1-\tfrac12(L\eta)^2\) of its energy remains after subtracting the prediction from either single endpoint. The extra small factor applies **only to the predictions**, not the complete bridge and not its inverse-fifth integral.

## Why adding the two tiny predictions cannot recover the lost signal

For a fixed finite box let \(K\) be the actual reversible endpoint Markov operator \(KF(x)={\bf E}_Q[F(Y)\mid X=x]\), distinct from Wilson transfer energies. For the gradient \(F(X)-F(Y)\) the squared norm is \(2\langle F,(I-K)F\rangle_{Q_X}\), whereas its pairing with \(S\) is \(2\langle q,F\rangle_{Q_X}\). Thus the squared projection of \(S\) onto the closed gradient space is the variational quantity
\[
  2\sup_{F:\ \langle F,(I-K)F\rangle>0}
          \frac{|\langle q,F\rangle|^2}{\langle F,(I-K)F\rangle}.
\]
There is no uniform lower bound on this denominator from the marginal estimate. This is not a reason to identify \(K\)'s inverse with a physical Hamiltonian inverse or to equate a small marginal with a small gradient.

Sharp two-state falsifier: choose positive transfer with eigenvalues \(1,r\) (\(0<r<1\)) and normalized Hadamard eigenvectors. Use a real symmetric mark off-diagonal in that basis, or a small analytic symmetric marked deformation around the strictly positive kernel. For its exactly filtered \(C_B\) on that nonzero line, \(t=r^L\). The two endpoint weights in either row are proportional to \((1+t)^2,(1-t)^2\), and the score is zero on the diagonal and opposite off it. It is entirely a gradient (every antisymmetric two-state score is). Yet
\[
 \frac{2\|q\|^2}{\|S\|^2}
     =\frac{(1-t)^2}{1+t^2},\qquad
 1-\lambda_{\rm odd}(K)=\frac{(1-t)^2}{1+t^2}.
\]
Thus the one-endpoint upper estimate is attained, and can be arbitrarily small relative to the full variance. The variational denominator cancels the apparent gain exactly. This is an abstract transfer comparator, not a claim of Wilson light states or a lower bound for actual Yang–Mills. At fixed Wilson regulator the [cold limit](2026-12-19-wilson-bridge-endpoint-gradient-obstruction.md) retains the full response in a difference of endpoint functions, which is consistent with taking the clock factor to one for a fixed positive line before refinement.

The extra suppression in the marginal changes no Maxwell or logarithmically improved soft-shell obstruction when applied to the original full bridge; it has not paid the neutral transmission of those modes. The Hilbert–Schmidt calculation does not amplify rare endpoint ratios, and does not discard physically normalized weight. It also does not bound source-specific rare configurations relative to the full signal; averaging would need a separate estimate. Hidden states absent from the source remain absent and there is no common threshold inference.

**Decision:** do not replace the true doubly retained bridge by its separate one-endpoint predictions. The next useful test must control the full interacting joint bridge signal by an actual Wilson source estimate, or pay the source-weighted inverse endpoint Dirichlet debit **and** the residual independently. Neither a small marginal nor a small circulation suffices.

[Exact fixture](verify-wilson-one-endpoint-prediction-blind-band-2026-12-19.mjs): 18,360 rational assertions independently compare the kernel-coordinate and eigenbasis pairings, the weighted inequality, gradient variational bound and exact two-state saturation. This verifies algebra and the obstruction, not physical infrared decay.
