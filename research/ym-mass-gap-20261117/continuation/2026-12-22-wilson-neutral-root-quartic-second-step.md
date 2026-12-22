# The full Wilson quartic has an exact, nonzero two-step crossed-spin coefficient

December 22 UTC · Track A2/C/D1 · actual compact SU(2) Wilson Hamiltonian in electric units, canonical whole-shell frame, ordered temporal limit and fixed even spatial periodic sides at least six. Same equal-label NE/SW root as the [quadratic computation](2026-12-22-wilson-neutral-root-quadratic-spectrum.md).

**Result.** In the [six-operator expansion](2026-12-22-wilson-neutral-root-quartic-casimir.md) of the complete fourth-order root coefficient \(B=W A_4 W\), set \(D=n+1\) for \(n\ge5\). The coefficient of \(Y^2\) is exactly
\[
 c_{Y^2}(D)=
 \frac{9(68D^4+23D^2-55)}
 {64 (D^2-1)^3(D^2-4)(4D^2-1)^3}>0 .
\]
Thus \(B_{l,l+2}=c_{Y^2}(D)Y_{l,l+1}Y_{l+1,l+2}\) is nonzero for every permissible \(l\) in a real crossed-pair basis. The formula includes **all** fourth-order face bookkeeping, not just selected terms: connected pairs cannot change this coefficient. It is a true two-step crossed-spin matrix element of the coefficient, **not yet** a nonzero Bohr transition in the basis of the actual quadratic \(F=b_DX+a_DY\).

## 1. Which local terms can reach the coefficient?

Use the [linked expansion in the actual frame](2026-12-22-wilson-neutral-root-connected-quartic.md): only a fourth power of a single face, or squared couplings on two faces sharing a link, can survive on W. At the origin write \(a=+x,b=+y,c=-x,d'=-y\). The four in-plane faces through it alternate between original (pairs \(ab,cd'\), Casimir Y on W) and crossed (pairs \(ad',bc\), Casimir X on W).

For a connected pair, a root leg can have tensor rank two only if **both** faces visit it, since a doubled hit on one face gives at most rank one on that leg. If at most one face passes through the root, there is no rank two and at most two visited root legs, giving only an affine operator. If both pass through the root, the common edge is at the root, and there is at most one shared leg. If one face is not in the active plane, it has at most one active root leg. Then at most two active legs are visited, and at least one has rank at most one. In a two-leg invariant their ranks must coincide, again yielding only an affine operator. This also covers two perpendicular faces sharing an inactive edge.

The only case with three active root legs consists of two adjacent in-plane quadrants, one of each type, sharing the middle leg. With the common leg called \(i\), the only even invariant using all three slots is a multiple of
\[
 Q_i^{uv}J_j^uJ_k^v
   =\tfrac12\{U_{ij},U_{ik}\}-\tfrac13j(j+1)U_{jk}.
\]
Here one of \(U_{ij},U_{ik}\) is affine in X only and the other in Y only; \(U_{jk}\) is affine. The chirality tensor is ruled out by the real Wilson antiunitary as in the parent, and the other allowed pieces are affine. Thus connected pairs can contribute to the quadratic mixed coefficient, not to \(Y^2\) or \(X^2\). Among single faces, only the two original squares can contribute \(Y^2\): other quadrants depend only on X and faces with fewer than two active root legs are scalar. This argument works on the unsingleted root tensor space followed by the endpoint restriction; inserting Gauss projectors between tensor components would not establish the selection.

## 2. Compute the actual original-square quartic

Activate just one of the original squares. Within the fixed bivalent outside-vertex constraints, its gauge holonomy is a single SU(2) loop variable. The rest of the operator is a spectator, by exact link support and the additive whole-shell parallel-transport comparison. For a fixed root pair spin \(l\), the loop carrier with highest weight \(m\ge l\) has multiplicity one under conjugation (apart from the external magnetic multiplet), with energy \(4m(m+2)\); diagonal root rotation is preserved by this face. The continued eigenspace in that fixed pair channel reduces to the simple spectral branch in a one-dimensional Jacobi chain of these loop labels. Exact root singlet coupling to the spectator pairs does not change its scalar eigenvalue. In particular the canonical block on this channel is the simple eigenvalue, not a frame-dependent normalization term. This holds even with other equal-energy states in the total bare shell because the local conserved spectator split persists when only this face is on.

Write \(y=l(l+1)\) and \(s\in\{-1,1\}\). The squared matrix element of the fundamental multiplier for the directed step from \(n\) to \(n+s\) is
\[
 b_s(y)=1-\frac{y}{D(D+s)} .
\]
This is the [actual second-order face contraction](2026-12-22-wilson-neutral-root-quadratic-spectrum.md), after substituting \(\mathbf J_a\cdot\mathbf J_b=(y-2j(j+1))/2\). At the next step replace \(D\) by \(D+s\), so \(b_{s,2}(y)=1-y/((D+s)(D+2s))\). A forbidden downward step at \(m=l\) has exactly zero amplitude. Any formal next factor past that step is always multiplied by zero, and discarded paths give the same formula. Define
\[
 d_s=4(1+2sD),\qquad d_{2s}=16(1+sD).
\]
For a simple eigenvalue shifted by \(\epsilon(g)\), remove the root label from the Jacobi chain: its two remaining sides are disconnected. Each self-energy is the adjacent resolvent entry multiplied by \(g^2 b_s\). Expand that entry at the unperturbed energy:
\[
 \epsilon(g)=g^2 e_2+g^4 e_4+O(g^6),\quad
 e_2=-\sum_s b_s/d_s,\quad
 e_4=-\sum_s\frac{b_s b_{s,2}}{d_s^2d_{2s}}
       +\left(\sum_s\frac{b_s}{d_s}\right)\left(\sum_s\frac{b_s}{d_s^2}\right).
\]
The signed denominator \(d_{2s}\) comes from the surviving four-hit walk to \(n+2s\); the second term is the energy-dependence subtraction, as \((\epsilon-d_s)^{-1}=-d_s^{-1}-\epsilon d_s^{-2}+O(\epsilon^2)\). Discarding this term would give the wrong leading power in D. This calculation uses nonzero detunings, not a choice of preferred branch for a perturbed root energy with all couplings turned on.

The \(y^2\) coefficient from one face is
\[
 -\sum_s\frac{1}{D(D+s)^2(D+2s)d_s^2d_{2s}}
 +\left(\sum_s\frac{1}{D(D+s)d_s}\right)
  \left(\sum_s\frac{1}{D(D+s)d_s^2}\right).
\]
For verification the two factors in the product are
\(-3/[2(D^2-1)(4D^2-1)]\) and
\((4D^2+5)/[8(D^2-1)(4D^2-1)^2]\). Over the common denominator \(256(D^2-1)^3(D^2-4)(4D^2-1)^3\), the single-face numerator is \(18(68D^4+23D^2-55)\). The terms of order \(D^{-8}\) cancel, leaving order \(D^{-10}\). Both original squares have identical single-face coefficients by the root symmetry, giving the exact result above. The sign survives the signs of the Wilson coupling and the chosen real W basis; the individual off-diagonal matrix element can change sign under a basis phase.

## 3. What is still unpaid

The [exact fixture](verify-wilson-neutral-root-quartic-second-step-2026-12-22.mjs) independently checks planar connected-pair classifications, the coefficient by rational evaluation and interpolation, and the short-chain eigenvector recursion (including top pair spin and forbidden hops). The nonzero Y-squared component rules out the hypothesis that the full canonical quartic has crossed-spin bandwidth one. It does **not** rule out that the full quartic is a quadratic polynomial in F, which would make all leading true window-to-window signed stress entries vanish even with nonzero \(B_{l,l+2}\). One sufficient decisive test is to compare the full \(X^2\) coefficient with \(b_D^2c_{Y^2}/a_D^2\); by the same support argument this second pure coefficient needs **only the two original crossed-quadrant fourth powers**, not all neighboring pairs. If it matches, the mixed coefficient and linear part still require checking. No full thermal rectangle, physical-scale estimate, inverse moment, continuum gap, or external priority claim follows here.
