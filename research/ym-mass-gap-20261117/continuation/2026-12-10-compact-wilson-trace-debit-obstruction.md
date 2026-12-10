# A compact Wilson obstruction to the frozen trace-debit certificate

December 10, 2026 UTC · Track A C/D1 · exact base fb808f628a8482d6e391d6d459b7af75ebd5b05b.

**Result.** On a product of actual interacting two-plaquette compact SU(2) strips, the centered posterior of a broad sum of native plaquette marks forces a trace debit with order equal to the number of equally weighted strips, **even allowing an arbitrary fixed positive preconditioner, arbitrary nonlinear weak flux and nonzero relative residual**. Noncommutativity does not evade this estimate. This falsifies a geometry-independent use of the [derivative-free trace/entropy certificate](2026-12-10-native-cut-force-entropy-debit.md), not the original force covariance estimate, the full interacting four-dimensional source, or the physical mass gap. In fact an **exact radial weak flux** pays the true Wilson force covariance at order \(\beta^{-3}\) per unit normalized squared source, uniformly in the number of strips. This gives a concrete alternative mechanism rather than a lower bound on the actual force charge.

## 1. Actual source with exact compact expectations

For each strip use free tangential endpoint links \(b,c\) and a free middle link \(u\), with the normal links removed by axial tree gauge. The true normalized two-plaquette Wilson law is
\[
 W_\beta(db,du,dc)=z(\beta)^{-2}e^{\beta(b+c)\cdot u}\,db\,du\,dc,\qquad
 z(k)=\int_{S^3} e^{k u_0}\,du .
\]
Here Haar is normalized, the trace is the real part of a unit quaternion, and the joint law and free endpoint marginal are the ones in the [actual rare-cut calculation](2026-12-10-native-cut-force-entropy-debit.md). This uses the standard [compact SU(2) Wilson heat bath](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.21.2308), not a Gaussian approximation. Write \(\ell(k)=(\log z)'(k)\), \(\xi=b\cdot c\), \(r=|b+c|=\sqrt{2+2\xi}\), and let
\[
 h_\beta(b,c)=E[\beta b\cdot u\mid b,c]-E[\beta b\cdot u]
             =\tfrac12\beta r\ell(\beta r)-\beta\ell(\beta).
\]
Both \(b\cdot u\) and \(\xi\) are source-compatible closed-loop traces in this gauge, with transported endpoints in the ungauged strip. This is a signed centered thermal plaquette source, not the complete physically normalized four-dimensional scalar stress. Multiplying every mark by the same deterministic normalization, whether mesh-dependent or not, does not change the relative estimates below.

Given \(u\), \(b,c\) are independent and their conditional means are \(\ell(\beta)u\). Put \(q=E[(b\cdot u)^2]=\ell^2+\ell'\). Conditional axial symmetry and the tower property give
\[
 E\xi=\ell^2,\quad E\xi^2=q^2+(1-q)^2/3,\quad
 \kappa_\beta=\langle h_\beta,\xi-E\xi\rangle
             =\beta\ell(\beta)\ell'(\beta)>0 .
\]
For the last equality, \(E[\xi\mid b,u]=\ell(\beta)b\cdot u\); the covariance with the retained test is unchanged by taking the source conditional mean. Set \(B_\beta=\|h_\beta\|_2^2,\ V_\beta=\operatorname{Var}\xi,\ d_\beta=E[1-\xi^2]/3\).

At large \(\beta\), \(z(k)\) is proportional to \(\int_{-1}^1 e^{kt}\sqrt{1-t^2}\,dt\). Rescale \(x=k(1-t)\): the density up to its normalization is \(e^{-x}x^{1/2}\sqrt{1-x/(2k)}\) on \([0,2k]\). Dominated convergence for each fixed moment gives \(k^2\ell'(k)\to3/2\), \(k(1-\ell(k))\to3/2\), and all \(E(1-t)^m=O(k^{-m})\). Expanding the factor under this integral with an exponentially small large-\(x\) tail also gives \(\ell(k)=1-3/(2k)+O(k^{-2})\); compare [Kent's concentration limit](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/limiting-behaviour-of-the-von-misesfisher-distribution/25BA567C53FE52559B94937CD327D6C2). Thus \(\kappa_\beta\sim3/(2\beta)\), \(d_\beta\sim2/\beta\). For the variance use the cancellation-free identity \(V_\beta=(q-\ell^2)(q+\ell^2)+(1-q)^2/3\); it gives \(V_\beta\sim6/\beta^2\).

On \(r\ge1\), the expansion of \(r\) at \(\xi=1\) and the stated large-\(k\) estimate give
\[
 \tfrac12\beta r\ell(\beta r)
 =\beta-\tfrac14\beta(1-\xi)-\tfrac34+
          O(\beta(1-\xi)^2+\beta^{-1}).
\]
The inequality \(1-\xi\le2[(1-b\cdot u)+(1-c\cdot u)]\) and the bath moments give an \(O(\beta^{-1})\) error in \(L^2\), including \(r<1\) by higher moments and the \(O(\beta)\) uniform bound there. After centering, \(B_\beta\to3/8\) and \(\kappa_\beta/\sqrt{B_\beta V_\beta}\to1\). These are true joint thermal estimates including rare endpoint values, not worst-case cut exclusions.

## 2. Lower bound for any fixed metric and an approximate weak flux

Take \(n\) disjoint copies of the compact strip, with actual product law \(\rho_\beta\) on endpoints. Let \(H=\sum_i c_i h_{\beta,i}\), \(B=\|H\|^2=B_\beta\sum_i c_i^2\), where \(c_i\) are any nonzero real weights on their support of size \(m\) (zero weights may be omitted). Use the true retained test
\[
 \phi=\sum_{i:c_i\ne0}\operatorname{sgn}(c_i)(\xi_i-E\xi_i).
\]
For any smooth-field test of weak divergence, the defining equality is \(\langle \delta_\rho W,\phi\rangle=\langle W,\nabla\phi\rangle\). Assume \(\delta_\rho W=H-R\) with \(R\in L^2\); there is no regularity, separability, or linearity assumption on \(W\). Fix any deterministic positive semidefinite \(L\) in the full product of unit left-invariant endpoint frames, allow it to vary with \(n,\beta\), and let \(W\in\operatorname{ran} L\) almost surely. Put \(M=E(W^\top L^+W)\). The same proof holds fiberwise if the frame and \(L\) depend on **independent** frozen data; it does not assume that freezing actual correlated endpoints has no price.

Write a quaternion relative product as \(bc^{-1}=(\xi,\mathbf s)\). Left variations of the endpoints have derivative of the real part \(-\mathbf s\cdot(X_b-X_c)\), by cyclicity of the real part. Conjugation covariance gives \(E\mathbf s=0\) and \(E\mathbf s\mathbf s^\top=d_\beta I_3\). Since strips are independent, the gradient covariance of the signed sum is block diagonal with each nonzero block \(d_\beta D_i^\top D_i\), \(D_i=(I_3,-I_3)\). Thus \(E(\nabla\phi^\top L\nabla\phi)\le2d_\beta\operatorname{tr}L\), **regardless of correlations within or between the chosen metric directions**. Metric and ambient Cauchy–Schwarz and the exact source-test overlap prove
\[
  \boxed{\displaystyle
    M\operatorname{tr}L\ \ge\
       \frac{[\kappa_\beta\sum_i|c_i|-\|R\|_2\sqrt{mV_\beta}]_+^2}
            {2d_\beta}.}                                             \tag{1}
\]
In particular, for equally weighted absolute values on \(n=m\) strips and \(\|R\|\le\varepsilon\sqrt B\) with fixed \(0\le\varepsilon<1\),
\[
 \liminf_{\beta\to\infty}
       \frac{\beta M\operatorname{tr}L}{n B}
       \ \ge\ \tfrac32(1-\varepsilon)^2 .
\]
The finite formula is uniform over the number of strips, sign choices, metric, and flux. Unlike the earlier [Gaussian fixed-span obstruction](2026-12-10-frozen-direction-quadratic-source.md), this does not use commuting integrable directions, the exact failure of a finite rank, or a noncompact limit of the whole law. It is a lower bound on the certificate even if a low-rank bracket-generating family can represent the source.

In the previous trace/entropy certificate the determinant term at the usual scale gives \(48\log 2\,\beta M\operatorname{tr}L\); the entropy term is nonnegative. Changing the determinant parameter cannot fix the order: \(-\log(1-x)\ge x\) implies the contribution \(\beta M[-\log\det(I-48sL)]/(2s)\ge24\beta M\operatorname{tr}L\) throughout the allowed range. If the cut contains \(n\gg a^{-1}\) equally weighted copies, this certificate cannot reach its \(O(B/a)\) target, even at logarithmic coupling and even allowing a fixed relative residual. The disjoint strips shrink in the lattice comparison; this does **not** show that the fixed-physical interacting stress has this obstruction, nor that all Wilson-specific force-charge methods fail.

## 3. The actual covariance keeps information the trace certificate discards

On one strip, in the physical unit metric, \(\nabla\xi\) gives \(\delta b=c-\xi b,\ \delta c=b-\xi c\) and hence \(\delta(b+c)=(1-\xi)(b+c)\). The genuine conditional force \(\Gamma=\beta\operatorname{Cov}(\nabla V,\nabla V\mid b,c)\) therefore obeys
\[
 \Gamma(\nabla\xi,\nabla\xi)=\beta(1-\xi)^2 r^2 \ell'(\beta r),
 \qquad \frac{\Gamma(\nabla\xi,\nabla\xi)}{|\nabla\xi|^2}
         =\beta(1-\xi)\ell'(\beta r)
\]
where the quotient is evaluated only where \(\nabla\xi\ne0\). The direction causing the trace-certificate lower bound is therefore cheap in the **actual** covariance on every region \(\beta(1-\xi)\le K\) with fixed \(K\): the quotient is \(O_K(\beta^{-2})\). The following exact flux pays the untruncated law, not just that region.

Put \(x=\beta(1-\xi)\in[0,2\beta]\), with density \(p_\beta(x)\), and let \(D(x)=|\nabla x|^2=2x(2\beta-x)\). Set
\[
 J_\beta(x)=\int_x^{2\beta}p_\beta(y)h_\beta(y)\,dy,\qquad
 W_\beta=\frac{J_\beta(x)}{p_\beta(x)D(x)}\nabla x .
\]
The zero normal flux at both endpoints follows from centering. The formula is the weighted divergence solution against **all** smooth boundary tests, not only radial ones: \(x\) is transnormal (\(|\nabla x|^2=D(x)\)) and the divergence along its gradient is radial. To see the latter without any regularity assumption at the endpoints, the diagonal simultaneous \(SO(4)\) action on the pair is isometric, preserves \(\rho_\beta\), and is transitive on every interior \(x\)-level. \(W_\beta\) is equivariant, so its weak divergence is paired with the group-average of any test. That average is radial, for which one-dimensional integration by parts gives exactly \(h_\beta\). The resulting \(L^2\) and force costs are
\[
 E|W_\beta|^2=E\!\left[\frac{(J_\beta/p_\beta)^2}{D(x)}\right],\qquad
 E\Gamma(W_\beta,W_\beta)
    =E\!\left[\frac{(J_\beta/p_\beta)^2}{D(x)}x\ell'(\beta r)\right].       \tag{2}
\]

For global control, \(p_\beta(x)\) is proportional to \(\sqrt{x(2\beta-x)}\, z(\beta r)\), \(|h_\beta(x)|\le C(1+x)\) by boundedness of \(k(1-\ell(k))\), and \(x\) has a uniform exponential upper tail. The latter follows from the bath density above and \(x\le2[\beta(1-t_b)+\beta(1-t_c)]\). For \(x\le1\), use centering to integrate the lower end in \(J_\beta\): \(z(\beta r(y))/z(\beta r(x))\le C\) for \(0\le y\le x\le1\), and the square-root ratio is at most \(C\sqrt{y/x}\). Hence \(|J_\beta|/p_\beta\le Cx\). For \(1\le x\le y<2\beta\), the square-root ratio is \(\le\sqrt{y/x}\) and the ratio of \(z\)'s is \(\le C e^{-c(y-x)}\): \((\beta r)'=-1/r\le-1/2\) and \(\ell(k)\ge\ell(1)>0\) above \(k=1\), with remaining \(x\)-length at most \(1/(2\beta)\). Therefore \(|J_\beta|/p_\beta\le C(1+x)\min(1,2\beta-x)\) for \(x\ge1\). On \(x\le\beta\), \(D\ge2\beta x\) and \(\ell'(\beta r)\le C/\beta^2\). On \(x>\beta\), with \(\Delta=2\beta-x\), use \(D\ge2\beta\Delta\), \(\min(1,\Delta)^2/\Delta\le1\), and \(\ell'\le1\); the two cost integrands there are bounded by \(C\beta\) and \(C\beta^2\) respectively and are multiplied by an exponentially small tail probability. This proves all needed weak-integrability assertions and \(E|W_\beta|^2=O(\beta^{-1})\), \(E\Gamma(W_\beta,W_\beta)=O(\beta^{-3})\).

The constants can also be read off: the exact radial density converges locally on \(x>0\) to the chi-square density with three degrees of freedom \(p_\infty(x)=x^{1/2}e^{-x/2}/\sqrt{2\pi}\), from \(z(k)\sim\sqrt{2/\pi}e^k k^{-3/2}\). The mark tends to \((3-x)/4\), so the limiting ratio \(J_\infty/p_\infty=-x/2\), by differentiating \(xp_\infty\). The bounds just proved justify convergence in (2) after multiplication by \(\beta\) and \(\beta^3\), respectively. Since \(E_\infty x=3\) and \(E_\infty x^2=15\), the limits are \(3/16\) and \(45/128\). All statements retain the same actual gauge-fixed compact thermal law at finite \(\beta\).

In the product of strips the weak flux \(\sum_i c_i W_{\beta,i}\) solves the exact broad-source equation with no residual. The norms and the genuine conditional force covariance add, because the domains are orthogonal and the baths are conditionally independent. Thus \(\beta E\Gamma(W,W)/B=O(\beta^{-2})\) uniformly in \(n\), while the best fixed trace certificate in (1) pays order \(n\). This is a difference between two actual mathematical quantities in the same compact configuration, not a comparison of two unrelated statistical laws.

**Strategic pivot and scope.** Stop trying to obtain a generic fixed-metric trace certificate by rank optimization for broad sources. Test whether a genuine force-covariance null direction, or an actual inequality with the same cancellation, survives the first connected noncollinear Wilson junction, where the scalar orbit reduction and conditional independence above are absent. An original-period physical spectral bound is the alternative if that cancellation does not survive. This disjoint two-plaquette construction is not a fixed-physical-scale continuum estimate. Maxwell, logarithmically soft spectra, hidden states, coherent non-Abelian curvature and source/perimeter normalization remain separate controls. The inverse-5/2 moment, exterior means on the intact lattice, and mass gap remain open.

[Companion fixture](verify-compact-wilson-trace-debit-obstruction.mjs) compares analytic angular moment formulas with separate chord integration at five couplings, tests the radial price constants, and verifies 560 deterministic positive-matrix trace comparisons. The asymptotic and flux bounds follow analytically; this is numerical corroboration, not an external referee or volume-continuum simulation.
