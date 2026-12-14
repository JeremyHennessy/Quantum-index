# A fixed-coupling positive hot Wilson band from the kinetic representative

December 14, 2026 UTC · Track A C/D1 · exact base 36b93fc0d4c4468cabfe96c18b995d42c71abd9b. Actual original-period compact SU(2) Wilson source, all physical Gauss states, cubic tori \(4\mid L,\;L\ge8\). Fix the period \(B\). Take the time continuum and then \(h=\sqrt{B\Delta}\to0\) at each fixed spatial lattice, with \(z=Bg>0\) fixed and small. Only then compare spatial regulators. The source is the literal signed \(BH\)-unit cell, **not** the calibrated continuum scalar trace.

**Advance.** At each fixed small positive magnetic coupling, the ordered hot stress of any admitted broad near-rest packet has positive weight in an annulus with both rescaled frequency edges separated from zero, constants uniform over the spatial family. This removes the coupling-averaging price of the previous rest result, and admits moving as well as rest packets. The actual **local energy current** shows that away from the rescaled zero frequency the signed mark can be represented by twice its electric mark, with an explicit error. The reference has a bounded ambient variance despite the retained magnetic radial floor. This is not a fixed lower physical threshold: the whole annulus collapses in original units as \(h\to0\).

## 1. Same thermal law, clock and measured field

Use the [actual Gauss-reduced Wilson clock](2026-12-14-wilson-hot-gauss-dynamics.md). Its fixed-graph weak limit is the Koopman spectral measure of the complete reduced Hamiltonian \(a(U,p)=\sum_e |p_e|^2+zW(U)\), with \(W=\sum_p W_p\) and \(W_p=1-\operatorname{tr}U_p/2\), on the true original Gibbs quotient. Write \(L\) for the skew generator of this Hamiltonian flow and \(P_I\) for the spectral projection of its self-adjoint frequency generator on \(I\) (the sign convention is immaterial). The original quantum Bohr variable is \(u=B\omega/h\). At fixed graph weak convergence holds for the centered entire signed mark, with positive-frequency weight counted without the equal-energy block. In the classical measure the real mark has even frequency spectrum because the real stationary autocorrelation is even.

For a real spatial test \(f\) with \(\|f\|_{\ell^2}=1\) use the native weights \(a_e=(f_x+f_y)/2\) on edges and \(b_p=\sum_{x\in p}f_x/4\) on plaquettes. Set \(T_f=\sum_e a_e|p_e|^2\), \(M_f=z\sum_p b_pW_p\), \(H_f=T_f+M_f\), \(S_f=T_f-M_f=2T_f-H_f\). Superscript \(\circ\) denotes centering in the actual thermal law. Use \(\|\nabla_{\rm lat} f\|_2^2=\sum_{x,i}|f_{x+\hat i}-f_x|^2\) and the unscaled positive scalar lattice Laplacian \(\mathfrak D\).

## 2. The original energy density, not the radius, becomes a slow part

On the full product of round link cotangents the kinetic flow preserves every \(|p_e|^2\); the additional force is \(-z\nabla W\). Gauge conservation keeps the actual zero-charge fiber invariant. The invariant Poisson derivative computed upstairs therefore descends exactly, and gives
\[
 LH_f=2z\sum_e\left\langle p_e,\sum_{p\ni e}(b_p-a_e)\nabla_e W_p\right\rangle .
\]
The horizontal conditional momentum covariance is \(P_U/2\) with \(P_U\) an orthogonal projector; no assumption of independent momenta or mixing of U is needed. Each \(b_p-a_e\) is one quarter the sum of the two parallel side differences from the endpoints of \(e\) to the opposite endpoints in that plaquette. Squaring gives at most one eighth the sum of squares of those two differences. Each plaquette side occurs in exactly two such comparisons and each edge belongs to four plaquettes. Thus the ordered face-edge squared sum is at most \(\|\nabla_{\rm lat} f\|_2^2\). Each force satisfies \(|\nabla_e W_p|\le1\) in the declared Casimir normalization, and each edge has at most four summands. Applying the projector contraction to the entire vector gives
\[
 \|LH_f\|_{L^2(\pi)}^2\le 8z^2\|\nabla_{\rm lat} f\|_2^2 .
 \tag{1}
\]
This was not obtained by conditioning the magnetic configuration or subtracting contact terms. The sum of all energy cells is exactly conserved, but (1) is for the original moving spatial packet. At any \(\ell>0\),
\[
 \|P_{|u|\ge\ell}(S_f^\circ-2T_f^\circ)\|_2
 \le \ell^{-1}\|LH_f\|_2.
 \tag{2}
\]
This compares spectral amplitudes in the *same* classical Wilson law. It does not make \(T_f\) a replacement for the original stress at all frequencies.

## 3. Bounded ambient variance of the native electric representative

Given U, let \(A_f\) denote the multiplication by the native scalar \(a_e\) on each three-dimensional edge moment. The actual \(p\mid U\) is its horizontal Gaussian, so
\[
 {\rm Var}(T_f\mid U)=\frac12\operatorname{Tr}[(P_U A_fP_U)^2]
 \le\frac12\operatorname{Tr}(A_f^2)\le\frac92\|f\|_2^2 .
\]
The last inequality uses the two-endpoint average and each vertex's six edges. This holds for signed weights, not only nonnegative matrices. Bound the other term of total variance with the [actual Gauss kinetic divergence identity](2026-12-14-wilson-hot-native-kinetic-divergence.md): \(E(T_f\mid U)=3\sum_xf_x+\frac14\sum_x(\mathfrak D f)_x\operatorname{Tr}(D_U^*D_U)^{-1}_{xx}\). Its established uniform diagonal \(L^2\) bound was for the actual position law, so Minkowski now bounds the **U** conditional mean without introducing radii or assuming their covariance decays. In particular,
\[
 \|T_f^\circ\|_2\le C(1+\|\mathfrak D f\|_1).
 \tag{3}
\]
At rest \(f=N^{-1/2}\) the conditional mean is constant and the conditional variance is exactly \(3\) (horizontal dimension \(6N\)); then the entire classical two-sided nonzero mass of the signed source is at most \(12\), and its strict-positive mass at most \(6\). This does not bound the whole magnetic susceptibility, including its zero line. For moving packets combining (1) and (3) gives the new upper
\[
 \|P_{|u|\le\ell}L S_f\|_2
 \le 2C\ell(1+\|\mathfrak D f\|_1)+2\sqrt2\,z\|\nabla_{\rm lat} f\|_2 .
 \tag{4}
\]
This controls a frequency-weighted low tail. An unweighted moving tail bound cannot be recovered by dividing by the upper cutoff.

## 4. The actual positive-frequency annulus

Reuse the [ambient force lower and original-period third-moment upper](2026-12-14-wilson-hot-positive-stress-band.md), not an assumed stochastic dispersion. In their forward unscaled Bohr variable \(w=hu>0\), the bounds are \(R_1(M_f)\ge c h^2 z^2\|b\|_2^2\) and \(R_3(S_f)\le C h^4 z^2\), with \(R_j=\int w^j(1-e^{-w})\,d\mu^+(w)\). The same third-moment upper holds for \(M_f\) with an extra \(\|b\|_2^2\). Those estimates sum over all common physical energies; no input energy is removed. The fixed-graph hot convergence argument applies also to the bounded multiplication \(M_f\) (the same spectral cutoff proof, with an order-zero mark). On compact positive \(u\)-intervals the respective reweighted integrands tend uniformly to \(u^2\) and \(u^4\). For the first moment the positive tail beyond \(u=R\) costs at most \(R_3/(h^4R^2)\) after division by \(h^2\), and at zero the function is bounded by \(u^2\) on a family of bounded total mass at each fixed graph. Thus \(E|L M_f|^2\ge c z^2\|b\|_2^2\). For the signed fourth moment, a compact cutoff and monotone limit suffice in the upper direction. Both use the evenness of the limiting real classical spectral measure to double the strict-positive integral; its zero atom makes no contribution. Consequently the classical signed moments satisfy
\[
 M_2(S_f)\ge c_0 z^2,\qquad M_4(S_f)\le C_0 z^2
 \tag{5}
\]
provided \(\|\nabla_{\rm lat}f\|_2\le\varepsilon_0\) with an absolute sufficiently small \(\varepsilon_0>0\) (uniform on the quoted weak-\(z\) interval). Indeed the corner weights differ from the associated lower corner values by at most \((\|\nabla_i f\|+\|\nabla_j f\|)/2\) in each orientation. Thus \(\|b\|_2\) is bounded below, and the triangle estimate \( \|L S_f\|\ge2\|LM_f\|-\|LH_f\|\) and (1) prove the lower. No Fourier-support restriction is needed.

Suppose additionally \(\|\mathfrak D f\|_1\le K\), with fixed \(K\) over the family. Reduce \(\varepsilon_0\) to make the current part of (4) at most \(\sqrt{c_0}z/4\) and take \(\ell=c_1 z/(1+K)>0\) so the other part also is at most \(\sqrt{c_0}z/4\). Then the second moment on \(|u|\le\ell\) is at most \(c_0z^2/4\). Choose \(D>\ell\) with \(C_0/D^2\le c_0/4\); the second moment on \(|u|\ge D\) has the same upper. The strict-positive open interval satisfies
\[
 \mu_{\rm cl}^{S_f}((\ell,D))\ge c_0 z^2/(4D^2).
 \tag{6}
\]
The original quantum \(\liminf_{h\downarrow0}\mu_h^{S_f}((\ell,D))\) has the same lower on **each** spatial lattice, by the open-set weak limit. The midpoint weight is asymptotically the same there. This is a pointwise fixed-\(z\) **ordered** statement with uniform constants, not a uniform threshold for how small \(h\) must be on a growing lattice. In physical units the band is \((\ell h/B,Dh/B)\). At rest the exact finite-\(h\) identity \(S_h=2T_h-A_h/\sqrt N\) also holds on every strict-positive Bohr entry: the conserved-energy subtraction is not a change to those entries.

The hypotheses include normalized fixed-size smooth physical profiles \(f_x\propto a^{3/2}F(ax)\) at spatial mesh \(a\); the gradient costs \(O(a)\), the lattice Laplacian \(\ell^1\) norm costs \(O(a^{1/2})\), and the profile may be compactly supported in a fixed chart even on growing tori. They also include normalized real sine and cosine packets at nonzero \(k\) with \(\lambda(k)\sqrt N\) bounded and \(k\to0\). This includes a low Fourier family of radius proportional to \(L^{1/4}\) in mode labels, with coefficients of fixed \(\ell^2\) norm. For any fixed rescaled frequency cutoff bounded away from zero, the error (2) vanishes for the smooth physical profiles.

## 5. Adversarial assessment and next mechanism

A massless transverse Maxwell lattice with a positive-density finite frequency band can have the same kinetic representative and bounded current, yet positive lines arbitrarily close to zero. A highly weighted soft component in the moving \(H_f\) can evade (1), while logarithmically soft or hidden spectral weights can preserve all the positive-moment inequalities. Even a gapped extensive comparator can have this band; it does not diagnose mass generation. The inequality does not isolate which part of the radial equal-time floor is in the positive band: (2) can coexist with a separately correlated retained magnetic component in the low moving-energy channel. Neither coherent configurations nor signed cancellations are deleted, and there is no small relative error for a perimeter-attenuated or physically renormalized measurement. No original physical-scale spectral upper, inverse-5/2 moment, threshold or dense-state claim follows.

The independent algebraic fixture checks periodic geometry, opposing/star force squares, Gaussian fourth moments under noncommuting projections/weights, spectral cut inequalities and a deliberately large slow mass invisible to the current norm. It is not computational evidence for a large-lattice spectrum. The Weyl/symplectic trace input is established analysis: [Küster–Ramacher](https://arxiv.org/abs/1508.03540), transferred by the exact fixed-graph Wilson clock above. No priority or external review claim.

**Pivot:** two successive static approaches identify a real retained floor but cannot bound its infrared part. Do not seek another shrinking-hot annulus from moment bookkeeping. The next decisive target is a bound on the absolute residual **moving energy-density contribution under calibrated source and physical time**, not its derivative alone. A valid candidate must distinguish a true quantum low-positive spectral bound from merely spreading or subtracting a stationary component and survive the soft weighted counterexample.
