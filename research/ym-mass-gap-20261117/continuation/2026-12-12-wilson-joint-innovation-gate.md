# Jointly centered compact Wilson innovations: one ambient spectral power, not a tensor power

December 12, 2026 UTC · Track A A2/C/D1 · exact base a4f184701f4e7a8083d71892d4425adad3485a05 · research only.

**Result.** In the original four-dimensional compact SU(2) Wilson law, a source centered in each of m plaquette-disjoint active links pays an ambient inverse auxiliary moment with the **sum of the actual conditional gaps** in its denominator. The exceptional debit for a small aggregate gap is exponentially small in βm under the existing native marked-action estimate, without independently sampling the retained field. This is an improvement in the number of independently removed factors, not in the power of time. An exactly solvable reversible interacting heat-bath family shows why the expected tensor-power improvement is false from these hypotheses, even when *all* lower conditional components, including the retained mean, vanish. Four-fold centering and a fixed bounded source can still leave a squared slow tail of order at least t⁻². No part of this proves the physical inverse-5/2 moment.

## 1. Aggregate source-weighted bound in the original compact law

Use finite nonaliasing native periodic pages, their actual isotropic probability Haar Wilson law μ, the stipulated period/volume assumptions of the [native joint marked-action estimate](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md), and the original mobility-scaled configuration diffusion
\[
 A=-\beta^{-1}\Delta+\nabla S\cdot\nabla,\quad P_t=e^{-t A},\qquad
 \mathcal E(G)=\beta^{-1}\sum_e\|d_eG\|^2_{L^2(\mu)}.
\]
Auxiliary time t is not physical transfer time. Let I be m≥1 selected ordinary links, with no plaquette containing two of them. Retain all other links in H. The exact conditioned μ law is a product of all-angle sphere kernels, with staple resultants ρ_e=|B_e| and κ_e=βρ_e. Put
\[
 Q_e=1-E_e,\quad E_e=\mathbb E_\mu[\,\cdot\mid U_{-e}],\qquad
 Q_I=\prod_{e\in I}Q_e,\quad g_e=\beta^{-1}\max(3,\beta\rho_e-3),\quad
 G_I=\sum_{e\in I}g_e .
\]
Projection factors commute *on the selected block* by exact conditional factorization. Nothing is said about commuting with the full semigroup or with updates of retained links. All g_e are H-measurable. The [one-link all-angle Poincaré result](2026-12-12-wilson-conditional-link-innovation.md) applies at the actual ρ_e even when it is zero.

For any J=Q_I F∈L²(μ), or equivalently E_eJ=0 for every e in I, the following annealed bound holds:
\[
 \boxed{\ 
   \|A^{-1/2}J\|_2^2 \le \mathbb E_\mu\frac{|J|^2}{G_I},
   \qquad
   \|{\bf1}_{(0,\lambda]}(A)J\|_2^2 \le
       \lambda\,\mathbb E_\mu\frac{|J|^2}{G_I}.
   \ }                                                       \tag{1}
\]
Indeed the conditional contraction of the commuting projection product gives \(\|Q_I W\|_{L^2(\mu\mid H)}\le\|Q_e W\|_{L^2(\mu\mid H)}\) for each e. Multiplication by g_e followed by summation and the actual conditional Poincaré inequalities gives
\[
 \mathbb E_\mu[G_I|Q_I W|^2]
 \le\sum_{e\in I}\mathbb E_\mu[g_e|Q_e W|^2]
 \le \mathcal E(W).
\]
Pair J with Q_I W, apply weighted Cauchy–Schwarz, and use the spectral theorem on the complement of constants. The form-core identity extends by closure; the uniform floor \(3m/\beta\) makes the displayed source weight harmless at each finite regulator. The same bound gives \(\|P_t J\|^2\le(2\mathrm{e}t)^{-1}\mathbb E|J|²/G_I\) for t>0. One is using the gap of the **fully** centered product sector against its own norm, not asserting a product of ambient gap powers. Product-conditioned independent examples pay exactly a gap sum when restricted to a tensor product of first eigenvectors.

For m face-disjoint stars the 6m plaquette prices in \(\sum_{e\in I}S_e\) are distinct. For each e, \(S_e=6-B_e\cdot U_e\ge6-\rho_e\) irrespective of U_e. Hence on the H-measurable event \(\sum\rho_e<3m\) one has the deterministic full action debit \(3m\). For a fixed \(0<\eta<1/8\) the cited native moment pays
\[
 \mu(\textstyle\sum\rho_e<3m)\le
       \exp[-(3\eta\beta-6\log C_\eta)m].
\]
On its complement \(G_I\ge 3m-3m/\beta\ge3m/2\) for β≥2. Everywhere \(G_I\ge3m/\beta\). Thus, for β sufficiently large depending only on the original moment,
\[
 \mathbb E_\mu\frac{|J|^2}{G_I}
 \le \frac{2}{3m}\|J\|_2^2+
       \frac{\beta}{3m}\exp(-c\beta m)\|J\|_4^2.                \tag{2}
\]
This uses Cauchy–Schwarz with the rare event, not a guessed physical amplitude. It strengthens the single-link rarity accounting to all selected resultants together. The normalization and all other links are unchanged. No restriction to a typical cap is made. For fixed stencils one can take F=β(Ψ−Ψ(flat)) in the pinned compact law, where the previously paid local source bounds and \(L^4\) contraction of expectations give \(\|Q_I F\|_4\le2^m\|F\|_4\). For growing m the norms on the right of (2) remain actual norms, not claimed uniformly bounded. A linear sum of fixed local stencils cannot buy a large m discount this way: applying Q_I to a summand missing even one selected link annihilates that summand. This estimate is usable for genuine jointly centered components, not the complete sum or its retained means.

## 2. One common interacting bridge invalidates multiplied time powers

Here is a separate, fully specified finite reversible **comparator**, not a surrogate for Wilson. For fixed m≥2 take a hidden variable H∈{0,+,−} and m bits \(x,y_1,\ldots,y_r\), r=m−1. The two wells H=± have unnormalized weight 1 each, and the bridge H=0 has weight ε. Given H=±, the bits are independent, x agrees with H with probability \(1-\epsilon^2\), and each y is + with the same probability. Given H=0 all m bits are independent fair signs. Use the positive normalized measure with normalization 2+ε, and continuous-time heat-bath generator \(A_\epsilon=\sum_{j=H,x,y_1,\ldots,y_r}(1-E_j)\), each expectation taking the full exact conditional. A one-coordinate conditional gap is exactly 1, any set of bits has exact product conditioning on H, and nothing in the affinities is unmeasured.

Let \(J_\epsilon=L_\epsilon{\bf1}_{\{H=0\}}x\prod_i y_i\). It is centered separately under every bit update and its entire retained H mean is exactly zero. For \(L_\epsilon=1\) this is the same bounded function at every ε, with \(\|J_\epsilon\|_2^2=\epsilon/(2+\epsilon)\). Alternatively \(L_\epsilon=\log(1/\epsilon)\) gives the uniform bound \(\mathbb E e^{|J_\epsilon|}=3/(2+\epsilon)<3/2\).

There is an actual low eigenfunction whose overlap can be computed explicitly. The symmetry \((H,x)\mapsto(-H,-x)\) interchanges the wells and is not a gauge or spacetime reflection; the bits can be viewed as neutral labels. In the ε→0 rowwise generator, the two correctly aligned all-plus-y well states \(w_\pm\) are absorbing. Every other state has a positive path to an absorber by updating its bits and, if starting in the bridge, then updating H. Thus the only zero modes are the two harmonic functions specified by their boundary values at the wells, and zero is semisimple: this follows by the transient submatrix or the bounded stochastic semigroup. The odd sector contains just one such mode, unique when \(f(w_+)=1\). The transition entries are analytic at zero after removable factors of ε are cancelled. In the odd sector the simple eigenvalue and its right eigenvector therefore continue at small positive ε. Normalize \(f_\epsilon(w_+)=1\), so \(\|f_\epsilon\|_{L^2(\mu_\epsilon)}\to1\). Positivity of \(\lambda_\epsilon>0\) for ε>0 follows from the original irreducible chain and oddness.

On the bridge in the limiting problem, write \(f(0,x,y)=x b(y)\). The hidden update stays in the bridge unless y is all plus, when it chooses the well with sign x. The x resampling contributes b. With \(\delta(y)={\bf1}_{y=(+,\ldots,+)}\) and \(D_y=\sum_i(1-E_{y_i}^{\rm fair})\), the harmonic equation is
\[
  (1+D_y)b=\delta(1-b(y_+)).
\]
The component of δ on each Walsh character is \(2^{-r}\), and that of D_y has eigenvalue the character's order. Therefore
\[
 G=\big[(1+D_y)^{-1}\delta\big](y_+)
       =\frac{2-2^{-r}}{r+1},\qquad c=(1+G)^{-1},\qquad
 \widehat b([r])=\frac{c\,2^{-r}}{r+1}>0 .
\]
The Dirichlet value \(1-b(y_+)=c\) is the actual voltage across the well-to-bridge edge. At w_+ the bit update error is \(O_m(\epsilon^2)\), as is direct hopping to the other well. The hidden bridge-update probability there is \(2^{-m}\epsilon+O_m(\epsilon^2)\). The eigenvalue equation at w_+ now gives \(\lambda_\epsilon/\epsilon\to 2^{-m}c\), while
\[
    \Big\langle J_\epsilon,\frac{f_\epsilon}{\|f_\epsilon\|}\Big\rangle
       =\epsilon L_\epsilon\,[\widehat b([r])/2+o(1)] .
\]
All these are statements about the actual chain with all updates, not frozen H dynamics. Its original semigroup tail at \(t=\epsilon^{-1}\) obeys
\[
 \liminf_{\epsilon\downarrow0}
    \frac{\|e^{-tA_\epsilon}J_\epsilon\|^2}{\epsilon^2 L_\epsilon^2}
 \ \ge \tfrac14\,\widehat b([r])^2 \exp[-2^{1-m}c]\ >0.       \tag{3}
\]
This is a lower bound, so it is not an assertion that other modes are absent or an analytic uniform upper. A fixed bounded source falsifies a uniform \(t^{-4}\) rate when m≥4, and even for m=2 it falsifies \(C t^{-m}\|J_\epsilon\|_2^2\) for every m≥2. The log-amplified signed source refutes a uniform \(O(t^{-2})\) constant from an exponential moment alone. One shared neutral bottleneck suffices; extra conditional orders do not accumulate separate factors of the same slow eigenvalue. Compare the classical [metastable eigenfunction and capacity framework of Bovier et al.](https://arxiv.org/abs/math/0007160); the bridge calculation above explicitly gives the highest-order source overlap and does not claim priority for bottleneck phenomena.

## 3. Physical interpretation and decision

Restoring \(\Theta=a^{-4}(b/\beta)F+\mathrm{constant}\), (1) for its jointly centered component still carries \(a^{-8}(b/\beta)^2\) in the squared bound. At t of order a⁻², its t⁻¹ factor at fixed m leaves a factor of order \(a^{-6}(b/\beta)^2\) rather than an \(O(1)\) estimate at physical distance from this method. The finite comparator is neither the Wilson process nor a physical-gap counterexample. It rules out the inference from conditional gaps, independent conditioned blocks and high conditional centering to the missing time power. Together with the earlier one-link Gaussian obstruction, it justifies not pursuing the same conditional-tensorization mechanism. The next estimate must use a Wilson-specific dynamical/source cancellation that controls the actual shared retained field, or the original physically normalized signed transfer. The complete exterior means, all common thermal energies in the physical band, inverse-5/2 moment and dense-family threshold remain unpaid. Nothing changes the Maxwell, log-soft, hidden-state, coherent curvature, gapped extensive, sign-cycle or physical-normalization controls.

[Reproduction](verify-wilson-joint-innovation-gate.mjs) builds the full finite interacting generator and computes its odd eigenpair without using the claimed bridge equation, then separately verifies the limiting Walsh system and the conditional source projection. It checks 42 chains, 10,752 marginal centering identities, 510 limiting bridge equations and 132 auxiliary product-form controls. Numerical residuals support the finite arithmetic; the limit and lower bound come from the proof. The only actual compact Wilson estimate in this note is (1)–(2), not the comparator tail.
