# Exact site orthogonality of the neutral relative-frame current

The [actual-law time divergence](2026-12-01-neutral-bank-vertical-time-divergence.md) initially bounded the coefficient of a fixed frame variation in spatial \(\ell^1\). Independent changes of the spatial site frames in the stationary **joint** law remove this spatial volume loss for deterministic generators. They are common to the whole history, not independent in time.

Write \(J_j(\alpha)=\sum_u \alpha_u\cdot j_{j,u}\) for the real linear functional on imaginary quaternions, with
\[
J_j(\alpha)=\tfrac12\,dM_f(s_j)[D_\alpha \Delta g_j].
\]
Here f is a gauge-invariant real slice probe. Under a spatial site transformation \(R=(R_u)\) applied to the history and to both banks, gauge invariance of the bridge expectation and orthogonality of the action imply
\[
J_j(\alpha;Rg)=J_j(\operatorname{Ad}_{R^{-1}}\alpha;g),\qquad
j_{j,u}(Rg)=\operatorname{Ad}_{R_u}j_{j,u}(g).
\]
The true stationary law is invariant under every such transformation. Each \(j_{j,u}\) has zero mean. For \(u\ne v\) the matrix \(\mathbb E[j_{j,u}\otimes j_{k,v}]\) is zero, even if \(j\ne k\): average over the group only at u, where its adjoint representation has no fixed vector. At the same site the matrix is a scalar times the \(3\times3\) identity, by spatial frame invariance at that site, but it need not be zero at different times.

Consequently at one time
\[
\|J_j(\alpha)\|_2^2
  =\tfrac13\sum_u |\alpha_u|^2\,\mathbb E|j_{j,u}|^2
  \le C\|f(X_j)\|_4^2\sum_u|\alpha_u|^2.
\]
The uniform local coefficient bound follows from the preceding actual-law moment argument applied to one unit generator at one site (only six incident spatial links). No translation invariance of the source f is needed; a differently smeared f simply has its own fourth norm. Thus for any fixed deterministic spatial profile normalized in \(\ell^2\), the prior time-divergence pairing has a volume-independent prefactor when the source fourth norm is bounded. Orthogonality also survives weighting by bounded gauge-invariant scalar events or profiles, by conditioning the group average on such quantities. In particular for lab-frame components \(\alpha_u(g)\) that are themselves gauge-invariant functions one gets the stated upper bound with \(\sum_u\|\alpha_u\|_\infty^2\), without assuming independence.

## Exact Gaussian difference contribution

Set \(B_\alpha(s)=D_\alpha^*\nabla M_f(s)\), using the Euclidean adjoint on all link quaternions. In the stationary Gaussian augmentation
\[
J_j(\alpha)=\tfrac12\,B_\alpha(s_j)\cdot
  \big[\sqrt\beta(X_{j+1}-X_{j-1})+\zeta_j-\zeta_{j-1}\big].
\]
The Gaussian difference is independent of the entire history and of \(\zeta_j+\zeta_{j-1}\), hence of \(s_j\), and has covariance \(2I\). The Gaussian contribution to the mean square is exactly \(\tfrac12\mathbb E\|B_\alpha(s_j)\|^2\), orthogonal to the history contribution. The latter is exactly
\[
\tfrac{\beta}{4}\,\mathbb E[ ( B_\alpha(s_j)\cdot(X_{j+1}-X_{j-1}) )^2].
\]
Both conditional means vanish given \(s_j\) by reversal of the two adjacent steps (or Gaussian centering for the first). The two terms individually inherit site orthogonality. Separating them does not make the history increment independent of its coefficient \(B_\alpha(s_j)\). A bound for fixed linear projections of a history increment does not apply to this coefficient.

The site orthogonality algebra was checked by exact integer enumeration of 4,608 pairs of independent rotations from the orientation-preserving subgroup consisting of four sign flips followed by three cyclic axis permutations, across 32 fixed vector pairs. Off-site cross-matrices were exactly zero and on-site second-moment matrices exactly scalar. The proof uses the full group invariance, not a surrogate measure.

This removes an \(\ell^1\) loss for fixed frame probes, not for the full derivative norm or a gauge-covariant, configuration-adaptive variation. An adaptive field can align with the current itself and remove the cancellations; the norm of the full current still includes the sum of the local second moments. Likewise \(f(X_j)\) normalized to represent a physical stress source may have an unbounded coincident fourth norm. Neither the source normalization nor the temporal correlations are bounded by the site selection rule. Next test: quantify whether the deterministic-probe control extends to the needed adaptive projection using a covariantly transported **neutral pair** of currents, or pivot to a true-law time-transfer bound that is not based on global frame or Hessian control.
