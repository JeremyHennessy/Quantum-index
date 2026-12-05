# Shared Wilson crossing tracks produce a joint tree-interface covariance matrix

December 5, 2026 UTC · Track A C/D1 · base ce705a13347c2464f28cf51af6864be059b8080b. The [shared-track Gram](2026-12-05-wilson-bipartite-shared-crossing-gram.md) proves exact positivity but not the normalized multi-face kernel. For two full-strength adjacent pulses on every face of a transverse tree, this batch obtains the **joint** weak-coupling kernel with the same crossing tracks used in adjacent faces. It is not the product of single-edge radial kernels. It gives a relative comparison on a growing profile cap, and an actual ambient signed-observable comparison for each fixed tree.

## Genuine two-time Wilson action and the tree variables

Retain the full Wilson actions on both sides, all crossing kinetics, the original compatible period, and a nonaliasing seam tree with k active faces whose vertices are crossing spatial tracks. Activate these faces at times 0 and 1 at strength \(\beta\); other crossing magnetic faces stay absent. As in the [exact long-arc comparison](2026-12-05-wilson-full-strength-two-pulse-neutral-seam.md) and shared-track result, open only the complementary crossing arcs. The resulting normalized original-period side-law error is relative \(O(\eta)\), \(\eta=k_{\mathrm{tracks}}\epsilon_{N-1}+m\epsilon_N\), when small, with m the total crossing tracks. It is priced per distinct active track once, against the positive full-strength insertions before integration, and does not erase interactions of the interiors.

Orient the tree from its root, and independently fix the left and right side trees at time 0 to identity. Use the actual side temporal connectors to express the time-one edges \(L_e,R_e\) in those initial frames. Their conjugacy angles are ordinary side temporal-plaquette angles. In the opened law the \(X_v^0\)'s start as independent Haar. Change variables to \(H=X_{\rm root}^0\) and \(D_e=X_v^0(X_u^0)^{-1}\) on each edge \(u\to v\). By recursive Haar translations these are product Haar; there is no cycle constraint. Dividing the first magnetic pulse by its Haar normalizer on each edge makes the \(D_e\) independent \(k_\beta\) variables with \(H\) Haar, where \(k_\beta(U)\) is proportional to \(e^{\beta\operatorname{Re}U}\). Write \(X_v^1=\exp(\xi_v/\sqrt\beta)X_v^0\); the underlying increments are independent \(k_\beta\) draws, independent of \(D,H\), by centrality. This is an independence of crossing-track variables **conditional on both side histories**, not of side fields or faces.

Let \(z_e=\sqrt\beta\log D_e\), \(\ell_e=\sqrt\beta\log L_e,\ \rho_e=\sqrt\beta\log R_e\). With the fixed side gauge frame the next face is the product
\[
 \exp(\ell_e/\sqrt\beta)\exp(\xi_v/\sqrt\beta)
 \exp(-\operatorname{Ad}_{X_v^0}\rho_e/\sqrt\beta)\,
 D_e\,\exp(-\xi_u/\sqrt\beta).
\]
No shared \(X_v^0\) is cloned. For bounded profiles the rescaled first-order log is \(\ell_e-\operatorname{Ad}_H\rho_e+z_e+\xi_v-\xi_u\). The angle-density Gaussian limit for each true link uses the same compact [Bessel and Haar localization](2026-12-05-wilson-adjacent-pulse-thermal-scalar-covariance.md). Write A for the oriented edge-vertex incidence matrix, \(C=2I+AA^{\!*}\), acting independently on three colors. The independent scaled \(z,\xi\) limits are standard real three-dimensional normals. Their combination \(z+A\xi\) has covariance \(I+AA^{\!*}\). Integrating the second pulse \(e^{-\|\ell-\operatorname{Ad}_H\rho+z+A\xi\|^2/2}\) over these Gaussian variables gives
\[
 B_G(\ell,\rho)=\det(C)^{-3/2}K_G(\ell,\rho),\qquad
 K_G(\ell,\rho)=\int\exp\!\left[-\tfrac12
   \langle\ell-\operatorname{Ad}_H\rho,C^{-1}(\ell-\operatorname{Ad}_H\rho)\rangle\right]dH .
\]
This displays both a coupled edge covariance and one **common** frame. Neither is obtained from two independent copies of each shared face. Character recoupling of shared links is classical (see [Oeckl–Pfeiffer](https://arxiv.org/abs/hep-th/0008095)); this statement identifies the normalized two-time thermal limit in the stated geometry.

## Relative approximation on a genuinely growing prescribed cap

Let \(B_\beta\le1\) be the raw expected second pulse after dividing only the first-pulse constants; \(K_\beta=B_\beta/B_\beta(0,0)\). Suppose \(k\le\beta^{1/32}\), vertex degree bounded by six, and each \(\ell_e,\rho_e\) has norm \(\le S=\beta^{1/96}\). Cap \(z_e,\xi_v\) at \(R=\beta^{1/24}\). Standard \(k_\beta\) tails and Gaussian tails give total discarded mass at most \(C k e^{-cR^2}\). On the cap the independent scaled link log-density comparison costs \(O(k(1+R^4)/\beta)\) in log ratio. By telescoping along a tree path \(X_v^0\) is within distance \(CkR/\sqrt\beta\) of H. Therefore replacing \(\operatorname{Ad}_{X_v^0}\rho_e\) by \(\operatorname{Ad}_H\rho_e\) costs \(O(kRS/\sqrt\beta)\) in scaled logs. The remaining exact face is a product of a fixed number of exponentials, with total local squared action expansion error \(O(k R^3/\sqrt\beta+R^4/\beta)\) per edge, using S≤R. The cumulative log error is \(O(\beta^{-5/16})\) from \(k^2R^3/\sqrt\beta\), plus the smaller density and quartic errors. The root displacement is small without treating its accumulated rotations as independent.

The graph Laplacian bound puts \(C\) between \(2I\) and \(14I\). Therefore \(B_G\ge \exp[-C' k(1+S^2)]\) on the prescribed cap. Since \(kS^2\le \beta^{5/96}\) and \(R^2=\beta^{1/12}\), the dropped tails are negligible **relative** to this normalizer. Comparison before and after normalizing at the two identity histories gives \(K_\beta/K_G=1+O(\beta^{-1/4})\) on the cap. This is a controlled relative prescribed-profile comparison on a growing tree, not globally relative for growing typical side marginals; rare profile errors would need a separate source budget.

For a fixed tree, \(K_\beta\le 1/B_\beta(0,0)\le C_k\). The actual side log arrays are tight uniformly in the rest of the side volume because each mark is the log of a temporal rectangle with the one-face thermal moment bound. Compact convergence and boundedness therefore give \(L^2(\mu_L\otimes\mu_R)\) kernel error \(o(1)\) against the actual unmodified side laws. Both tilted normalizers are bounded below by the compact-core mass, with constants allowed to depend on the fixed tree. For arbitrary signed marks of the complete respective side histories, the fully normalized actual covariance differs from that computed with \(K_G\) against those same side laws by \(C_k(o(1)+\eta)\|F\|_{2,L}\|G\|_{2,R}\); use the bilinear operator bound for the kernel and the relative-period comparison. This statement keeps the correlated side fields, but does **not** establish their connected decay.

## Explicit disjoint-edge prescribed signal

On a consistently oriented path \(C=4I-\mathrm{Adj}\). Take only \(\ell_e\) on edge e and \(\rho_f\) on edge f nonzero. Dividing out the two self-factors gives
\[
 \frac{K_G(\ell,\rho)}{K_G(\ell,0)K_G(0,\rho)}
  = \frac{\sinh h}{h},\qquad
 h=(C^{-1})_{ef}|\ell_e||\rho_f|.
\]
The common Haar conjugation rotates one axis uniformly, giving this angular integral and quartic cross coefficient \((C^{-1})_{ef}^2/6\). It is strictly positive, including for distinct edges. The Neumann walk expansion gives
\[
 4^{-(d+1)}\le (C^{-1})_{ef}\le \tfrac12\,2^{-d},\qquad d=|e-f|.
\]
Exactly one shortest walk supplies the lower estimate; at most \(2^j\) walks of length j gives the upper. This is a quantitative cross-edge response **when both profiles are prescribed**, not actual thermal correlations of two remote probes. Full-seam cycles, ordinary typical physical-scale profiles, and the complete signed normalized stress trace remain open. A Gaussian can share this mechanism, so it does not establish mass generation.

Separate internal review checked both the exact tree reduction and the growing relative cap. [Numerical diagnostics](verify-wilson-shared-tree-adjacent-pulse-kernel.mjs): 4,800 reconstructions, 4,800 compact linearizations, 19,600 path resolvent checks, 180 angular checks and 49 growth checks. These are internal checks, not peer review.
