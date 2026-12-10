# Uniform original-period screening across plaquette-free Wilson interfaces

December 10 UTC · Track A C/D1 · actual interacting compact SU(2) Wilson subcomplexes. The [single-neck calculation](2026-12-03-actual-connected-wilson-neck-gibbs-obstruction.md) retained a component-dependent ratio of charged to singlet heat traces. That ratio can be eliminated. An entire cut of plaquette-free spatial links or corridors can be removed with an explicit bound on the **original-period positive low-Bohr measure of a signed complete mark**, with no bound on the sizes, thermal excitation counts or internal magnetic couplings of the remaining components. For two separated sides the same price controls the full ambient connected covariance, not just its conditional part. This is a restricted separator theorem, not a claim about cutting magnetically active links in the intact torus.

## 1. Exact gluing with all magnetic couplings inside the remaining graph

Use probability Haar and the [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349) on a finite compact SU(2) spatial subcomplex with the original integer time period \(N\). Let \(\mathcal C\) be a finite set of spatial edges meeting **no spatial magnetic plaquette**, extended through the entire time period; all their temporal plaquettes remain, at coupling \(\beta>0\). One may instead take disjoint such degree-two corridor interiors: a corridor \(e\) of \(\ell_e\) edges joins two retained vertices (possibly the same vertex), with the other vertices having no other incident spatial edges. The rest \(\mathcal G_0\) is arbitrary. Distinct corridors may meet at retained vertices and form cycles together with \(\mathcal G_0\). No internal spatial coupling is weakened, deleted or treated as small. Use time spacing \(a>0\).

Normalize each temporal spatial-link convolution to have trivial eigenvalue one. Its highest-weight \(j\) eigenvalue is \(k_j=I_{j+1}(\beta)/I_1(\beta)\) by the SU(2) class integral; \(d_j=j+1\). The kinetic Peter–Weyl projections on the removed edges commute with the exact step and all site Gauss averages, precisely because the magnetic multiplier does not depend on those edges. A degree-two vertex along a corridor forces the two labels to agree and contracts the representations once, with no dimension factor along the interior. At the ends retain the full tensor of incident carrier spaces at that vertex, even when several ports share a root; do not project independently at each port. This is the ordinary [spin-network subdivision and invariant tensor rule](https://arxiv.org/abs/gr-qc/9411007), not a truncation to absent charges.

On the partial Hilbert space of \(\mathcal G_0\), with Gauss averaging at all vertices except the ports, write \(T_0\) for the complete gauge-equivariant Wilson transfer. Its strictly positive integral kernel on the partial quotient has a unique positive top eigenfunction, invariant also under the remaining port group. Thus after dividing by that top, \(A_0\) is a contraction whose vacuum belongs to the fully invariant subspace. In each corridor pattern \({\bf j}\), let \(\mathcal H_{\bf j}=[\mathcal H_0^{\rm partial}\otimes R_{\bf j}]^{G^{\rm ports}}\) with \(R_{\bf j}\) the tensor of all endpoint carriers and duals, and use \(A_{\bf j}=(A_0\otimes I)|_{\mathcal H_{\bf j}}\). The connected normalized transfer in this pattern is exactly \(k({\bf j}) A_{\bf j}\), where \(k({\bf j})=\prod_e k_{j_e}^{\ell_e}\). The all-zero sector has top one and no other sector exceeds it. This identifies the actual connected vacuum normalization; trace ratios below do not change when all transfers are scaled by the same constant.

## 2. Uniform domination of the actual port trace

Let \(X(g)\) denote the unmarked remaining-graph thermal trace twisted by the single vector \(g=(g_v)\) of port transformations, with internal Gauss averages retained. It is **pointwise nonnegative**: in the positive Wilson path integral insert the twisted endpoint identification at each retained port, and integrate the same positive kernels and magnetic weights. This follows without requiring that the characters used to project a sector be nonnegative. Haar averaging \(X\) over the ports gives \(Z_0=\operatorname{Tr}_{\mathcal H_{\bf0}} A_{\bf0}^N>0\). Using exact Haar projection, the sector trace before the scalar corridor factors is
\[
 Z_{\bf j}=\int X(g)\prod_{(v,e)\ {\rm port}}\chi_{j_e}(g_v)\ dg.
\]
SU(2) characters are real and self-dual. Simultaneous incidence at the same root uses the **same** \(g_v\) in every factor. Thus
\[
 0\le Z_{\bf j}\le Z_0\prod_e d_{j_e}^2 .
\]
The lower bound is by the actual invariant-subspace trace. The upper bound is by \(|\chi_j|\le d_j\) against \(X(g)\ge0\), so it is uniform in the complexity of the components and their neutral Gibbs heat traces.

For a complete bounded path mark \(F\) on the remaining graph, gauge invariant on its whole stencil and supported in a true \(h\)-step block, use the associated insertion \(B\), with the same actual signed normalization and all temporal links and blank clearances. It may be a signed sum. There is no stepwise mark approximation. It preserves the port tensor pattern. Let \(F_1,\overline F_2\) be the true path mark and its time-reflected conjugate in the two separated blocks (take enough blank clearance for the chosen stencils). Put \(m=N-2h\), and fix one permitted split of the blank steps \(v,m-v\), both nonnegative. Let
\[
 M_0=\mathbb E_{\mathcal G_0,N}|F_1\,\overline F_2|
\]
in the **unmarked, fully Gauss-invariant** remaining-graph Wilson law at the very same period. This is a separated absolute-source envelope, not an uncontrolled ratio of extensive heat traces. In the twisted trace with the two genuine marked blocks, take absolute values under the same positive path integral. Then Haar averaging its upper envelope gives \(Z_0 M_0\). Because the reflected packet is \(B^*\), the projected two-mark trace is nonnegative, even for a sign-changing mark. Consequently every pattern, before its corridor factors, satisfies
\[
 0\le Q_{\bf j}:=\operatorname{Tr}_{\mathcal H_{\bf j}}
       (A_{\bf j}^{m-v} B_{\bf j} A_{\bf j}^{v} B_{\bf j}^*)
 \le Z_0 M_0\prod_e d_{j_e}^2 .                                    \tag{1}
\]
This applies to the actual finite-regulator scalar if its entire support lies in \(\mathcal G_0\); its multiplier is unchanged. The upper bound does not replace \(M_0\) by the unguarded local squared norm exposed by the [ultraviolet cost](2026-12-10-native-ultraviolet-forward-cost.md).

## 3. The original-period positive-frequency estimate

Set
\[
 b_e=\sum_{j\ge1} d_j^2 k_j^{N\ell_e},\qquad D=\prod_e(1+b_e)-1 .
\]
The full partition is \(Z_{\rm full}=\sum_{\bf j} k({\bf j})^N Z_{\bf j}\). Hence \(p_0=Z_0/Z_{\rm full}\in[(1+D)^{-1},1]\). No independence of the labels is assumed: the upper envelope is what factorizes.

Write \(\mathcal W_{\rm full}\) and \(\mathcal W_0\) for the **lower-energy row** forward measures of the original transfer and of its fully trivial sector: with pair \(i,j\) and \(\lambda_i>\lambda_j>0\), use physical \(\omega=a^{-1}\log(\lambda_i/\lambda_j)\) and weight \(Z^{-1}\lambda_i^{m}|B_{ij}|^2\). Every slab insertion in pattern \({\bf j}\) includes \(k({\bf j})^h\), not just the two blank arcs. Accordingly its total unnormalized pair weight is multiplied by \(k({\bf j})^N\). The scalar shift cancels exactly in \(\omega\). In the trace (1) the same forward pair gets an extra factor \(\exp(-av\omega)\), and all other spectral terms are nonnegative. Equal-energy pairs, even inside degenerate spaces, are **not** assigned positive frequency. Thus at any \(\Omega>0\) the complete forward measure obeys
\[
 \mathcal W_{\rm full}=p_0\mathcal W_0+\mathcal W_{\ne{\bf0}},\qquad
 \mathcal W_{\ne{\bf0}}((0,\Omega])\le p_0D\,e^{av\Omega}M_0,\qquad
 \mathcal W_0((0,\Omega])\le e^{av\Omega}M_0.                        \tag{2}
\]
These statements retain **all common energies**, including an arbitrary growing spectator volume and charged near-resonances. They bound the variation of the two measures on the entire positive band by \(2De^{av\Omega}M_0\) (total variation norm here means the mass of the absolute signed measure). In particular the same bound applies to any bounded signed frequency test of modulus at most one supported in the band. No replacement period or assumption about a vacuum-dominated trace enters.

For two different complete marks F,G on the same block clock, define their mixed measure by replacing the squared entry by the product of the first entry and the complex conjugate of the second. Cauchy–Schwarz over all pairs in the band, separately for the nonzero-pattern part and the neutral part, gives the same variation estimate with $M_0$ replaced by $\sqrt{M_{0,F}M_{0,G}}$. This bounds all signed mixed tests in that band, not only a positive expectation with one repeated mark.

## 4. Actual size of the screen; the ambient covariance too

From the [modified Bessel recurrence](https://dlmf.nist.gov/10.29), \(\rho_n=I_{n+1}/I_n\) solves \(\rho_n'=1-\rho_n^2-(2n+1)\rho_n/x\). For \(n\ge1\) the positive root of the right side is \(u_n=x/[n+1/2+\sqrt{(n+1/2)^2+x^2}]\). This root is strictly increasing in \(x\), and \(\rho_n(x)\sim x/(2n+2)<u_n(x)\) at small \(x\). A first upcrossing is impossible, so \(k_j=\prod_{n=1}^j\rho_n(\beta)\le (1+3/(2\beta))^{-j}\). With \(z_e=(1+3/(2\beta))^{-N\ell_e}\) one has
\[
 b_e\le (1+z_e)/(1-z_e)^3-1\le32z_e\quad(z_e\le1/2).
\]
Thus \(\log(1+D)\le \sum_e b_e\); for \(N=L/a\) and \(\beta=O(\log(1/a))\) with \(L\) fixed and positive, even length-one truly bare links have exponentially small charge price in \(L/(a\beta)\). A polynomial number of such links can be paid at once. This estimate is conditional on the **absence of spatial plaquettes on the corridors**, not on weak coupling inside either component. A physical uniform absolute error additionally needs a compatible upper bound on \(M_0\) for the actual selected mark; no such bound is inferred from bare scaling.

For the real-space analogue, work in temporal gauge except for the retained twisted closure \(g_v\). For each bare link independently integrate its \(N\) spatial-link steps against the exact positive temporal convolution and its twisted closure. Its contribution is \(\sum_{j\ge0}k_j^N\chi_j(g_u)\chi_j(g_v)\), because the trace on \(V_j\otimes V_j^*\) is that product, not \(d_j\) times it. Orthogonality at every degree-two interior vertex gives the same formula with \(N\ell_e\). Its difference from one is bounded by \(b_e\) for every value of the actual port holonomies. Integrating all corridors gives the actual marginal relative to the remaining components' Wilson law \(Q\) with density proportional to the product of these factors. If all \(b_e<1\), set
\[
 \delta=\sum_e\log\big((1+b_e)/(1-b_e)\big),\qquad
 e^{-\delta}\le dP/dQ\le e^\delta .
\]
If the cut separates two sides, \(Q\) is a product across the two sides. For complete signed marks \(F,G\) on respective sides with finite second moments, centering at their \(Q\)-means and using the relative bound gives
\[
 |\operatorname{Cov}_P(F,G)|\le(\varepsilon+\varepsilon^2)
           \sqrt{\operatorname{Var}_QF\operatorname{Var}_QG},
 \qquad \varepsilon=e^\delta-1 .
\]
Indeed the two \(P\) mean shifts are each at most \(\varepsilon\) times the corresponding standard deviation, and the product centered under \(Q\) is bounded by \(\varepsilon\) times their product. The covariance is **ambient**, integrating the true port and interior laws; no conditioning discards common exterior means. Arbitrarily many internal magnetic interactions and closed spatial routes on each side are retained. The same relative density comparison bounds each $M_0$ by $e^\delta$ times the corresponding actual original connected absolute-source envelope, including when deleting the corridors does not disconnect the remaining graph. A dense cut in the homogeneous torus does not meet the hypotheses.

## 5. What the test excludes and what remains

This eliminates the component-volume heat-trace ratio in the previous bare-neck argument, generalizes to several routes, and controls the actual separated positive low-frequency measure as well as plain covariance. It explains why small charged traffic through a true bottleneck may coexist with large low-energy source weight: the unchanged all-trivial corridor sector in (2) can itself contain the whole neutral spectrum. For example the [actual magnetically pinned Wilson oscillator](2026-12-09-wilson-pinned-typical-neutral-oscillator.md) can remain on one side while the bridges are suppressed. Maxwell, a logarithmically soft gapless component, a hidden low state, or neutral common spectral weight can likewise remain on that side; charged screening is not mass generation. Adding arbitrary coherent fields, full Gibbs mixing or signed magnetic interactions **inside** a component does not change the proof. No rare-event clipping or raw perimeter Wilson-loop ratio appears.

The first place the mechanism fails on a fully active spatial interface is exact: a spatial fundamental plaquette through a selected edge maps the trivial constant spin-network state to its nonzero fundamental loop state with \(j_e=1\). Thus already its first magnetic derivative fails to commute with the \(j_e=0\) projection; it is not a conserved corridor label in the full transfer. High unweighted local source norms, nonconserved magnetic rerouting and surviving within-sector neutral transmission are not paid by (1)–(2). The next decisive test is whether nonzero magnetic crossing terms allow a **relative source-weighted substitute** for the conserved-sector price, with neutral rerouting retained; do not delete active faces to declare the intact torus screened. The inverse-5/2 moment and the mass gap are not established. The [fixture](verify-wilson-bare-interface-screen.mjs) uses independent character-polynomial/Clebsch–Gordan evaluations, exact guard-window arithmetic and numerical Bessel checks. These are checks of supporting algebra, not external review or simulations of the full torus; a separate proof referee is pending.
