# Relative neutral rank of nonempty physical source windows, without an anchor lower bound

December 3, 2026. The [joint neutral bound](2026-12-03-actual-wilson-joint-neutral-intertwiner-entropy.md) previously applied to the reflected signed source at a fixed nonzero anchor after dividing by its verified absolute norm. For any window limited to genuinely low **absolute** energy at a specified endpoint there is a stronger route: apply the low-band vector estimate after filtering, before dividing. The resulting rank constraint holds no matter how small that window's exact weight is. It still does not give an upper estimate on the window's absolute weight.

## Correct physical endpoints

Use the actual matched-period signed site half-kernel B with complete source support. In the original site transfer eigenbasis form C by
```
C_ij = g(E_i,E_j) B_ij
```
for any bounded spectral weight g, independent of eigenbasis choices inside degenerate energy eigenspaces. Assume C≠0; an empty energy window needs no normalization. For example g may be a sharp rectangle filter or a smooth bracket of the [native two-energy measure](2026-12-03-native-signed-source-finite-grid-energy-window-enclosures.md). Here left E_i labels the **range** of C and right E_j its domain. Use the actual polar map V=R T^(−1/2) on the invariant positive support, isometric there, transporting the entire site operator to C_mid=V C V*. The energy filter eliminates zero-mode artifacts at each bounded endpoint. In the complete invariant compact Wilson operator the positive kinetic convolution square root and the magnetic multiplier give an injective R and R* on that space, so V may also be used as a unitary there. This isometry is not an identification of the separate bare midpoint kernel with a modified site kernel.

Suppose g is supported in E_i≤E_L, with no restriction on E_j. Each column of C_mid is then in the true left midpoint band Π_(aE_L). Consequently for every allowed arbitrary label-dependent rank-r selector P_W on the left,
```
||P_W C_mid||_HS² / ||C_mid||_HS² ≤ ||P_W Π_(aE_L)||² .
```
The high joint-label selector obeys the same estimate with its appropriate bound. This proves the left reduced-density top-r and conditional entropy estimates directly, without any lower bound on ||C||²/Z and with no dependence on the unused right energy. If only the right side is bounded, apply the same proof to C_mid* and the right factor. A bound on transition **differences only** does not put either endpoint in one of these bands.

## Joint state of both filtered endpoints

If additionally E_j≤E_R, vectorize C_mid in the doubled physical midpoint space. Under V on the original site representation the vectorization is transported by V⊗bar V, with the right factor conjugated. The vector is in the true low band of A⊗bar A up to total physical energy E_L+E_R, since positive eigenvalue products add true vacuum-relative energies. This is an operator tensor product, not a claim of independence of the two endpoints of the signed source vector.

Choose m_L and m_R spaced marked stars on the two copies, allowing the same spatial sites on different copies. For m=m_L+m_R choose any joint central-intertwiner projector rank ≤r=floor(β^((3/2−ε)m)) conditioned on the entire joint tuple of marked edge labels of both copies, and zero outside the aggregate kinetic budget K m. Repeat the weighted-rank and five-face argument in product Haar on the two copies:
- the right-action diagonal is constant and its rank sum across all 6m marked links is ≤r C_K^m β^(6m);
- the relative-face cap fibers multiply, with total power (H/β)^((15/2)m);
- if the good cap fails, a copy/face class has total scaled action >Hm/10. That class lies in one actual Wilson factor and has at most m marks, so its original norm price is ≤C exp(C m_i−t Hm/10) if it has m_i marks (and an empty class cannot fail). Tensoring with the other normalized contraction does not alter that price. The weighted bad-label union uses the same argument at K m/2 across the two copies.

Thus as on the one-cut proof, with H=C logβ and K fixed sufficiently large, the squared mass of the selected low-rank piece is at most C exp[a(E_L+E_R)]β^(−c m), and that of the high label budget at most C exp[a(E_L+E_R)−c_K m], **relative to ||C_mid||²**. This applies to arbitrary correlated W across the two endpoints, not just a product of independent selectors. Choose W from the top eigenvectors of the conditional central density of the normalized vector itself, which is permitted because the projector bound is uniform. The conditional entropy lower on the two copies is (1−bad mass)log r as before. Equivalently, every such low-rank ansatz (even allowing the discarded high-label piece) incurs relative Hilbert–Schmidt error at least sqrt(1−bad mass) when approximating this exact nonempty source vector.

## Use and limits

This excludes explaining a nonempty, low-energy portion of the native stress trace by a few joint intertwiner directions at the bounded endpoints, even if its weight is extremely small. It is a genuine conditioned structure theorem, not an estimate of total low-energy source weight or how that weight varies with physical separation. The finite grid comparison gives **absolute** errors on smooth window weights; it cannot certify this relative statement for numerically tiny windows without a separate lower numerical enclosure. No threshold, inverse moment, or originality claim. The endpoint map and the two-copy cap and bad-label bounds were independently checked internally.
