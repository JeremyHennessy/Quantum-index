# Resonant fusion restores uniform even Bohr weight in the compact two-loop strip band

December 6, 2026 UTC · Track A C/D1 · base `a4f30e7dd45621a5fd3ba9d2f5cfd0eb190c409e`. The [previous original-period result](2026-12-06-wilson-strip-poisson-thermal-bohr-band.md) found uniform even-source suppression in the singleton band at its second-order clock. The next exact kinetic band has a different behavior: a genuinely nonzero first-order magnetic transition couples separated face loops to a rectangular loop. The uniform even mark detects it. This is a result for a selected anisotropic band and source, not the physical stress trace.

## Exact compact kinetic band

Keep the same straight open m-face ladder, invariant SU(2) Hilbert space, temporal kinetic operator K, and T=BKB, B=exp(ε V/4), V=Σ X_i, with ε=cβ⁻²>0 and m=o(β^(1/3)) growing. Here l₂=κ₁⁸, with κ_n=I_(n+1)(β)/I_1(β). For fixed labels the leading inverse-beta energy is (1/2)Σ n_e(n_e+2). For total label weight at least 9 the previous link bound κ_n≤(1+3/(2β))^(−n) places all such states uniformly below l₂ by at least c'/β. For total label weight at most 8, there are only finitely many label patterns as far as their eigenvalue is concerned. If their Casimir sum is not 24, that sum gives a uniform c'/β separation. The ways to get 24 are eight ones, three twos, a three with three ones, or a single four. Three or fewer occupied edges cannot form a cycle. With four edges the occupied connected component must be a square, where valence-two intertwining forces identical labels. Finally with eight ones any occupied vertex has degree two, by SU(2) parity and the strip's valence bound. The graph therefore consists of disjoint cycles: two nonadjacent elementary faces or a single perimeter enclosing three consecutive faces. Each has a unique normalized spin-network vector up to phase. Thus the claimed isolated band is exact for all sufficiently large β.

Denote its projection by P. In a tree gauge, parameterize by independent Haar face increments along the strip; the character of any consecutive rectangle is the trace of the ordered product of its increments (a reversal only changes the common choice of orientations). For example gauge-fix all rungs and top edges, leaving bottom edge increments; the corresponding Haar change has unit Jacobian. A separated face pair has vector X_i X_j; the rectangle vector is its fundamental perimeter character. Central sign changes of the individual increments label these vectors by their face parity sets, with at most one vector per such set. Multiplication by X_k flips just bit k. The only pairs of band labels a single flip apart are {i,i+2} and {i,i+1,i+2}. The matrix coefficient in the named character basis is

```
∫ tr(A) tr(B) tr(C) tr(ABC) dA dB dC = 1/4,
```

since ∫tr(U)U dU=I/2 by centrality and the normalized character norm. Every other entry, including the diagonal, vanishes. This gives exactly m−2 disjoint magnetic dimers plus uncoupled pair vectors.

## Actual transfer and actual thermal period

The same isolated-band contour transport as in the [singleton magnetic estimate](2026-12-06-wilson-strip-collective-magnetic-band.md) gives a unitary identification of the kinetic and actual bands, with deviation O(εβm), and transported transfer
```
l₂ I + ε(l₂/2) PVP + O(ε²βm²).
```
Indeed ||T−K||=O(εm), ||T−K−ε(VK+KV)/4||=O(ε²m²), and the isolated-band second-order bound is O(||T−K||² / gap). Taking log and dividing the difference from log l₂ by ε preserves the O(εβm²)=o(1) error. Thus the rescaled log transfer differs in operator norm by o(1) from a direct sum of dimer matrices with off-diagonal 1/8 and isolated zeros. Subtracting log of the true top transfer eigenvalue instead, and shifting the band center by the same constant, changes no Bohr difference.

Let F=Σ(X_i²−1). By face parity PFP is diagonal. It equals 2 on pair vectors, using ∫X²=1 and ∫X⁴=2. It equals 0 on rectangle vectors: each individual increment is independent of the rectangle product since at least one other Haar increment remains to integrate, and exterior increments are independent as well. After subtracting 2I, the kinetic compressed source is −2 times the rectangle projection, of rank m−2. Its off-diagonal matrix element between each dimer's + and − eigenvectors has squared modulus 1. Transport changes the compressed F in Hilbert–Schmidt norm by O(εβm³)=o(1), from ||F||=O(m), band dimension O(m²) and transport closeness. This compares the source to an O(√m) Hilbert–Schmidt reference, not to an O(m) or O(m²) one. Orthogonal spectral projections onto the three separated bands around −1/8, 0, 1/8 differ in norm by o(1) from the corresponding dimer/isolated projections. In particular the squared Hilbert–Schmidt norm of the actual +/− block is (m−2)+o(m), by the ideal property of that norm. No pairing of individual near-degenerate actual eigenvectors is assumed.

Use even N at the previous thermal clock m κ₁^(4N)→λ>0, N~β log m/6. With Λ the true top transfer value, the original-period partition Z_N=Tr((T/Λ)^N)→e^λ by the previous compact hard-core proof; it includes every other band. Uniformly for a,b in the two-loop band, the actual pair factor satisfies
```
m² [(λ_a λ_b)/Λ²]^(N/2) / Z_N → λ² e^(−λ).
```
This follows from min-max, ||V||≤2m and Nεm→0; squared occupation labels alone are not substituted for the complete partition. Define S_F(φ) by the prior note's sum with this band, the actual source and the log Bohr difference divided by ε. For bounded continuous φ supported in sufficiently small disjoint neighborhoods of ±1/4, only opposite clusters contribute, and uniform continuity controls the replacement by φ(±1/4). The result is
```
m S_F(φ) → λ² e^(−λ) [φ(1/4)+φ(−1/4)].
```

## Scope and controls

This falsifies promoting the singleton uniform-mark suppression to every common energy and splitting scale of this same actual compact model. The effect comes from neutral loop fusion in an exact degenerate band, not from an electric label being read as an excitation energy. While the two-loop band is extensive in pair labels, only O(m) resonant pairs produce this contribution; the unscaled weight still tends to zero. The frequency test here resolves O(ε), not the singleton O(ε²β) splitting. Ordinary Maxwell or noninteracting gas suppression does not supply a uniform comparison for this compact interaction. The benchmark neither estimates the original signed normalized four-dimensional trace nor pays its missing inverse moment, and cannot exclude hidden states or show a physical mass gap. No normalization, geometry, or limit is silently transferred to the target theory.

[Fixture](verify-wilson-strip-resonant-two-loop-bohr-band.mjs): 10,735 exact checks. The 24 uniformly weighted unit quaternions match Haar moments through degree four in each factor, so the finite integral check is exact for these individual polynomials. The graph fixture tests parity adjacency and isolated pairs; it does not replace the uniform operator and trace proofs.

Separate internal referee verified the kinetic band, overlap, spectral transport and original-period source weight; not external peer review.
