# The ordinary exterior staple term carries the entire leading soft Maxwell benchmark

December 18, 2026 UTC · Track A/C–D1 · one exact nonlinear identity in the compact spatial SU(2) Wilson theory, plus an exact transverse Maxwell spectral falsification. The Maxwell conclusions do not impose its spectral density on Wilson.

## 1. An exact smooth split of the actual ordinary magnetic stress

On a periodic nondegenerate cubic regulator put \(w_p=1-\mathrm{ReTr}(U_p)/2\), \(W=\sum_p w_p\), and \(W_e=\sum_{p\ni e} w_p\) for the four spatial faces incident on link \(e\). In outward conventions rotate/invert the four complementary paths consistently so \(w_p=1-u_e\cdot s_{e,p}\) with unit quaternions \(u_e,s_{e,p}\in S^3\). Each \(s_{e,p}\) uses the other links, never \(e\), and transforms in the same two-ended way as \(u_e\). This is the classical linear staple algebra used, for example, in [Kennedy–Pendleton updates as described by de Forcrand and Jahn](https://arxiv.org/pdf/hep-lat/0308033#page=3); no priority claim for that algebra. Write \(S_e=\sum_p s_{e,p}\), \(r_e=|S_e|\), \(z_e=u_e\cdot S_e=4-W_e\). On the unit round metric,
\[
 |\nabla_e W|^2=r_e^2-z_e^2,\qquad
 T_e:=\sum_{p<q\ni e}|s_{e,p}-s_{e,q}|^2=16-r_e^2 .
\]
The second quantity is gauge invariant and measurable with respect to the exterior of \(e\). These imply
\[
 8 W_e=|\nabla_e W|^2+T_e+W_e^2,\qquad
 W=\frac1{32}\sum_e\big(|\nabla_e W|^2+T_e+W_e^2\big).
\]
These are exact equalities of smooth multipliers on the original compact configuration space (including \(r_e=0\)). They retain the nonlinear normal-curvature term \(W_e^2\); no Taylor approximation or reweighted law is involved. For the actual homogeneous signed rest stress one may multiply the second identity by \(2\kappa/\sqrt V\), centering as required, since only the stationary Hamiltonian term is excluded from nonzero-frequency rest transitions in the [original rest comparison](2026-12-18-wilson-two-packet-exact-momentum.md). The three resulting spectral vectors must be added with their cross terms.

This also isolates why the local excess is not that exterior source. The actual single-link excess is \(D_e=r_e-z_e\), with \(0\le D_e\le W_e\). Without division by a possibly zero staple,
\[
 D_e=\tfrac18 |\nabla_e W|^2+\tfrac18D_e(2W_e-D_e),\qquad
 4-r_e=\tfrac18 T_e+\tfrac18(4-r_e)^2 .
\]
When the link is a conditional minimizer, \(D_e=|\nabla_e W|=0\) but \(T_e\) can be positive. In the [genuine coherent flux example](2026-12-18-wilson-null-excess-coherent-flux.md) the same statement holds for qualifying collections of links. Small \(W_e\) can bound the static absolute remainder on a configuration; it cannot by itself bound its relative stress weight in an arbitrarily small spectral shell, and the exterior term is present even then.

## 2. The sharp spectral obstruction is on the actual exterior mark of this split

Linearize only for the separate noncompact, massless, transverse Maxwell control. On the finite torus remove harmonic zero modes (the curl kills them), put \(L=d^*d\) on transverse 1-forms, and choose unit speed with \(\epsilon(p)=\sqrt{\lambda(p)}\), \(\lambda(p)=4\sum_{j=1}^3\sin^2(p_j/2)\). The quadratic magnetic energy is \(W^{(2)}=\tfrac12\langle A,LA\rangle\); the linear force is \(LA\). The compact identity's fourth-order term \(W_e^2\) vanishes at quadratic order, so the two actual quadratic rest marks inherited from the exact split are
\[
 F^{(2)}=\tfrac1{32}\langle A,L^2A\rangle,\qquad
 T^{(2)}=W^{(2)}-F^{(2)} .
\]
Common centering, \(\sqrt V\) and multiplicative normalizations cancel in amplitude ratios. In a real transverse normal-mode basis these are simultaneous diagonal quadratic forms in oscillator coordinates, not operators diagonal in energy. Each nonstationary entry changes exactly one real oscillator occupation by two. Therefore at any positive Bohr frequency \(\omega=2\epsilon(p)\), in every original thermal matrix element or vacuum matrix element,
\[
 \frac{F^{(2)}_{ji}}{W^{(2)}_{ji}}=\frac{\lambda(p)}{16}=\frac{\omega^2}{64},\qquad
 \frac{T^{(2)}_{ji}}{W^{(2)}_{ji}}=1-\frac{\omega^2}{64}
\]
whenever the denominator is nonzero; if there is no full transition then both parts vanish. Distinct real oscillators only increase degeneracy of the same-frequency contributions, and the multiplier is the same there. The exterior coefficient is at least \(1/4\) everywhere since \(\lambda\le12\), and tends to one at threshold. No unproved conditional independence is invoked for Wilson.

Take thermodynamic limit at fixed positive shell \([\eta,2\eta]\). The prior [Maxwell phase-space estimate](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md) gives \(\Theta(\eta^5)\) at vacuum rest. At fixed \(\mathcal B>0\), the raising weight from occupation \(n\) is proportional to \((n+1)(n+2)\); its exact thermal average over a geometric law is \(2/(1-e^{-\mathcal B\epsilon})^2\). Thus the full forward shell has \(\Theta_\mathcal B(\eta^3)\), and its commutator version \(\Theta_\mathcal B(\eta^4)\) by the exact factor \(1-e^{-\mathcal B\omega}\). Equivalently integrate two powers of \(\epsilon\) against the three-dimensional rest mode measure and multiply by the respective thermal factors. These are asymptotics at a **fixed period** only; there is no exchange with the vacuum limit. The force mark gets four extra powers in its weight, hence \(\Theta(\eta^9)\) in the vacuum, \(\Theta_\mathcal B(\eta^7)\) forward and \(\Theta_\mathcal B(\eta^8)\) commutator. The exterior mark retains the full leading power in each case. In particular the force-only inverse fifth is finite in all three regimes, even though the complete massless scalar fails it in all three. The separate exact zero-frequency block is not included in the comparison. This is a quantitative falsification of proving D1 by controlling only the instantaneous magnetic force or the squared conditional excess at quadratic order.

## 3. Disposition

The interacting algebra identifies a **smooth exterior bypass-pair mark** and a nonlinear squared-action remainder inside the unchanged rest response, rather than a generic label for “the exterior.” It supplies no decay estimate for either one on the actual Wilson Gibbs or vacuum state. The thermal Schrödinger dynamics of \(T_e\) still includes the active link: measurability at its initial slice is not decoupling. Ordinary neutral excitations, logarithmically soft effects, coherent background curvature, hidden states and the accumulated normalization under refinement remain open. The new Maxwell obstruction is stronger than a static nonzero coherent minimum: it locates the entire leading soft continuum in a specified part of the original ordinary mark. The next useful estimate concerns the signed joint propagation of this exterior mark and the nonlinear remainder in the actual compact model, or a source-weighted criterion that demonstrably beats this Maxwell comparator.

[Verification fixture](verify-wilson-staple-exterior-stress-split-2026-12-18.mjs) runs 126,530 exact rational/integer comparisons, including 930 zero-staple cases. The oscillator and phase-space arguments above, not the fixtures, justify the exponents. Research only; no manuscript or readiness change.
