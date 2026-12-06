# Both common corners: a sharper mixed relation bound by total-order jets

December 6, 2026 UTC · Track B · base 4e5b92a43998b2174bebee0232fd33dfa0cc8a37.

At the common quarter cutoff, keep pair cuts 01 and 45 and **all ten** complementary triple cuts. The [one-corner proof](ONE-CORNER-TWO-PAIR-NINE-TRIPLE-RANK-2026-12-06.md) did not determine the rank including both corners. The present result bounds the remaining defect by its two ordinary-jet filtrations. The survivor limsup in this selected twelve-cut family is at most **257/288**; its liminf is at least **685/768** from the total rank ceiling. This narrows the selected-family interval but does not improve the stronger bounds for the full 25 cuts.

## Setup and filtration

Use the [same notation and classical Segre chart](COMMON-QUADRATIC-NODE-PRESENTATION-2026-12-03.md): n≥32, K=floor(n/4), q=floor(K/2), k the largest nonnegative weight of parity n with k≤K, b=(n−k)/2, A=n−q. Thus b≥3k/2 and b,A−b≥k+1. Put m₀=floor(b/2). If m₀>k, the initial jets already force all triple coefficients to vanish and there is no defect; assume otherwise for the sum below.

Let \(\mathcal K\) be the kernel of the sum map from the external direct sum of the pair **sum as one subspace** and the ten triple ranges. The existing pair intersection is already accounted for in 2R₂−J₂; put R₃=binom(k+3,3). The total removal rank equals 2R₂−J₂+10R₃−dim K. At each of the two common anchors p=012 and p′=013, the pair sum starts at order A and the owner starts at order 2b. The 3×3 binary Hermite argument gives all nine nonowner coefficients order at least m₀ there. Set \(\mathcal K_\ell\) to the subspace whose two cross-corner coefficients have ordinary order at least ℓ at their opposite anchors. Then \(\mathcal K_{m_0}=\mathcal K\), and \(\mathcal K_{k+1}=0\): the two degree-k coefficients are zero, and eight-triple directness kills the rest.

In \(\mathcal K_\ell\) the eight noncorner coefficients also have order ≥ℓ at both anchors. To see this, repeat the [eight-corner-free simultaneous bootstrap](EXACT-TWO-PAIR-EIGHT-TRIPLE-JET-BOOTSTRAP-2026-12-06.md) but stop at ℓ, since the cross-corner terms are invisible at all earlier grades. The shared-line ideal uses the two orders m at earlier grades and yields exact extra power max(0,2m−k); the update raises m strictly until capped at ℓ. This uses the exact local ruling divisor, not merely its initial form. At grade ℓ the rim coefficients therefore carry extra power d=2ℓ−k. Only the two grade-ℓ corner jets are needed to determine \(\mathcal K_\ell/\mathcal K_{\ell+1}\), by the definition of the filtration and the ordinary-to-cone jet injection established in the all-ten triple-only proof.

## Binary intersection and the missing rectangular component

On either ruling of an anchor quadric, work in binary forms of degree D=b+ℓ. Write R for the sum of the two ordinary ruling spaces \(L_i^b\operatorname{Sym}^{\ell}\), S for the distinguished enhanced space \(L_*^{b+d}\operatorname{Sym}^{\ell-d}\), and B for the entire distinguished space \(L_*^b\operatorname{Sym}^\ell\). For m₀≤ℓ<k, put e=2ℓ+2−b≥0. The binary Hermite rank is the lesser of D+1 and the sum of prescribed jet lengths: the kernel of the corresponding jet restriction is divisible by the exact product of the distinct point factors. Hence R is direct with dimension 2(ℓ+1), R and S are direct since d≥e, and I=B∩R has dimension e. Also B∩(R⊕S)=I⊕S. After dividing out the common polar power \(L_*^b\), Taylor orders 0,…,e−1 at its root give an injection on I. Indeed an element vanishing to an additional e belongs to the shortened distinguished space whose binary Hermite jets together with the two normal lengths reach exactly degree D+1, so its intersection with R is zero.

The eight cells at grade ℓ occupy \(R\otimes R+R\otimes S+S\otimes R\), with the ruling-specific spaces understood, and omit \(S\otimes S\). The new corner tensor is in \(B\otimes B\). It must therefore lie in \(I\otimes I+I\otimes S+S\otimes I\) (tensor intersections follow by choosing common compatible complements; projection modulo R in both factors eliminates any S⊗S component). In calculating its jet use the quotient by the two distinguished polar powers, so that S vanishes to order at least d in its ruling and I is first-e-jet injective.

## Ordinary projection imposes triangular, not rectangular, data

For the corner q≠p at anchor p, the corresponding coefficient is a pullback by projection away from q. The derivative of projection at p has a kernel line directed toward q. This is precisely the direction w_q of the corresponding corner point on the projective tangent quadric. A degree-ℓ leading coefficient from the projected ordinary variables is homogeneous of degree ℓ in three linear forms annihilating w_q. Its restriction to the smooth projective quadric therefore has total local order at least ℓ at w_q. Factoring the polar powers in the preceding paragraph leaves this property for the resulting coefficient; it is not obtained by differentiating the already multiplied polar. Common trivialization units do not affect the leading order.

The rectangle of x,y jet indices both <e sees only I⊗I, since d≥e. Because 2(e−1)<ℓ for ℓ≤k−1 at the quarter cutoff, this rectangle is zero. The two injective binary jet maps then kill I⊗I. On I⊗S, the first e x jets see no S⊗I term. For x index i from 0 to e−1, the remaining degree-≤ℓ y coefficient must vanish to order at least max(d,ℓ−i), so it has dimension at most min(k−ℓ+1,i+1). This is an upper bound without any independence assumption between the opposite anchors. The same strip bound applies to S⊗I. Counting both anchors gives a factor four. At ℓ=k, if rectangular exclusion fails, pay the full two ordinary degree-k jet spaces, at most 2 binom(k+2,2).

Thus
\[
\dim\mathcal K\le (k+1)(k+2)+4\sum_{\ell=m_0}^{k-1}\sum_{i=1}^{2\ell+2-b}\min(k-\ell+1,i).
\]
No leading-order calculation is promoted to exact mixed rank. The estimate explicitly includes the top grade and does not assume that remaining allowed jets lift to global relations.

## Asymptotic and verification

At quarter scaling b/k→3/2, m₀/k→3/4. Divide the exact upper by k³ and use the Riemann sum
\[
4\int_0^{1/4}\int_0^{2x}\min(1/4-x,z)\,dz\,dx=1/72.
\]
The breakpoint is x=1/12: the first inner integral is 2x² below it, and above it is \(2x(1/4-x)-(1/4-x)^2/2\). Since \(D_n\sim n^3/2\) and k/n→1/4, the defect per invariant dimension has limsup at most 1/2304. The normalized dimension ceiling on total rank gives base survivor lower 685/768, so the new survivor upper is 685/768+1/2304=257/288. No limit or exact count for the selected family follows.

Separate internal referee verified the filtration, ordinary-to-cone order, tensor overlap, jet rectangles and integral. [Fixture](verify-two-corner-graded-defect.mjs) covers exact finite modular ruling tests and independent jet-count and asymptotic arithmetic. The geometric model and binary Hermite interpolation are classical; no manuscript originality, physical energy, or gap claim. The frozen manuscript and readiness B are unchanged.
