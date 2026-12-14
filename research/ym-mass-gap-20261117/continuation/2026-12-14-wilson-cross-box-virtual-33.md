# A true second-order Wilson transition out of an energy-33 first-order box

December 14, 2026 UTC · Track A C/D1 · based on 32927ec11f1ff003c09269593d101c40c11facaf. Ordered time-continuum limit first; homogeneous compact SU(2) on fully filled even cubic spatial tori \(L\ge96\), spatial spacing fixed. Keep the full Gauss space and the genuine Wilson magnetic multiplier.

**Result.** The first-order box for the energy-33 three-arm component is not a quadratic invariant. An exact two-face move takes a fundamental path to the outside of that box. The signed \(D_2\) block is \(+1/96\) times an explicitly specified partial isometry (norm \(1/96\)); **both** virtual orders contribute, with virtual kinetic energies 30 and 39. Translation does not cancel this matrix element at any spatial momentum, including the rest sector. In the exact continued energy-33 band on the already qualified real-unitary path, these dressed states have a nonzero genuine transition amplitude of order \(g\) at \(t=\tau/g\) for sufficiently small fixed \(\tau>0\), uniformly in volume. This proves neither translation through arbitrarily many boxes nor a nonzero small-frequency physical stress line.

## 1. The exact two-face mechanism with an arbitrary eligible spectator

As in the [first-order confinement result](2026-12-14-wilson-first-order-confinement-at-33.md), use dimensionless ordered Hamiltonian \(H'=K+gF\), where \(K=-\frac12\sum_\ell\Delta_\ell\) and \(F_p=-\frac12\chi_1(U_p)\). Put \(h(j)=j(j+2)/2\). In the zero-grade, off-kinetic-diagonal normal-form convention of the [sub-magnetic proof](2026-12-14-wilson-submagnetic-low-shells.md), the coefficient on \(P_\lambda\) is
\[
 D_{2,\lambda}=P_\lambda F(1-P_\lambda)(\lambda-K)^{-1}
                       (1-P_\lambda)F P_\lambda.
\]
Here the inverse is taken off the indicated eigenspace. Indeed \(A_{1,ij}=-F_{ij}/(E_i-E_j)\) on nonzero grades and \(D_2=\frac12\mathcal E[F_{\ne},A_1]\); the two commutator terms have equal denominators on a shared input/output shell. No resolvent positivity is assumed.

Take two faces \(p,q\) sharing just one edge \(e\). Each has a separate three-edge path with the same pair of oriented endpoints as \(e\). Let \(R\) be fixed spectator labels away from all seven edges. Choose the true Gauss-invariant space \(\mathcal H_M\) with these spectators and \(j_e=1\), all six other face edges vacant. Define \(\iota_p,\iota_q\) by replacing \(U_e\) in a state by the appropriate three-edge product. They are isometries by product Haar and preserve gauge invariance, even if an internal vertex is incident to spectator edges. No nonphysical intertwiner matching is assumed: they select a particular admissible path channel inside a potentially larger label space. Call the full input and output label spaces \(S,T\), respectively, with all three corresponding path labels one and \(j_e=0\). Their shared kinetic energy is \(\lambda=K_M+3\).

In the order \(p\) then \(q\), all three input path labels go \(1\to0\), and the shared edge goes \(0\to1\to0\). The only possible intermediate label space is \(M\), at \(\lambda-3\). For fixed spectators, fundamental Schur orthogonality is
\[
 \int_{SU(2)} \chi_1(A B^{-1})f(B)\,dB=\tfrac12 f(A)
\]
for every function in the fundamental Peter–Weyl subspace. Integrating the old three-edge path therefore gives \(P_M F_pP_S=-\iota_p^*/4\), by adjointness, and direct integration of \(e\) gives \(P_T F_qP_M=-\iota_q/4\). Thus the product is \(\iota_q\iota_p^*/16\). It is nonzero for any nonzero \(M\).

In the order \(q\) then \(p\), all four edges of \(q\) are initially vacant, so the sole intermediate labels have energy \(\lambda+6\). Both opposite-order intermediate projections can be omitted **only in the corresponding sandwiched products**, because the external link labels determine every intermediate link label, and the complete intermediate Gauss fiber is retained. Since the underlying character multiplications commute, the products are identical, including the sign. The weighted sum is then
\[
 P_TD_{2,\lambda}^{p,q}P_S=\left(\frac1{3}-\frac1{6}\right)
                         \frac{\iota_q\iota_p^*}{16}
                    =\frac{\iota_q\iota_p^*}{96}.                 \tag{1}
\]
Here the superscript keeps just the two indicated orders. In the coplanar witness below this is the entire block, because there are no other plaquette pairs: the six edges with odd label change are the boundary of a \(1\times2\) rectangle. A repeated face changes no label by an odd number; disjoint distinct faces give eight odd edges. Thus a pair must share one edge, and the rectangle has exactly one internal unit chord producing two elementary faces. Neither omission of the hot virtual order nor replacing the denominators by absolute values gives the claimed coefficient.

## 2. The actual cross-box witness in the entire shell

Use coordinates \(x,y,z\) and denote a positive link by \((v;i)\). The two faces lie in the \(yz\)-plane at \(x=1\), with lower corners \((1,0,0)\), \((1,1,0)\), and share \(e=((1,1,0);z)\). Spectator data:
- \(j=3\) on \(((0,0,0);x)\).
- \(j=2\) on \(((0,-1,0);x),((0,-1,0);y),((1,-1,0);y)\).
- \(j=1\) on \(((0,0,-1);x),((0,0,-1);z),((1,0,-1);z),((0,1,0);x),((0,1,0);z),((0,1,1);x)\).

The local Gauss condition (even sum and no largest label larger than the rest) holds for \(S,M,T\) and the high intermediate. Thus \(M\) exists, with exact \(K_M=30\); \(S,T\) have \(K=33\). For example the first-order necessary graph starting with the previous \(j=4\) central and \((0,2,1,1)\) fan, in directions \((+y,-y,+z,-z)\), reaches \(S\) using these three faces:
\[
 ((0,0,0);xy):4000\to3111,\quad
 ((0,0,0);yz):1100\to0011,\quad
 ((0,0,1);xy):1100\to0011.
\]
This locates \(S\) in the exact confinement overgraph, not a claim that every such intervening intertwiner matrix is nonzero. The proved containing box for that component is \([0,1]\times[-1,1]\times[-1,1]\); \(T\) attains \(y=2\). Hence the actual \(D_1\) and all its powers have zero \(T,S\) block, but (1) is a true nonzero matrix element. Its existence is not a graph adjacency inference. The constant is independent of the spectator intertwiner used in \(\mathcal H_M\).

This persists under momentum projection. If a translation of \(T\) shares a positive-direction labelled support edge with \(S\), its displacement is one of 26 differences of same-axis edge origins, understood modulo \(L\). In the short lift their exact total label-change cost is 6 at the identical anchor, and at least 26 for every other such displacement. At a disjoint translation the cost is 36. Two plaquette operations can cost at most eight unit link changes, hence only the identical relative anchor contributes. Translated \(S\) templates and likewise \(T\) templates are separately orthogonal, since these finite nonempty labels have no nonzero torus period for the stated \(L\). For any normalized \(u\in\mathcal H_M\) form the normalized momentum sums \(\psi_{S,k},\psi_{T,k}\) of the translates of \(\iota_pu,\iota_qu\). Consequently
\[
 \langle\psi_{T,k},D_2\psi_{S,k}\rangle=1/96,\qquad
 \langle\psi_{T,k},e^{-i\tau D_1}\psi_{S,k}\rangle=0 .
\]
The second equality holds for all \(\tau\) by the same first-order boxes at every relative translation. No choice of momentum phases is used to hide an opposite hopping term.

## 3. True dressed finite-band evolution and the signed-source limitation

Use the existing linked real unitary construction at fixed \(r\ge4\), sufficiently small \(g\), \(g^{r-2}V^2\le1\). The uniform vacuum-relative bounds on each zero-grade coefficient and the \(O_r(g^{r+1}V)\) graph-domain remainder give the exact energy-33 polar isometry \(J_g\) in a radius \(1/8\) kinetic contour, just as at the lower shells. That argument applies to any fixed finite common shell; the ordered kinetic half-integer separation and relative bound to \(K\) are unchanged. With \(\mathcal E_r\) the common vacuum scalar, the compressed actual Hamiltonian on this continued band is
\[
 D=J_g^*U^*(H'-\mathcal E_r I)UJ_g
   =33 I+gD_{1,33}+g^2\bar D_{2,33}+O_r(g^3).
\]
The \(\bar{}\) only subtracts a scalar. Translation invariance of \(U,J_g\) is inherited from translation-invariant generators and the exact spectral projections. All displayed error constants are volume uniform; no small-total-magnetic-norm hypothesis is introduced. For \(\Phi_{\bullet,k}=UJ_g\psi_{\bullet,k}\) use \(t=\tau/g\). Duhamel in the true separated band, unitarity, and \(\|D_{1,33}\|+\|\bar D_{2,33}\|\le C_r\) give
\[
 e^{it(33+\mathcal E_r)}\langle\Phi_{T,k},e^{-itH'}\Phi_{S,k}\rangle
 =-i\,g\tau/96 + O_r(g\tau^2+g^2\tau),\qquad 0<\tau\le1 .
\]
To see this, the \(g^0\) first-order evolution contributes zero at every \(\tau\). The one-insertion term is \(-ig\int_0^\tau \langle\psi_T,e^{-i(\tau-s)D_1}\bar D_2e^{-isD_1}\psi_S\rangle ds\); replacing the two factors by identities costs \(O_r(g\tau^2)\). The higher-order remainder costs \(O_r(g^2\tau)\). For sufficiently small fixed \(\tau>0\) and then small \(g>0\) it follows that the exact amplitude has magnitude at least \(g\tau/192\). This is a genuine short scaled-time transition for these specified dressed states, not proof of a common first-slope resonant band that propagates over distances growing with refinement.

For the actual signed rest readout, put \(Z=J_g^*U^*KUJ_g\). Its zero-grade second coefficient is exactly \(-\bar D_2\) up to a scalar, not \(+\bar D_2\). The bare dressed-box entry of \((2Z-D)/\sqrt V\) has coefficient \(-3/(96\sqrt V)\). But for matrix elements between unequal **exact** energies one may add \(3D/\sqrt V\), so the physical Bohr representative is \(2(Z+D)/\sqrt V\). Its quadratic coefficient cancels, including this nonzero bridge. A nonzero dressed basis matrix entry or transition amplitude cannot be reported as a true stress Bohr lower or as a finite positive frequency threshold. It remains necessary to distinguish a shared first-slope block from two distinct slopes, and to test the first uncancelled source in the full thermal setting.

## 4. Reproduction, controls and next test

The [exact fixture](verify-wilson-cross-box-virtual-33-2026-12-14.mjs) independently enumerates the actual geometric witness, Gauss fibers, complete two-order possibilities, translated link-cost cutoff and a finite exact Haar contraction check. The latter uses the eight signed coordinate unit quaternions for each of the independent effective path holonomies and \(U_e\); each enters at degree two, so the quadrature has exactly the Haar second moments. It verifies all 16 normalized fundamental coefficient products, giving the diagonal numerator 128 over 512 before the Wilson factor \(1/4\). The analytic Schur argument covers arbitrary spectators; this verification does not replace Haar by a finite group in the Wilson ensemble.

[Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) supplies the Hamiltonian context. [Ciavarella–Bauer–Halimeh, supplemental (S11)–(S14)](https://escholarship.org/content/qt5bs6g1xk/qt5bs6g1xk.pdf#page=12) explicitly give the ordinary signed second-order resolvent formula in their fragmentation analysis. [Bravyi–DiVincenzo–Loss, (3.6)–(3.7)](https://arxiv.org/pdf/1105.0675#page=16) give the general inverse-commutator tool. Those are prior machinery, not priority evidence for our finite common-shell witness. The actual \(30/39\) paths and signs distinguish this check from a combinatorial unrestricted graph expansion.

Massless Maxwell or logarithmically soft continua can carry true motion; motion is not an infrared gap. Conversely first-order confinement of finite boxes cannot eliminate hidden or neutral collective transmission once the actual Wilson operator connects boxes at second order. The check establishes no source-weighted control of rare configurations, high common thermal energies, fixed physical separation or coherent large scale accumulation. It retains all of the previous signed cancellation and normalized-source constraints. No continuum limit, inverse-5/2, null exclusion, or dense positive threshold follows.

**Next decisive test:** resolve the same first-slope compression of a genuine cross-box virtual block, then bound the first surviving signed source there, or obtain an independent absolute original-period physical-scale source estimate. Do not repeat the one-step geometric witness or infer long-distance transport merely from (1).
