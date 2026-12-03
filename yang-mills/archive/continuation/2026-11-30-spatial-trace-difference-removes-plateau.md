# A fixed spatial trace difference removes the phase plateau without hiding light positive masses

**2026-11-30. An actual UV-first, moving-period improvement for a fixed observable in the same trace sector. No exponential bound or mass gap.**

The [periodic midpoint estimate](2026-11-30-periodic-midpoint-plateau-obstruction.md) improves to little-o of inverse-square if the continuum one-point-centered plateau vanishes. The [phase calculation](2026-11-30-trace-phase-plateau-and-midpoint-window.md) identifies the undifferenced plateau as the variance of character-dependent stress one-point values. No proof of character-independence is needed: use a fixed, nonzero **spatial** displacement before taking the same fixed time curvature. This is another local smeared trace insertion, not a changing time filter. Its positive-energy threshold in the continuum is the same as that of the original trace.

## Matched actual packet

Let F be a real reflection-matched trace packet with a nonnegative, nonzero, compact smooth test function, and let b be a fixed nonzero spatial vector. Choose the same centered temporal support as before. Set \(F_b=F-\tau_b F\), with \(\tau_b\) a spatial translation. Its lattice version uses the original actual stress-trace mark and packet discretization, translating the entire lattice packet by an exact spatial grid translation \(b_{N,p}\to b\) in physical units. Its two terms therefore have the same coefficients, and the Wilson torus translation symmetry gives expectation zero at every cutoff. Spatial translation commutes with time reflection. On transfer blocks use \(B_b=B-U_{b_{N,p}}B U_{b_{N,p}}^*\), with the spatial translation unitary commuting with T. Thus \(B_b=B_b^*\), with no new temporal collar. All the previously proved positive transfer and shifted-baseline estimates apply directly to \(C_b,H_b\). This holds even if the doubled spatial stencil wraps the box, although the ordered limit uses periods large enough to contain the fixed packets.

At fixed physical baseline, time translates pair supports across a strictly positive time separation. Each of the four products making up \(C_b\) is a separated trace pairing, even if the spatial supports overlap. The existing ordered pair limits therefore suffice. One can also sample the two translates of the smooth fixed packet functions directly with identical total discrete weight, or choose rational b and a grid-compatible refinement. A nearest-grid shift uses the same separated-test regularity as the earlier off-grid calibration; alternatively the rational grid-compatible formulation suffices for the following assertion.

## No loss of invariant-mass support

On the continuum side the same spectral measure as in the [Ward argument](2026-11-30-trace-ward-inverse-mass-moment.md) is multiplied by
\[
 |1-e^{i\mathbf k\cdot b}|^2 |W(p)|^2 ,
\]
and a fixed positive exponential factor if the baseline has extra time separation. The multiplier kills the atom at \(p=0\) exactly, phase by phase. In contrast it cannot kill an entire positive-mass shell. For each mass \(s>0\) the Euclidean smearing multiplier \(W\) is continuous on the shell, and at \(\mathbf k=0\) is strictly positive because it is the integral of the nonnegative test against \(e^{-\sqrt{s}\,t}\). In every sufficiently small momentum ball around zero, \(W\ne0\) while \(\mathbf k\cdot b\notin2\pi\mathbb Z\) on an open subset of positive shell measure. The same argument works arbitrarily close to a shell's rest energy. Thus the reweighted shell integral is strictly positive on every massive shell, and the infimum of positive **energy** support of the smeared, reflected trace pair remains the infimum of \(\sqrt{s}\) in the support of the original positive invariant-mass measure. This applies phasewise and in the fixed mixture. The fixed central difference introduces a further strictly positive multiplier at every positive energy, so it too preserves this lower threshold. The null shell off zero is absent for the trace by the Ward result; there is no claim about excitations the trace cannot see.

In particular, nonzero original positive-energy trace weight implies a nonzero separated \(H_{b,\infty}(t_0)\), since the central multiplier is strictly positive there. Nonzero positive-energy trace weight in the actual mixture follows from the already checked calibration, independently of a mass-gap assumption. Taking fixed spatial differences does not produce a gap by deleting the low massive shells.

## Consequences that survive the proper order of limits

Since \(|1-e^{i\mathbf k\cdot b}|^2\le |b|^2p_0^2\) on the cone, the Ward energy-tail bound \(o(u^6)\) improves to \(o(u^8)\) for the spatially differenced packet. The continuum consequently has
\[
 C_{b,\infty}(t_0+S)=o(S^{-8}),\qquad H_{b,\infty}(t_0+S)=o(S^{-10}).
\]
There is no unknown phase plateau. Applying the finite-period shifted-baseline inequality at **fixed** S, allowing the exact finite zero atom to be absent or present, gives
\[
 \limsup_{p\to\infty}\limsup_{N\to\infty}
 D_{N,p}^2 H_{b,N,p}(t^*) \le 8e^{-2}\Delta^2 C_{b,\infty}(t_0+S).
\]
First take these ordered limits for this one S, then send S to infinity. The result is the actual moving-period statement
\[
 \lim_{p\to\infty}\limsup_{N\to\infty}
 D_{N,p}^2\frac{H_{b,N,p}(t^*)}{H_{b,N,p}(t_0)}=0.
\]
The denominator follows from the strictly positive fixed baseline; no moving-separation convergence was assumed. In the diagnostic language of the [inverse-period band](2026-11-30-trace-phase-plateau-and-midpoint-window.md), every fixed compact rescaled frequency band carries vanishing mass for \(F_b\). No quantitative rate in p follows from this proof: the cutoff and period thresholds for each fixed S can depend on S. In particular one cannot set \(S=D/2\) in the continuum estimate to obtain a finite-period tenth-power rate. The earlier exponential one-midpoint test, if proved for this mark, would still imply a positive threshold for the original trace mass spectrum. A full mass gap would require control beyond that one spectrum.

As an independent angular check, for a sphere of spatial momentum radius r, the mean of the spatial-difference factor is \(2[1-\sin(|b|r)/(|b|r)]\), strictly positive for r>0 and quadratic as r tends to zero. The general proof with \(W\) relies only on positivity of the smearing near zero spatial momentum on each shell, not on rotational symmetry of the packet.
