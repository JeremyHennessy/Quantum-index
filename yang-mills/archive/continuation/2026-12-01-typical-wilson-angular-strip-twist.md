# Typical Wilson angular data forget center twist on a slowly widening strip

**2026-12-01. Actual stationary Wilson auxiliary observation on a connected strip with overlapping plaquettes. The transverse physical width still tends to zero.**

The [decorated-ring result](2026-12-01-typical-wilson-decorated-twist-erasure.md) integrates short attached loops into one-site terms. To handle genuinely overlapping loops, it is enough for this particular question to mix a **collective center sign**, rather than obtain uniform minorization between all frames on a transverse cut. The following gives a joint width–mesh window for the exact angular likelihood and works without a two-end lower bound for the full continuous quotient.

## Setup and typical blocks

Observe the complete edge set of a spatial strip \(C_\ell\times[0,w]^2\) in the same Gaussian-augmented adjacent Wilson law, with \(\ell\asymp a^{-1}\), integer \(1\le w\le\beta^{1/32}\), and open transverse sides. No outside auxiliary angles are observed. Condition on the adjacent true pair's joint gauge orbit and the observed radii. The exact angular likelihood is the integral over common vertex frames of
\[
 \prod_e k_{\lambda_e}\bigl(n_e^{-1}h_x Z_e h_y^{-1}\bigr),
\]
with orientation \(e=(x,y)\), \(Z=(X+Y)/|X+Y|\) where defined, and normalized positive kernels as before. Compare it with its center-twisted version: flip the observed direction of every longitudinal edge crossing one transverse cut. The location of the cut is immaterial because a common center sign change in intervening frames moves it.

Partition the longitudinal direction into blocks of length \(m=\lceil\beta^{1/8}\rceil\), retaining a leftover short block if needed. Set \(\rho=\beta^{-3/8}\). Call a full block good when all observed plaquette angles of \(n\) there are at most \(C\rho\) and all strengths are at most \(C\beta\). These requirements have failure probability per elementary witness at most \(C'e^{-c\beta^{1/4}}\) from the [true Wilson and Gaussian one-cube tails](2026-12-01-vacuum-chessboard-latent-failures.md): compare \(n_e\) to \(X_e\) by normalized quaternion and Gaussian estimates and then telescope its plaquette. The strength cap follows from the same angular/radial noise comparison. A good block has \(O(m(w+1)^2)\) witnesses. Consequently the expected fraction of bad full blocks tends to zero, and with probability tending to one at least half the full blocks are good. Neither independence across columns nor an all-good large strip is assumed.

## A coherent rotation pays a sublinear-in-\(\beta\) center change

For a fixed good block, tree-gauge its \(n\) configuration with a coordinate-ordered rooted tree. A fundamental link loop fills by moving an appended coordinate step past earlier steps, through at most \(C(m+w+1)\) elementary plaquettes. Thus the gauged \(\|n_e-1\|\) is at most \(C(m+w+1)\rho\) for all its edges. Such a rotation only reparametrizes its boundary gauge frames and commutes with multiplying a whole boundary column by the center; its endpoint comparison is independent of this choice of tree gauge. Transverse factors on endpoint columns can be allocated once to either incident block and are center even.

At longitudinal coordinate \(t\in[0,m]\), multiply every frame in its transverse column on the left by \(u_\pm(t)=\exp(\pm i\pi t/m)\). Both changes leave the left boundary frames fixed and multiply the right boundary frames by \(-1\). Haar measure of internal frames is preserved. For \(n_e=1\), averaging the two transformed real half-traces (not their weights) multiplies the original by \(\cos(\pi/m)\) on longitudinal edges, and leaves it unchanged on transverse edges: cyclicity puts \(u_\pm(t_y)^{-1}u_\pm(t_x)\) at the end of the trace. For general gauged \(n_e\) the difference in this comparison costs at most \(2\|n_e-1\|\) per half-trace, uniformly in \(Z\) and all frames. The geometric–arithmetic mean inequality for the two transformed weights therefore bounds the endpoint-flipped block kernel \(B(x,-y)\) below by \(e^{-D}B(x,y)\), with
\[
 D\le C\beta(w+1)^2
       [\,m^{-1}+m(m+w+1)\rho\,]\le C'\beta^{15/16}.
\]
There are \(O(m(w+1)^2)\) edges and the quadratic longitudinal rotation alone contributes \(O(\beta(w+1)^2/m)\). The reverse bound follows by using the same argument with boundary \(y\) already flipped. This proof pays the sign change by gradual rotations, not a pointwise near-identity condition on the boundary frames themselves. Two hundred noncommuting quaternion checks verified the averaged half-trace identity and its error inequality.

## Only the center sign needs to mix

For each block boundary column choose one measurable representative \(x\) modulo its common center sign (Haar decomposes into this quotient and a fair sign). A block kernel is invariant under simultaneous center flip of both columns, even when bad. At fixed quotient representatives its two positive weights \(B(x,y)\), \(B(x,-y)\) define a possibly signed real Ising coupling \(J=(1/2)\log[B(x,y)/B(x,-y)]\) between consecutive column signs. On a good block \(|\tanh J|\le 1-c e^{-D}\). No restriction is needed on the other \(\tanh J\)'s beyond their absolute values being bounded by one. Summing the ring signs gives untwisted and twisted weights proportional to \(1+\prod\tanh J\) and \(1-\prod\tanh J\). With \(G\) good blocks the product is at most \((1-c e^{-C'\beta^{15/16}})^G\) in absolute value, uniformly in the quotient columns. This uniform comparison remains valid after integrating their unknown coupled measure.

At logarithmic tuning \(G\) is exponentially large in \(\beta\) on the stated high-probability event, so the twist likelihood ratio tends to one in actual-law probability; on that event the discrepancy goes to zero faster than any fixed mesh power. The proof allows overlapping unit loops throughout the strip and does not need to mix the full continuous cut law. It does not yield a bound at transverse width of order \(1/a\), an averaged exceptional-set estimate, or any fixed local stress correlation decay. Center-twist insensitivity in this restricted auxiliary observation is not a mass-gap theorem.
