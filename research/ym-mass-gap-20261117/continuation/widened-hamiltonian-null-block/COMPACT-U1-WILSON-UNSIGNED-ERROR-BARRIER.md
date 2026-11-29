# The unsigned sine-to-angle error really has the cubic block scale

The [positive cubic bound](COMPACT-U1-WILSON-CUBIC-CONTROL.md) certifies the actual compact U(1) cutoff map at growing block lengths b≤c β^3/4. Its limiting scale is intrinsic to an **unsigned** local error estimate, not merely a loss in the proof. On the actual periodic U(1) Wilson lattice with L≥4b, there are constants c,C>0 such that for the smeared square weights l at any dyadic b≥4 and β≥1,
```
P( ∑ l_p |F_p−sin F_p| < c b² β^(−3/2) ) ≤ exp(−C b⁴).
```
In particular an unsigned replacement cannot certify even a single prescribed probe at b/β^3/4→∞. No lower bound on the signed discrepancy or on the actual blocked error is asserted.

## A uniform local anti-concentration estimate

Condition on every link except a tagged variable angle a in the periodic Wilson model. Its density with respect to normalized Haar is proportional to exp(κ cos(a−z)) for some z and 0≤κ≤6β, since at most six plaquettes meet an edge. The normalized density has peak at most C₀ sqrt(β) for β≥1: e^κ/I₀(κ)≤C₁ sqrt(1+κ) follows by integrating e^(κ(cos t−1)) over |t|≤(1+κ)^−1/2 and using 1−cos t≤t²/2. Any one incident tagged plaquette angle differs from a or −a by a fixed shift modulo 2π. For a fixed positive u small enough (e.g. u≤min(1,π/(2C₀))), conditional probability of |F_p|≥u/√β is at least one half because the complementary arc has normalized Haar mass u/(π√β). This is uniform over the frozen links.

## Many heavy weights have independent tagged fluctuations

Take the two in-plane fine offsets in the interval [floor(b/2),b−1] and the two transverse ones in [0,b−1], measured from the fixed probe root. The fine square averaging coefficients are triangular in each in-plane coordinate, so every face there has coefficient at least 1/(4b²). On each of the four intervals take every third anchor starting at its lower endpoint. The interval size is at least b/2, so each contributes at least b/6 selected coordinates, and there are M≥b⁴/1296 tagged faces. Use the positive first-plane-direction edge at each selected anchor as its tagged free link. Periodic wrap causes no pair into the same plaquette because all offsets lie in intervals of length at most b and 4b≤L. Distinct tagged links, whose anchors differ by at least three in some coordinate, cannot lie in one plaquette.

Condition on all unselected links. The Wilson energy is a sum of single selected-link terms plus a constant, and each tagged angle depends on its own link only, conditional on the complement. Thus the M events |F_p|≥u/√β are independent with mean count at least M/2. The multiplicative Chernoff lower bound for nonidentical independent Bernoulli variables gives probability ≤exp(−M/16) that fewer than M/4 occur. This bound remains after removing the conditioning. For |x|≤π, integration of 1−cos t≥2 t²/π² yields |x−sin x|≥2 |x|³/(3π²). On the good count event the weighted unsigned error is consequently at least
```
(M/4) · (1/(4b²)) · (2 u³/(3π² β^(3/2))) ≥ c b²β^(−3/2).
```
The asserted constants follow.

This matches the order of the upper bound for the unsigned error at these probes and isolates a real need for cancellation, a suitably renormalized angle proxy, or a different comparison. It is not evidence that the signed Wilson error is large. The result is Abelian, finite volume, and says nothing about SU(2) or a continuum mass gap.
