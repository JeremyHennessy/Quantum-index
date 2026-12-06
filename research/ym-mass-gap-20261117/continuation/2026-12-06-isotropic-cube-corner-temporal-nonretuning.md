# The actual temporal corner mark bypasses spatial balance in the compact Wilson cube

December 6, 2026 UTC · Track A C/D1 · base 22b305cc2a40fb230237bc7334cb4dda9b739298. On the fully isotropic compact open unit cube, take the true single-step bare log-coupling score for the three temporal links incident to a vertex and the three spatial faces incident to the same vertex. The exact threefold symmetry excludes the first trace-to-diagonal-traceless transition, but the temporal mark opens a different trace-to-off-diagonal transition. Its limiting squared midpoint amplitude is **1/16**. No choice of the six spatial face coefficients cancels that amplitude while the three temporal coefficients stay fixed. The result is for this concrete local bare score, not a claim about the complete normalized physical stress trace.

## 1. Differentiate the fixed-Haar compact transfer, not the limit

Use the [actual open cube transfer](2026-12-03-actual-open-cube-weak-coupling-gaussian-transfer.md) with temporal and spatial coefficients all at their common value \(\beta\), and allow separately weighted real logarithmic tangent directions \(s_p,t_e\). Write its vacuum-normalized transfer as \(A_\beta\). For \(F_s=\sum_p s_p\beta h(U_p)\), differentiating the two magnetic half-weights gives the marked step \(\{F_s,A_\beta\}/2\). The temporal mark \(B_t\) is obtained by multiplying the genuine rooted gauge temporal integrand by \(\sum_e t_e\beta h(U_e^*g_sV_e g_t^*)\) before integration, with the same end weights and vacuum scale. The negative derivative of the transfer is their sum \(B_\beta\) up to a scalar multiple of \(A_\beta\); scalar terms reflect either normalized link densities or differentiating the vacuum normalization, and never contribute to the chosen off-diagonal packets. Both terms are self-adjoint: temporal end exchange inverts/ conjugates the face word under the corresponding site-gauge substitution. The marked step is neither an arbitrary multiplication on a slice nor a completely renormalized stress operator.

In the scaled logs of the cube proof, the rooted Gaussian has residual mean \(P_\perp J(x-y)\), where \(P_\perp\) is the orthogonal projector away from rooted gradients. Its residual covariance is endpoint-independent and identical in color. In whitened transverse normal coordinates \(X,Y\), the conditional temporal mark therefore has a constant plus
\[
 \tfrac12\sum_e t_e|W_e\cdot(X-Y)|^2 .
\]
Here \(W_e\) is the edge row of the transverse isometry, restricted to whichever modes are used. These are the true temporal rows: replacing all of them by a common scalar on the soft modes before selecting a corner would lose their mixed entries. For each fixed mark the chart embedded operator converges in HS norm to this marked Gaussian kernel. Indeed \(\beta h\) on the temporal word is bounded by \(C(|x|^2+|y|^2+|g|^2)\) using the group distance triangle inequality. The actual tree-only temporal bound and the two positive magnetic half-weights give the integrable Gaussian envelope even with that polynomial factor. Pointwise Taylor expansion and dominated convergence then apply without differentiating a chart error.

## 2. Leading full marked-step block on the first physical cluster

The first compact singlet cluster tends to the two-quantum invariants of three spatial modes with \(\zeta=4\), oscillator ratio \(r=3-2\sqrt2\) and ground color variance \(v=1/\sqrt{32}\); its leading transfer ratio is \(q=r^2\). Let
\[
 H_s=\sum_p s_p\,l_p l_p^{\mathsf T},\qquad H_t=\sum_e t_e\,W_eW_e^{\mathsf T}
\]
in those three soft spatial coordinates, with \(l_p\) the linear magnetic face row including its \(\sqrt\zeta\) factor. Terms changing any high-mode occupation do not remain in this cluster; high vacuum contractions only add constants. The limit of the compressed marked step divided by \(q\), modulo scalar, is
\[
 v\,d\Gamma(H_s-4H_t).
\]
Here \(d\Gamma(H)\) is the sum of the one-body spatial matrix \(H\) acting on the two quanta, with the color identity. For the magnetic term, \(|l\cdot X|^2/2\) projects to \(v\,d\Gamma(ll^{\mathsf T})\) modulo scalar. For the temporal term along one soft direction the operator from \(|X-Y|^2/2\) is \(\{X^2,A_\infty\}/2-XA_\infty X\) per color. With \(n\) quanta there, its level-preserving diagonal after division by \(q\) is
\[
 v[(2n+1)-r(n+1)-r^{-1}n]=v[(1-r)-4n].
\]
The two factors \(r\) and \(r^{-1}\) are the actual Gaussian neighboring transfer eigenvalue ratios, since one endpoint position adds or removes one quantum. Orthogonal rotations inside the exactly equal-frequency space give the same formula for any symmetric \(H_t\), including off-diagonal entries, by linearity. This uses the [Mehler expansion](https://dlmf.nist.gov/18.18.E28), not a derivative of approximate eigenvectors. For uniform rates \(H_s=4I\) and \(H_t=I\), so the whole number term cancels. That global cancellation does not justify local balancing.

Under the normalized invariant identification with symmetric \(3\times3\) matrices with Frobenius inner product, \(d\Gamma(H)\) acts as \(Q\mapsto HQ+QH^{\mathsf T}\). The trace is \(I/\sqrt3\), so the two sourced squared amplitudes, after dividing the marked kernel by \(q\), are
\[
 \frac{4v^2}{3}\|\operatorname{diag}(H)-(\operatorname{tr}H/3)I\|_{\mathrm F}^2,
 \qquad
 \frac{4v^2}{3}\|H-\operatorname{diag}(H)\|_{\mathrm F}^2 ,
 \qquad H=H_s-4H_t.
\]
They correspond respectively to diagonal traceless \(D\) and off-diagonal \(O\). In particular, absence of both at leading order requires the full tensor \(H\) to be scalar, not merely equal diagonal entries. The same number formula with \(4\) replaced by the least transverse \(\zeta\) holds on a fixed contractible box at its first repeated-frequency singlet level, provided the Gaussian transfer and individually marked compact limits are established there. A positive true Bohr transition additionally needs the actual nonlinear splitting; a non-scalar Gaussian mark alone does not determine it.

## 3. A local non-retunable temporal corner stencil

Orient the six cube faces outward. The three magnetic soft modes are normalized differences of opposite faces. Thus each full spatial face row contributes \(l_p l_p^{\mathsf T}=2e_i e_i^{\mathsf T}\) on the soft space, independent of side. Choose the origin vertex for the stencil. The three adjacent temporal edges have rows proportional to \(e_i-e_j\), \(i<j\), up to an overall sign, with factor \(1/(2\sqrt2)\). To verify this, the edge mode on axis \(i\) is \(B^{\mathsf T} f_i/\sqrt4\), where \(f_i\) is the unit outward-face difference; at a shared corner two incident faces contribute opposite oriented incidence. Hence the three temporal outer products sum to
\[
 H_t=(3I-\mathbf1\mathbf1^{\mathsf T})/8.
\]
The sum of the three corner spatial face matrices is \(2I\), giving \(H=(I+\mathbf1\mathbf1^{\mathsf T})/2\). At another corner reflections conjugate the result by diagonal mode signs. The diagonal-traceless coefficient is zero, but the off-diagonal Frobenius square is \(6/4=3/2\), giving \((4v^2/3)(3/2)=1/16\). Every spatial face adjustment alters only a diagonal entry, so the \(T\to O\) coefficient cannot be canceled by any such adjustment, including a change of the relative overall spatial sign. The complete corner stencil still has exact order-three symmetry about the body diagonal, so it exactly excludes \(T\to D\) at finite \(\beta\). The off-diagonal sector, unlike the diagonal-traceless sector, admits an invariant vector for this subgroup.

## 4. Keep the compact splitting and original thermal period

The [previous full compact splitting calculation](2026-12-03-open-cube-certified-nonlinear-neutral-splitting.md) gives \(\lambda_T=q+c_T/\beta+o(\beta^{-1})\) and \(\lambda_O=q+c_O/\beta+o(\beta^{-1})\) with \(c_T>c_O\). Thus the genuine positive detuning is \((c_T-c_O)/(q\beta)+o(\beta^{-1})\), with leading coefficient strictly between \(0.71\) and \(0.73\). The O multiplicity is three by the same exact cube symmetry. The compact \(T,O\) projections converge to their limiting symmetry subspaces; the complete marked-step HS limit therefore transfers the positive packet without dividing by a small frequency. For fixed even period \(N\ge2\), two marked steps on the original circle leave \(N/2-1\) unmarked steps on each arc. The selected ordered positive-frequency weight is
\[
 \frac{(\lambda_T\lambda_O)^{N/2-1}}{\operatorname{Tr}A_\beta^N}\,
 \|P_O(\beta)B_\beta P_T(\beta)\|_{\mathrm{HS}}^2
 \ \longrightarrow\ \frac{q^N}{16\,\operatorname{Tr}A_\infty^N}.
\]
Here the marked block itself contributes \(q^2/16\); treating the temporal step as a slice multiplication without this normalization would give the wrong power. The trace limit follows from HS convergence as in the [pure spatial packet](2026-12-06-isotropic-cube-first-cluster-marked-detunings.md). The positive limit at fixed \(N\) does not survive interpreting this fixed-box lattice energy as a light physical state; for \(N\to\infty\) the common excited ratios give exponential suppression. Neither inverse Bohr powers at fixed lattice period nor norms of the limiting Gaussian comparator control the required physical moment.

## Decision

This refutes a specific shortcut: equating balanced spatial faces or a diagonal balance condition with cancellation of the actual spatial-plus-temporal score. The remaining coefficient is a temporal mixed-mode tensor, not a shifted scalar diagonal. The charged and neutral exterior, fixed-physical-volume refinement, and the prescribed full stress source are still untreated. The Gaussian control exhibits the same tensor but no splitting within the band, so the compact interaction is essential to this positive-frequency witness but does not establish mass generation. After the two concrete fixed-box tests, pivot toward how actual common-frequency/source matrices and time-period costs combine at growing physical scales, or toward the original signed exterior covariance; no further fixed-cube coefficient refinement is required.

Independent internal review checked the oriented edge rows, temporal kernel sign, occupation factors, non-retunability, exact C3 selection and original-period two-step power. [Fixture](verify-isotropic-cube-corner-temporal-nonretuning.mjs) passed 5,333 exact checks. Not peer review; no release, frozen manuscript change or mass-gap claim.
