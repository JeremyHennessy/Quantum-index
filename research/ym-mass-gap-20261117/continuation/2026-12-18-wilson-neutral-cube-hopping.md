# Exact quadratic motion of the surviving neutral cube sector

December 18, 2026 UTC · Track A/C–D1. In the actual compact SU(2) Hamiltonian on the even periodic cubic \(L\ge8\) torus, the inter-cube part of the \(K=9\) vacuum-relative quadratic coefficient in the zero-slope group has an explicit Fourier symbol. At state momentum \(\Gamma\) it contributes \(+1/48\) on the surviving even \(E_g\) copy and zero on the six odd modes. This is one exact component of the same-slope quadratic matrix, **not** its complete \(\Gamma\) spectrum. Neither on-cube off-diagonal channels nor rectangle/cube mixing are included.

## 1. Actual periodic two-face calculation

Use \(K=-\frac12\sum_e\Delta_e\), \(W=\sum_p\frac12\operatorname{Tr}U_p\), \(H=K-uW+3Vu\) and the actual reduced coefficient \(PWRWP\) from the [preceding diagonal calculation](2026-12-18-wilson-six-loop-quadratic-diagonal.md); the denominator on an intermediate with \(l\) fundamental links is \(9-\frac32 l\). Vacuum subtraction is scalar and irrelevant between distinct cubes.

The [earlier open-box transfer witness](2026-11-30-six-loop-second-order-cube-hopping.md) studied the extremal branches, not the zero-slope symbol. It gives the local candidate geometry. Here apply link-center parity directly to the Hamiltonian resolvent. The two faces must have mod-2 edge sum equal to the loops' difference. Distinct cube supports must share at least two links (the face difference has at most eight edges), so only face-neighbors qualify. Since each face in a witness exposes at least three edges in the difference, it lies in the two-cube hull, which lifts on the periodic lattice. No wrap-around introduces another channel at \(L\ge8\).

The exact hull enumeration in the cited geometry and the linked independent bitmask fixture gives sixteen pairs with one unordered witness apiece. A short order always passes through the four-edge interface. Both distinct doubled paths have to be singlets as the opposing product is independent of their links, so reducing either gives one-quarter of the interface character and the overlap is \(1/16\). For twelve pairs the reverse order passes through eight edges; doubling is on different links in the two products and again only singlets survive, giving the same \(1/16\). For four pairs the reverse order passes through ten fundamental edges, with no doubled link. The overlap \(1/16\) follows by contracting the traces in the four independent Haar path variables \(A,B,C,E\): the relevant integrand is one quarter of \(\operatorname{tr}(AB^{-1})\operatorname{tr}(CE^{-1})\operatorname{tr}(AC^{-1})\operatorname{tr}(BE^{-1})\); integration of \(B,C\) gives one half each, and \(\int \operatorname{tr}(AE^{-1})^2=1\). It can also be checked exactly using the four second moments.

The Hamiltonian denominators are therefore \(3,-3\) in the twelve exactly cancelling pairs, and \(3,-6\) in the other four. Exactly the four latter entries are nonzero with coefficient
\[
\frac1{16}\left(\frac13-\frac16\right)=\frac1{96}.
\]
For each such pair, both chairs are formed by flipping the same interface edge across its adjacent side face on their respective cubes. The omitted edge in either cube is parallel to that interface edge; its sign along the direction normal to the interface flips, and the other transverse sign is the same. In particular this calculation does not identify neutral inter-cube motion with a raw local spin gap.

## 2. Exact Fourier symbol on the zero-slope cube kernel

Label a chair \(t\) by the direction of its omitted edge, and \(s_i,s_j=\pm1\) by its two transverse positions. Let \(P_{\rm ker}\) project onto the eight-dimensional cube kernel of the first-order incidence. For momentum \(k\), define a Hermitian flip along transverse direction \(i\) by
\[
(R_i(k) f)_t(s_i,s_j)=e^{-{\rm i}k_i s_i} f_t(-s_i,s_j).
\]
The displayed sign uses the convention \(\psi_x=e^{{\rm i}k\cdot x}f\) and an outgoing neighbor opposite the omitted side; the opposite convention changes \(k\) to \(-k\). Each operator on a fixed \(t\) is a unitary involution; the other transverse direction gives \(R_j\). The full inter-cube part on zero slope is exactly
\[
\frac1{96} P_{\rm ker}\Big[\bigoplus_{t=1}^3 (R_i(k)+R_j(k))\Big]P_{\rm ker},
\qquad \|\cdot\|\le \frac1{48}.
\]
This remains an exact contribution after projection from the full quadratic coefficient, not a projection substituted for the Hamiltonian. The second Kato transport does not change this order after zero-slope compression, as shown in the [center-even source analysis](2026-12-18-wilson-six-loop-center-even.md).

At \(\Gamma\), the four sign characters \(1,s_i,s_j,s_i s_j\) have pre-compression eigenvalues \(2,0,0,-2\) in units of \(1/96\). The kernel contains the two-dimensional sum-zero plane of direction constants (the even \(E_g\) copy) and all six odd vectors. This follows from the [cube representation calculation](2026-12-18-wilson-six-loop-middle-little-groups.md): the removed image consists of the common constant and the three transverse products. Hence the inter-cube contribution is exactly \(+1/48\) on the cube \(E_g\) copy and zero on both odd irreducible summands. It does not give that same eigenvalue to either rectangle copy or establish a split.

## 3. Scope and falsification

This is a nonzero actual interacting motion coefficient on a surviving neutral component together with an exact cancellation and a zero result in the odd sectors at \(\Gamma\). It must be combined with the other quadratic coefficients before inferring any separations. Not even a nonzero hopping coefficient guarantees a band separation: the scalar or same-order mixed matrix may absorb it, and generic \(k\) still needs source-weight and spectral control. The even higher-splitting, gapless and hidden-state controls remain. No extrapolation to weak physical calibration, continuum or mass gap.

[Independent hull, parity and Haar fixture](verify-wilson-neutral-cube-hopping-2026-12-18.mjs) passed 4,513 exact checks, including all 256 cross-cube pairs and an exact signed-axis integration. Next compute rectangle–cube and same-cube \(E_g\) coefficients on the same normalization, while resuming the separate manuscript priority audit.
