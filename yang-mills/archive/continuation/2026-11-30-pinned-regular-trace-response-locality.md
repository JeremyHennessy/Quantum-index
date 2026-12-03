# The regular part of the actual blocked trace response has a uniform distance tail

**2026-11-30. Finite-period exact estimate at a fixed retained level. Uniform in fine cutoff and period for the regular part; no assumption or bound on the forced part.**

The [blocked-score identity](2026-11-26-wilson-trace-blocked-score.md) writes the conditional trace at a coarse embedded anchor as its canonical masked term, regular marked terms, and a forced-gas quotient, with the same physical normalization. At fixed retained level m its regular part really is exponentially local in the anchor distance. As a result the canonical and near regular pieces drop **exactly** from the mixed return-loop residual test. This turns the unsettled long-range part of this particular test into a forced-response question even without a formula for the microscopic section polynomial.

## The pinned support price controls distance

Use periodic max-distance in coarse lattice units and write \(B_m\) for the calendar's positive integer cover radius and \(\sigma_m>0\) for its support exponent. The [source mass](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Masks.lean#L124-L150) assigns weight \(e^{\sigma_m n_B(X)}\) to support X, where [the exact cover definition](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Lattice/Support.lean#L42-L76) requires the union of the radius-B balls to be connected with grid edges of max-length 1. One cannot replace that with a count of arbitrary disconnected balls.

For a connected union of k such balls, join their centers when two corresponding balls meet or are adjacent in the grid graph. This center graph is connected: each ball is itself grid-connected, and the union connectivity gives a chain of adjacencies between any two of them. Along a simple chain of at most k−1 steps, center-to-center distances are at most \(2B+1\). Endpoints in the two balls add at most \(2B\), so
\[
 \mathrm{diam}(X)\le (2B+1)n_B(X)-1.
\]
The same triangle argument works with wrapping distances, without imposing an unnecessary nonwrapping support premise. For a support anchored at o, a point outside radius R therefore forces \(n_B(X)\ge R/(2B+1)\).

## Regular score and pairing with a local coarse residual

Fix reference r and retained m with \(r\le m<N\). For one actual fixed trace token v, let \(h_m^o\) be the conditional expectation of the corresponding fine insertion at the coarse anchor's **exact embedded fine location**, given the whole level-m output V. Translation covariance of every pinned kernel and of the cylinder gives the same local decomposition as at the origin, translated to o. Do not use this for an arbitrary off-embedding fine point. The [marked format and bounds](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L30-L68) make each regular support \(X_i\) contain o and impose a weighted sum bound \(\sum_i e^{\sigma_m n_B(X_i)} b_i\le A_m\), with \(|\mathrm{maskedTerm}_i|\le b_i\) (also at equality of the cutoff). Here \(A_m\) can be chosen independently of fine cutoff and period: the retained finite-stage coefficient bound is at most a fixed product of column constants times \(\|v\|_1\), starting at \(x_r=v\), and the remainder budget charges only that core times the stage constant. See the [reference/column recurrence](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L94-L114) and [regular domination](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Preservation.lean#L22-L32).

Each regular masked term reads only \(X_i\) plus the faces incident to it, hence at most the radius-one halo of \(X_i\); this uses actual site-local germ and mask rules in [Masks.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Masks.lean#L33-L109). Truncating to \(X_i\) inside radius R leaves an \(\ell^\infty\) error for the **physically normalized regular contribution** at most
\[
  a_m^{-4} A_m \exp[-\sigma_m R/(2B_m+1)].
\]
Dividing the marked density by the unmarked density does not add a denominator to these terms, since they already come multiplied by the full unmarked density. In particular this is a pointwise error in the actual conditional expectation's regular part, not an L1 control of unnormalized mass. The coarse physical inverse power is fixed here.

For the [mixed return-loop test](2026-11-30-pinned-trace-odd-mixed-loop-test.md), let D be its patch bond set, W its exterior, \(\mathcal H\) the exterior and standalone internal invariants, and \(B^\perp=B-E[B\mid\mathcal H]\). Its product expectation with any integrable exterior-measurable retained term is zero. At an anchor o for which the canonical masked stencil and every bond of the radius-\((R+1)\) ball are exterior to D, the scalar, canonical and truncated regular terms of \(h_m^o\) therefore have **exactly zero** pairing with \(B^\perp\). By the tower property against the level-m observable, the true finite mixed moment of the original fine insertion obeys
\[
 \left|E[O_N(v,\mathrm{embed}(o))B^\perp]
       -E[h_{m,\mathrm{forced}}^o B^\perp]\right|
 \le a_m^{-4} A_m \|B^\perp\|_1\,e^{-\sigma_m R/(2B_m+1)}.
\]
A finite signed sum of such embedded anchors obeys the corresponding sum of bounds with absolute weights. At fixed m the exponent is a strictly positive number per coarse unit, hence per unit physical distance; the prefix depends on m. This estimate does not transfer automatically to a fixed smooth fine packet with arbitrary fine-anchor offsets.

The remaining **forced** term contains a signed rooted ratio, not an exponentially local regular summand. This argument does not bound it, even if large individual marked support is rare, nor does it bound the different two-mark remainder or certify decay of even this full mixed numerator. It does identify exactly which part cannot be paid for by the existing absolute support budget. As a geometry check, 1,550 small connected periodic ball covers (including wrapping cases) passed the diameter inequality; the proof above covers all dimensions of the pinned lattice.
