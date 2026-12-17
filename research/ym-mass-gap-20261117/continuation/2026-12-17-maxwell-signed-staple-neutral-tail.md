# The signed Wilson exterior predictor retains an exact Maxwell \(R^{-8}\) channel

Track A C/D1 negative control. Base 99521a7c1c24244f9c05871666ad177275721b43. This is the classical Gaussian curl comparator, with the exact invariant heatbath projection and the weak tangent of the [finite signed loop predictor](2026-12-17-wilson-positive-staple-loop-polynomial.md). No convergence of the full nonlinear Wilson continuum law to this comparator is assumed.

## 1. Exact deletion of the free-link innovations

On \(\mathbb Z^4\), take \(n_c\) independent Gaussian colors. In Feynman coordinates the potential components are independent centered copies of the scalar lattice Green field with multiplier \(\widehat G(k)=1/\sum_j|e^{ik_j}-1|^2\). Work only with its gauge-invariant curls \(F=dA\). For a link \(e\) in direction 1 let \(d_{pe}=\epsilon_{pe}\in\{1,-1,0\}\) be its plaquette incidence and \(L_e=(d^*F)_e\). With a single color, the Fourier identity \(d^*d=|\widehat\nabla|^2P_T\), \(dP_T=d\), gives
\[
 {\rm Cov}(L_e,F_p)=d_{pe},\qquad
 {\rm Cov}(L_e,L_f)=(d^*d)_{ef},\qquad
 {\rm Var}(L_e)=6 .
\]
Thus this calculation never uses the conditional law of an individual Feynman-gauge potential coordinate. Choose two links \(e,f\) with no common plaquette. Their Gaussian \(L_e,L_f\) are independent. The retained invariant field
\[
 Z_p=F_p-\tfrac16(d_{pe}L_e+d_{pf}L_f)
\]
is jointly independent of the two \(L\)'s and is exactly the quotient of the curl by the two separate free-link directions: the projection kills \(d_{\cdot e},d_{\cdot f}\), is identity on their orthogonal complement, and generates the same sigma field as the gauge-invariant linear combinations independent of both link coordinates. For \(p\ni e\), write \(F_p=Z_p+d_{pe}L_e/6\). In the source convention \(M_e=\tfrac12\sum_{p\ni e} a_p |F_p|^2\) its conditional expectation is
\[
 Q_e=\tfrac12\sum_{p\ni e}a_p|Z_p|^2+\tfrac{n_c}{12}\sum_{p\ni e}a_p .
\]
The conditional covariance of the original \(M_e,M_f\) vanishes, since all the nonretained noises are independent given \(Z\). Hence \({\rm Cov}(Q_e,Q_f)={\rm Cov}(M_e,M_f)\) exactly. This is a statement about the actual retained conditional means of the comparator, not a transfer from conditional contraction to ambient mixing.

The correspondence to the signed compact polynomial is literal at tangent order. Write \(s_i=\exp(A_i/\sqrt\beta)\) for bounded tangent staples in the same common frame, and choose \(b_i=\beta a_i\) with \(\sum_i a_i=0\). With \(D_b=B-R\) in the preceding note,
\[
 D_b=\tfrac{\beta}{6}\sum_{i,j}a_i(1-s_i\cdot s_j)
 \longrightarrow \tfrac12\sum_i a_i|A_i-\overline A|^2 .
\]
This follows by Taylor expansion of the pair distance and cancellation of the summed variance by \(\sum_i a_i=0\). The scalar polynomial multiplier tends to 1, uniformly in any choice of degree at least one for every fixed bounded tangent configuration: \(\alpha_0=m(W)\to1\), \(z=O(\beta^{-1})\), and \(\sum_{j\ge1}\alpha_j z^j\le z/(1-z)\). The oriented deviations \(A_i-\overline A\) are the above \(d_{pe}Z_p\), up to the common sign convention for defining a staple. Squaring removes that sign. No far-field expansion of a random compact horizon is invoked.

## 2. Which signed directions carry the tail?

Write \(a_{\nu,+},a_{\nu,-}\) for the two faces in the \(1\nu\) plane, evaluated on positively oriented \(F_{1\nu}(x)\) and \(F_{1\nu}(x-\hat\nu)\), and \(\alpha_\nu=(a_{\nu,+}+a_{\nu,-})/2\), \(\nu=2,3,4\). At Euclidean displacement \(R\hat4\), the leading single-color mixed-curl matrix is diagonal:
\[
 C_{\nu\lambda}(R\hat4+\delta)
 =\frac{\operatorname{diag}(1,1,-1)_{\nu\lambda}}{\pi^2 R^4}
   +O(R^{-5})
\]
for any fixed lattice offset \(\delta\). In fact at small \(k\) the symbol is \((k_1^2\delta_{\nu\lambda}+k_\nu k_\lambda)/|k|^2\) plus a symbol with derivative bounds \(O(|k|^{1-|\gamma|})\), also after multiplying by the fixed shift phase. Inverse Fourier transform the leading part as \(-\delta_{\nu\lambda}\partial_1^2 G_{\rm cont}-\partial_\nu\partial_\lambda G_{\rm cont}\), \(G_{\rm cont}=(4\pi^2|x|^2)^{-1}\). For the remainder use a smooth dyadic annulus decomposition: at scale \(s\) its Fourier coefficient is at most \(C_Ks^5(1+sR)^{-K}\); sum at \(K>5\). Smooth terms away from \(k=0\) decay faster by summation by parts/integration by parts. The same argument gains one inverse power for each additional spatial difference. Classical Green asymptotic context: [Uchiyama, Green's functions for random walks on \(\mathbb Z^N\)](https://doi.org/10.1112/S0024611598000458); the curl multipliers and fixed-offset argument are explicit here.

Apply Wick's formula \({\rm Cov}(|F_p|^2,|F_q|^2)=2n_c C_{pq}^2\). For two translated copies with the same real coefficients, all signs and both sides of each staple retained, this proves
\[
 {\rm Cov}(Q_e,Q_f)=\frac{2n_c}{\pi^4 R^8}(\alpha_2^2+\alpha_3^2+\alpha_4^2)+O_a(R^{-9}).
\]
In particular the genuinely signed pair-even source \((a_{2,\pm},a_{3,\pm},a_{4,\pm})=(1,-1,0)\) has coefficient \(4n_c/\pi^4>0\), despite exact cancellation of the scalar thermal offset. No nonzero pair-even component cancels this leading axial term for the autocovariance. Conversely if all \(\alpha_\nu=0\), the original observable consists entirely of first differences of squared field strengths. For two copies, taking one difference at each mark improves the bound to \(O_a(R^{-10})\) by the just-proved difference estimates and the discrete product rule on \(C_{pq}^2\). That improvement is a filter effect in a massless system, not evidence of mass.

## 3. Consequence and verification

The finite loop approximation did not remove the dangerous neutral mode: its actual normalized tangent retains the full \(R^{-8}\) covariance in signed pair-even directions. The mechanism is retained exterior curvature, even with exact improvement of the polynomial approximation and exact subtraction of the thermal constant. Designing a contrast that suppresses those directions, or making the scalar coefficient series positive, is not a proof strategy for the original unsigned-plus-signed physical stress. This axial power law is not a lower bound for fully interacting Wilson, does not settle the inverse-\(5/2\) moment, and says nothing about the missing kinetic contributions or the continuum/dense-state threshold. After this test, use a mechanism tied to actual interactions (such as conditional multi-region neutral transmission scored against the full signed source), not additional scalar precision in the same dictionary.

[Cross-check](verify-maxwell-signed-staple-neutral-tail-2026-12-17.mjs): 72 finite Fourier incidence identities and 108 cross-covariance identities on three periodic comparators. A separate one-coordinate integration followed by three-dimensional quadrature checked the axial normalized entry; at \(R=18\), \(R^4 C_{22}=0.10293944\), compared to \(1/\pi^2=0.10132118\). Numerical checks are independent of the asymptotic proof and not a test of the interacting continuum limit.
