# Explicit growing-cutoff regime for all ten triple cuts

Additive Track B. For equal highest weight n, parity-adjusted soft cutoff k and b=(n−k)/2, the ten triple soft ranges are independent whenever b≥12k+4, equivalently n≥25k+8. This is a sufficient bound on the representation label n, not the size of a physical lattice. It does not reach quarter cutoff or include pair cuts.

Use the [real-patch criterion](QUOTIENT-TRIPLE-RANK-AND-DOMINANCE-2026-12-03.md): independence follows if 9r^b C^k<1, where r<1 bounds other-to-own quadratic ratios on the patches, and C controls polynomial growth from each own transverse ball to the projected other patches.

For p=(1,1,1,−1,−1,−1), take x*=(-4,-4,5,1,1,1). Its coordinate sum and cube sum are exactly zero, Q_p(x*)=54, and the other nine |Q_q(x*)| are 6 or 24 (enumerate the other sign triples). By symmetry use permuted points for the remaining nodes. In the orthogonal chart x=y+z p on H, y*=(-3,-3,6,0,0,0), z*=−1. Write Q=Q_p(y), C_p(y)=Σy_i³ and z(y)=−C_p(y)/(3Q); at y* the quadratic and cubic equal 54 and 162. Take the Euclidean transverse ball of radius ρ=1/64. Since ||y*||<8 and ||y||<9, along it
```
|Q(y)-54| ≤17ρ,  |C_p(y)-162|≤243ρ,
|z(y)+1|≤294ρ/[3(54−17ρ)]<2ρ .
```
The first estimates follow by the operator norm 1 of the signed quadratic and ||∇C_p||≤3||y||²; they hold also for the transverse restrictions. Consequently ||x(y)−x*||<(1+2√6)ρ<6ρ. Every Q_q changes by at most (16+6ρ)6ρ<2, so own |Q_p|>52 and all others <26. Use r=1/2. All x(y) have norm <9. Any projection to another transverse space has norm <9, while its target center has norm <8. Thus the radius ratio for line extrapolation is at most 17·64=1088. Chebyshev gives C=2177<2¹². For b≥12k+4, 9r^b C^k≤9/16<1. This proves the explicit regime and gives exact patch constants for future attempts. Signs and centers were checked by direct arithmetic. The quotient geometry and Chebyshev ingredients are classical; publication priority for this application is not established.
