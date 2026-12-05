# A short repeated Wilson attachment changes the ordinary thermal retained law

December 5, 2026 UTC. Base e7491dcea34e09a4a28608cff8f15cc678dc5081. Track A / C. The [repeated-track crossover](2026-12-05-wilson-repeated-pendant-heat-crossover.md) showed exponential conditional contrast at opposite twists but did not say whether typical side histories register the effect. The short repeat changes the retained law by a nonvanishing amount even on ordinary \(O(\beta^{-1/2})\) angles in the actual zero-magnetic-seam baseline with both interacting Wilson sides. This is a marginal total variation obstruction, not a claim of long-range neutral connected decay.

## Thermal-scale kernel limit

Use probability Haar and \(k_\beta(U)=e^{\beta\operatorname{Re}U}/a_0(\beta)\). In unit-radius quaternion logarithm coordinates \(\sqrt{\beta}\log U\) under \(k_\beta\,dU\) converges to a unit three-dimensional Gaussian. Indeed the radial Haar factor is proportional to \(\sin^2\theta\) and \(1-\cos\theta\) is bounded below by a positive constant times \(\theta^2\) on \([0,\pi]\); Taylor expansion gives the limiting normalized density and Gaussian domination. This is the same Haar convention as in the [Wilson Bessel identity](https://dlmf.nist.gov/10.32.E2).

It follows that
\[
B_\beta(\exp(z/\sqrt{\beta}))
=\frac{k_\beta^{*3}(\exp(z/\sqrt{\beta}))}{k_\beta^{*3}(1)}
\ \longrightarrow\ e^{-|z|^2/6}
\]
uniformly for \(z\) in compact sets. To verify the normalization directly, integrate the first two independent increments under \(k_\beta\,dU\). The third factor divided by \(k_\beta(1)\) is bounded by one. In compact rescaled log coordinates it converges uniformly to \(\exp(-|z-u-v|^2/2)\); off those compacts the first two increments have arbitrarily small probability, uniformly for sufficiently large coupling. Its Gaussian integral is \(3^{-3/2}\exp(-|z|^2/6)\), and the same integral at \(z=0\) divides it. The positive Wilson character multipliers give \(0<B_\beta\le1\) on the entire group (also by \(|\chi_n(g)|\le\chi_n(1)\)). Unlike the antipodal comparison, this feature separates two ordinary thermal shells.

## Actual retained law on the original period

Take the zero-crossing-magnetic baseline \(\mu\) with all internal Wilson interactions and all crossing kinetic rings. A designated crossing face has private track \(X\) and retained track \(Y\); add the two adjacent full-strength pulses on that face at times \(0,1\). Let \(L_j,R_j\) be the side links after pullback to common earlier frames. Their respective one-step rectangle angles are \(\theta(L_0^{-1}L_1)\) and \(\theta(R_0^{-1}R_1)\). Put
\[
Q_j=L_jY_jR_j^{-1},\qquad H=Q_0Q_1^{-1}.
\]
By the exact conditional calculation in the previous note, after integrating \(X\) the retained law is the \(B_\beta(H)\)-weighted law up to multiplicative density factors \(1+O(\epsilon_{N-1})\), preserving all original twist normalizers.

Consider the good side histories \(G_R\) on which both rectangle angles are at most \(R/\sqrt\beta\), where \(R\) is a fixed sufficiently large constant. In the product of the full internal side laws their probability is at least \(3/4\) by Markov's inequality: \(\mathbb E[\beta(1-\operatorname{Re}\mathrm{rectangle})]\le3/2\) on each side by the [ordinary temporal-face moment](2026-12-05-wilson-two-time-electric-adjoint-insertion.md#uniform-ceiling-and-what-it-does-not-buy), and \(\theta^2\le(\pi^2/2)(1-\cos\theta)\). Conditioning on the original free rings gives a relative \(1+O(m\epsilon_N)\) comparison of this side marginal to the product, with \(m\) crossing tracks; hence for sufficiently small \(m\epsilon_N\) the baseline probability of \(G_R\) is at least \(1/2\).

Fix a good retained side history and \(Y_0\). When \(Y_1=Y_0\) in the pulled-back frames, bi-invariance and the triangle inequality give \(\theta(H)\le2R/\sqrt\beta\). The map from \(Y_1\) to \(H\) is a Haar isometry, so each of the pulled-back sets
\[
\theta(H)\le1/\sqrt\beta,\qquad 2/\sqrt\beta\le\theta(H)\le3/\sqrt\beta
\]
lies inside the radius \((2R+3)/\sqrt\beta\) neighborhood of \(Y_0\), and each has Haar volume at least \(c\beta^{-3/2}\). The density of the free one-step \(Y\) chain there is at least \(c_R\beta^{3/2}\), directly from the Wilson action and its Haar normalizer. Its actual conditional given \(Y_0\) and the sides, with the original complementary twist, differs from that free step by a uniform relative factor \(1+O(\epsilon_{N-1})\). Thus both shells have conditional probability at least \(c_R>0\) at large \(\beta\), independent of side volume. They have separated \(B_\beta(H)\) ranges, uniformly by the preceding heat limit. Conditional variance on \(G_R\), then the law of total variance, proves \(\operatorname{Var}_{\mu}(B_\beta(H))\ge c>0\).

With total variation the supremum over events, if \(d\nu=B_\beta\,d\mu/\mathbb E_\mu B_\beta\), then
\[
\|\nu-\mu\|_{\rm TV}=\frac{\mathbb E_\mu|B_\beta-\mathbb E_\mu B_\beta|}{2\mathbb E_\mu B_\beta}
\ge \tfrac12\operatorname{Var}_{\mu}(B_\beta).
\]
This uses \(0\le B_\beta\le1\); the actual original-period updated retained law differs from \(\nu\) by \(O(\epsilon_{N-1})\) in total variation. Therefore the original retained law changes by at least a fixed positive amount for \(\beta\to\infty\), \(\epsilon_{N-1}+m\epsilon_N\to0\), including the stated logarithmic-coupling fixed-period pages. This uses the actual nonflat internal Wilson fields, not a flat-field model and not just rare antipodal histories.

## Limits

The shell and variance comparison conditional on the side histories also works beside arbitrary background pulses **which do not use either \(X\) or \(Y\)**, with a lower bound proportional to the background probability of \(G_R\) before the small periodic error. Without a separate good-side probability estimate, or if \(Y\) is itself active, there is no background-uniform conclusion. Total variation here detects the full retained histories, including \(Y\); it does not say a given neutral bulk scalar sees that amount, nor that the effect survives at long distances. Gapless thermal fields can exhibit analogous finite-scale likelihood changes. The physically normalized connected source and its missing inverse moment remain open.

Separate internal referee checked the actual conditional ring, probability of ordinary thermal shells and the normalization/TV lower bound. The [fixture](verify-wilson-short-repeat-thermal-likelihood-floor.mjs) evaluates 484 numerical comparisons of the compact three-step radial likelihood with its thermal limit, at four coupling values; this tests the local kernel, not the interacting tower or any theorem by simulation.
