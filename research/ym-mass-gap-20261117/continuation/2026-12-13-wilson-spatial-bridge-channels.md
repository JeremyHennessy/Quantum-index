# Full Wilson spatial screening of a nonsinglet bridge, with the singlet left intact

December 13, 2026 UTC · Track A C/D1 · exact base cea21a77ed43c925fb00bdf67376a77d48f1b13d · research only.

**Result.** In the original homogeneous four-dimensional SU(2) Wilson law, a straight spatial bridge between two elementary marked plaquettes screens the entire transported **adjoint** curvature pairing at rate \(\exp[-cL/(1+\beta)]\) in its actual exterior \(L^2\) norm, including every rare staple configuration and an arbitrary square-integrable retained-source multiplier. The exact singlet component is instead the product of the two untransported scalar plaquette traces; its full connected covariance survives with coefficient one. For every positive irrep label the same argument gives an exponential bridge factor. This is a genuine physical-separation bound for an explicitly resolved nonsinglet channel, **not** an ambient decay bound for the normalized scalar stress.

## 1. Actual full law, no cycle resampling or removed plaquettes

Use the nonaliasing original periodic Wilson law at \(\beta\ge1\), with all ordinary plaquettes and normalized Haar links, on the [native joint marked-action pages](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md). More generally the bridge identity itself needs only finite volume, positive Wilson coefficients, and the stated incidence. Let \(\gamma\) be \(L\) consecutive links along one coordinate direction, without repeating an edge. A plaquette's two parallel links are offset **transversely**, so any one such face sees at most one bridge link. Select just \(\gamma\), and let \(E\) include every other original link. A terminal loop \(A\) at vertex \(x\) and \(B\) at vertex \(y\) both avoid the bridge edges. Elementary plaquettes in a plane transverse to the bridge are explicit examples. Denote the actual transport by \(U_\gamma\), in the convention \(U_\gamma\mapsto g_xU_\gamma g_y^{-1}\).

Since the bridge links are plaquette disjoint, their conditional law is a product of the exact heat baths
\[
 d\mu_e(U\mid E)\propto \exp(\beta\,U\cdot S_e)\,dH(U),\qquad
 S_e=\sum_{p\ni e}B_{ep},\quad \kappa_e=\beta|S_e|\le6\beta.
\]
Here \(B_{ep}\) is the true oriented complementary three-link staple, of unit norm. No small-field or gauge-unfixing assumption is made. Write \(U=M_eV\) for \(\kappa_e>0\), where \(M_e=S_e/|S_e|\) and \(V\) has the central density proportional to \(e^{\kappa_e\operatorname{Re}V}\). At \(\kappa_e=0\) use Haar and any \(M_e\). For a negatively oriented step use the inverse, with the corresponding reversed order. All end fields and staples are allowed to be correlated in \(E\).

## 2. Character-resolved conditional transport

For the unitary highest-weight \(n\) representation \(D_n\), centrality and Schur's lemma give \(\mathbb E[D_n(V)\mid E]=r_n(\kappa_e)I\), where
\[
 r_n(\kappa)=I_{n+1}(\kappa)/I_1(\kappa).
\]
This ratio follows by the explicit \(\mathrm{SU}(2)\) angular Haar integral since \(\chi_n(\theta)=\sin((n+1)\theta)/\sin\theta\). Positivity for positive \(\kappa\) is from the Bessel series; define \(r_0(0)=1,\ r_n(0)=0\) for \(n>0\). Conditional independence, applied to the actual ordered matrices, gives
\[
 \mathbb E[D_n(U_\gamma)\mid E]
       =\left(\prod_{e\in\gamma} r_n(\kappa_e)\right)D_n(M_\gamma).
 \tag{1}
\]
The order in \(M_\gamma\) is the geometric order of the true oriented staples; no common axis or Abelian alignment is asserted.

For \(n\ge1\), the standard [Amos-type Riccati bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC4047631/) in the [earlier explicit form](2026-12-11-wilson-surface-signed-neutral-response.md) gives
\[
 \frac{I_{j+1}(\kappa)}{I_j(\kappa)}
 \le \exp[-\operatorname{arsinh}((j+1/2)/\kappa)],\qquad j\ge1.
\]
Use \(j=1,\dots,n\) and \(\kappa\le6\beta\) to obtain
\[
 0\le\prod_e r_n(\kappa_e)
       \le e^{-n L/(8\beta)}.
 \tag{2}
\]
Here \(\operatorname{arsinh}(1/(4\beta))\ge1/(8\beta)\) for \(\beta\ge1\); zero staples give exact zero at any positive label. The \(n=0\) channel has factor **one**, not a limiting version of (2).

For arbitrary retained end fields \(f_x,g_y\) transforming in \(D_n\), the exact \(\mathbb E[\langle f_x,D_n(U_\gamma)g_y\rangle\mid E]\) is the same real or complex scalar factor times \(\langle f_x,D_n(M_\gamma)g_y\rangle\). In particular for every retained \(G\in L^2\), there is an actual-law bound
\[
 \left|\mathbb E[\overline G\,\langle f_x,D_n(U_\gamma)g_y\rangle]\right|
 \le e^{-n L/(8\beta)}\|G\|_2\|f_x\|_4\|g_y\|_4 .
 \tag{3}
\]
The estimate is source weighted, with no summation over ambient configurations before the exact inner elimination. For a finite direct sum of such covariant components, add (3) with the true weights; no singlet term is included in the decay bound. This uses familiar compact heat-bath harmonic machinery, including the [previous repeated-link elimination](2026-12-05-native-repeated-link-polynomial-elimination.md), but resolves the individual bridge channels and their actual exterior norms rather than a fixed-degree tensor approximation.

## 3. Both original ordinary sources and the exact undamped term

Write unit quaternions \(A=(a_0,\mathbf a)\), \(B=(b_0,\mathbf b)\). The **literal doubled bridge loop** has
\[
 Y_{A\gamma B\gamma^{-1}}=\Re(AU_\gamma B U_\gamma^{-1})
       =a_0b_0-\mathbf a\cdot\operatorname{Ad}_{U_\gamma}\mathbf b .
\]
The two factors of the same bridge are not independent copies. Since the adjoint highest weight is 2, equation (1) gives its conditional mean exactly:
\[
 E[Y_{A\gamma B\gamma^{-1}}\mid E]
   =a_0 b_0-\left(\prod_e r_2(\kappa_e)\right)
              \mathbf a\cdot\operatorname{Ad}_{M_\gamma}\mathbf b .
 \tag{4}
\]
For elementary end plaquettes \(|\mathbf a|^2\le2(1-a_0)\) and likewise for \(B\), so \(\|\mathbf a\|_4,\|\mathbf b\|_4\le C\beta^{-1/2}\) by the genuine joint-action budget. Thus the uniform \(L^2(E)\) error in replacing the conditioned doubled loop by the **actual random product** \(a_0b_0\) is at most \(C\beta^{-1}e^{-L/(4\beta)}\). In particular
\[
 \left| E[Y_{A\gamma B\gamma^{-1}}]-(E a_0)(E b_0)
                  -\operatorname{Cov}(a_0,b_0)\right|
       \le C\beta^{-1}e^{-L/(4\beta)}.
 \tag{5}
\]
With \(La\) bounded below by a fixed positive spatial distance and the native logarithmic coupling, this error beats any prescribed mesh power, including polynomial source amplifications. It is not a bound on the covariance on the left after moving it to the other side: it says that the gauge-singlet ambient covariance is **the precisely retained channel**. The same conclusion holds in physically weighted end tests wherever the individual \(L^4\) and external \(L^2\) budgets have at most polynomial mesh cost. It does not require the end *scalar* conditional means to decouple.

## 4. The obstruction occurs in genuine loop dynamics, not just a chosen long operator

For a once-per-edge oriented loop \(\ell\), normalize its real trace \(Y_\ell\) and write \(D_\ell=1-Y_\ell\). Vary one of its links \(e\). Both this loop and each incident plaquette are linear in that one unit quaternion, so the gradient dot product is \(Y_{\ell\ominus_e p}-Y_\ell Y_p\), with the complementary concatenation word \(\ell\ominus_e p\) evaluated with its exact backtracking reductions. This is the linkwise quaternion version of the [finite-N loop integration equation](https://arxiv.org/abs/2202.00880). For retained partner \(G\) independent of all links in the present \(\ell\), integration by parts and recentering give the exact identity
\[
 C_\ell=\rho\,\mathbb E_{(e,p)} C_{\ell\ominus_e p}
           -\rho\,\mathbb E_{(e,p)}\operatorname{Cov}(Y_\ell D_p,G),
 \quad
 C_\ell=\operatorname{Cov}(D_\ell,G),\quad
 \rho=6/(6+3/\beta),
\]
where \((e,p)\) is uniform on a loop edge and one of its six incident plaquettes. This follows from \(\Delta_eY_\ell=-3Y_\ell\); the independent-partner zero contact holds only for the current links. Iteration on simple loops does not license erasing exits that have repeated links. A \(3\times1\) unit-width rectangle, deformed at the middle bottom edge by its middle plaquette, is exactly two elementary end loops joined by the now doubly traversed middle top edge after reduction (a cyclic choice of root may change the written word). The exit already has a singlet product as in (4) with coefficient one. Its noise attenuation is only in the adjoint; with bridge length one there is not even a vanishing upper for that adjoint factor as \(\beta\to\infty\) on strong staples. Thus neither \(\rho<1\) for the continuing branch nor nontrivial-color transport decay justifies discarding the early singlet exit or the separate \(Y_\ell D_p\) source term. Generic loop concatenations can have interacting or bent bridges and require separate analysis.

This is a concrete physical-separation test of the [finite exterior-color stress representative](2026-12-13-wilson-exterior-polylog-color.md). It pays nonsinglet transport on genuine straight bridges and isolates the unpaid neutral moment without a perimeter assumption, no individual excitations discarded, no rare-field loss, and no fit to a thermal spectrum. Maxwell and logarithmically soft scalar states may carry all their original weight in the undamped channel; the estimate supplies no connected scalar upper, physical inverse-\(5/2\) moment, common threshold or mass-gap result. Next test original connected couplings between the retained scalar end products, not a sharper one-link character bound.

[Fixture](verify-wilson-spatial-bridge-channels.mjs): 10,272 native incidence cases, 168 numerical positive-label Bessel checks, 28 adjoint Haar moments, 299 signed loop-deformation identities, and 175 unitary rotation examples. These are consistency checks alongside the analytic proof, not a simulation of the ambient four-dimensional Wilson law or external review.
