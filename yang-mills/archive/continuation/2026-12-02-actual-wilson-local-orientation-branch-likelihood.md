# The local orientation branch is usually already selected by the true Wilson staple

2026-12-02 UTC. This investigates the extra orientation information in the [invariant loop test](2026-12-02-invariant-loop-scalars-pin-normal-transport.md) at **exact isotropic coupling**. Four loop dots and the two exact Grams leave a binary ambiguity for one normal link modulo center. The actual conditional Wilson law, given its full raw exterior, prices both branches exactly. In the ordinary Wilson marginal this ambiguity is usually resolved by the true staple center. This concerns a local residual, not the complete scalar stress trace or a source-weighted physical upper.

## Binary fiber and its actual likelihood

Use the genuine upper and lower magnetic pairs and based closed mixed words of the earlier note. For rank-two upper/lower spans, exact Grams and the four mixed dots determine the projections of the transported upper axes onto the lower plane. Their two signed normal components are determined up to a joint sign: their Gram is exactly the upper Gram minus the Gram of the reconstructed projections. At generic data this gives two proper rotations, since either pair of images of nonparallel upper vectors extends uniquely to a proper rotation. Center gives two lifts of each. All degeneracies have zero Haar probability for the true conditional link and separately nonparallel magnetic pairs almost surely.

Let n_A,n_B be unit oriented normals of the two planes, viewed as imaginary unit quaternions, and J V=n_A V n_B⁻¹. The rotations Ad(n_A), Ad(n_B) equal the negatives of reflections through the corresponding planes. Thus J exchanges the two parity branches, fixes the observed dots and Grams, and negates both triple products. It is a Haar-preserving involution because both unit imaginary quaternions square to −1. Together with V→−V it acts transitively on the generic fiber. Haar disintegration therefore weights its four points equally. Under the actual exterior-conditioned heat bath exp(β S·V)/Z, S the full six-staple sum, the two SO(3) branch weights are proportional to

    cosh(β S·V),   cosh(β S·JV).

This is exact, including coherent exterior staples. It is not true that the orientation remains fair after observing the dots. The Bayes selector chooses the branch closest to Q=S/|S| modulo center, when |S|>0. It uses the **full exterior**, not the invariant dots alone.

## Upper on the actual ordinary conditional error

Write d for chord distance modulo center. Then

    d(Q,JQ)^2 = 2(1−|n_A·Ad(Q)n_B|)
                ≥ sin² angle(n_A,Ad(Q)n_B).

J is an isometry. If the sine exceeds u and d(Q,V)≤u/4, the nearest branch is uniquely the correct one. With |S|≥s₀>0 the one-link radial cap law bounds the latter failure by C exp(−cβu²); the constant is uniform, for example by reserving half the exponent in the radial normalizer ratio.

Choose a far private upper magnetic pivot at distance one from the root, not incident to the normal link's star and not in the lower loops. The lower normal and Q are measurable off this pivot. On near alignment, |b₁·Ad(Q)⁻¹n_A|≤u |b₁|. As the pivot varies the loop is a translate or inverse of a true single-link vMF variable. In one scalar quaternion projection x, the Haar density is proportional to sqrt(1−x²); in a tilt with complementary axial length A, multiply by exp(κ b x) times sinh(t)/t, divided by Z₃(κ), with t=κ A sqrt(1−x²). For |x|≤1/2, A≥1/2, the sphere integral is ≤C exp(t)/(1+t), and Cauchy gives total exponent ≤κ. When A<1/2, the total exponent is at most √3 κ/2 as in the disk proof. The projected density is consequently ≤C sqrt(1+κ) near zero. Uniformly over the pivot exterior, the probability of the restricted event |b₁|≤L/√β and near alignment is therefore ≤C u L, when uL/√β≤1/2.

Use the [actual bare scaled single-face tail](2026-12-02-bare-neutral-star-center-fiber-adjoint-reduction.md), on its compatible tori with bounded log(2+β) divided by lattice side. It bounds P(|b₁|>L/√β) by C exp(−cL²), since |b₁|²≤2h_p. If |S|<s₀<6 then the sum of the six prices at V is at least 6−s₀ regardless of V, forcing a fixed positive face price, with probability ≤C exp(−cβ). Consequently the **true**, ordinary one-link parity error satisfies

    P(error) ≤ C[u L + exp(−cL²) + exp(−cβ) + exp(−cβu²)].

With L=C₀ sqrt(log(2+β)) and u=C₁ sqrt(log(2+β)/β), with C₀,C₁ fixed sufficiently large, this is O(log(2+β)/sqrt(β)). It holds at the original coupling; no anisotropy or boundary angle averaging. For bounded center-even functions of that link and its exterior, the mean absolute covariance *conditional on the exterior and dots* is bounded by four times their sup norms times this same error: the covariance is the two-point product of contrasts times p(1−p), and p(1−p)≤min(p,1−p).

## Scope and next decision

This local parity component is suppressible in the ordinary law even though a general gauge-invariant reconstruction needs oriented loop information. The four dot values and the surrounding neutral fields themselves remain; no estimate on correlations of their conditional means follows. The decay is in logarithmic coupling, not a positive power of the physical mesh or a physical trace-normalized error. Reweighting can concentrate the bad magnetic/staple events; the displayed bare tail estimates may not be moved to an arbitrary physical source tilt. The actual long-range scalar question therefore cannot be answered by more orientation bookkeeping. This neither identifies the actual stress overlap nor changes the missing inverse moment or gap.

Independent internal review checked the Haar fiber, actual conditional likelihood, branch geometry and thermal cutoff. [10,100 exact-form finite checks](2026-12-02-verify-local-orientation-branch.mjs) verify quaternion branch operations and selection, not a simulation of the interacting law.
