# Exact second Wilson elimination: the neutral fluctuation left after linear screening

December 10 UTC · Track A C/D1 · base fa65323cb2837c0a74bfbd46079ed1a674b09a4f.

**Result.** After the actual parity elimination of one quarter of links, integrate a single remaining raw link, keeping its entire exterior. In every bounded thermal-scale chart around locally aligned staples the conditional connector for two distinct neighboring Wilson scores has a vector part **and** a nonzero rank-one scalar part. Removing all linear fluctuations of this link leaves the scalar part. For actual temporal-minus-spatial scores the mixed connector has either sign; at the identical exterior one exact limit is \(-13/360\). Neither the connector's ambient transmission nor the physical scalar stress normalization is inferred.

## 1. Actual compact second elimination

Keep the exact [one-quarter elimination](2026-12-10-wilson-dense-anisotropy-score.md), not its polynomial approximation. Choose an interior retained link \(U\) on an even page of side lengths at least four, or wholly in an equivalent seam-free region. Each of the six incident raw plaquettes was assigned to a distinct eliminated link: different raw links belonging to the same unit plaquette share at most one such plaquette, since adjacent perpendicular edges determine it and parallel opposite edges determine its transverse displacement. Thus \(U\) occurs in exactly one staple of each of six effective stars. The other five staples of each star are fixed under the conditioning. The inherited density of \(U\) is proportional to
\[
 \prod_{e=1}^6 z(\beta R_e(U))\,dU,\qquad 
 R_e=|\textstyle\sum_{i=1}^6v_{ei}|,\quad
 z(x)=\int_{S^3}e^{xw_0}\,dw .
\]
All six full factors enter, and the other factors cancel in this conditional. Ordinary \(SU(2)\) Haar heat-bath integration is classical; see [Creutz, Phys. Rev. D 21 (1980), 2308](https://doi.org/10.1103/PhysRevD.21.2308). The novel issue here is the exact conditional **pair** of source projections after a second elimination. For marks supported in different previously deleted stars there is no direct conditional mixed term at fixed \(U\) and its exterior; the remaining conditional covariance is precisely the one below.

Normalize each star's moving staple at the reference \(U_0\) to the unit quaternion by a common orthogonal multiplication of that star (this preserves all scalar products). Write \(U=U_0\exp(u/\sqrt\beta)\), and its moving staple is \(\exp(O_eu/\sqrt\beta)\) for a fixed orthogonal \(O_e\) on imaginary quaternions, allowing inversion. Indeed the raw link occurs as \(L U^{\pm1}R\); multiplication by its value at \(U_0\) on the correct side leaves conjugation of the exponential with either sign. Write the other five normalized staples \(\exp(b_{ei}/\sqrt\beta)\), with \(|b_{ei}|\le K\) for a fixed \(K\). This is an assumption on the chart, not global gauge fixing or a claim about its ambient probability. Use \(b_{ek}=O_eu\) for the moving index, \(\overline b_e=\sum_i b_{ei}/6\) and \(\mu_e=\sum_{i\ne k} b_{ei}/5\). The quaternion series and the exact squared-radius identity give locally uniformly
\[
 \beta(6-R_e)=\tfrac12\sum_i|b_{ei}-\overline b_e|^2+o(1)
  =\tfrac12\sum_{i\ne k}|b_{ei}-\mu_e|^2+\tfrac5{12}|O_eu-\mu_e|^2+o(1).
\]
The radial logarithmic derivative \(m(x)=(\log z)'(x)\) tends to 1 with \(x(1-m(x))\to3/2\), by the normalized \(y=x(1-w_0)\) gamma density in the preceding anisotropy note (also compare [DLMF §10.40](https://dlmf.nist.gov/10.40)). Hence the conditional law converges to \(N(\mu,I/5)\), with \(\mu=\frac16\sum_e O_e^T\mu_e\). For chart parameters varying with \(\beta\), the convergence denotes a uniform comparison of moments with this parameter-dependent Gaussian, not an assumption that the parameters converge.

**Uniform domination.** On the exponential chart with \(|u|\le\pi\sqrt\beta\), the distance \(|v_{ek}(U)-v_{ek}(U_0)|\) is comparable to \(|u|/\sqrt\beta\), uniformly since the chart radius is at most \(\pi\). The fixed staples are within \(O(K/\sqrt\beta)\) of \(v_{ek}(U_0)\). Using one pair in \(36-R_e^2=\sum_{i<j}|v_{ei}-v_{ej}|^2\) proves \(\beta(6-R_e)\ge c|u|^2-C_K\). Conversely all such differences are \(O((K+|u|)/\sqrt\beta)\), giving the matching upper bound on bounded \(u\). Since \(m(x)>0\) increasing for \(x>0\) (it is a mean with derivative the variance), on \(R_e\ge3\) use \(m(3\beta)\) as a lower bound while on \(R_e<3\) the interval \(3\beta\) to \(6\beta\) alone suffices. Thus uniformly for large \(\beta\),
\[
 z(\beta R_e)/z(6\beta)\le e^{-c'\beta(6-R_e)}.
\]
The reverse bound with exponent \(-\beta(6-R_e)\) follows from \(m\le1\). The Haar chart Jacobian is bounded above and stays bounded below on any fixed rescaled ball, so the normalized density has an integrable Gaussian envelope uniformly over these parameters. No rare exterior fields are integrated away by this proof.

## 2. The signed scalar that survives every linear subtraction

Let \(a=(a_i)\) be signed real bounded coefficients of an actual affine Wilson score \(W_a=\sum_i a_i(1-U_e\cdot v_{ei})\). With \(\overline a=\sum a_i/6\), its exact retained mean \(\beta H_a=\beta E[W_a\mid U,\text{exterior}]\) satisfies
\[
 \beta H_a=\tfrac32\overline a+\tfrac12\sum_i a_i|b_{ei}-\overline b_e|^2+o(1).
\]
This follows by expanding \(v_i\cdot K_e/R_e\) around the normalized direction of the sum and using the radial \(m\) expansion, not by replacing the compact law with a fitted linearized density. For domination when \(R_e\ge3\), each \(1-v_i\cdot K_e/R_e=\tfrac12|v_i-K_e/R_e|^2\le C(K+|u|)^2/\beta\), and \(\beta[1-m(\beta R_e)]\) is bounded. When \(R_e<3\), the upper bound \(6-R_e\le C(K+|u|)^2/\beta\) and the trivial score bound \(C\beta\) give the same polynomial envelope. This pays all fixed joint moments used here.

Writing \(z_0=u-\mu\), center the displayed quadratic Gaussian polynomial. Its expression is
\[
 \ell_a\cdot z_0+\tfrac12q_a(|z_0|^2-3/5),
 \qquad q_a=(25a_k+\sum_{i\ne k}a_i)/36=\overline a/6+2a_k/3 .
\]
The linear coefficient can depend on the entire fixed exterior; the scalar coefficient does not. Thus for scores at distinct deleted stars, the second eliminated-link conditional covariance tends uniformly to \(\ell_a\cdot\ell_b/5+3q_aq_b/50\). In the exact finite-beta conditional Hilbert space, remove the span of constants and the three components of \(u\) from the two retained means. Those projection matrices converge uniformly since the limit coordinate covariance is \(I/5\), and the residual inner product tends to \(3q_aq_b/50\). This is a conditional regression statement, not a deletion of any physical mode. It demonstrates that a scheme keeping only the linear response of the second-link channel discards a leading thermal signal.

At the identity exterior take the positive coordinate-1 retained edge from \((1,0,0,0)\). Its incident temporal plaquette based at the origin is assigned the selected coordinate-0 edge at the origin; one incident spatial plaquette is assigned the selected coordinate-1 opposite edge at \((1,0,1,0)\), in coordinate order 0,1,2,3. The parity rule checks both assertions. With \(+1\) on temporal plaquettes and \(-1\) on spatial ones, the first star has \(q=5/6\), the second \(q=-13/18\). There is no linear contribution there; the signed limit is \(-13/360\). Continuity in the bounded \(b_{ei}\) gives the same sign in a small open rescaled chart around alignment. With uniform weights for two distinct stars, the identity limit instead is \(1/24\). Both examples are original compact conditional laws at finite \(\beta\), not arbitrarily fitted exterior densities. The negative case rules out treating these literal mixed junction responses as entrywise positive; it does not rule out a qualified signed resummation or claim uniform sign after averaging.

## 3. Verification and next estimate

The [fixture](verify-wilson-second-link-neutral-connector.mjs) checks 9,410 exact assertions on raw parity incidence, witness stars, and independently formed weighted quadratic second differences. Its 6,156 floating-point checks include the complete positive compact conditional integral for the identity exterior, without Gaussian substitution. At \(\beta=768\) the mixed value was approximately \(-0.03612143\), versus limit \(-0.03611111\); uniform covariance was \(0.04168460\), versus \(1/24\). Numerical values are checks, not the uniform proof. No separate referee.

**Controls.** The scalar channel is precisely a centered quadratic of a three-color Gaussian, so a massless transverse Maxwell comparator retains it as well. It cannot prove a spectral threshold, exclude logarithmically soft gapless spectra or pay hidden states. No absolute-to-relative replacement, perimeter inference, or assumption of independently small ancestral fields occurs; the coherent exterior shifts appear in \(\mu,\ell_a,\ell_b\) rather than being set to zero. But the thermal chart is local, its actual exterior measure and rate are unpaid, and the mark is a literal signed affine score, not the complete native normalized stress trace. This does not establish long-distance physical decay.

**Next decisive step:** control the **even scalar** propagation through more than one second-link junction in the actual retained law, with actual source weights and correlated exterior means. Looking only at linear conditional gradients cannot pay it. Any long-distance mechanism still has to distinguish interacting Wilson dynamics from the Maxwell quadratic channel.
