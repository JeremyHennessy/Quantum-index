# The actual fixed-torus Wilson windings have no single thermal scale

December 10, 2026 UTC · Track A C/B, with priority correction for Track B · base d584c61af1d8bdc86a331de26cc2dab6d183a943.

**Result.** Fix any nonaliasing rectangular four-dimensional periodic lattice and use the complete isotropic SU(2) Wilson law. Let \(g_i=(x_i,v_i)\) be the four rooted winding holonomies in the exact tree gauge and \(r=\max_i |v_i|\) their unsigned distance coordinate from the centers. Then
\[
 -\frac{\log r}{\log\beta}\ \Rightarrow\ {\rm Uniform}[0,1/4]\quad(\beta\to\infty).
\]
In particular the winding amplitudes go to zero, but rescaling all of them by the quartic scale \(\beta^{1/4}\) misses typical configurations. The limiting logarithmic position in this interval is independent of the entire joint array of fixed-lattice thermal plaquette fields, in the fixed gauge below, including bounded gauge-invariant tests of them. This does **not** eliminate angular/commutator neutral variables, give a growing-volume statement, or bound the physically normalized stress.

## 1. Relative, rather than absolute, elimination of ordinary link fluctuations

Work at one fixed lattice throughout. Let \(m=3(V-1)\) and use the [exact periodic seam chart](manuscript-partial-color/PERIODIC-SEAM-COORDINATE-PRIORITY-2026-12-10.md), with \(m\) independent chosen face coordinates and the four rooted windings under product reference Haar. Flip all wrap links in any direction by the common central sign when needed; the action and chosen face variables are unchanged. Thus near any of the 16 center tuples we can use \(g_i=(\sqrt{1-|v_i|^2},v_i)\) with the same chart. Let \(z\in\mathbb R^{3m}\) be local log coordinates for the selected plaquettes at identity. At \(z=0\) the reconstructed links are precisely the seam-pasted configuration: every ordinary link is identity, every wrap in direction \(i\) is \(g_i\). To check this, all ordinary selected faces vanish on that configuration and all selected wrapping faces above base-tree edges vanish too; the previous triangular inversion is unique. The only possibly nontrivial face words are literal commutators at the double seams.

Use exact analytic small face coordinates \(\mathcal F\) with \(S(z,v)=\frac12\|\mathcal F(z,v)\|^2\). These are the imaginary log vectors of individual faces multiplied by \(2\sin(|\log U_p|/2)/|\log U_p|\), so the equality concerns the literal original Wilson cost. Near the centers, using
\([g_i,g_j]-1=(g_i g_j-g_jg_i)g_i^{-1}g_j^{-1}\), one obtains
\[
 \mathcal F(0,v)=F_2(v)+O_\Lambda(r\|F_2(v)\|),\qquad
 (F_2)_{ij}(x)=2(v_i\times v_j)s_i(x_i)s_j(x_j),\quad
 s_i(x_i)={\bf1}_{x_i=L_i-1}.
\]
This is a **relative** error in the commutator, also on arbitrarily close commuting tuples; an absolute \(O(r^3)\) bound would not suffice. With \(D=\partial_z\mathcal F(0,0)\), the further error in replacing \(\mathcal F(z,v)-\mathcal F(0,v)\) by \(Dz\) is \(O_\Lambda((r+|z|)|z|)\). The selected face entries make \(D\) injective. Its range is the exact curl range: subtract a linear gauge gradient to fix a tree, then subtract the four seam-supported constant-winding directions (whose curls vanish) to fix the winding coordinates; the chosen face chart spans the remaining tangents.

Let \(P\) be the orthogonal projection onto the complement of this curl range. The exact decomposition in each pair of directions is
\[
 s_i s_j-\frac1{L_i L_j}=(s_i-1/L_i)s_j+(1/L_i)(s_j-1/L_j).
\]
Choose periodic one-dimensional primitives for each mean-zero factor. The right side is the \(ij\) curl of a vector potential with \(j\)-entry the first primitive times \(s_j\), and \(i\)-entry minus the second primitive divided by \(L_i\). Its other curl components vanish. The remaining constant is orthogonal to every periodic curl. Thus \(P F_2\) is exactly the constant face array with component \(2v_i\times v_j/(L_iL_j)\), and
\[
 Q(v)=\tfrac12\|P F_2(v)\|^2
     =2\sum_{i<j}\frac{V}{L_i^2L_j^2}|v_i\times v_j|^2,\qquad
 \|F_2(v)\|\le C_\Lambda\sqrt{Q(v)}.
\]

For \(r\) small, \(S(\cdot,v)\) has a unique local minimum \(z_*(v)\) with uniformly positive Hessian in a chart, since at zero its Hessian is \(D^TD>0\). This is the global minimum in the selected face variables: outside the chart even one selected face separated from identity costs a fixed positive amount; inside take the small convex neighborhood, and \(S(0,v)\to0\). Also \(|z_*|\le C_\Lambda\|F_2\|\) directly from the selected face costs and testing \(z=0\). Projection onto the complement gives a lower bound for the minimum, and testing \(z=-D^+ F_2\) gives the matching upper bound. More precisely
\[
 \Phi(v)=S(z_*,v)=Q(v)(1+O_\Lambda(r)),\qquad
 z_*=-D^+F_2(v)+O_\Lambda(r\|F_2(v)\|).
\]
The second statement follows by the vanishing gradient \((\partial_z\mathcal F)^T\mathcal F=0\) and invertibility of \(D^TD\). These statements include exact commuting tuples, for which both \(Q\) and \(\Phi\) vanish.

On any region \(r\le\beta^{-t_1}\) with fixed \(t_1>0\), parametric Laplace integration in \(z\) gives
\[
 \int e^{-\beta S(z,v)} dz_{\rm Haar}
      = (C_\Lambda^{(0)}+o(1))\beta^{-3m/2}e^{-\beta\Phi(v)}
\]
uniformly, with \(C_\Lambda^{(0)}>0\). Indeed, the missed selected-face chart has an absolute fixed action cost, while \(\Phi\le C_\Lambda r^4\to0\); within the chart strong convexity bounds the recentered integrand by a Gaussian. At \(z_*+\eta/\sqrt\beta\) the Hessians converge uniformly to \(D^TD\) and the Haar chart factors tend to their identity values. This is a fixed-volume statement, not a volume-uniform Gaussian approximation.

## 2. Exactly how the logarithmic probability is distributed

Fix \(0<t_1<t_2<1/4\) and integrate \(\beta^{-t_2}\le r\le\beta^{-t_1}\). Split by the largest vector \(v_i=rn\) (ties are null under Haar). For the other three use
\[
 v_j = r a_j n + \frac{y_j}{\sqrt\beta\,r},\quad y_j\perp n,\quad
 a_j^2+\frac{|y_j|^2}{\beta r^4}\le1,\quad
 a_i=1,\quad y_i=0.
\]
The Jacobian, including the radial density of \(v_i\), is \(\beta^{-3}dr/r\) times \(d\Omega\,\prod_{j\ne i} da_j\,d^2y_j\) and the asymptotically constant Haar factors. Uniformly on the specified interval, \(r\to0\) and \(\sqrt\beta\,r^2\to\infty\). In this domain the exact scaled cross products
\[
 \sqrt\beta(v_j\times v_k)=
 a_j n\times y_k-a_k n\times y_j+\frac{y_j\times y_k}{\sqrt\beta\,r^2}
\]
have the same limit at every logarithmic position. The quartic exponent has a uniform Gaussian lower bound in all \(y_j\), from the pairs involving largest \(i\). That pays the entire \(y\) integral, even though the ellipsoidal constraint on \((a,y)\) changes. For bounded \(y\), the relative nonlinear error in \(\beta\Phi\) tends to zero. Dominated convergence therefore gives, for all such intervals, a common positive constant times
\[
 \beta^{-3m/2-3}(t_2-t_1)\log\beta\,(1+o(1))
\]
after summing over largest indices and the center charts. For completeness, the remaining endpoints cannot change this normalization. Apply the [exact winding-pressure upper estimate](manuscript-partial-color/PERIODIC-WINDING-COMMUTATOR-DOUBLING-2026-12-10.md#1-both-upper-and-lower-bounds-must-price-the-same-winding-obstruction) with the indicator on \(g\). The two-hemisphere Haar integral with a largest vector gives, up to fixed lattice constants, radial density at most \(\beta^{-3}\,dr/r\) between \(\beta^{-1/4}\) and \(1/2\), mass \(O(\beta^{-3})\) below that, and \(O(\beta^{-3})\) for \(r\ge1/2\). The cost of the omitted logarithmic intervals is therefore at most \(C_\Lambda[t_1+(1/4-t_2)]\beta^{-3m/2-3}\log\beta+O_\Lambda(\beta^{-3m/2-3})\). Exhaustion yields the claimed normalized uniform law. In particular for any \(0<\gamma<1/4\), \(\beta^\gamma r\) splits its limiting weight between zero and arbitrarily large values, rather than settling at an \(O(1)\) nonzero scale.

The same dominated-convergence argument with a bounded continuous function of \(\sqrt\beta\,\mathcal F\) inserted shows **joint** limiting independence of the exponent and the thermal face array. On bounded recentered coordinates this array is
\[
 \sqrt\beta\,\mathcal F(z_*+\eta/\sqrt\beta,v)=D\eta+\sqrt\beta\,PF_2(v)+o(1).
\]
Both the Gaussian \(\eta\) factor and the displayed limiting commutator factor are independent of the logarithmic position \(t=-\log r/\log\beta\); the relative cutoff error is uniform between \(t_1,t_2\). The previous endpoint estimates dominate bounded observables. At fixed volume, the proven partition ratio also gives \(\sup_\beta\mathbb E_\beta e^{\beta S/2}<\infty\), so the result extends to continuous tests of polynomial growth in this thermal array. In particular the limiting covariance with bounded continuous tests of the exponent vanishes. This is not independence of the other retained variables or the full winding tuple: the angular and scaled commutator variables appear explicitly in the residual array. No inference is made about physically divergent source normalizations, wide separations, growing side lengths or all common thermal energies in the physical transition law.

## 3. Priority correction and scientific boundary

[González-Arroyo, Jurkiewicz and Korthals-Altes, original 1981 technical report](https://ntrl.ntis.gov/NTRL/dashboard/searchResults/titleDetail/DE82903177.xhtml) and [the authors' chapter, pp. 339–358](https://link.springer.com/chapter/10.1007/978-1-4613-3509-2_25) explicitly already report the critical logarithmic correction for **finite periodic SU(2)**. Credit that result, not just the Lie-algebra analogue previously cited. The published [Coste et al., *Zero-momentum contribution to Wilson loops in periodic boxes*, §2, (2.9)–(2.25), §3.3, (3.23)–(3.24), and Appendix B](https://www.sciencedirect.com/science/article/pii/0550321385900641), accessible in the [indexed published full text](https://www.academia.edu/48542059/Zero_momentum_contribution_to_wilson_loops_in_periodic_boxes), explicitly give a background-field integration and upper/lower reduced-sector radial bounds; at critical \(d=4\) these already have the logarithmic mechanism. No originality is claimed for the fixed-box partition power/log, the center concentration mechanism or the reduced quartic shape. The preceding ratio estimate with a shape-uniform constant and the present exact joint law for the logarithmic winding exponent and full thermal plaquette array are the precise candidate distinctions; wider priority (including the full older chapter, which was available only as a preview here) and external verification remain unresolved.

This removes neither the weak-coupling-to-fixed-physical-scale barrier nor the correlated neutral exterior in the reconstructed stress. The constants above depend on the entire fixed lattice through the curl geometry, and even the harmonic weights involve \(L_i^2L_j^2\). Joint independence for the exponent alone is not independence from the surviving angular variables or zero Bohr weight. Keep all Maxwell, log-soft, coherent-mode, hidden-state, relative normalization, extensive thermal and sign controls. Next seek a comparable **source-weighted** estimate for the angular/commutator channel on genuinely growing charts, not a smaller bound on an already subtracted center sign.

[Exact and numerical fixture](verify-wilson-fixed-torus-log-winding.mjs): 46,692 integer curl equations, 30 exact harmonic orthogonality/energy checks, 100 relative quaternion cases including exact and nearly commuting pairs, 75 blowup checks and eight normalization checks. Analytical proof, internal checks only; no separate referee.
