# An explicit boundary mode in the Wilson plaquette comparison matrix

Research only, fixed spatial spacing. Consider a box periodic in the first two directions (both periods at least six) and open in the third, or its half-space analogue. In the [effective matrix](2026-11-29-quadratic-plaquette-window.md) M_t=−(A_diag I+B Q)/(2t), use Q=D+Adj=H*H+D−4I. This note isolates a half-space eigenvalue of the effective matrix near tangential momentum (π,π). It also identifies exact coefficient arrays in a finite cylinder and uses the actual-transfer moment theorem to detect their spectral weight. No eigenvalue isolation of the full transfer is asserted.

## Half-space fibers

Let z≥0 denote the horizontal vertex planes. In a tangential Fourier fiber write a_z for faces parallel to the boundary and c_z,d_z for the two upward face orientations. Set b_i=1+exp(−ik_i), i=1,2. In three edge directions H has components
     
    (Ha)_x(z) = b₂ a_z + c_z + c_(z−1),
    (Ha)_y(z) = b₁ a_z + d_z + d_(z−1),
    (Ha)_z(z) = b₁ c_z + b₂ d_z,
     
where the negative-height slots vanish and Ha on the left denotes the full vector H(a,c,d). The degrees are 8 for a₀, 11 for c₀,d₀ and 12 elsewhere: the boundary tangent face loses one normal neighbor per edge, while each lowest normal face loses one coplanar neighbor on its lower horizontal edge.

At k=(π,π), both b_i vanish. The tangent vector e=a₀ has Q eigenvalue 4 exactly. The other tangent slots have eigenvalue 8 and the normal slot forms are bounded below by 7, so this eigenvalue is simple and separated from the rest in the fiber. The entries above show local operator-norm analyticity in real k and bounded derivatives, hence a locally unique simple analytic eigenvalue from the Riesz projection at this isolated point. The normal blocks at (π,π) are identical Jacobi matrices with diagonal 9 at z=0, 10 at z≥1 and off-diagonal 1.

For k=(π,π)+κ, the direct diagonal change of Q on e is |b₁|²+|b₂|². The only first-order off-diagonal entries are the two bottom normal slots, of squared norms |κ₁|² and |κ₂|². For the tail of the normal Jacobi matrix shifted by 4, the boundary Green function is the small solution r=(6−r)^(-1)=3−2√2, obtained by tail self-similarity (equivalently by the decaying-root recurrence). Restoring the bottom diagonal 5 gives the corner entry (5−r)^(-1)=(√2−1)/2. The second-order reduced-resolvent correction is therefore −(√2−1)(|κ₁|²+|κ₂|²)/2. Conjugation of the fiber sends κ to −κ and leaves the simple eigenvalue unchanged, so odd total Taylor degrees vanish. Thus the half-space effective eigenvalue is
     
    q_surface(π+κ₁,π+κ₂) = 4 + (3−√2)|κ|²/2 + O(|κ|⁴).
     
It stays below the limiting periodic lower bound Q≥8 for κ near zero. The corresponding effective energy is (49−5 q_surface)/840. It is 29/840 at κ=0, near the center of the previously detected outlier interval, and is not a bulk branch.

## Detection in the actual finite-cylinder transfer

For a cylinder with at least six vertical vertex planes and even horizontal periods at least six, the exact tangential momentum (π,π) is available. The alternating tangent arrays on the bottom and top surfaces both satisfy Hc=0 and D c=8c. They span a two-dimensional subspace on which Q=4I. For an arbitrary combination c of these two arrays the exact scaled second-order energy is m_t=−(A_diag+4B)/(2t).

The [periodic extension](2026-11-29-sharp-plaquette-window-geometry.md) of the moment proof also covers this mixed geometry: link-path factorization and local overlap bounds are unchanged, the spatial ball count stays O((1+R)^3) under two periodic identifications, and any loop wrapping a periodic direction has length at least six. No winding support enters the free plaquette cluster. The other proof inputs, including Hessian cancellation face by face, use precisely the mixed incidence graph above. Thus applying the actual transfer formulas at degrees 0,1,2 to (Y−m_t)² gives normalized second moment o(1)||c||² uniformly in the dimensions of the cylinder and all sufficiently large t; the centered effective second moment is exactly zero. The nonzero normalized total mass on J is as in the prior proof. For every fixed ε>0, the spectral projection of the actual centered probe sources onto E_q(t)+g²[m_t−ε,m_t+ε] is therefore injective on this two-dimensional coefficient subspace at sufficiently small nonzero g. Its normalized mass outside the displayed interval but in J tends to zero on that subspace. This is a statement about two spectral signals, not necessarily two isolated eigenvalues.

As a numerical normalization check, the 40-plane fiber with two open ends gave the two bottom effective eigenvalues at 4 for κ=0. For κ=(h,2h), the quotient (q_surface−4)/(5h²) at h=0.02, 0.01 and 0.005 was 0.79277468, 0.79286358 and 0.79288581 versus (3−√2)/2≈0.79289322. The half-space derivation, not that finite numerical check, gives the coefficient.
