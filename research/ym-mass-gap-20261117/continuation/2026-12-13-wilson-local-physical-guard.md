# A localized fractional physical guard for a hard Wilson temporal face

December 13, 2026 UTC · Track A C/D1 · exact base 472581842ba6e55b37033f952f96ec5492e6f02b. Internal result on the full interacting finite-spacing fundamental SU(2) transfer. It builds on the [kinetic cutoff threshold](2026-12-13-wilson-kinetic-guard-hard-face-threshold.md). No alteration of the original Wilson time or publication boundary.

**Result.** For one actual hard temporal face event, the strict auxiliary kinetic threshold \(\alpha>1/4\) is also the exact **physical fractional transfer** threshold at fixed bare coupling. Unlike a global congruence estimate, the upper is uniform in the spatial volume. A local pinning argument removes the potentially extensive ratio between the free and interacting normalizations. Moreover, for \(\alpha\ge280/289\) (a sufficient, not claimed sharp uniform-in-coupling value), the guarded signed matrix element really inherits the small bare probability of the hard event with uniform constants, also as the coupling grows. This pays one controlled exceptional temporal insertion, not the complete normalized stress or low physical spectral weight.

## 1. Literal setup and the missing normalization

Stay on the nonaliasing finite spatial three-torus (side lengths at least four), with temporal coupling \(b\ge1\) and spatial plaquette strengths \(\beta_p\le C_0 b\); the isotropic Wilson theory is included. Write \(T=MKM\), with \(M=e^{-\sum_p\beta_p v_p/2}\) the original half-action and \(K=\bigotimes_e K_b/\lambda_0(b)\) the kinetic convolution after one **common** positive scalar normalization. The physical operator is the restriction to Gauss invariants, \(\Lambda=\|T\|_{\rm phys}\), \(T_{\rm rel}=T/\Lambda\). All ratios below are unchanged had one retained the unnormalized product. Let \(B\) replace the selected link convolution in \(K\) by its actual hard temporal mark \(1_{v\ge q}\), \(0<q<2\), divided by the same \(\lambda_0\). The inserted physical step is \(T_E=M B M\), not assumed PSD.

Let \(S\) contain the distinguished edge and the two endpoint stars and outward compensating edges used in the kinetic threshold proof. There are at most 35 compensating edges (two stars with five each and at most 25 outward edges), hence \(|S|\le36\). Put \(K=K_\perp K_S\), with identities on missing tensor factors. Set \(X=K_\perp^{1/2}M\). It obeys \(X^*K_S X=T\); the potentially dangerous comparison is not with the global free norm, but with
\[
 \Lambda_*=\|M K_\perp M\|_{\rm full}
\]
where only \(S\)'s kinetic factors were removed. We prove
\[
             1\le \Lambda_*/\Lambda\le C^{|S|}                         \tag{1}
\]
with no factor exponential in the spatial volume and with \(C\) uniform in \(b\ge1\).

## 2. Local pinning with the true spatial energy

On the full link Hilbert space write \(u\) for links in \(S\), \(z\) for the complement. The operator \(M K_\perp M\) decomposes in \(u\), with fibers \(T_\perp(u)=M(u,\cdot)K_\perp M(u,\cdot)\). The full \(T\) has a continuous strictly positive kernel; its top eigenvalue is simple and the positive top vector is Gauss invariant, so its full and physical norms agree. One elementary proof uses positivity to improve a function by its absolute value; equality at the top forces a common phase. Any gauge rotation preserves the unique positive normalized vector. This step is on the full regulator, not a restriction to a trial color channel. Since \(K_S\) is a positive contraction, \(\Lambda\le\Lambda_*\).

Take \(u_*\) and an \(L^2\)-normalized nonnegative complement trial \(\phi\) so that \(\langle\phi,T_\perp(u_*)\phi\rangle\) approaches the fiber supremum \(\Lambda_*\). Kernel positivity allows the nonnegative trial and continuity of \(M\) makes the fiber norm continuous on this compact space. On each selected link choose \(f_e\) the normalized indicator of the Haar ball of radius \(c/\sqrt b\) around \(u_{*,e}\), and use the full trial \(f\otimes\phi,\ f=\prod f_e\). The positive local pair law of \(u,u'\) with factors \(f_e(u_e)\,k_b(u_e(u'_e)^{-1})\,f_e(u'_e)/\lambda_0(b)\) has mass at least \(c_1^{|S|}\): on the pair of each ball the normalized convolution density is \(\ge c_2 b^{3/2}\), while the ball Haar mass is \(\ge c_3 b^{-3/2}\). Both follow directly from faithful compact small-ball bounds. These factors need not be Haar-conditioned by the rest of the Wilson field.

Fix any complement endpoints \(z,z'\) in the nonnegative fiber integral. Use \(u_e=e^{Y_e}u_{*,e}\), \(u_e'=e^{Y'_e}u_{*,e}\) in those balls. The normalized pair law just described is invariant under simultaneous negation of the tangent variables \(Y,Y'\): Haar radial density is inversion invariant and \(k_b(e^{-Y}e^{Y'})=k_b(e^Ye^{-Y'})\) by centrality and inversion. The linear Taylor term in the log of \(M(u,z)M(u',z')/[M(u_*,z)M(u_*,z')]\) therefore integrates to zero. The real remainder everywhere is bounded by a constant times \(\sum_{p:p\cap S\ne\varnothing}\beta_p\sum_{e\in p\cap S}(|Y_e|^2+|Y'_e|^2)\le C|S|\). This is the actual noncommutative plaquette word: along the simultaneous exponential geodesics, the second derivative of its normalized trace is bounded by the square of the sum of its perturbed link speeds irrespective of outside fields, so no small-background premise enters. Jensen in the normalized pair law now gives an average ratio at least \(e^{-C|S|}\), separately for each \(z,z'\). Integrate the positive fiber quadratic form and take the supremum. This proves (1). The full trial itself need not be gauge invariant because the actual full maximum was already identified with the physical one.

## 3. Genuine fractional powers of the interacting step

Let \(s=1-\alpha\), \(0<\alpha<1\). The earlier spin-network compensation proof involves only the set \(S\), not the rest of the slice. Its proof gives the localized diagonal form estimate
\[
           -C_{\alpha,b}\,K_\perp K_S^s\ \le B\le\
                         C_{\alpha,b}\,K_\perp K_S^s                   \tag{2}
\]
on all Gauss invariants for \(\alpha>1/4\), with \(C_{\alpha,b}\) independent of volume. Explicitly the ratio on a spin network is \((\mu_n/\lambda_0)\,r_n^{-\!s}\prod_{e\in S\setminus e_0}r_{n_e}^{\alpha}\), where \(r_n=\lambda_n/\lambda_0\), and \(K_\perp\) cancels before estimating. Now use the contraction form of [Hansen–Pedersen operator Jensen, Theorem 2.1](https://arxiv.org/pdf/math/0204049#page=3) for \(x^s\) with \(f(0)=0\) and \(X/\sqrt{\Lambda_*}\). It gives
\[
 X^*K_S^s X\le\Lambda_*^\alpha(X^*K_S X)^s
             =\Lambda_*^\alpha T^s .
\]
This is a comparison of the **full interacting** transfer, not the false identity \(T^s=MK^sM\). Combining (1) and (2) proves the physical relative estimate
\[
 -C_{\alpha,b} C^{\alpha |S|} T_{\rm rel}^s
       \le T_E/\Lambda \le C_{\alpha,b} C^{\alpha |S|}T_{\rm rel}^s.    \tag{3}
\]
Its bilinear version applies to both arbitrary signed source legs, using their actual \(T_{\rm rel}^s\) norms. Conversely, if such a bound with any finite constant held at \(\alpha\le1/4\), then congruence by \(M^{-1}\) and operator concavity with that scaled contraction would give \(\pm B\le C'\lVert M^{-1}\rVert^{2\alpha} K^s\) on the same finite physical slice. The actual square and split-spin networks refute it, independently of \(C'\) and of the normalization. At \(s=1\), congruence alone suffices. Hence the threshold is exact at fixed coupling. The endpoint \(s=0\) follows from the same argument with \(X^*X\), or the positive event kernel norm.

## 4. A real rare-action debit uniform in coupling

Write \(c_b(n)=-\log r_n\). The one-link Riccati equation used previously gives for \(\nu\ge1\)
\[
 e^{-\operatorname{asinh}((\nu+1)/b)}
 \le \frac{I_{\nu+1}(b)}{I_\nu(b)}
 \le e^{-\operatorname{asinh}((\nu+1/2)/b)} .
\]
For the lower comparison let \(g=e^{-\operatorname{asinh}((\nu+1)/b)}\). At a contact the ratio's Riccati derivative is \(g/b\), whereas \(g'=(g/b)(\nu+1)/\sqrt{b^2+(\nu+1)^2}<g/b\). The small-\(b\) series starts above \(g\): their equal leading term \(b/[2(\nu+1)]\) has relative quadratic corrections respectively \(-1/[4(\nu+1)(\nu+2)]\) and \(-1/[4(\nu+1)^2]\). Hence downward crossing is impossible. The upper comparison was proved in the prior normalization. Summing logs and using concavity of \(\operatorname{asinh}\) on the positive half-axis gives
\[
 \tfrac14 n\,\operatorname{asinh}(n/b)\le c_b(n)
     \le 2n\,\operatorname{asinh}(n/b)\quad(n\ge1).
\]
For the lower inequality keep just the upper half of the summands. For the upper use \(n+1\le2n\). Pad the local compensating edges by zero to \(D=35\). Their labels total at least \(3n\) on every Gauss singlet by the exact no-triangle argument. Convexity of \(x\operatorname{asinh}(x/b)\) and concavity of \(\operatorname{asinh}\) imply
\[
 \sum_{e\in S\setminus e_0}c_b(n_e)
 \ge \tfrac34 n\,\operatorname{asinh}(3n/(Db))
 \ge \frac{9}{8D}\,c_b(n).
\]
Thus whenever \(\alpha\ge 8D/(8D+9)=280/289\), the entire color ratio in (2) is dominated by \(\rho_E=\int_{v\ge q} k_b/\lambda_0\,dg\): \(|\mu_n|/\lambda_0\le\rho_E\) because normalized characters have absolute value at most one, and the exponential of \((1-\alpha)c_b(n)-\alpha\sum c_b(n_e)\) is \(\le1\). For \(n=0\) this holds directly. The same exact one-link constant-one vacuum bound yields
\[
 \rho_E\le(1-\eta)^{-3/2}e^{-\eta bq}\quad(0<\eta<1).
\]
Hence (3) at these \(\alpha\) has \(C_{\alpha,b}\) replaced by a genuinely small \(\rho_E\), with the rest uniform in coupling and volume. Unlike the previous analytic excess, this is the **actual hard cutoff** at the price of fractional physical padding, not an inequality from pointwise majorization of signed forms.

## 5. Boundaries and verification

The event is one temporal plaquette in one physical step. Overlapping events in chains, the full spin-dependent renormalized scalar mark, actual long real-time source evolution and ordinary neutral propagation have separate costs. At \(b\asymp\log(1/a)\) a single \(e^{-\eta bq}\) gives only its displayed power, not arbitrary suppression of physical normalization factors or persistence for all cutoff depths. The estimate supplies no true low-frequency bound, fixed-physical-distance stress decay, inverse-\(5/2\) moment or common mass gap. In particular the uniform upper for a highly guarded cutoff does not settle the unguarded same-source spectral comparison, or claim the sharp uniform weak-coupling guard threshold is \(280/289\). Compact Abelian, rare-state, hidden-state, and neutral transmission controls remain.

The [independent numerical and algebra controls](verify-wilson-local-physical-guard-2026-12-13.mjs) check the Riccati comparison, all chosen mixed spin budgets, the symmetric local kernel cancellation, and the concavity/normalization with noncommuting transfers. They do not replace the exact support, positivity, Gaussian-scale ball or form arguments. No external review or priority claim.
