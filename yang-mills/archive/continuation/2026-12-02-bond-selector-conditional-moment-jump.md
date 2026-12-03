# The actual bond fallback has a cutoff-sized jump on smooth source moments

2026-12-02 UTC. This quantifies the **size**, not the probability, of the native bond switch left open by the [frame selector estimate](2026-12-02-native-frame-selector-cutoff-anticoncentration.md). It applies after conditioning on actual fine input and site frame tags, without assuming their quiet branch.

Write \(Y_z\) for the actual unit-quaternion connector family and \(m=\sum_z w_zY_z\), with the pinned offset weights. The [native bond score and tag law](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean) select the normalized mean \(Q=m/|m|\) if the minimum price \(e=1-|m|\) is below the cutoff c. Otherwise the predictor is the random connector \(Y_z\) with law \(w_z\). In particular its fundamental mean is exactly m on the fallback branch, not an independent additional smoothing.

## Leading vector fluctuation cancels in any fixed degree

For \(m\ne0\) compare the fallback distribution to its mean direction Q. For a random \(Y\) with offset law w, write
\[
 YQ^{-1}=\cos\theta+\sin\theta\,\mathbf n,\qquad
 E(YQ^{-1})=|m|,\quad E(\sin\theta\,\mathbf n)=0,\quad
 E(1-\cos\theta)=e .
\]
Use any measurable unit axis at the endpoints of \(\theta\in[0,\pi]\). Then \(E\theta^2\le Ce\) and
\[
 |E(\theta\mathbf n)|
 \le E|\theta-\sin\theta|\le Ce,
\]
using the bounded ratios to \(1-\cos\theta\) on this compact interval, including their limits at zero. For the irreducible unitary representation \(D_\ell\) of highest weight \(\ell\ge1\), its generator on a unit imaginary direction has norm \(\ell\) in this quaternion angle convention. The exact unitary remainder \(\|\exp X-I-X\|\le\|X\|^2/2\) for skew-Hermitian X yields
\[
 \big\|E D_\ell(Y)-D_\ell(Q)\big\|
     \le C\ell^2 e .
\]
Thus at a fixed \(0<c<1\) the switch has size at most \(C\ell^2 c\) on the conditional operator mean, not the \(O(\sqrt c)\) bound from a single sampled connector chord. For the fundamental representation the difference is exactly \(m-Q=-eQ\). Drawing the subsequent independent central noise only multiplies this mean-operator difference by a scalar with absolute value at most one.

For two connector families with the same weights put \(D=\sum_z w_z|Y_z-Y'_z|\), so \(|m-m'|\le D\). On two best branches, their normalized means vary by at most \(C D/(1-c)\); on two fallback branches use the same offset and the representation's Lipschitz bound \(C\ell D\). When they straddle and \(D\le(1-c)/2\), the two means have norm at least \((1-c)/2\), and the fallback defect is at most \(c+D\). Combining continuous motion of the mean with the same moment comparison gives
\[
 \big\|\mathbb E D_\ell(P(Y))-\mathbb E D_\ell(P(Y'))\big\|
 \le C_{\ell,c}D+C\ell^2 c\,{\bf1}_{\rm switch}.
\]
A larger D is covered by boundedness, with a fixed continuous term. Conditional on the site frames, the other bond draws are independent. For the expected fundamental plaquette trace with distinct bonds, integrate each conditional mean, or telescope at one bond, so the same jump scale applies to this scalar conditional source. This does not assume independence of the site frames or of an earlier curved field.

## The jump cannot be discarded from connector algebra alone

At the actual weights deep in the clock the maximum single offset weight tends to zero. One can choose a subset with total weight \(\tau\) as close to \(1/2\) as that maximal weight. Set its connectors to \(e^{\theta T}\) and the others to 1 for a fixed imaginary unit T. Then \(|m|\) sweeps \([|1-2\tau|,1]\) as \(\theta\) runs from 0 to \(\pi\). For any fixed \(0<c<1\) and sufficiently small maximal weight it crosses \(1-c\) in the interior. The two sides of this connector-level limit have conditional fundamental means separated by exactly c, since one has length 1 and the other length \(1-c\) in the same direction. This is an admissible test of the selector's connector formula with its actual weights. It does not claim that such a connector family, jointly with the endpoint frames, is reached by particular Wilson fields.

The remaining requirements are an actual paired shell probability for \(1-|m|\) or a different cancellation of this finite jump, and the correlated site-frame and axial eligibility choices. None follows from frame-cut anti-concentration. This result reduces the cost assigned to a bond switch for smooth bounded-degree moments but does not bind the full normalized spatial trace or arbitrary refinement. Independent internal review checked the exact mean, representation estimate and distinction between a connector-level obstruction and typical field behavior.

The [fixture](2026-12-02-bond-jump-and-soft-transfer-fixture.mjs) verifies exact fundamental jump size with several cutoffs and unequal offset group weights. Together 126 finite checks passed.
