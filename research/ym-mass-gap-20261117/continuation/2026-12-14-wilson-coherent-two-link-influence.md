# An actual non-summable two-link influence in the coherent hot Wilson exterior

December 14, 2026 UTC · Track A C/D1, A2 negative gate · exact base fe71c60cfcfdd0a62f07dff53f473b7ac85eaa07. Compact periodic SU(2) Wilson action, actual original period B with \(z=Bg>0\) fixed, time continuum and then hot limit at each spatial torus. Then take larger tori at fixed link separation and only afterwards send separation to infinity. This is a worst-exterior result for the actual retained link marginal, not an ambient covariance or a physical spectrum claim.

**Result.** Two distant links in an explicit admissible coherent exterior have a genuine \(c/r^2\) interaction in the original retained determinant law. It is visible both in the **normalized link conditional probability** and in the **original Wilson action on a face touching the tested link**, for every fixed finite \(z>0\). Thus even state-independent total-variation influence summability fails; long collar memory is not just a defect of a particular radial metric. The result does not contradict annealed typical-collar screening. It supplies no bound on the physical normalized stress or the inverse moment.

## 1. Genuine compact twists, no auxiliary substitute

In the [original-period hot Gauss marginal](2026-12-14-wilson-periodic-center-neutral.md), the link density is
\[
 \nu_z(dU)\ \propto\ e^{-zW(U)}(\det L_U)^{-1/2}dU,\quad
 L_U=D_U^*D_U,\quad (D_Uv)_{xy}=v_x-\operatorname{Ad}(U_{xy})v_y .
\]
Choose an even filled cubic torus as in the retained-link construction, with two coordinate seams a distance tending to infinity from the tested links. Put \(i\sigma_1\) on the links crossing the first coordinate seam, \(i\sigma_2\) on those crossing the second, and identity elsewhere; use inverses if traversed backward. The adjoint matrices are the commuting diagonal rotations \((+,-,-)\) and \((-,+,-)\). The SU(2) lifts themselves are not commuting: at their intersection the central plaquette cost is part of \(W\). This is an actual link configuration, not formal twisted boundary conditions imposed on the original law.

Take two parallel distinct links \(e=(0,\hat x)\), \(f=(y,y+\hat x)\) far enough that they share no elementary face, with \(r=|y|\). Replacing either, or both, by any actual SU(2) link values still leaves based noncontractible circuits with the two seam holonomies, rooted by unchanged links. Their holonomies have no common fixed adjoint vector, so every such \(L_U\) is positive definite. This also gives full conditional continuity near the fixed exterior for each finite torus, uniformly over the tested link values by compactness. There is no need to evaluate a singular flat periodic configuration or use a special choice of conditional version on a null set.

In the reference configuration each color is a scalar Laplacian with at least one antiperiodic direction (\(b=(0,1,0),(1,0,0),(1,1,0)\)). The respective finite Green functions are
\[
 g_L^b(v)=L^{-3}\sum_{n\in \{0,\ldots,L-1\}^3}
 \frac{\exp(i(2\pi n+\pi b)\cdot v/L)}
      {6-2\sum_{j=1}^3\cos((2\pi n_j+\pi b_j)/L)} .
\]
For fixed \(v\) these converge to the ordinary infinite-lattice Green function \(g(v)\). For example, away from the singular momentum ordinary Riemann sums apply; around it the mesh annuli bound the missed total by \(C\eta+C/L\) in a ball of radius \(\eta\), since its summand is bounded by \(C|k|^{-2}\) and \(b\ne0\) keeps a distance at least \(\pi/L\). The number of grid points inside radius \(h/L\) is \(O((h+1)^3)\); dyadic annuli give the stated bound. Thus the unpinned zero mode has not been dropped by hand. With our operator convention, \(g(0)-g(\hat x)=1/6\), by the source equation at 0 and cubic symmetry. Also \(g(y+\delta)=1/(4\pi r)+o(r^{-1})\), uniformly for bounded displacements \(\delta\) and directions of \(y\). This is the usual three-dimensional lattice Green asymptotic, [Uchiyama](https://doi.org/10.1112/S0024611598000458), with the unit-stiffness normalization of \(6I-\mathrm{adjacency}\) (its small-momentum symbol is \(|k|^2+O(|k|^4)\)). The free Green function here describes this selected coherent exterior; it is not substituted for the interacting ambient integration.

## 2. Exact cross-odds and the effective constant channel

On the two endpoints of \(e\), replacement by a fundamental link \(U\) with adjoint \(R=\operatorname{Ad}U\) changes \(L\) by the symmetric rank-local matrix
\[
 V_U=\begin{pmatrix}0&I-R\\ I-R^{\mathsf T}&0\end{pmatrix}.
\]
Let \(G=L_{\rm ref}^{-1}\), \(G_{ef}\) its endpoint-to-endpoint block, and
\(T_U=V_U(I+G_{ee}V_U)^{-1}\) (and \(T_V\) similarly for a value \(V\) at \(f\)). Let \(w_L(U,V)\) be the unnormalized full density with just these two links changed. Since their plaquette supports are disjoint, the genuine magnetic action exactly cancels from the four-weight ratio; it is not discarded from either normalized marginal. Apply the determinant lemma to the disjoint two-support modification and eliminate the two diagonal blocks:
\[
 \Xi_L(U,V):=\log\frac{w_L(U,V)w_L(I,I)}{w_L(U,I)w_L(I,V)}
   =-\tfrac12\log\det(I-G_{fe}T_U G_{ef}T_V).
 \tag{1}
\]
The final determinant is positive by the full positive operator ratio. No series expansion in z and no assumed sign of individual magnetic diagrams is involved. This uses the ordinary connection Green/determinant algebra, e.g. [Kenyon §3](https://arxiv.org/pdf/1001.4028#page=5).

For the ordered larger-torus limit put \(g_\pm=g(0)\pm g(\hat x)\). In endpoint symmetric/antisymmetric coordinates the two diagonal Green blocks are \(g_+ I,g_- I\), \(g_-=1/6\). If \(R\) rotates by angle \(\theta\) about an axis \(n\), write \(b=1-\cos\theta\) and \(\Pi_n=I-nn^{\mathsf T}\). The defect is zero on the axis. On its transverse plane the ++ and -- blocks of \(V_U\) are \(bI,-bI\), and the off-diagonal blocks are the opposite skew matrices \(\pm\sin\theta J\); here \(J^2=-I\). Eliminating the antisymmetric block of \(G^{-1}+V_U\) gives the effective plus perturbation
\[
  b-\frac{\sin^2\theta}{6-b}=\frac{4b}{6-b}.
\]
Write \(S:v\mapsto(v,v)\). The constant-channel scattering is therefore
\[
 C(U)=S^{\mathsf T}T_U S
     =\alpha(b)\Pi_n,\qquad \alpha(b)=\frac{8b}{6-b+4g_+b}.
 \tag{2}
\]
At identity \(\alpha=0\), so the axis need not be chosen. The denominator after antisymmetric elimination is bounded away from zero, uniformly in \(\theta\); the antisymmetric block has \(1-g_- b\ge2/3\). This also proves a size-independent bound on all single-link \(T_U\) after the larger-torus limit. The single link determinant ratio itself is \(D(b)^2\) with \(D(b)=(6-b+4g_+b)/6>0\). These formulas show explicitly that changing one compact link is **not** just a dipole in the constant channel after local resummation.

For large r the off-diagonal Green block is \(G_{ef}=(4\pi r)^{-1}SS^{\mathsf T}+o(r^{-1})\) in the larger-torus limit. Its product in (1) is of order \(r^{-2}\). Expanding the analytic log determinant at identity, the higher terms cost \(O(r^{-4})\). This proves
\[
 \Xi_\infty(U,V)=\frac{\operatorname{tr}(C(U)C(V))}{32\pi^2 r^2}
                    + o(r^{-2}) .
 \tag{3}
\]
The error is uniform in both link values; the translation remainder for the four Green entries is also uniform in direction. At two equal nonidentity adjoint half turns the trace coefficient is positive. It is zero if either link is identity; it is not an overall shift of the log partition that normalization can erase.

## 3. A normalized probability and an original source actually detect it

In the limit with all other exterior links fixed, let \(\rho_z\) be the normalized \(e\)-conditional measure when \(f=I\). Its density relative to fundamental Haar is proportional to
\[
 \frac{\exp\{4z\cos t\}}{D(2(1-\cos^2 t))},\qquad
 \tfrac12\operatorname{tr}U=\cos t,\quad 0\le t\le\pi .
\]
Indeed there are four incident plaquettes, each with action \(1-\cos t\) in this exterior. No seam is in their support. Under \(\rho_z\) the rotation axis is uniform and independent of the angle because the determinant and magnetic factors are class functions. For a fixed \(V\) whose adjoint is a half turn, let \(\rho^V_{z,r}\) be the normalized conditional when \(f=V\) and \(h_V(U)=\operatorname{tr}(C(U)C(V))\). Then its density relative to \(\rho_z\) is exactly \(e^{\Xi_\infty(U,V)} / E_{\rho_z}e^{\Xi_\infty}\). Uniform expansion of this *relative* factor proves
\[
 \begin{aligned}
 \lim_{r\to\infty}r^2\|\rho^V_{z,r}-\rho_z\|_{\rm TV}
   &=\frac{E_{\rho_z}|h_V-E_{\rho_z}h_V|}{64\pi^2}>0,\\
 \lim_{r\to\infty}r^2\left(E_{\rho^V_{z,r}}W_p-E_{\rho_z}W_p\right)
   &=\frac{\operatorname{Cov}_{\rho_z}(W_p,h_V)}{32\pi^2}>0
   \quad (z>0),
 \end{aligned}
 \tag{4}
\]
where \(W_p=1-\cos t\) on any of the four incident faces. The first coefficient is positive since \(h_V\) is continuous and not constant on the support (compare identity and \(U=V\)).

For the second coefficient, condition on \(u=|\cos t|\). The Haar angle density is symmetric under \(t\mapsto\pi-t\). The determinant does not see this sign, so the normalized conditional expectation of \(W_p\) is \(1-u\tanh(4zu)\). At \(b=2(1-u^2)\), the orientation-integrated test is \(E(h_V\mid b)=\frac43\alpha(2)\alpha(b)\): for two planes, \(\operatorname{tr}(\Pi_n\Pi_m)=1+(n\cdot m)^2\), with averaged squared cosine \(1/3\). Given u, the sign of \(\cos t\) does not affect this test, and the axis does not affect \(W_p\). Both conditional expectations are strictly increasing functions of b for \(z>0\). Their covariance is strictly positive by the independent-copy difference identity and the nondegenerate one-angle marginal. At \(z=0\) the original center-odd face trace gives **zero** such covariance, as it must; the bounded center-even \((\operatorname{tr}U)^2=4\cos^2t\) gives a strict negative covariance there and at finite z. For small \(z>0\), the original face coefficient has a nonzero term of order z, by \(1-u\tanh(4zu)=1-4zu^2+O(z^3)\) and the even conditional angle weighting \(\cosh(4zu)\). For the original magnetic term \(zW_p\) in \(BH\) units the resulting coefficient is of order \(z^2\). The proof neither flags an irrelevant Haar observable as stress nor claims this is the signed electric-minus-magnetic response.

## 4. Consequence for an actual uniform mixing proposal

At each finite spatial torus define the usual one-link TV influence as the supremum over exteriors differing only at that other link, as in the [standard TV influence criterion, Hayes §1](https://www.cs.unm.edu/~hayes/papers/EigenvalueDobrushin/EigenvalueDobrushin-FOCS06.pdf#page=1). The exact smooth positive conditional near the constructed exterior and continuity in all the changes make (4) valid as a lower bound even for the locally essential supremum. In the fixed-separation larger-torus limit it is at least \(c_z/r^2\) for all sufficiently distant parallel links (constants independent of direction). Restrict to finitely many links with separations \(r\le R\) first, then take the larger torus. A lattice spherical shell has order \(r^2\) candidate links, or count dyadic boxes if avoiding pointwise shell estimates. Consequently there is no volume-uniform finite row sum of deterministic one-link TV influences, let alone one below one. The plaquette response has the same nonsummable worst-exterior order. This is stronger than failure of a power metric for the radius: it concerns the **normalized link law** of the original Wilson construction.

This result is consistent with the [retained link collar result](2026-12-14-wilson-retained-link-odds.md), whose exponentially good collar is averaged over the actual law. The test exterior is coherent over growing regions and does not carry a proved positive Gibbs probability as its region grows. Coherent fields, rare-event relative amplification and the exact \(z=0\) center cancellation are handled explicitly; (4) cannot be read as averaged transmission. The Green-square mechanism has a massless comparator and does not diagnose a physical gap of any kind. The positive Bohr spectrum, its cross-orbit part, calibration, hidden states, the inverse-5/2 budget and the common threshold are all untouched. The useful next test is to bound the **source-weighted** occurrence and connected propagation of coherent regions, or to demonstrate a cancellation in the full signed normalized source rather than attempt another deterministic uniform conditional-influence argument.

The [independent finite-matrix and source checks](verify-wilson-coherent-two-link-influence-2026-12-14.mjs) compare actual twisted tori to the determinant-lemma expression, reconstruct scattering from dense six-dimensional matrices, and check the source-sign distinction by projected Haar quadrature. The latter quadrature is a diagnostic only; the strict covariance signs follow analytically from monotonicity.

**Replay:** 18 full scalar-matrix versus local determinant checks (worst absolute discrepancy 1.35e-12), four fully coupled noncommuting rotation pairs (worst discrepancy below 2.4e-13), 84 arbitrary-axis dense scattering checks, five normalized source quadratures and five Fourier-tail diagnostics. Some finite tori at separations of order their size have special twist cancellations, explicitly verified here; they do not permit taking the large-volume and large-separation limits in the opposite order.
