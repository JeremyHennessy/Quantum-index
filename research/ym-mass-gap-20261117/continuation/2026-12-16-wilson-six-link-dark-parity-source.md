# The generic quadratic-dark Wilson group cannot split cubically

December 16 UTC · Track A D1 · homogeneous compact SU(2) Wilson Hamiltonian \(H(g)=K-gW\) in ordered lattice units, on an even periodic cube L≥8. Fix an allowed input crystal momentum k. The signed source remains the exact uniform \(S=H+2gW\) up to a scalar, and the original Gibbs period is not changed.

The [all-momentum quadratic result](2026-12-16-wilson-six-link-bloch-mixing.md) found three dark rectangle combinations with coefficient \(D_L\), in the fourteen-dimensional physical six-link zero-first-slope group. No cubic splitting of these states is possible. More precisely take the **whole** \(D_L\) eigenspace of the quadratic compression, including any accidental cube/rectangle coincidences. In its true dressed spectral group (at least three states), all spacings are \(O_{L,k}(g^4)\) and every strictly positive signed-source matrix element is \(O_{L,k}(g^6)\). The forward total weight in this block is \(O_{L,k}(g^{12})\); its positive commutator weight is \(O_{L,k}(g^{12}\min(1,Bg^4))\) at the original period B, with constants independent of B at fixed regulator and k. Not a strict gap or an all-band bound.

## Center parity at fixed Bloch momentum

Reuse the [exact staggered central involution](2026-12-16-wilson-local-center-flip-rest.md) J on link variables in direction d, with sign \((-1)^{\sum_{\nu<d}x_\nu}\). It commutes with K, preserves the Gauss space, and sends H(g) to H(−g), W to −W. The new point needed here is that it acts **within each momentum fiber**, not just on the full Hilbert space. Translation by axis a changes the link sign by the constant \((-1)^{1_{a<d}}\), including periodic seams since L is even. That is itself the central gauge transformation with site sign \((-1)^{\sum_{d>a} x_d}\), hence vanishes as a transformation on gauge-invariant states. J therefore commutes with every physical translation, including on loops that wind around the even torus.

All rectangular six-edge loops and all twelve cube chairs have J=+1: each is the boundary (modulo 2) of two plaquettes. The other four local cube hexagons have J=−1, with three plaquettes. The latter are in the nonzero first-slope sector: the first-order block is the incidence between them and the chairs, and the incidence has full row rank. Thus J is the identity on the whole bare rank-fourteen zero group, not only on the three dark rectangle vectors.

Take the analytic polar isometry into the actual K=9 band, and then the analytic polar isometry selecting the first-order zero group after dividing the represented H−9 by g. The first isometry intertwines g→−g by J. For the second, division reverses the sign of the reduced operator, but the chosen interval about zero is symmetric and is preserved with the spectral projection. Canonical polar factors commute with unitary equivalence. Consequently the compressed H on the zero group is exactly even in g and the compressed W is odd. This is an operator identity in one analytic coordinate system, rather than parity of a sorted eigenvalue list. In particular the quadratic coefficient is the previously verified block and the remainder starts at g⁴, not g³, for each fixed regulator.

## Whole quadratic cluster and differentiating the actual signed source

Divide the reduced even H−9 by g² and take its complete spectral group around \(D_L\) at g=0. There is a positive finite-matrix distance to every *different* eigenvalue; if the entire matrix equals \(D_L I\), take the full space. This third polar transport is analytic in g² at fixed L,k and includes, rather than removes, any coincident branches. Do not assume uniformity of its radius over k or L. Let T(g) be the composed real-analytic isometry from this fixed space to the actual spectral group of H(g). Write
\[
 F=T^*HT=9I+g^2D_L I+g^4F_4+O_{L,k}(g^6),\qquad
 A=T^*T'.
\]
All derivatives may be taken in the graph norm of K: the first resolvent maps to its domain, and the later rotations are finite dimensional. Since \(JT(g)=T(-g)\), differentiating gives \(A(-g)=-A(g)\), so \(A=O_{L,k}(g)\); also \(A\) is skew-adjoint. The actual source identity is
\[
 T^*ST=F-2gF'+2g[F,A].
\]
Indeed \(F'=T^*H'T+[F,A]\), using \(HT=TF\), self-adjointness and \((T^*T)'=0\). In particular neglecting movement of the true subspace would omit the displayed connection commutator.

The combination \(T^*ST+7F-(72+4D_L g^2)I\) is \(O_{L,k}(g^6)\): the coefficient \(8-2\cdot4\) cancels quartic order, and the commutator begins at order g⁶ because the identity terms commute and \(A=O(g)\). Neither F nor I has an entry between distinct true energies. More precisely each such matrix element is bounded by \(C_{L,k}(g^6+g^2\omega)\); the connection term between eigenvectors is exactly proportional to their actual Bohr frequency \(\omega\), never to a bare Casimir gap. This proves the amplitude order even if the quartic group is still degenerate. For the thermal bounds, sum squared entries over final states using the restricted operator norm, and use \(\sum_{\rm selected}\exp(-BE_i)/Z\le1\) with the *full* partition function. The standard spatial \(V^{-1/2}\) factor only decreases this upper bound. Detailed balance supplies \(1-\exp(-B\omega)\le\min(1,C_{L,k}Bg^4)\). No vacuum-dominance or high-energy truncation is needed for this intra-group statement.

## Scope and reproduction

[The independent fixture](verify-wilson-six-link-dark-parity-source-2026-12-16.mjs) verifies 53,300 seam, gauge, cycle-parity and signed algebra checks, including noncommuting quartic/connection matrices. The leading remaining algebraic term is \(-4F_6+2[F_4,A_1]\): neither parity nor the cancellation shown here computes it or proves a positive line. The earlier [local sign-flip estimate](2026-12-16-wilson-local-center-flip-rest.md) has a separate volume-uniform thermal window and is not replaced. [Münster’s effective-transfer result](https://www-library.desy.de/preparch/desy/postpr/1985/desy85-007.pdf) is primary strong-coupling context, not a priority claim.

This controls the complete dressed quadratic-dark group across fixed fibers, including accidental quadratic degeneracy. It does not control shrinking separations between distinct quadratic groups uniformly in k, physical normalization in refinement, the rest of the spectrum, or the inverse-5/2 moment. It is compatible with massless and hidden-state comparators. The mechanism rules out a third- or fourth-order signed intra-dark amplitude but does not justify spending a sequence of research cycles chasing higher orders before addressing physical-scale response.
