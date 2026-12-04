# Exact Wilson triangle strip: screened swap signs, unscreened prescribed exterior bias

Base 8f4a4b0f95e04210fd747d643f9baa609cfc1305. Track A, C/D1. The prior [thermal replica triangle](2026-12-04-wilson-replica-thermal-frustrated-triangle.md) cannot be made ferromagnetic by relabeling its three signs. This test asks whether integrating the frustrated interior still gives useful suppression. On one explicit strip, integrating one free sign in every cell gives exact, robust screening of conditional sign covariance. Two gauge-invariant end marks nevertheless have an exact exterior-mean product which does not shrink with strip length, on prescribed ordered exteriors. This is not an ambient correlation bound in either direction.

## Original Wilson geometry and summed cell

Take the original periodic four-dimensional isotropic \(SU(2)\) law in two replicas with independent normalized link Haar. Use a nonwrapping padded strip with horizontal direction 1, longitudinal direction 2, and consecutive cells at transverse coordinates \(x_3=x_4=0\). Free the \(m+1\) horizontal links forming the shared sides \(j=0,\ldots,m\) and the vertical left-side link in every cell. Periods are at least five, with longitudinal length at least \(m+5\). The only faces with two or more free links are the strip cells themselves, each having exactly those three free links. Each cell has its own private left-link swap sign \(\tau_j\). All other links are fixed as an *ordered* two-replica exterior. The active unordered pairs are also fixed. Equal counting weights for the active assignments before the action tilt follow from the product Haar symmetry under swaps.

In the reference Cartan chart, put \(e^{\pm I\delta}\) on each active unordered pair, \(\delta=d/\sqrt\beta\) with fixed \(d>0\), and choose the sign of \(\tau_j\) to absorb the cell's orientation. Reference exterior links are identity except for the end marks below. Signs \(s_j\) refer to the positive physical horizontal orientation. As the two horizontal sides have opposite orientations, the cell weight is
\[
\exp[2\beta\cos(\delta(s_j-s_{j+1}+\tau_j))].
\]
One-free faces on identical exteriors give swap-independent weights. Sum over \(\tau_j\), writing \(W=\exp(2\beta\cos\delta)\) and \(V=\exp(2\beta\cos3\delta)\). The actual summed two-sign weights are \(2W\) for equal endpoints and \(W+V\) for unequal endpoints. Hence on the symmetric open strip
\[
q=\frac{W-V}{3W+V},\qquad
\mathbb E[s_i]=0,\qquad
\mathbb E[s_i s_j]=q^{j-i}\quad(i\le j).
\]
For \(0<\delta<\pi/2\), \(0<q<1/3\) and the fixed-\(d\) thermal limit of \(q\) is \((1-e^{-8d^2})/(3+e^{-8d^2})\). This contraction results from exact summation in the original action, not from a ferromagnetic relabeling of the unsummed triangle.

The restriction is robust to independent, possibly noncommuting, \(O(\varepsilon/\sqrt\beta)\) active and exterior perturbations in the indicated local charts. Each face log weight changes by \(O(\varepsilon)\) modulo its constant: the face is \(O(\beta^{-1/2})\) from identity, the perturbation is \(O(\varepsilon/\sqrt\beta)\), and the Wilson deficit is half the squared chord length. The error per summed cell remains \(O(\varepsilon)\) by monotonicity of log-sum-exp. Exact unary weights of the private sign can be included in the same cell, giving the same bound since only a fixed number of faces meet it. Unary weights of the chain signs do not alter any mixed log cross ratio. Thus the binary transition contraction, given by \(\tanh(|\log(W_{++}W_{--}/(W_{+-}W_{-+}))|/4)\), is at most \(1/3+C\varepsilon\) per cell. A positive right message affects only the local field and cannot increase that coefficient; this is the elementary binary case of [Birkhoff's projective contraction theorem](https://www.ams.org/tran/1957-085-01/S0002-9947-1957-0087058-6/S0002-9947-1957-0087058-6.pdf), also used in the [earlier general corridor](2026-12-02-positive-replica-corridor-chain-and-exterior-bias.md). The new point is the explicit summed Wilson coefficient and the coexisting exact probe obstruction, not the binary contraction argument. For uniformly qualified cells and small enough \(\varepsilon\), endpoint covariance of bounded single-sign functions (after division by their oscillation factors) has an exponential bound uniform in \(m\). No probability is asserted for a whole qualifying strip.

## Exact persistent end-source bias without changing sign weights

At each horizontal endpoint, extrude its active link one step in direction 3 and separately one step in direction 4. Orient each resulting probe face so its active horizontal edge is positive. Adjust only the private outer parallel link of each probe face to set the fixed exterior angles. For the direction-3 face set them to \(\alpha+u,\alpha-u\) in ordered replicas \(U,V\); for direction 4 set \(\alpha-u,\alpha+u\). Here \(\alpha=A/\sqrt\beta,\ u=B/\sqrt\beta\) with fixed nonzero \(A,B\). Each private link can enter a face containing an active link only in its own extruded face: it is parallel to, and displaced in a single perpendicular direction from, its endpoint; all vertical active links lie in the central plane. All remaining one-active face weights are swap-invariant.

The two affected weights at an endpoint with sign \(s\) multiply to
\[
\exp[2\beta\cos\alpha(\cos(u+\delta s)+\cos(u-\delta s))]
=\exp[4\beta\cos\alpha\cos u\cos\delta],
\]
independent of \(s\). The entire sign law above, including its zero means, is unchanged. The gauge-invariant first-side source \(Y_j=\frac{\beta}{2}(\frac12\Re\operatorname{tr}U_{p_j}-\frac12\Re\operatorname{tr}V_{p_j})\) satisfies
\[
Y_j=-\beta\sin\alpha\sin(u+\delta s_j),\qquad
M=-\beta\sin\alpha\sin u\cos\delta,\qquad
\mathbb E[Y_0Y_m\mid\mathcal H]
=M^2+(\beta\sin\alpha\cos u\sin\delta)^2q^m.
\]
Here \(\mathcal H\) fixes the ordered exteriors and active unordered pairs. The covariance is precisely the term proportional to \(q^m\), but the mean product is \(M^2\to A^2B^2>0\) regardless of strip length. Simultaneously swapping the exterior replicas reverses both means and leaves their product unchanged. Thus an inequality for complete signed source pairings that only uses the summed-strip contraction would fail pointwise even on actual thermal near-flat exterior data. The result does not estimate whether these exteriors carry appreciable original-law mass or whether integration cancels their contribution against other exteriors. A symmetric prescribed ordered exterior is not the actual law of the exterior, and the end marks are thermal side plaquettes, not the full physically normalized trace.

Independent internal referee checked geometry, summed cell, perturbation and end bias. [Fixture](verify-wilson-replica-triangle-strip-exterior-bias.mjs): 11757 exact geometry/transfer checks; 24 numerical source probes. The Cartan/Gaussian comparator already has conditional propagation distinct from exterior forcing, so no mass generation follows. D1 remains open. Repeated corridor narrowing has isolated the same missing exterior term; pivot to a method which estimates, rather than conditions away, the ambient exterior mean. Track B frozen manuscript and readiness unchanged.
