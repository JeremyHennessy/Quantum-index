# Actual Wilson adjacent-link elimination leaves a two-loop exterior response

December 3, 2026 UTC. Track A, C/D1. This carries out the simultaneous two-link projection proposed after the [combined single-link variance test](2026-12-03-wilson-combined-slot-mean-thermal-variance.md). Sequential single-link conditional expectations generally do not compute this projection. The unchanged finite-volume periodic Wilson law and original normalization are used. The observable is still the qualified local skew-slot test, not the pinned complete stress trace.

## Exact conditional geometry

Take U and v to be the opposite parallel links of face 1, with nonaliasing side lengths so they share exactly that plaquette. Face 2 lies on the other side of U, in the same plane. Let K be the original exterior of both links. In a common cyclic base the face words are U L v^-1 R and U T, with L,R,T determined by K (reverse the relevant link conventions if necessary). The five other faces incident on U supply a single-link sum with strength c_1∈[0,5] and centre U_*; the five private faces at v give c_2 and v_*. The centre may be chosen measurably arbitrarily if the sum vanishes. Choose
\[
 U=XU_*,\quad v=RYR^{-1}v_*,\quad
 A=U_*Lv_*^{-1}R,\quad B=U_*T.
\]
The product Haar coordinates X,Y have exact conditional density proportional to
\[
 \exp\{\beta(c_1\Re X+c_2\Re Y+\Re(XAY^{-1}))\}.
\]
The two plaquette words are exactly XAY^-1 and XB; the imaginary-dot comparison to the common cyclic base is unchanged by simultaneous conjugation of the two words. Define D as the squared norm of the sum of their imaginary parts and M=E_W[D|K]. Here A and B are exterior-determined Wilson words evaluated at the private staple centres; the gauge-invariant combination below is independent of the common basis rotation whenever the centres are unique.

## Uniform actual-law, thermal-scale readout

For every fixed finite p≥1 on the [same compatible marked-action pages](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md) with bounded log(2+β)/N, put a=√β Im A and b=√β Im B. Then
\[
 \left\|\beta M-\frac{78}{35}-\left|\frac47 a+b\right|^2\right\|_{L^p(W)}
 \le C_p\,\frac{(\log\beta)^{5/2}}{\sqrt{\beta}}
 \quad(\beta\text{ large}).
\]
The variable a denotes a scaled exterior curvature in this note, not the lattice spacing. The Gaussian reduction used here is conditional and local; a general weak-coupling Gaussian comparison does not by itself give this exterior-specific readout (compare [Chatterjee's weak-coupling free-energy analysis](https://arxiv.org/abs/1602.01222)).

**Exterior and tail payment.** Apply the actual original-law marked-action bound to the eleven incident faces. For any prescribed power m_0, with probability 1−O(β^−m_0) all their βh are at most C_(m_0) logβ. This implies the exterior-only constraints c_i=5−O(logβ/β), and h(A),h(B)=O(logβ/β), where h(Q)=1−Re Q: each private target is within O(sqrt(logβ/β)) of its realized link; its normalized sum is within the same distance and has real projection along the realized link at least 5−O(logβ/β). Replace both realized links by these centres in the two face words using the bi-invariant chord triangle. The induced good event, expressed only in the centres and exterior words, is K-measurable. It is not a restriction on the conditional pair resampling.

Remove the constant exp[β(c_1+c_2+1)] from the conditional law. The resulting partition integral is at least cβ^-3 exp(−C logβ) on good exteriors by taking each link within chord β^-1/2 of identity and using the chord bound for A. For the two-link chart tail, discard the nonnegative shared deficit and use c_i≥4. The private radial integrals give an upper of Cβ^-3 exp(−cL² logβ) outside at least one chord cap of radius L sqrt(logβ/β). This gives arbitrary power decay after division by the lower bound, choosing L after the previous constants. Since βD≤4β, discarded chart tails are harmless for the rescaled readout. The target Gaussian tails are controlled similarly since its mean is O(sqrt(logβ)); its first polynomial tail moment is arbitrarily small by increasing L. The cap coordinate domain and the imaginary coordinate ball differ only by asymptotically negligible relative radius and both give these tail bounds.

**Chart comparison.** In the positive-real cap set x=√β Im X, y=√β Im Y. The identity 2h=|1−Q|² gives the leading exponent
\[
 -\tfrac12(5|x|^2+5|y|^2+|x-y+a|^2).
\]
The Taylor error is uniformly O((logβ)^(3/2)/sqrtβ) on the two bounded-log caps, including c_i−5 (whose contribution is O((logβ)²/β)); the smooth Haar Jacobian gives a smaller O(logβ/β) relative factor. For example the first-order imaginary part of XAY^-1 is (x−y+a)/sqrtβ with error O(logβ/β), and the real part differs from 1 by O(logβ/β). The rescaled test is |2x−y+a+b|² with additive error O((logβ)^(3/2)/sqrtβ). Both denominators are compared on the same caps, then using the two tail estimates. The density error times the O(logβ) size of the test gives the claimed good-exterior readout error, not the shorter density-only rate. On the bad exterior set, M is bounded by 4, and the rescaled exterior proxy is bounded by Cβ. Taking m_0 sufficiently larger than p proves the stated L^p bound.

**Gaussian computation.** Per colour the precision is [[6,−1],[−1,6]], its inverse is [[6,1],[1,6]]/35, and the two means are −a/7,+a/7. For 2x−y, the variance is 26/35 per colour, i.e. 78/35 across colours. The conditional drift of 2x−y+a+b is 4a/7+b. This identifies the remaining response without replacing the link covariance by an independent product.

## What can now be paired, and what remains open

For any centred remote F measurable with respect to K, the actual identity E[F D]=E[F M] gives
\[
 \left|\beta E_W[F D]-E_W[F|4a/7+b|^2]\right|
 \le C_2\|F\|_2\,(\log\beta)^{5/2}/\sqrt{\beta}.
\]
This uses the original normalized law and keeps the exterior dependent term. It is a thermal-scale, local comparison; it is not uniform after an arbitrary physical-source amplification. No claim is made that the remaining exterior function has a spatial covariance lower bound, or that it is the same as the full native stress. In particular the Gaussian part of the readout is constant, but the quadratic exterior shift need not be. This mechanism is consistent with Maxwell and gapped models and does not pay the inverse moment, magnetic neutral dynamics or physical distance.

Internal referee independently checked the exact geometry, precision, conditional tails, relative comparison, and readout rate. [384 deterministic fixtures](verify-wilson-adjacent-two-link-exterior.mjs) test exact word rebasing, pointwise chart errors, and the affine Gaussian computation; they are not the evidence for the ambient marked estimates.
