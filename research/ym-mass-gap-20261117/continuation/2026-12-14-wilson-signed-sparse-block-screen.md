# Signed Wilson cells: annealed sparse-block screening in the actual hot law

December 14, 2026 UTC · Track A C/D1, A2 · exact base ea7afc1e17a6e3bfe422db604f5c86044a207f3e. Original-period compact SU(2) Wilson Hamiltonian, true Gauss projection, bounded fixed \(z=Bg\), cubic tori in the usual \(4\mid L\) family. Time continuum and then hot limit at each torus, followed by spatial estimates uniform in the torus. The source is the original **literal** electric-minus-magnetic \(BH\) cell at equal time. Not the calibrated four-dimensional physical trace, a bound on ambient clustering, or a spectral threshold.

**Advance.** The earlier coherent worst-exterior inverse-square witness does not persist in the **conditional fluctuations of the native signed cells**, averaged over the sampled exterior. For a dilute collection of whole-cell holes, we prove a joint relative generating-function comparison to independent genuine Dirichlet cells, not just a one-link TV estimate. It retains the complete signed cell and the singular Gaussian Gauss constraint. For any two cells, their conditional connected covariance has exponentially small \(L^1\) in the lattice collar radius, even after bounded-moment exterior reweighting. Covariance of the **two exterior-dependent means** remains a separate unpaid term.

## 1. The unchanged law, hole geometry, and source

For the ordered limit use [the actual hot Gauss law and clock](2026-12-14-wilson-hot-gauss-dynamics.md). With \(D_U v|_{xy}=v_x-\operatorname{Ad}U_{xy}\,v_y\), \(L_U=D_U^*D_U\), \(G=L_U^{-1}\), and \(P_U=I-D_U G D_U^*\), it has
\[
 \nu_z(dU)=Z_z^{-1}e^{-zW(U)}(\det L_U)^{-1/2}\,dU,\qquad
       p\mid U\sim N(0,P_U/2)
\]
on the full edge space, supported on the actual horizontal fiber \(D_U^*p=0\). Almost sure invertibility uses two noncommuting local axes, not an assumed spectral gap. The two neutral terms at a site \(x_i\) are exactly
\[
 S_i=T_i-M_i,\qquad
 T_i=\tfrac12\sum_{e\ni x_i}|p_e|^2,\qquad
 M_i=\tfrac z4\sum_{q\ni x_i}W_q(U),\quad
 W_q=1-\tfrac12\operatorname{tr}U_q.
 \tag{1}
\]
These are the endpoint/corner coefficients of the [native moving source](2026-12-14-wilson-hot-kinetic-annulus.md) with test \(f=\mathbf1_{x_i}\). Let \(E_i\) be its six momentum edges and \(A_i\) the link support of every touching source face (thus including \(E_i\)). Write \(S_i^{\rm end}\) for the endpoint set of this link block, not for the signed mark. Each hole has bounded support independent of the regulator; all its links, not just a chosen mark link, may be varied simultaneously.

Take disjoint principal spatial domains \(D_i\) containing collars of thickness \(h\) in the side-two cube tiling, containing all plaquettes meeting \(A_i\). Keep a gap between domains so every other hole is outside \(D_i\). We consider \(h\) above a fixed numerical constant and arrangements that fit the torus. Let \(\mathcal E=\sigma(U_e:e\notin\bigcup_i A_i)\). The collar links are **sampled from the actual measure**, not filled with an independent ensemble or optimized by a worst case. In \(D_i\) fix the retained links and prescribe \(a_i=U|_{A_i}\). Define \(Q_i(da_i|\mathcal E)\) with weight
\[
 \exp\big[-z\sum_{q:\,q\cap A_i\ne\varnothing}W_q\big]\,
    (\det L^{D_i}_{U})^{-1/2}
\]
against the full product Haar of the hole. \(L^{D_i}_U\) is the principal matrix (original diagonal degree, not reflecting boundary). This is an explicit local comparator; it does not replace the exterior marginal.

## 2. Whole-hole relative comparison, uniformly over other holes

Apply the [actual polynomial holonomy block debit](2026-12-14-wilson-retained-link-odds.md#1-a-genuinely-polynomial-non-abelian-block-debit). For prescribed distinct cubes the event that all their two-axis coercivity constants are below thresholds \(s_i\) has probability at most \(\prod_i C_{z_*}s_i\), with the actual magnetic tilt and the radial tail charged. We use it **once for a single sampled exterior**. In each collar discard from the good-cube designation the bounded number of cubes touched by the moving whole hole, and choose a fixed small pool of at least four untouched cubes at bounded distance from its endpoints. For the largest coercivity in this pool, \(\lambda_i^*\), we have \(E(1+(\lambda_i^*)^{-1})^2\le C\). Neither the pool events nor different collars are assumed independent.

Here the old single-link proof extends to a whole compact block for a concrete reason. Compare two choices \(a_i,b_i\) by interpolating their **entire positive forms** linearly, keeping the exterior common (the other holes or any exterior past the collar may be arbitrary). Every interpolation retains the unaffected coercive cube almost surely, hence is positive definite, and dominates at least half of one of the transported edge-energy forms along any fixed short path to that cube. Thus
\(\|G_{S_i^{\rm end} S_i^{\rm end}}\|\le C(1+(\lambda_i^*)^{-1})\) uniformly over all replacements and all interpolation parameters. Only a bounded number of root paths between specified endpoints and the pool is needed. The derivative of the interpolated matrix is supported on the bounded endpoint block and has bounded norm. The original local magnetic term is identical in the full and Dirichlet odds; **all** affected plaquettes are retained here.

Use the [relative Combes–Thomas estimate on the actual good cubes](2026-12-14-wilson-two-axis-screen.md) with no good designation outside \(D_i\) and all changed cubes treated as bad. The cross Green bound, in the two diagonal Green norms, is at most
\(\rho_i=\min(1,2e^{-\eta d_i})\) between the endpoint set and the exterior of \(D_i\), where \(d_i\) counts good-good passages before the first exit. This holds for the actual \(L_U\) and each interpolated form. The unchanged good cube quadratic debit and link cross norm at most one are the proof's requirements; a convex combination of orthogonal link matrices does not spoil them. A self-avoiding path of coarse length \(m\ge h\) that pays less than half its length needs at least \(m/4\) bad sites minus the fixed number of forced sites. For \(h\) large this requires \(m/8\) actual bad cubes. The weighted event bound, summed over \(6\cdot5^{m-1}\) paths and at most \(2^{m+1}\) choices along each path, gives \(\Pr(d_i<h/2)\le C e^{-c h}\) for sufficiently small fixed good-cube threshold. Therefore \(E\rho_i^k\le C_k e^{-c_kh}\) for each fixed \(k>0\). The event and its error bounds depend only on \(\mathcal E\). In particular they do not deteriorate after changing every other hole.

The full-minus-Dirichlet endpoint Green block is a positive Schur correction bounded in form order by \(\rho_i^2 G_{S_i^{\rm end}S_i^{\rm end}}\). Differentiate the determinant along the block interpolation and integrate. The oscillation of the difference of log weights is at most
\[
  \epsilon_i(\mathcal E)=C(1+(\lambda_i^*)^{-1})\rho_i^2,
  \qquad E\epsilon_i\le C e^{-ch}.
 \tag{2}
\]
The last estimate is Cauchy–Schwarz, not a claim about a deterministic typical-field cutoff. Comparing **normalized** full conditionals to \(Q_i\) bounds their relative density between \(e^{-\epsilon_i}\) and \(e^{\epsilon_i}\), by the range of the ratio of weights. It holds uniformly when all other hole coordinates are fixed. Conditional on any smaller list of holes, integrating the other coordinates preserves the same measure inequalities. Applying the chain rule for conditional densities now gives
\[
  e^{-\sum_i\epsilon_i}\le
   \frac{d\operatorname{Law}(U|_{\cup A_i}\mid\mathcal E)}
        {d\bigotimes_i Q_i(\,\cdot\mid\mathcal E)}
   \le e^{\sum_i\epsilon_i} .
 \tag{3}
\]
For any subset of the holes the same formula uses **only the costs in that subset**, not a penalty for conditioning every remaining hole. This is a joint relative bound and does not multiply averaged one-cell estimates as if their errors were independent.

## 3. Preserve native electric constraints, including their singularities

Let \(D_{U,D_i}\) be the covariant differential restricted to vertex fields supported in \(D_i\) and extended by zero. Its range is taken in the full edge space, including boundary edges. The reference Gaussian in the cell is the restriction to \(E_i\) of the covariance \(P_i^D/2\), where
\[
 P_i^D=I-D_{U,D_i}(L_U^{D_i})^{-1} D_{U,D_i}^* .
\]
This is an actual orthogonal projection and its local block depends only on the retained neighborhood and \(a_i\). A local gauge divergence can make the block singular; no whitening of the momentum law, inverse of its covariance, or unconstrained independent electric variables are used. Give the reference product its \(i\)th momentum block with this covariance conditional on the corresponding \(Q_i\) sample. Let \(\widetilde P=\bigoplus_i(P_i^D)_{E_iE_i}\), and let \(P\) denote the original restricted joint block of \(P_U\).

Multiply the positive Schur correction from §2 by the actual covariant \(D_U\) on the momentum endpoints. The matrix \(D_UGD_U^*=I-P_U\) is a projector, so its principal blocks are contractions. This eliminates all endpoint inverse moment losses in the **electric** comparison:
\[
 0\le \widetilde P_{ii}-P_{ii}\le \rho_i^2 I,\qquad
 \|P_{ij}\|_{\rm op}\le\min(\rho_i,\rho_j)\quad(i\ne j).
 \tag{4}
\]
The second bound is the relative estimate for a cross block applied to the two covariant divergences of edge test vectors; each of their Green squared norms is bounded by its input squared norm by the same projector. For the first inequality the principal domain projection removes fewer constraints so its difference is positive, not an ad hoc clipping of the electric terms. \(P,\widetilde P\) are both contractions. By the triangle inequality for the trace norm of bounded-size blocks, \(\|P-\widetilde P\|_1\le C m\sum_i\rho_i\) for \(m\) holes.

For \(|t_i|\le 1/2\) let \(A=\operatorname{diag}(t_i I_{E_i}/2)\). At fixed \(U\), the true moment of \(\exp(\sum_i t_i S_i)\) is
\(\det(I-PA)^{-1/2}\exp(-\sum_i t_i M_i)\).
This is the ordinary Gaussian quadratic-form integral, valid at singular \(P/2\) by representing the Gaussian through its square root (compare [Lancaster's trace cumulants](https://doi.org/10.1111/j.2517-6161.1954.tb00167.x)). The actual source sign and magnetic multiplier remain unchanged. Interpolate \(P\) and \(\widetilde P\); the inverse of \(I-P_s A\) has norm at most \(4/3\) by \(\|A\|\le1/4\), even for mixed positive/negative \(t_i\). The log determinant is real along the interval, by the equivalent symmetric quadratic-form determinant. Its derivative in trace norm bounds the log-ratio of moments at fixed U by \(C m\sum_i\rho_i\). All factors are positive for real \(t_i\), so integrate using (3); if \(\mathbb E_{\rm prod}\) is the local independent Dirichlet reference with all the marks (1), we obtain
\[
 \left|\log \frac{ E\left[e^{\sum_i t_i S_i}\mid\mathcal E\right]}
                   {\mathbb E_{\rm prod}\left[e^{\sum_i t_i S_i}\mid\mathcal E\right]}\right|
     \le \sum_i\epsilon_i+C m\sum_i\rho_i .
 \tag{5}
\]
In particular the \(L^1\) error on the relative logarithm is \(O(m^2e^{-ch})\), uniform over the whole real tilt box and with no exterior clipping. For polynomially many well-separated cells, \(h\) a large multiple of \(\log L\) pays the whole logarithm. There is no claim on complex tilts, shrinking physical time, or unbounded wavefunction-renormalization factors.

## 4. An original signed covariance inside this conditional statement

Let \(m_i(U)=E(S_i\mid U)\); the covariance of the electric quadratics at fixed U is \( \frac12\operatorname{Tr}(C_i P_{ij} C_j P_{ji})\), where \(C_i=\frac12 I_{E_i}\). Magnetic factors are position-measurable there. The covariance bound (4) therefore pays this piece by \(C\rho_i^2\). The conditional means differ from the local Dirichlet mean \(\widetilde m_i\) by at most \(C\rho_i^2\): the two local covariance traces differ by the same projector bound, and their magnetic terms are exactly identical. Both means have uniformly bounded absolute value by (1) and projector contraction. Apply (3) to only the pair's marginal and compare their product moment and their two means: the covariance of \(\widetilde m_i,\widetilde m_j\) in the local product reference is zero, and the total variation debit is at most \(C\min(1,\epsilon_i+\epsilon_j)\). This proves the pointwise conditional and averaged bounds
\[
 \begin{aligned}
 |\operatorname{Cov}(S_i,S_j\mid\mathcal E)|
 &\le C\big[\rho_i^2+\rho_j^2+\min(1,\epsilon_i+\epsilon_j)\big],\\
 E|\operatorname{Cov}(S_i,S_j\mid\mathcal E)|&\le C e^{-ch}.
 \end{aligned}
 \tag{6}
\]
Uniform second moments of each cell give an equivalent bounded envelope in the first line. Thus for an exterior weight \(A(\mathcal E)\) with bounded \(L^p\) for any fixed \(p>1\), Hölder gives \(E(|A|\cdot|\operatorname{Cov}|)\le C_p\|A\|_p e^{-c_p h}\). Both electric and magnetic pieces of the literal signed covariance were paid; this was not inferred from the purely magnetic worst-exterior control. Neither \(A\) nor the sampled exterior has to factor across cells.

An algorithmic corollary, not physical time evolution: for any deterministic schedule of exact neighboring-exterior block resampling steps in this hot link law, each true conditional update preserves \(\nu_z\). Replace every sparse collection by the independent local \(Q_i\) update. The finite path-law TV error over \(T\) updates started from \(\nu_z\) is at most \(C\sum_{j=1}^T m_j e^{-c h_j}\). Telescope the path kernels with **exact** prefixes, using (3) in expectation under the stationary marginal at each such prefix. This does not pretend the approximation is itself stationary, or that those exteriors are independent from step to step. No gap for this auxiliary algorithm or the real Hamiltonian is proved. It provides a controlled many-cell replacement usable before a separate retained-mean or genuine relaxation bound.

## 5. Preserve the unpaid covariance and physical scales

Equation (6) controls \(E[\operatorname{Cov}(S_i,S_j\mid\mathcal E)]\), with an actual error bound on its magnitude. The ambient term also contains \(\operatorname{Cov}(E[S_i\mid\mathcal E],E[S_j\mid\mathcal E])\). The latter is **not** represented by the product in (5): each local Dirichlet mean depends on a sampled collar, and the collars have their original correlated marginal. A common hidden scalar with two possible mean values and independent local noises has exactly factorizing conditional generating functions, hence zero such conditional cross covariance, yet ambient covariance equal to the variance of the hidden scalar. This counterexample also holds if the latent common shift is put in the electric-minus-magnetic mark with deterministic magnetic components. It prevents inferring ambient decay from even perfect relative block factorization. For Wilson fields the specific next problem is the joint exterior mean or a verified cancellation in its physical signed normalization. The coherent inverse-square worst-exterior test remains correct; its geometry does not bound the sampled-event measure.

The limit used here is the ordered hot one at each fixed finite spatial lattice followed by collar and volume estimates. Thus temporal physical dynamics, actual Bohr difference shells, positive inverse-5/2, rare relative effects at physical normalization, hidden-state exclusion and the dense common gap are untouched. Massless Maxwell or a system with an ordered latent sector can pass conditional block separation without a scalar threshold, so this is not evidence of mass generation. The new point is the joint relative and mixed-conditional statement for the **genuine** mark with both kinetic projection and interacting determinant retained, beyond a single-link or Gaussian-only collar estimate.

[Independent finite fixture](verify-wilson-signed-sparse-block-screen-2026-12-14.mjs): four actual compact two-cell configurations, 1,600 Schur form checks, local Gauss nulls to \(2.5\times10^{-15}\), four normalized block-ratio checks, 49 signed real tilts, mixed covariance from two direct calculations (difference \(1.5\times10^{-9}\)), and a latent-mean control of 0.4225 despite exact conditional factorization. The finite matrices and quadrature checks are diagnostics, not the proof of the ambient claim or of the exponential probability estimate.
