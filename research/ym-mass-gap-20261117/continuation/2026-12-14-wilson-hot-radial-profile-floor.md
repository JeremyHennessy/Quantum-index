# Actual hot Wilson magnetic radial means have a uniform profile variance floor

December 14, 2026 UTC · Track A C/D1 · base 87c2aafd685ecea7c9b28902c745f5b516b5cc3c. Compact SU(2), filled periodic spatial tori of side \(4\mid L,\ L\ge8\). Original period; time refinement and then hot electric limit at each fixed spatial lattice. No exchange with the isotropic physical ray.

**Result.** For all sufficiently small fixed \(z=Bg>0\), the actual retained radial means of the fundamental magnetic plaquettes have a covariance operator bounded **below** by \(c z^2 I\) on every real face profile, uniformly in the volume. This is a lower, not the missing connected upper. It rules out killing the retained term by choosing smooth nonzero scalar profiles, including rest. It uses the complete interacting angular partition and the actual correlated radial law, not its free replacement and not a coherent two-phase comparator. Together with the previous native kinetic identity, the result excludes an equal-time \(L^2\) cancellation of this part of the original signed source in the specified hot order.

## 1. The actual coordinates and uniform cluster inputs

Use the [ordered center-neutral law](2026-12-14-wilson-periodic-center-neutral.md), align the auxiliary adjoint fields, and set \(r_x=|v_x|\). Let \(F_p=\tfrac12\operatorname{tr}U_p\), \(W_p=1-F_p\), and \(m_p(r,z)=E_z[F_p\mid r]\). At \(z=0\) and fixed \(r\), compact links are independent under the actual axially tilted Haar densities. Denote them by \(\mu_{0,r}\). For real \(z\), the radial probability is the actual free-radial probability times the full partition \(Z_r(z)=E_{0,r}\exp(z\sum_p F_p)\), normalized; the omitted \(\exp(-3Nz)\) is common. By the [original large-field charges](2026-12-14-wilson-radial-chessboard.md), a fixed finite set of neighbors has radii at most \(M\) with probability at least \(1/2\) for all sufficiently large fixed \(M\), uniformly in \(L\) and \(0\le z\le z_*\). For example use the uniform first moment and a union bound; no independence is needed.

Here are two precise consequences of the same conditional polymer mechanism used for the [radial regression](2026-12-14-wilson-hot-radial-regression.md). Write \(S_q\) for the four vertices of plaquette \(q\), \(d(p,q)\) for their graph distance, and \(\operatorname{osc}_{S}\) for the supremum absolute difference under changing all radii in \(S\) with others fixed. For disjoint blocks a mixed oscillation is the supremum of the four-term rectangular difference. Independently varying arbitrary radii anywhere in these oscillations is allowed.
\[
 \operatorname{osc}_{S_q}\operatorname{osc}_{S_p}\log Z_r(z)
       \le C e^{-c d(p,q)}\quad(d(p,q)>1),
 \qquad
 \operatorname{osc}_{S_q}\big(m_p(r,z)-z(1+R_p(r))/4\big)
       \le C z^3 e^{-c d(p,q)} .                                   \tag{1}
\]
Here \(R_p=\prod_{xy\in p}\mathcal L(r_xr_y/2)\), \(\mathcal L(k)=\coth k-1/k\), with the continuous value at zero. To reconstruct (1), give each face a complex coupling \(w_p\). Expand \(e^{w_p F_p}-1\); polymer activities on connected sets of \(k\) faces have modulus at most \((e^{\sup|w|}-1)^k\). Each compact link is in four faces; the overlap graph degree is at most 12. By the rooted absolute bound in [Ueltschi, Theorem 1](https://arxiv.org/pdf/math-ph/0304003#page=2), choosing a small common polydisc leaves a positive cluster-size exponential weight, using the elementary \(12^{2(k-1)}\) bound on connected sets through a root. An activity depends only on radii at the endpoints of its links. In a mixed difference terms whose support misses either block cancel identically, and every remaining cluster is anchored near one block and has size at least a constant times the distance between the blocks. For \(m_p\), differentiate \(\log Z_r(\mathbf w)\) in \(w_p\) at common \(w=z\) using a smaller fixed polydisc and Cauchy: the sum is rooted at \(p\), and in a radial difference only clusters meeting the second block survive. Consequently the difference is analytic in common \(z\) with a uniform \(C e^{-cd}\) bound on a fixed complex disk. The exact all-face center flip makes each \(m_p\) odd in \(z\), since the reference measures depend only on adjoint transports. Among distinct nonaliasing faces the zero-coupling mixed moment vanishes by an unshared link flip. The same-face conditional expectation \(E_0[F_p^2\mid r]=(1+R_p)/4\) follows from the fundamental tensor-square and axial rank-one calculation. Subtract the exact linear term and apply Cauchy to the odd remainder, giving the second line of (1) on a smaller real interval. Near or overlapping blocks merely omit the exponential gain, changing the constant. This is a spatial locality statement **inside the radial conditional**, not a statement that the retained radii mix.

## 2. A bounded dual mark which sees exactly one leading face

Fix a small \(\epsilon>0\). Let \(\psi\) be the difference of two unit Lebesgue mass densities, uniform on \([1.9\epsilon,2\epsilon]\) and \([\epsilon,1.1\epsilon]\), in that order. Thus \(\int\psi=0\). Put \(h(u)=\prod_{i=1}^4\psi(u_i)\) for the four radii in a face. It is supported in \(J^4\) for \(J=[\epsilon,2\epsilon]\). Every integrand which omits one coordinate is annihilated. In particular any different elementary face profile \(R_p\) is killed when integrated against \(h\) on \(S_q\), since the four vertex sets of distinct faces differ. On \(q\) itself,
\[
 \alpha=\int h(u) R_q(u)\,du
 = 6^{-4}\!\left(\int\psi(u)u^2du\right)^4 + O(\epsilon^{12})>0
\]
for fixed sufficiently small \(\epsilon\). This follows from \(\mathcal L(rs/2)=rs/6+O((rs)^3)\) uniformly in \(J\) and \(\|h\|_{L^1}=16\); the first term is a strictly positive constant times \(\epsilon^8\). The constant and the windows do not depend on \(q,L,z\).

Let \(B_q\) be the event that all external nearest neighbors of \(S_q\) have radius at most \(M\). Write \(\rho_{z,q}(u\mid x)\) for the actual, normalized conditional density of the four radii given their complement \(x\). On \(B_q\) it is bounded below on \(J^4\), uniformly. Indeed, the free radial density inside the block is proportional to \(\prod r_i^2 e^{-3r_i^2/2}\) times the internal and boundary factors \(\sinh(r_i r_j/2)/(r_i r_j/2)\). The factors are at least one and have upper bound \(e^{r_i r_j/2}\). Each vertex has two internal edges, so their total upper-bound exponent is at most \(\frac12\sum_i r_i^2\); the boundary exponent is at most \(C_M\sum r_i\). These give a uniform normalizer bound and a positive joint density minimum on the chosen inner box. At real small \(z\) only compact reference links incident on \(S_q\) change with \(u\); factoring off faces not touching any such link shows that \(Z_{(u,x)}(z)\) has ratios bounded above and below by constants uniformly over arbitrary \(u,u'\) at this fixed exterior. Indeed the remaining bounded plaquette factors cost at most \(e^{\pm C z}\) before integration, with unaffected reference links unchanged. The tilted normalized density inherits the claimed lower.

Define the following genuine \(L^2\) test of the full radial law:
\[
 G_q(r)=\mathbf1_{B_q}(r)\frac{h(r|_{S_q})}{\rho_{z,q}(r|_{S_q}\mid r|_{S_q^c})},
\]
with value zero off the indicated event or support. Then \(\|G_q\|_\infty\le C_{\epsilon,M}\), \(E_z(G_q\mid r|_{S_q^c})=0\), and pairing with \(G_q\) is precisely the full tensor contrast on that block, averaged over the unmodified complement with the cutoff. It is not an approximation by a product of marginal probabilities.

## 3. Uniform Gram bound and lower for the original radial response

For \(d(p,q)>1\), varying \(S_p\) does not change \(B_q\), the numerator of \(G_q\), or the free conditional of \(S_q\). The first bound in (1) controls the oscillation in the proposed \(u\) of the difference of the two magnetic log densities under such a replacement of \(S_p\). Normalizing each conditional shifts this log difference by a scalar between its infimum and supremum. Thus the **normalized** log ratio is bounded by \(Ce^{-c d(p,q)}\) uniformly for all \(u\), so \(\operatorname{osc}_{S_p}G_q\le Ce^{-c d(p,q)}\) by the absolute bound on \(G_q\). Conditional centering of \(G_p\) now gives the same bound on \(|E_z G_pG_q|\): subtract \(G_q\) evaluated at any fixed replacement of \(S_p\) before pairing. For neighboring or overlapping faces use the uniform sup norm. Polynomial growth of face balls in three dimensions yields, by row and column sums,
\[
 \|\sum_q b_q G_q\|_2 \le C \|b\|_{\ell^2}.
\]
In particular an extensive mark does not cost an extensive supremum. This argument does not require the true radial law, or conditional radial blocks, to decorrelate.

The exact tensor contrast in (1) kills its constant part and every linear coefficient of a different face. For the remainder, subtract its value under any fixed block replacement before integrating \(h\); the second bound of (1) applies. Thus the pairing matrix is diagonal to leading order,
\[
 E_z[m_p G_q]=\mathbf1_{p=q}\tfrac14 z\alpha\,\Pr_z(B_q)+E_{pq},
       \qquad |E_{pq}|\le C z^3 e^{-cd(p,q)}.
\]
The error has \(\ell^2\) norm at most \(C' z^3\) by the same bounded row and column sums. This proof includes faces with nearby overlaps, signs of arbitrary profiles, and both interacting radial normalization and the real conditional innovations. Since \(\Pr_z(B_q)\ge1/2\), for \(z\) small enough the diagonal wins for every real \(b\). Pair \(\sum b_p(m_p-E_z m_p)\) with \(\sum b_qG_q\) and apply Cauchy–Schwarz. The result is
\[
 \operatorname{Var}_z\!\left(\sum_p b_p E_z[F_p\mid r]\right)
                         \ge c_0 z^2\sum_p b_p^2 .
 \tag{2}
\]
No claim of a constant of useful numerical size or of an upper bound is made. The positive lower is on static \(L^2\) weight and refers to the original unmodified interacting source.

## 4. Consequence for the original signed stress, and what remains

Attach momenta by \(p|U,r\sim N(0,P_U/2)\), preserving the actual original hot physical marginal in \((U,p)\). Use the original vertex-profile shares, \(b_p\) the average of the four vertices of \(p\). Its signed stress projected onto \(r\) has centered magnetic component \(z\sum_p b_p(m_p-E_zm_p)\). For a fixed nonzero smooth square-normalized physical profile on a fixed spatial torus, \(\|b\|_2\to\sqrt3\|\phi\|_{L^2}\); this follows by Riemann sums over the three orientations. The projected kinetic centered remainder is at most \(O_\phi(a^{1/2})\) by the [native kinetic mean identity](2026-12-14-wilson-hot-kinetic-position-mean.md) and contraction under conditioning. At fixed admissible \(z\) its norm cannot cancel the magnetic lower \(c z^2\|b\|_2\). At rest the kinetic mean is constant already at finite volume. This does not apply to profiles with exactly zero face weights, such as the staggered null; nor does it give a uniform lower if \(z\) shrinks with \(a\) without comparing the kinetic debit.

A uniform variance floor is consistent with both perfectly short spatial correlations and gapless long-distance modes. For example, independent finite-energy local spins can realize nonzero variance in every source direction with no distant correlations, and adding a hidden soft sector does not affect this bound. Maxwell and logarithmically softened spectra are not ruled out by an equal-time inequality. In particular (2) is **not** a lower for a physical positive-frequency window, a claim that correlations fail to decay, or the missing upper or inverse-5/2 moment. The next decisive mechanism must control propagation or the actual connected correlation of the nonzero retained radial component, not seek to erase it by choosing a smooth profile or using center parity.

[Verification fixture](verify-wilson-hot-radial-profile-floor-2026-12-14.mjs): two torus sizes and 1,728 face support/parity checks, 1,726 distinct-face contrast checks, nine tensor quadratures, and sixteen exact inverse-density contrast cases. They support the geometric, coefficient, and centering checks; the coupled quantitative conclusion uses the analytic cluster and Gram estimates.
