# Original Wilson marginal: a weighted retained resolvent for the complete source

December 12, 2026 UTC · Track A C/D1 · exact base 8804c2184de8228fcd25673009e4432961bdc61c · research only.

**Result.** One simultaneous elimination of face-disjoint SU(2) links admits a two-sided original-law configuration resolvent comparison. The lower bound tests the unchanged interacting marginal with the usual link metric. The upper bound uses the same exact marginal with an explicit bounded-degree, configuration-dependent mobility, plus an orthogonal sum of all source innovations. The retained conditional mean is included, not set to zero. Usual mobility cannot be used pointwise at all retained fields: a genuine compact Wilson six-staple cancellation, even with a gauge-invariant loop source, costs order β² in the conditional gradient inequality. The rare debit of using the correct mobility is, however, small for appropriately integrable current tests. This is an auxiliary estimate, not a physical inverse-moment estimate or a new theorem of scientific priority.

## 1. Exact one-layer form

Use the original finite, nonaliasing periodic isotropic SU(2) Wilson law μ proportional to exp(−β S_W), round unit quaternion metric, and the linked form
\[
 {\cal E}(f)=\beta^{-1}E_\mu\sum_i|\nabla_i f|^2,\qquad
 A=-\beta^{-1}\Delta+\nabla S_W\cdot\nabla .
\]
A link set I is face-disjoint; H is its complement. Conditioned on H the I fibers are an exact product of quaternion densities proportional to exp(β B_e·U_e), \(\rho_e=|B_e|\). Write \(P f=E[f\mid H]\), \(\bar\mu\) for the true H marginal, and \(f_J=Q_J\prod_{e\in I\setminus J}E_e f\) for the conditional ANOVA component on \(J\subseteq I\). Here \(E_e\) integrates only e and \(Q_e=1-E_e\); these commute inside I, not with the original A. Set
\[
 g_e=\beta^{-1}\max(3,\beta\rho_e-3),\qquad G_J=\sum_{e\in J}g_e.
\]
These are the actual all-angle conditional gap floors from the [one-link theorem](2026-12-12-wilson-conditional-link-innovation.md). Let \(c_{je}\) count plaquettes shared by retained j and eliminated e. The true mixed Hessian block of the unscaled Wilson action has norm at most \(c_{je}\): use two unit quaternion tangent insertions and the unit norm of every other factor. Both incidence sums are at most \(D=18\). For \(0<\theta<1\) put
\[
 w_j=\left[1+\frac{D}{1-\theta}\sum_{e\in I}\frac{c_{je}}{g_e^2}\right]^{-1}.
\]
With \(v_e^2=E[|\nabla_e f|^2\mid H]\), actual differentiation of the product conditional gives
\[
 |\nabla_j P f| \le (E[|\nabla_j f|^2\mid H])^{1/2}
                        +\sum_{e\in I}(c_{je}/g_e)\,v_e.             \tag{1}
\]
Indeed the score covariance in a retained unit direction is β times the covariance with \(\partial_j S_W\). Conditional constancy discards faces not touching I. Each remaining face touches just one e and contributes a function of that e alone. Integrate the other I links first, apply two conditional Poincaré inequalities to this covariance, and use the cross-Hessian bound and conditional Cauchy–Schwarz. The factor β cancels the \(\beta^{-1}\) in the product of the two square-root Poincaré constants. Take the supremum over the retained unit direction at that same H; no additional group-dimension factor. Formula (1) is valid also at a vanishing staple.

Pointwise weighted Cauchy–Schwarz on (1), allocating \((1-\theta)c_{je}/D\) of the active energy at e to row j, then summing j, gives
\[
 \bar{\cal E}_w(Pf)
 =\beta^{-1}E_{\bar\mu}\sum_jw_j|\nabla_j Pf|^2
 \le {\cal E}_{H}(f)+(1-\theta){\cal E}_{I}(f).
\]
The orthogonal conditional product decomposition gives
\(\sum_{J\ne\varnothing}E_{\bar\mu}G_J E[|f_J|^2\mid H]=\sum_e E[g_e|Q_e f|^2]\le{\cal E}_I(f)\).
Thus the **simultaneous** rather than sequential debit is
\[
 \boxed{{\cal E}(f)\ \ge\ \bar{\cal E}_w(Pf)+\theta{\cal E}_I(f)
       \ \ge\ \bar{\cal E}_w(Pf)+\theta\sum_{J\ne\varnothing}E[G_J|f_J|^2].}                 \tag{2}
\]
The operators are the closed-form realizations on the fixed compact finite lattice; \(w_j\) is bounded above by 1 and below by \((1+D^2\beta^2/[9(1-\theta)])^{-1}\). Smooth functions are a form core; (1)–(2) extend by closure. All probabilities, gradients and conditional components use the unchanged original Gibbs measure or its exact marginal. Gauge covariance of the action and Haar law make P equivariant; \(\rho_e\) and \(w_j\) are gauge invariant, so the form comparisons also hold on the invariant subspace. The argument is a link-local weighted version of the conditional-gradient mechanism in [Grunewald–Otto–Villani–Westdickenberg](https://doi.org/10.1214/07-AIHP200), not an assertion of priority for two-scale arguments.

## 2. Quantitative consequences

Write \(\bar A_w,\bar A_1\) for the H forms with weights w and one, respectively. Add \(z\|f\|^2\) to (2), using exact orthogonality of the conditional decomposition. The variational resolvent formula on each summand yields for \(z>0\) and arbitrary source F:
\[
 \boxed{
 \langle PF,(\bar A_1+z)^{-1}PF\rangle
 \ \le\ \langle F,(A+z)^{-1}F\rangle
 \ \le\ \langle PF,(\bar A_w+z)^{-1}PF\rangle+
       \sum_{J\ne\varnothing}E\frac{|F_J|^2}{z+\theta G_J}.}        \tag{3}
\]
For the left bound, test only functions of H; their actual full energy is exactly the unweighted marginal form. For the right, the multiplication resolvent on each innovation stays in its conditional ANOVA subspace since \(G_J\) is H-measurable. More sharply, the first inequality in (2) gives the direct-integral resolvent of the actual conditional generator on each such subspace, in place of the multiplication upper. The conditional generator preserves them because the fibers are products. In particular (3) is a quadratic sum, with no factor from the number of source pieces. Zero can be obtained by monotone convergence on globally centered functions, including possible infinite limits if expanded beyond the stated finite compact setting.

There is a corresponding compressed low **auxiliary** subspace comparison. If \({\cal L}=\mathbf1_{[0,\lambda]}(A)L^2\), then \(\|Pf\|^2\ge(1-\beta\lambda/3)\|f\|^2\) for f in \({\cal L}\) by the fiber product gap, and \(\bar{\cal E}_w(Pf)\le\lambda\|f\|^2\). Consequently its full dimension, including multiplicities, is retained injectively into a test subspace for \(\bar A_w\) with Rayleigh ceiling \(\lambda/(1-\beta\lambda/3)\) if \(\beta\lambda<3\). In the opposite direction, marginal unweighted trial subspaces run in the original form without an energy cost. This is min-max; it is not equality of low eigenvectors or flow paths.

For source-current tests the pointwise floor on w is usually wasteful. The [native source rarity estimate](2026-12-12-wilson-joint-innovation-gate.md) for a single six-face star gives \(\bar\mu(\rho_e<3)\le e^{-c\beta}\) at its stated couplings and period/volume conditions. If \(\rho_e\ge3\) and \(\beta\ge2\), then \(g_e\ge3/2\). Hence for an H-vector current \(K_j\) with finite fourth moments,
\[
 E_{\bar\mu}\sum_j |K_j|^2/w_j
 \le C_\theta E_{\bar\mu}\sum_j |K_j|^2
     + C_\theta\beta^2e^{-c\beta/2}\sum_j\|K_j\|_{4,\bar\mu}^2.       \tag{4}
\]
No union over the whole lattice and no independence of the H resultants are needed. The exact attained rarity factor before Cauchy–Schwarz is \(E|K_j|^2{\bf1}_{\{\rho_e<3\}}\) summed with the local incidence; (4) is one admissible debit, not a bound on the number or strength of currents. If \(PF\) has an actual retained flux representation \(\langle PF,h\rangle=E_{\bar\mu}\sum_j K_j\cdot\nabla_j h\), then
\(\|\bar A_w^{-1/2}PF\|^2\le\beta E_{\bar\mu}\sum_j |K_j|^2/w_j\).
This conditional implication does not construct a small or local flux for the existing normalized stress trace. The independently known joint-tail debit applies to each \(G_J\) in (3) with its own true source size. No small absolute error is interpreted as a small relative source error.

For the supported, centered, physically calibrated F in the [guarded diffusion bridge](2026-12-12-wilson-guarded-diffusion-transfer.md), use \(z=1/(2t)\) and \(e^{-2tx}\le z/(x+z)\). The original scalar physical window is bounded by the square of
\[
 \left(z\,\langle PF,(\bar A_w+z)^{-1}PF\rangle
    +z\sum_{J\ne\varnothing}E[|F_J|^2/(z+\theta G_J)]\right)^{1/2}
 +\frac{D t^{3/2}}{\sqrt{3\beta}}e^{-L_d(t)}\|d F\|_{2,\mu}.
\]
Here only the confined diffusion gives exact supported physical transfer; (3) controls its ambient-norm comparison, not the physical generator. The original period, signed source and all common thermal energies in the guarded representation remain. The retained resolvent is fully interacting and is not a kinetic color observable. This implication alone gives only one high-stiffness power in t; it cannot pay the physical normalization \(a^{-4}b\) and the missing positive inverse-5/2 moment from the current source bounds.

## 3. Exact compact falsification and neutral controls

**Why w cannot simply be set to one pointwise.** Take one active link on a sufficiently large nonaliasing four-torus. Choose each of its six one-plaquette detours by setting the parallel shifted link, with identity side factors, so three staples are +1 and three −1. All six shifted links are different. Vary one of the shifted +1 links in a unit tangent direction Q (a purely imaginary unit quaternion), with orientation chosen so \(\dot B_e=Q\). Choose a longer fixed path R between the endpoints avoiding this varying link, climbing to an unused two-step parallel translate, with retained holonomy R=Q. Then \(F=\tfrac12\operatorname{ReTr}(U_e R^\dagger)\) is an actual gauge-invariant loop. At this H the active conditional is uniform and
\[
 \partial_j PF=\beta\,E[(U_e\cdot Q)^2]=\beta/4,
 \qquad E|\nabla_e F|^2=3/4.
\]
The path R is fixed length and all other conditional gradient squares of F total O(1). The left side of an unweighted pointwise form bound has a β² cost in unscaled gradients, with its right side bounded. The strict violation persists in an open retained neighborhood at each sufficiently large β. This is a pointwise obstruction even for invariant scalar sources; it does not disprove an unweighted **integrated** bound with legitimately paid rare fields. Our weights are of order β⁻² at this cancellation, precisely where such a debit is needed.

**Why an exact marginal theorem is not infrared decay.** For every finite I take a Gaussian with energy \(\tfrac12\sum_{e\in I}k_e(x_e-c_e y)^2+\tfrac12\epsilon y^2\), \(\beta=1\), all \(k_e>0\) fixed. The fibers are genuinely independent with fixed gaps and the cross Hessians are bounded. The entire retained Gaussian y is soft; the even centered source \(F=\epsilon y^2-1\) has variance 2 and remains nontrivial in the original ambient norm at \(t=\epsilon^{-1}\). Indeed its unweighted marginal Rayleigh quotient is \(2\epsilon\), also its true full Rayleigh quotient, and Jensen in its spectral measure gives \(\|P_t F\|^2\ge 2e^{-4\epsilon t}\). This is a shared neutral mode rather than one of the separately paid innovations. Additional independent gapped components do not change the active scalar identity or either resolvent side. It neither rules out a Wilson-specific interaction estimate nor satisfies the physical gap criterion. The established transverse Maxwell, logarithmically soft, hidden spectral weight, coherent-curvature, rare-relative and raw perimeter, and magnetic-sign-cycle controls remain in force. In particular neither lack of a discarded low mode nor an averaged small exceptional contribution bounds signed retained physical propagation.

**Decision.** We now have a volume-local route to test the true retained current or weighted resolvent with every discarded innovation paid in the same quadratic inequality. No stronger late-time bound is inferred merely by using this root or iterating it: after eliminating a dense set the retained action need no longer have plaquette-disjoint conditional fibers, and a source-weighted bound is still required. The next decisive test is a Ward-debited current or direct physical transfer estimate *in that retained interacting marginal*. A higher generic resolvent power cannot be taken through (2) by operator ordering. Complete scalar inverse-5/2, null exclusion and dense-family threshold remain open.

[Reproduction](verify-wilson-weighted-retained-resolvent.mjs) independently constructs the linear and quadratic ambient Gaussian generators from derivatives in original coordinates. It checks the two-sided resolvent and form against product ANOVA in several coupled stars, the even soft-mode lower control, and the four-coordinate spherical β/4 cancellation. Those checks are not a substitute for the compact-law proof or an external referee.
