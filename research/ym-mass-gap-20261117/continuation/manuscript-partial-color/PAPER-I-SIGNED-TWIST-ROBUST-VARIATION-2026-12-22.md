# Paper I: signed-twist variation is costly even with operator error

December 22 UTC · Track B1 · additive scope test for the original finite isotropic SU(2) Wilson seam. Frozen manuscript and readiness unchanged.

**Theorem.** Use the separated proper stars and physical crossing-plaquette tests of the [positive approximation result](PAPER-I-POSITIVE-TWIST-APPROXIMATION-2026-12-22.md). Write \(P_J\) for the joint sharp cut, \(J\ge1\), and \(R=C^{1/2}\Pi M\) for the unmodified step factor. Let \(\nu\) be any finite signed real measure on \(SU(2)^m\), possibly correlated and noncentral, and let \(d\) be the error of its original-midpoint sandwich relative to \(R^*R\), in the quadratic-form supremum used there. For every \(1\le k\le m\),
\[
 \|\nu\|_{\rm TV}\ \ge\
 \binom{m}{k}\left(\frac{J+3}{50}\right)^k(1-2^k d)_+ .
\]
Here TV is the total mass of the absolute variation measure (not its half). In particular, for any fixed \(d<1/2\), the necessary TV grows at least linearly in \(m(J+3)\). For \(d<2^{-k}\) bounded away from \(2^{-k}\), the cost grows at least as \(\binom mk J^k\). If the signed measure has unit mass its negative mass equals \((\|\nu\|_{\rm TV}-1)/2\). This is about coefficient cancellation, not a complexity or runtime lower bound.

## Native physical test and proof

Strict positivity of the Wilson character coefficients and invertibility of the spatial half-step give dense physical midpoint range, at fixed regulator and positive bare coupling. The crossing plaquettes are physical unit test vectors with disjoint edge support, one chosen edge at each proper star. Haar orthogonality gives the pointwise rotated pairing \(M_A(g)=\prod_{i\in A}\phi_{J+2}(g_i)\prod_{i\notin A}\phi_J(g_i)\) for the test using highest weight \(J+2\) on \(A\) and \(J\) elsewhere. Even noncentral rotations give this scalar pairing. On the same vector the projector pairing is precisely \(\mathbf 1_{\{A=\varnothing\}}\). Thus the assumed error controls each of these scalar moments, with no assumption of independence on \(\nu\) or on the interacting Gibbs law.

For each \(k\)-set \(S\) form the alternating sum over all \(A\subseteq S\) and then average in \(S\):
\[
 D_k(g)=\binom mk^{-1}\sum_{|S|=k}
 \prod_{i\in S}(\phi_J(g_i)-\phi_{J+2}(g_i))
 \prod_{i\notin S}\phi_J(g_i).
\]
Each alternating sum has unit target, and error bounded by \(2^k d\) by the triangle inequality. Consequently \(|\int D_k\,d\nu|\ge(1-2^k d)_+\). Independently the same-parity one-coordinate estimate is \(|\phi_J-\phi_{J+2}|\le c_J(1-|\phi_J|)\), \(c_J=50/(J+3)\). With \(a_i=|\phi_J(g_i)|\), the sum \(\sum_{|S|=k}\prod_{i\in S}(1-a_i)\prod_{i\notin S}a_i\) is at most 1: it is the nonnegative coefficient of degree \(k\) of \(\prod_i(a_i+(1-a_i)z)\), whose coefficients sum to 1. Hence \(\|D_k\|_\infty\le c_J^k/\binom mk\). Pairing with absolute variation proves the bound. Equivalently the averaged coefficients for moments with \(|A|=r\) are \((-1)^r\binom{k}{r}/\binom{m}{r}\) for each such \(A\), so their \(\ell^1\) budget is exactly \(2^k\), not \(\binom{m}{k}2^k\). There is no operator commutation requirement on overlapping projectors because only the original **separated** geometry is used.

The same proof applies to complex measures with the usual TV and complex quadratic absolute value, but the interpretation in terms of negative mass then does not apply. With \(J=0\), product Haar is exact and the adjacent-pair character inequality used here is unavailable; this is a necessary negative control. At or above error \(1/2\), the positive half-identity/half-Haar construction has variation one. For exact replacement or fixed \(m\) and \(d<2^{-m}\) bounded away from threshold, order \(J^m\) is sharp as \(J\to\infty\): use the canonical product of one-star sharp signed character densities. Indeed \(D_J(\theta)=\sum_{r=1}^{J+1}r\sin(r\theta)/\sin\theta\), and with \(z=e^{i\theta}\), \((1-z)\sum_{r=1}^N rz^r=\sum_{r=1}^N z^r-N z^{N+1}\). The class Haar element \(2\sin^2\theta\,d\theta/\pi\) then yields \(\|D_J\|_1\le 8(J+1)/\pi\) using \(\sin\theta/|1-e^{i\theta}|=\cos(\theta/2)\). Tensoring this exact construction gives the upper order, but not a matching estimate for joint scaling of \(m,J,d\).

## Attribution and decision

[Giulini–Travaglini (1986), JFA 68(1), 106–116](https://www.sciencedirect.com/science/article/pii/0022123686900595) study spherical Dirichlet kernel Lebesgue constants, which concern the norm of the prescribed sharp kernel. The robust test here uses inequalities for **any** signed approximation, allowing every multiplier to move within the relative error. The comparison is at the level of the accessible primary record and institutional abstract; the complete article was not verified, and priority for robust formulations is unresolved. The signed-measure duality and the binomial identity themselves are standard. [Tomboulis–Yaffe Appendix III](https://scispace.com/pdf/finite-temperature-su-2-lattice-gauge-theory-530spmhqyk.pdf#page=22) is a comparison for positive reflected weights at the time boundary, not a signed TV budget for a relative midpoint edit.

**Decision:** adding a signed reweighting with a variation budget independent of the number of stars and color cutoff does not rescue the prior positive-twist mechanism. A source-specific approximation can evade these all-vector tests, and alternative positive kernel representations are not excluded. This result pays no inverse moment and makes no physical gap claim. [Internal arithmetic replay](verify-paper-i-signed-twist-robust-variation-2026-12-22.mjs) tests the witness independently by summing its alternating label evaluations and comparing to the factored expression on exact rational class-angle grids. No update to Paper I readiness (B).
