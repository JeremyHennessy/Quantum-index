# An exact signed electric–magnetic staple source in the unperturbed Wilson law

This is a local identity for the bare Wilson orientation contrast, not a claim that this is the pinned renormalized stress representative. It goes beyond a one-plaquette subtraction by distributing a complete reflected source over three orientations so the leading scalar heat-bath term cancels.

Use even periodic lengths in four dimensions (or the stationary vacuum limit with the corresponding finite insertions). For each spatial direction i=1,2,3 choose the positive i-links at sites whose sum of coordinates **transverse to i** is even. For each fixed i no plaquette contains two selected links: the transverse step between parallel sides flips that parity. Each plaquette containing i has exactly one selected i-link. Let f be a common spatial or spacetime test evaluated at the physical plaquette centers. The bare signed source is \(\beta\sum_{0i} f_p(1-\Re U_p)-\beta\sum_{ij,\ i,j>0} f_p(1-\Re U_p)\). Assign each electric face to its unique selected spatial side with weight \(+f_p\). Assign each magnetic face to both selected spatial sides with weight \(-f_p/2\) each. Summing the three assignments recovers the source exactly.

For one orientation condition on the exterior of its selected links. The selected links are independent under the actual Wilson conditional density, as no interaction touches two of them. At an active link e write \(q_p\) for its six oriented unit staples, \(\sigma=|\sum q_p|\), \(n=(\sum q_p)/\sigma\), \(c_p=n\cdot q_p\), \(\lambda=\beta\sigma\), and \(r_1=I_2(\lambda)/I_1(\lambda)\). Put \(A_e=\sum_{p\ni e}w_p\). The exact [SU(2) heat-bath mean](2026-12-01-contact-subtraction-staple-alignment.md) gives the exterior conditional source at that link:
\[
\beta(1-r_1)A_e+\beta r_1\sum_{p\ni e}w_p(1-c_p).
\]
For constant weights on the full incident star, the two electric weights +1 and the four magnetic weights \(-1/2\) have \(A_e=0\). Then the pure signed part is exactly
\[
\frac{\beta r_1}{\sigma}
 \sum_{p<q}(w_p+w_q)(1-q_p\cdot q_q).
\]
Indeed multiplying \(\sum_p w_p(1-c_p)\) by \(\sigma\) gives \(-\sum_p w_p q_p\cdot\sum_q q_q\); grouping the pair terms and using \(\sum w_p=0\) gives the displayed expression. At \(\sigma=0\) the signed conditional source is zero. The formula is interpreted continuously there (the sum vanishes and \(r_1/\sigma\) has a finite limit at fixed \(\beta\)). The exterior terms are gauge-invariant comparisons of staple paths; they do not require choosing a global frame. For uniform weights the pair coefficients are 2 for electric–electric, \(1/2\) for electric–magnetic and \(-1\) for magnetic–magnetic. No absolute inequality preserving this sign cancellation is assumed.

For a common smooth f, each \(\pm\) pair of incident centers lies at \(x_e\pm(a/2)\hat k\), where \(x_e\) is the link midpoint. The pairs cancel the first derivatives and the coefficients cancel the constant:
\[
|A_e|\le C a^2 \|\nabla^2 f\|_\infty .
\]
Thus the remaining radial term is coupled only to second differences of f, not to a zeroth-order insertion. More explicitly \(\|\beta(1-r_1)-1/4\|_p\le C_p/\beta\) under the true Wilson law at each fixed p: on \(\sigma\ge3\) use \(\beta(1-r_1)=3/(2\sigma)+O(1/\beta)\) and \(6-\sigma\le\sum(1-U\cdot q_p)\) with actual \(O(1/\beta)\) moments; on \(\sigma<3\) that sum is at least 3, so the true tail compensates the trivial bound by \(\beta+1\). Subtract the deterministic \(A_e/4\) without changing any covariance. For \(f\) of fixed compact physical support the remaining radial contribution to the **\(a^4\)-weighted** sum is \(O(a^2/\beta)\) in \(L^p\) by the triangle inequality. This does not pay an additional physical source normalization such as \(a^{-4}\).

For well-separated source stencils the conditional replacement preserves the original connected covariance exactly, by expanding the sums over orientations on both sides. In each pair of terms choose the active links only in its own finite support; no Wilson face may meet both active sets, and selection on either side must avoid the opposite stencil. Their independent heat baths given the shared exterior give the covariance equality for that pair. The sum of the projected representatives is legitimate even though the three orientation projections within the same source are not independent. No coincidence equality or automatic reflection-positive common packet beyond the chosen geometry is asserted.

Geometric enumeration checked all 33,888 faces on periodic side lengths 4, 6, 8: every required oriented face was covered by its unique selected link, once overall for electric and twice for magnetic. The signed staple-pair algebra was independently verified on 128 exact integer quaternion fixtures, including singular sums.

**Next test.** The surviving bulk signal is the signed exterior staple-loop combination in the **unaltered** law. Test whether its long-wavelength electric and magnetic pieces cancel or whether it carries a real transverse response (especially after physical smearing). A suppressed scalar heat-bath term is not a long-distance decay estimate or a mass-gap claim.
