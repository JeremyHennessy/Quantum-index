# True cooling of a boundary-charged Wilson staple, without cutting its exterior

December 15, 2026 UTC · Track A C/D1 · reviewed base 63a31ff437f778743e24337baf3c694dfe320226. Ordered compact SU(2), fixed spatial mesh; research only.

**Result.** Two distinct plaquette detours around the same lattice edge form a genuine source channel with nontrivial fundamental boundary charge at both endpoints. Its connected second-order coefficient in \(D_2\) is exactly \(+1/96\), hence \(-g^2/96\) in the leading surviving signed mark \(J=-g^2D_2+O_{\mathrm{loc}}(g^3)\). This coefficient is independent of the length of an exterior path closing the two alternatives, even for a winding path with length growing with the box. Replacing a detour with the single shared edge preserves its boundary representation and lowers the exact bare electric energy by 3. Filtering this physical intertwiner by true interacting energy yields an exponentially cooled dressed source piece at every original thermal period:
\[
 \mu_{\widehat J^{\rm det},B}([\eta,2\eta])
 \le C g^4 e^{-5B/4}(1+g/\eta)^3 .
\]
The corresponding undressed **selected** leading source pays an explicit additional \(Cg^{16}(1+g/\eta)^3\). No exterior is replaced by a vacuum, no common energy is capped, and no \(Bg\) restriction is used. This pays one charged channel, not the full stress source. In particular it does not control a minimal-energy charged route with no shorter representative.

## 1. A charged transition which is nevertheless a physical operator

Let \(e\) be an oriented link from \(a\) to \(b\); \(p,q\) are two distinct unit faces incident on \(e\) and their corresponding three-edge detours run from \(a\) to \(b\). On their union \(Y\), together with \(e\), use \(V_e,V_p,V_q\) for the three multiplicity spaces spanned by \(\sqrt2(U_{\rm path})_{ij}\), with all unused local edges constant. A path holonomy is Haar under the independent link law, so these four matrix entries are orthonormal for each path and the three spaces are mutually orthogonal by an unmatched fundamental edge. They transform in the **same** irreducible representation \(V_{1,a}\otimes V_{1,b}^*\) of the independently acting endpoint groups (notation \(V_1\) is fundamental highest weight), with identity action at every other vertex. Thus the norm-one partial isometries
\[
 A_p=\sum_{ij}|e;ij\rangle\langle p;ij|,\qquad A_q=\sum_{ij}|e;ij\rangle\langle q;ij|
\]
tensored with identity outside \(Y\), intertwine every gauge action on the whole lattice and restrict to the physical Hilbert space. In particular the external degrees of freedom that carry the conjugate charges are unchanged. This is different from \(|\Omega_Y\rangle\langle p;ij|\), which violates endpoint covariance. Boundary representation and physical-state gluing are standard in [Donnelly's decomposition](https://arxiv.org/abs/1109.0036), and electric flux strings in [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395); the specific coefficient and true-thermal source estimate below are the tests here.

In the same convention \(K=-\frac12\sum \Delta_e\), the shortcut has energy \(3/2\) and either detour \(9/2\). Hence \([K,A_r]=-3A_r\) for \(r=p,q\), despite the fact that their initial and final boundary charges are nonzero. A global closed trace may wind around the torus and have arbitrarily high common electric energy. The exact local energy difference remains 3.

## 2. The actual native Wilson coefficient

Let \(C\) be any exterior simple return path, with no edge in \(Y\) and touching \(Y\) only at \(a,b\). Orient its holonomy in the same \(a\)-to-\(b\) direction as the other transports; write \(\chi_r=\chi_1(U_rU_C^*)\). These are actual physical normalized loop states with common kinetic energy \(\Lambda=\frac32(|C|+3)\) for \(r=p,q\). The [exact second-order grade identity](2026-12-15-wilson-uncut-submagnetic-rest-bound.md) identifies the \(D_2\) matrix element on a \(K=\Lambda\) block with \(W(1-P_\Lambda)(\Lambda-K)^{-1}(1-P_\Lambda)W\) between those states. This is only a coefficient identity, not approximate spectral stability at the extensive \(\Lambda\).

Magnetic center parity requires the face pair to have mod-two boundary equal to the symmetric difference of the two detours. The only pair of unit faces doing so on these tori is \(\{p,q\}\). To check that statement uniformly, two different pairs with the same boundary would have difference a nonempty closed mod-two plaquette surface of at most four faces. Each one of a surface's four face-edges must be shared with another face, and on a cubic torus of side at least eight any other single face can share at most one edge with a given face. At most three other faces cannot cancel its four edges. This works for both coplanar and perpendicular staples. There is therefore no other local second-order pair that could cancel this off-diagonal coefficient.

There are two intermediate electric grades.

1. Apply \(W_p=\chi_1(U_pU_e^*)/2\) to \(\chi_p\), and \(W_q\) to \(\chi_q\). Nonmatching adjoint labels on a detour cannot pair; all the detour links must disappear from the common intermediate. The shared state is the shortcut with exterior \(C\), at \(\Lambda-3\). Each overlap with it is \(1/4\).
2. Apply \(W_q\) to \(\chi_p\), and \(W_p\) to \(\chi_q\). Both products occupy both detours, the shortcut, and the exterior, with no shared edges in either product, so the exact common grade is \(\Lambda+6\). The products need not be the same intertwiner vector. Their inner product is \(1/16\).

For clarity all the Haar computations can be done using the independent holonomies \(P,Q,E,C\). Put \(\varphi(A,B)=\chi_1(AB^*)\). Haar orthogonality gives \(\int \varphi(P,C)\varphi(P,E)\,dP=\frac12\varphi(E,C)\). In case 1, multiply by \(\varphi(E,C)/2\) and integrate, giving \(1/4\). In case 2, integrate both \(P,Q\) in \(\varphi(P,C)\varphi(Q,E)\varphi(Q,C)\varphi(P,E)/4\), giving \(1/16\). The uses of Haar holonomy are exact even for the winding exterior, because the paths have disjoint edge variables. Thus
\[
 (D_2)_{q,p}=\frac{1}{16}\left(\frac13-\frac16\right)=\frac1{96}.
\]
On the local charged multiplicity block the face-pair commutator coefficient is an intertwiner and is scalar on the four-dimensional endpoint irrep (Schur's lemma). Gluing to the exterior by normalized closed traces therefore computes that same scalar, not one quarter of it. This also follows by writing the normalized closed trace as the contraction of the two normalized path-entry bases, with four coefficients of magnitude \(1/2\).

On a torus of side \(L\) one may take \(C\) along the remaining \(L-1\) axial links on the row of \(e\), closing a winding loop. Thus the source matrix element survives along exact bare electric blocks with \(\Lambda=\frac32(L+2)\) and an exterior reaching arbitrary spatial distances. This does **not** assert that those winding states are low physical states.

## 3. Original-period cooling without changing the boundary labels

Let \(J^{\rm det}\) be the component of the actual leading \(J\) constructed by projecting the \(p,q\) pair coefficient to these charged path multiplicity spaces and keeping its off-diagonal entries. In one patch it is \(-g^2(A_p^*A_q+A_q^*A_p)/96\); take translated patches (all sums carry the existing \(V^{-1/2}\) convention). Keeping only this component is explicit; no assertion is made that all other \(J\) terms equal it. In the transformed exact Hamiltonian \(G=K+D+R\), use a smooth compactly supported energy multiplier equal to one near \(-3\), supported in \((-7/2,-5/2)\), on each \(A_r\). The resulting \(A_r^-\) is a **physical** true energy-lowering operator with transfer at most \(-5/2\). By the [polynomial-local Fourier comparison](2026-12-15-wilson-closed-loop-physical-lowering.md), only the exact grade and gauge covariance are needed: \((\operatorname{ad}_{K+D}+3)^6 A_r=\operatorname{ad}_D^6 A_r\), which costs \(O(g^6)\), and the true \(R\) comparison costs \(O_{\rm loc}(g^6)\) without an extensive norm. Thus \(\|A_r^- -A_r\|_{\rm loc,m}=O(g^6)\) in every fixed polynomial localization seminorm. This imports the preceding proved estimate with a different grade, not a higher-order normal-form change.

In the original Gibbs period, actual KMS weights give
\[
 \big\langle (A_r^-)^*A_r^-\big\rangle_{B,G}
 \le e^{-5B/2}\big\langle A_r^-(A_r^-)^*\big\rangle_{B,G}
 \le C e^{-5B/2}.
\]
The replaced patch mark is \(L^*jL\) for \(L=(A_p^-,A_q^-)\), with \(\|j\|=O(g^2)\); hence its second moment is at most \(C g^4 e^{-5B/2}\). The same stationary Cauchy–Schwarz plus quasi-local commutator tail as in the [closed-loop result](2026-12-15-wilson-closed-loop-physical-lowering.md#3-exact-original-period-thermal-inequality-and-the-shell), combined by their geometric mean and summed over positions, pays \(e^{-5B/4}\) in the normalized shell. The local source replacement is \(O_{\rm loc}(g^8)\), and applying the same locality part to its commutator gives the stated \(O(g^{16})\) contribution before the reach factor. All interacting Gibbs weights and exact physical frequencies are retained. The filtered contribution annihilates the true ground through true lowering even when its bare charged patch does not.

## 4. Exact boundary of the new mechanism

A shortest elementary charged route cannot be lowered inside its charge sector by this construction. For the fundamental endpoint charges at neighboring sites, any invariant-interior path must occupy some links; the single edge already attains the first one-link energy \(3/2\). The previous virtual-occupation issue is now genuinely removed for the dressed reducible **detour** channel, but not for arbitrary neutral propagation along minimal routes, arbitrary intertwiner multiplicities, or the full source. No assumption identifies auxiliary grades with true energies; the true filter is what enforces the thermal suppression. This is not the physically calibrated continuum stress, an inverse-moment result, or any claim about a common mass threshold. The next question is whether the actual \(J\) has a nonzero connected restriction on the *minimal charged route* sector, where this mechanism has no downward bare step.

[Exact controls](verify-wilson-charged-staple-lowering-2026-12-15.mjs): 512 short and 4,096 long Haar tuples (every path variable is quadratic, so the signed coordinate axes integrate it exactly), all six face-pair geometries incident on one edge, 9,216 candidate mate checks, and 61 winding lengths. These check the coefficient and fixed denominators; the operator filter and thermal comparison are analytic.
