# Wilson magnetic propagation between identical-link-label neutral states

December 22 UTC · A2/C/D1 · actual compact SU(2) Hamiltonian, ordered temporal limit at fixed periodic spatial regulator, small magnetic coupling. The [previous label-only obstruction](manuscript-partial-color/PAPER-I-TEMPORAL-LABEL-COLLECTIVE-SEPARATION-2026-12-22.md) was purely kinematic. Here the **full** Wilson interaction mixes two different neutral intertwiner channels with exactly the same label on every elementary link. The matrix element is not a physical Bohr line or a weak-bare estimate.

## 1. Gauge space, actual dynamics and exact selection

Use an ordinary cubic spatial torus of sides at least five with the [Wilson Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395) in electric units
\[
 H(g)=K+gV,\qquad K=\sum_\ell -\Delta_\ell,\quad
 (-\Delta_\ell)|_{V_n}=n(n+2),\qquad V=\sum_p\chi_1(U_p).
\]
The sign of \(g\) and additive Wilson constant do not change the quadratic coefficient. All plaquettes remain present. Orient the four nontrivial links at the root outward: \(a=+x,b=+y,c=-x,d'=-y\). Take the NE and SW elementary squares of this plane, meeting only at the root. On all eight links of those squares prescribe highest weight \(n\ge5\), and weight zero elsewhere. Let \(W\) be the resulting **physical** spin-network space, \(E=8n(n+2)\), \(D=n+1\) and \(j=n/2\). The nonroot vertices have canonical bivalent singlets; \(W\simeq\operatorname{Inv}(V_n^{\otimes4})\) by elementary Peter–Weyl orthogonality. Let \(u_0\) be the unit product of the \(ab\) and \(cd'\) root singlets, and let \(u_1\) be the unit state with the \(ab\) and \(cd'\) pairs both of spin one, coupled to total zero; its phase is specified below. All individual link projectors give the same answer on both.

Each fundamental trace changes each of its four link labels by exactly one, either sign when permitted. A two-hit return to \(W\) can therefore use only the *same* plaquette twice: distinct faces have different link sets, and the symmetric difference flips at least one parity. The only plaquettes meeting at least two active links are the two original squares (four each) and the two other root quadrants, on pairs \(ad'\) and \(bc\) (two each). In-plane this follows by enumerating unit squares; a face in another plane intersects the active plane in at most one link. No wrapped additional face is possible at the stated lengths. A face with no active link gives a scalar. One with just one active link gives a scalar by independent endpoint Haar invariance: after projecting the other three links back to trivial, the returning operator on the single active link commutes with both left and right rotations. All intermediate color-resolving projectors commute with those rotations and the scalar kinetic denominators are fixed by the changed spin pattern. For either original active square the returning operator commutes with the **pair** Casimir of its own root links: simultaneous rotation at its root is a gauge symmetry of the face multiplication, of every link-color resolution and of the trivial-spectator projection. It cannot connect \(u_0\) to \(u_1\). This removes every face except precisely the two cross quadrants, without assuming any spurious linkwise magnetic symmetry or ignoring the rest of the action.

## 2. Genuine cross-quadrant return

Use either cross quadrant, meeting two active outgoing links 1 and 2. Label the intermediate changes \(\epsilon,\delta\in\{+,-\}\). The two previously trivial links are forced to weight one. The changes of bare energy are
\[
 \Delta_{++}=8+4D,\qquad \Delta_{--}=8-4D,\qquad
 \Delta_{+-}=\Delta_{-+}=8 .
\]
For any face with \(k\) active links and \(r\) active increases the potential permitted changes are \(12-2k+2D(2r-k)\). For the geometries \(k=0,1,2,4\) and \(n\ge5\) none is zero. Thus the whole physical bare-energy projector \(P=1_{\{E\}}(K)\) satisfies \(PVW=0\), even though there can be other states at \(E\) outside \(W\). Its complement is \(Q=1-P\).

The positive operator for one specified intermediate cross quadrant on \(W\) is
\[
 B_{\epsilon\delta}
 =D^{-2}\bigl(\alpha_\epsilon\alpha_\delta I
       -s_\epsilon s_\delta\,{\bf J}_1\cdot{\bf J}_2\bigr),
 \qquad \alpha_+=j+1,\ \alpha_-=j,\ s_\pm=\pm1.
\]
To check the normalization, write the trace as \(\operatorname{Tr}(U_1 L U_2^{-1})\), where \(L\) is the product of the two originally unused links. Their normalized Haar contractions give \(\int L_{ab}\bar L_{cd}=\delta_{ac}\delta_{bd}/2\). The original-to-intermediate Peter–Weyl norm factor \(d_n/d_{n\pm1}\) on each edge is canceled by summing its external spinor index, since \(\operatorname{Tr}_{1/2}P_\pm=(d_{n\pm1}/d_n)I\). The remaining root spinor pair is the normalized invariant singlet (use self-duality on the inverse link). The projectors for the addition of a spinor are \(P_\pm=(\alpha_\pm I+s_\pm\,{\bf J}\cdot{\boldsymbol\sigma})/D\) by the two eigenvalues of \({\bf J}\cdot{\boldsymbol\sigma}\). In a singlet the single Pauli means vanish and the paired tensor is \(-\delta_{kl}\); this gives the claimed operator, with \(\sum_{\epsilon,\delta}B_{\epsilon\delta}=I\). The latter also follows from the independent integral of the squared fundamental trace over \(L\).

Therefore the standard [second-order reduced-resolvent term](https://arxiv.org/pdf/1105.0675#page=10), \(D_2=-PVQ(K-E)^{-1}QVP\), gets from the two cross quadrants a scalar plus
\[
 \frac{{\bf J}_a\cdot{\bf J}_{d'}+{\bf J}_b\cdot{\bf J}_c}{4(4-D^2)}.
\]
In fact \(D^{-2}(1/(8+4D)+1/(8-4D)-2/8)=1/[4(4-D^2)]\); the negative denominator corresponds to a real lower bare-energy intermediate state and must be kept. On \(u_0\), \({\bf J}_a+{\bf J}_b\) and \({\bf J}_c+{\bf J}_{d'}\) vanish. The two cross terms therefore add rather than cancel. Isotropy of each pair singlet gives \(\|{\bf J}_a\cdot{\bf J}_{d'}\,u_0\|=j(j+1)/\sqrt3\); this vector is the spin-one pair singlet \(u_1\) times that positive constant, fixing its phase. Thus
\[
 |\langle u_1,D_2 u_0\rangle|
 =\frac{D^2-1}{8\sqrt3(D^2-4)}
 \longrightarrow\frac1{8\sqrt3}.
\]
This coefficient is exact on every allowed periodic box. In particular large individual labels do not suppress the **coefficient** in this neutral channel. It is an actual two-hit term in the full physical bare-energy block compressed to \(W\), not an assertion that the interaction preserves \(W\), or that the microscopic coefficient is the physical gap.

## 3. Actual finite-time propagation and the signed source

The same contractions also give a direct, nonresolvent check of the actual unchanged semigroup. Fix any \(\tau>0\) independently of \(g\) at this finite box. Write \(I_\tau(x)=\int_0^\tau(\tau-v)e^{-vx}dv\). In a Duhamel expansion the coefficient of \(g^2\) in \(e^{\tau E}\langle u_1,e^{-\tau H(g)}u_0\rangle\) is exactly
\[
 -\frac{2j(j+1)}{\sqrt3D^2}\left[
 I_\tau(8+4D)+I_\tau(8-4D)-2I_\tau(8)\right]<0 .
\]
The bracket is \(2\int_0^\tau (\tau-v)e^{-8v}[\cosh(4Dv)-1]dv>0\), so it cannot cancel at any fixed \(\tau\). No Gibbs weights or cut or artificial positivity of the magnetic matrices are used. The order \(g^3\) remainder at fixed box, \(n\), and \(\tau\) is bounded by \(e^{\tau E}(|g|\tau\|V\|)^3e^{|g|\tau\|V\|}/6\) from ordered expansion and \(K\ge0\); **not** coupling-uniform after volume/refinement or arbitrarily long times. The bare exponential factor is displayed so the relative coefficient is not misread as a large physical absolute amplitude.

For the signed homogeneous source \((gV-K)/\sqrt N\), the positive-frequency representative is \(2gV/\sqrt N\), since the difference is \(-H(g)/\sqrt N\). In the isolated full \(E\)-band parallel frame at sufficiently small \(|g|\|V\|\), the first-order derivative of the embedding is \(-Q(K-E)^{-1}QVP\). Consequently the pulled-back representative compressed to \(W\) has coefficient \(4D_2/\sqrt N\) at order \(g^2\). This is a **bare-channel** off-diagonal contribution. In the energy basis the same term responsible for splitting can commute with the effective Hamiltonian to that order. No nonzero positive-frequency spectral weight follows without analyzing the full perturbed band and the next source order or other mixing. There is no extension to the original positive isotropic time step, the prescribed weak-bare physical trajectory, cooled or fixed-period all-common-energy stress summability, or the dominant vacuum sector.

**Decision.** Full Gauss neutrality and high elementary labels do not make this actual magnetic return diagonal. This strengthens the selection-rule diagnosis at a fixed regulator; strong-electric coefficients by themselves are not the desired near-degeneracy estimate. Preserve the Maxwell, hidden-mode and thermal near-tie controls. Next ask whether any such neutral mixing in an actual physically populated band affects the calibrated signed stress after removing the stationary component; stop if only more bare coefficients are obtained.

[Exact replay](verify-wilson-root-neutral-magnetic-return-2026-12-22.mjs) checks periodic support, kinetic denominators, and independently constructs the singlet contraction and the four-carrier vector with polynomial generators. The analysis and checks are internal.
