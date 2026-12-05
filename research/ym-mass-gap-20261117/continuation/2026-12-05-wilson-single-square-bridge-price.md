# Wilson kinetic form domination does not bound a retained bridge quotient

December 5, 2026 UTC · Track A C/D1 · base 6e0c6fb59493813c8b9761fcb25b372a51f63903.

Pivot from flat seam profiles to the exact compact transfer. The [joint Wilson energy bound](2026-12-05-wilson-open-side-joint-energy-moment.md) used original-period traces plus uniform kinetic form domination. A tempting step is to apply that same domination to the positive **conditional** kinetic energy moment at retained exterior endpoints. This fails in a genuine one-square SU(2) Wilson transfer. An individual marked-face conditional exponential moment grows exponentially in β on an open endpoint region, despite the bounded operator-form cost. This addresses an inference about exterior conditioning, not the probability of the region under the native source.

## Exact Wilson transfer setup

The slice is the open square graph with four independent spatial edge links before Gauss projection and the full spatial Wilson plaquette term. Across one native transfer step keep all four temporal plaquettes with coupling β, plus the true half spatial Boltzmann multipliers D at the slice ends. Mark one temporal plaquette with \(e^{(1-r)\beta h}\), \(0<r<1\), \(h(U)=1-\operatorname{Re}U\), so just that kinetic coefficient becomes \(r\beta\). Write T for the undeformed transfer and \(T_r\) for the marked one. The [classical transfer construction](https://bib-pubdb1.desy.de/record/396349) uses positive central convolutions commuting with site Gauss projection and spatial multiplication as a congruence. The unnormalized multiplier comparison from the [positive Bessel integral](https://dlmf.nist.gov/10.32.E2) and [marked computation](2026-12-05-wilson-repeated-temporal-mark-multipliers.md) gives exactly \(0\le T_r\le r^{-3/2}T\). This is a quadratic-form comparison, not pointwise division of kernels.

Gauge class on a one-cycle graph is determined by the spatial holonomy U up to conjugation. Fixing the three tree links and integrating the actual temporal endpoint gauge connectors gives the class kernel whose kinetic part is the common conjugation average of the unnormalized convolution of three \(k_\beta\)'s and one \(k_{r\beta}\), where \(k_\lambda=e^{-\lambda h}\). One way to check this is to generate the four edge increments independently in the unprojected kinetic kernel. When multiplying the new edge word their increments are conjugated by deterministic preceding initial edges; centrality leaves each law unchanged. The induced holonomy transition is therefore convolution, and projection of the holonomy representative adds the average over relative conjugation. This works for different central link couplings, with no replacing a product by independently chosen copies of the same link. At U=I,V=−I the conjugation average fixes the whole argument, and the two D factors cancel in the ratio. Thus the literal conditional expectation is
\[
 \mathbb E[e^{(1-r)\beta h}\mid I,-I]
 =\frac{(k_{r\beta}*k_\beta*k_\beta*k_\beta)(-I)}
 {(k_\beta*k_\beta*k_\beta*k_\beta)(-I)}.
\]
The quotient is the natural regular bridge kernel value; no conditioning on a positive-probability endpoint singleton is required.

## Exact exponential rate

Integrate the independent first three increments with Haar and fix the fourth by the required product \(-I\). The elementary compact Laplace principle applies to the continuous nonnegative action on this product space: the upper integral is at most \(e^{-\beta E_r}\) at its minimum, and a fixed open neighborhood of a minimizer gives the matching logarithmic lower bound. The angle triangle inequality imposes sum at least π. Rescaling the nonnegative angles to sum exactly π only lowers their prices, and any such four angles are simultaneously realizable along one Cartan axis with total product \(-I\).

Fix the weak angle s. The other three minimize at equal angles of sum \(\pi-s\): for any pair with sum at most π,
\(\cos a+\cos b\le 2\cos((a+b)/2)\), so averaging does not raise their sum of prices. Among minimizers choose the one with least variance; averaging unequal pairs would strictly reduce that variance. Hence
\[
 E_r=\min_{0\le s\le\pi}
 [r(1-\cos s)+3(1-\cos((\pi-s)/3))].
\]
With \(x=(\pi-s)/3\), the derivative in s is \(\sin x[r(3-4\sin^2 x)-1]\). The bracket increases with s. For \(r\le1/3\) the minimum is \(s=\pi\); for \(r>1/3\) the unique interior minimizer has \(\cos x=\tfrac12\sqrt{1+1/r}\). Thus
\[
 E_r=\begin{cases}2r,&0<r\le1/3,\\
 r+3-(r+1)\sqrt{1+1/r},&1/3<r\le1 .
 \end{cases}
\]
In particular \(E_1=4-2\sqrt2\). The logarithmic bridge-moment rate is exactly \(E_1-E_r>0\), at least \((1-r)(1-\cos(\pi/4))\) by evaluating the same weakened action at the undeformed symmetric minimizer.

This is not a measure-zero anomaly: if the endpoint holonomies lie within total geodesic distance δ of \(I,-I\), every conjugated convolution argument lies within δ of \(-I\). Changing just the last group argument multiplies either integral by at most \(e^{\beta\delta}\) and at least \(e^{-\beta\delta}\), since h is 1-Lipschitz in the geodesic angle and both relevant couplings are at most β. Any fixed \(\delta<(E_1-E_r)/4\) gives a uniform positive exponential lower rate over that endpoint neighborhood. This still says nothing about how much weight the underlying Wilson law or native source puts there.

Separate internal review checked the genuine gauge projection, Laplace minimization and the phase boundary at \(r=1/3\). The [fixture](verify-wilson-single-square-bridge-price.mjs) confirms 600 explicit minimizers, 600 rate inequalities, and 600,600 finite grid comparisons; they do not replace the proof. Conditioning on retained endpoints in the source problem requires actual bridge-law weights or an independently qualified signed/reflected comparison. Global trace form domination by itself cannot pay those terms. No fixed-physical-distance or native spectral estimate is claimed.
