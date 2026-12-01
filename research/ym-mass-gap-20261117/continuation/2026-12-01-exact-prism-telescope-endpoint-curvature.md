# An exact prism telescope: orientation is lost, endpoint curvature survives

The [layer residual cycle](2026-12-01-exterior-curvature-resolvent-cycle-channel.md) led to a question about accumulating logarithm errors over many layers. This note gives an exact noncommutative answer for a specified tube-surface observable in the actual Wilson law, and shows what information the conditional common-rotation damping can and cannot erase. It does not approximate a stress packet by this tube.

Choose the elementary transverse square of the [interacting layer test](2026-12-01-interacting-layer-average-haar-bound.md), with corners \(i=0,1,2,3\), at each longitudinal plane \(j=0,\ldots,b\). Let \(s_{j,i}\) be its oriented transverse link \(i\to i+1\) (indices modulo four), \(U_{j,i}\) the longitudinal link to the next plane, \(S_{j,i}=s_{j,0}\cdots s_{j,i-1}\), and \(A_j=s_{j,0}\cdots s_{j,3}\) the transverse square based at corner 0. Define the local longitudinal face
\[
F_{j,i}=U_{j,i}s_{j+1,i}U_{j,i+1}^{-1}s_{j,i}^{-1}.
\]
Using that each \(S_{j,i+1}=S_{j,i}s_{j,i}\), the product of conjugated faces in cyclic order gives exactly
\[
B_j=\prod_{i=0}^3 S_{j,i}F_{j,i}S_{j,i}^{-1}
    =U_{j,0}A_{j+1}U_{j,0}^{-1}A_j^{-1}.
\]
There is no commutativity assumption: adjacent longitudinal \(U_{j,i+1}^{-1}\) and \(U_{j,i+1}\) then cancel and the ordered head links concatenate.

Let \(T_j=U_{0,0}\cdots U_{j-1,0}\), \(C_j=T_j A_j T_j^{-1}\), with \(T_0=1\). The based side ring is \(T_j B_j T_j^{-1}=C_{j+1}C_j^{-1}\). The product of these based rings in **reverse chronological order** therefore telescopes exactly to
\[
D_{\rm tube}=T_b A_b T_b^{-1}A_0^{-1}.
\]
Its trace is gauge invariant. This is a particular ordering/parallel transport of the side faces, not the sum of their logarithms or scalar deficits. It avoids a sum of commutator errors over b by computing a different, exactly ordered observable. A noncommuting quaternion check of 160 prisms, each 2–6 layers, matched both telescopes with maximum floating error \(3.54\cdot10^{-15}\).

## What survives in the true joint law

Retain the exterior and the relative shape of the four selected longitudinal links at every layer from the actual conditional layer factorization. Both endpoint transverse plaquettes \(A_0,A_b\) are then retained. With the comb frame rooted at corner 0 the longitudinal root link is precisely the common rotation \(V_j=U_{j,0}\). Thus the previously proved many-good-layer TV bound applies to the product \(T_b\) itself (the layer output can be its first/root link, a special case of a shape-equivariant average). Write \(\delta(s)\) for its conditional TV distance from Haar at retained data s, and \(\bar\delta=\mathbb E\delta(s)\) for the proved uniform-geometry bound. The endpoint fields are **not** assumed independent of each other.

If \(T_b\) were independent Haar, conditionally on s, its conjugation rotates the imaginary part of \(A_b\) uniformly on the two-sphere. Thus for \(Z=\Re D_{\rm tube}\) the exact reference conditional mean and variance are
\[
\mathbb E_{\rm H}(Z\mid s)=(\Re A_b)(\Re A_0),\qquad
\operatorname{Var}_{\rm H}(Z\mid s)=\tfrac13 |\operatorname{Im}A_b|^2|\operatorname{Im}A_0|^2.
\]
The pointwise conditional mean error in the **actual law** is at most \(2\delta(s)|\operatorname{Im}A_b|\,|\operatorname{Im}A_0|\), because the entire fluctuating part is the dot product of rotated and fixed imaginary parts. In particular let \(G_j=\beta(1-\Re A_j)\) and \(G_{\rm tube}=\beta(1-Z)\). Then
\[
\left\|\mathbb E[G_{\rm tube}\mid s]
       -(G_0+G_b-G_0G_b/\beta)\right\|_2
 \le C\,\bar\delta^{1/4}.
\]
To see this, the squared uniform-in-link factor \(\beta|\operatorname{Im}A_b||\operatorname{Im}A_0|\) has bounded fourth moment by the true local Wilson plaquette tails and Hölder, independent of b. Also \(\|\delta(s)\|_4\le\bar\delta^{1/4}\) since \(0\le\delta\le1\). This gives the displayed \(L^2\) estimate without loss proportional to the number of accumulated faces. Reference endpoint variance gives a comparable local-noise scale; no decay of either endpoint magnitude is inferred from randomized relative orientation.

**Decision.** In this tube, an exact multiplicative circulation can be computed across a growing number of layers, but its neutral weak-coupling scalar reduces essentially to the **sum** of endpoint curvature energies, not a small transported scalar difference. Erasing color orientation therefore cannot establish independence of the endpoint energies. The next useful test is a genuinely signed scalar or a local curvature-block aggregation whose separated endpoint **magnitude** correlation can be bounded. Do not treat the tube's ordered telescope or its Haar comparison as a proof of a stress decay rate or a mass gap.
