# Six symmetric patches improve the growing triple-cutoff range

Additive Track B. This improves the earlier explicit sufficient regime n≥25k+8 to **n≥15k+8** for independence of all ten triple soft ranges (equal highest weights n, parity-adjusted cutoff k). It does not reach the quarter limit or include pair cuts. The frozen manuscript, method and readiness B remain unchanged.

Use the [previous dominance criterion](EXPLICIT-GROWING-TRIPLE-CUTOFF-2026-12-03.md) with ρ=1/8. At the reference p=(1,1,1,−1,−1,−1), x*=(-4,-4,5,1,1,1), y*=(-3,-3,6,0,0,0), write y=y*+e in H∩p⊥. At y*, C_p−3Q_p has value zero and transverse derivative 3y*: project the coordinate gradient 3(y*)² to each triple's zero-sum plane, getting 9y*, and subtract 6y*. The quadratic and cubic remainders have magnitudes at most 21ρ² and ρ³. Therefore with z(y)=−C_p(y)/(3Q_p(y)),
```
|z(y)+1| ≤ (3√54ρ+21ρ²+ρ³)/(3(54−2√54ρ−ρ²)) < 1/50.
```
Orthogonality gives ||x−x*||²≤ρ²+6/50², hence ||x−x*||<0.135. The own Q_p (independent of z) is ≥54−2(7.35)ρ−ρ². For every q≠p the other |Q_q| is ≤24+2(7.75)(0.135)+0.135², giving an other-to-own ratio <0.501 uniformly. The decimal bounds here are terminating rationals, and 7.35 and 7.75 bound the exact reference square roots from above.

For each q choose the six equivalent centers: place (−3,−3,6) in either of the two q triples, in any ordering, and zero on the other triple. Lift with the same formula; all are symmetry images of the reference patch, allowing sign reversal of q. Define M_q as the supremum of |g_q| over all six q transverse balls. At a reference lift x* the exact squared distances from its q projection to the nearest q centers, for the nine other nodes, are three of 64/3 and six of 100/3. To verify with integers, compute 6 proj_q x*=6x*−(x*·q)q, subtract six times each candidate center, minimize the squared length and divide by 36. Symmetry gives the same result for any p orbit center. The actual lifting variation <0.135 adds at most that much to the distance. Chebyshev extrapolation from the nearest ball therefore gives |g_q(proj_q x)|≤95^k M_q, since twice the maximum radius ratio is <2(√(100/3)+0.135)·8<95.

If a global relation existed, pick an own ball attaining the maximal M_p and divide its equation by Q_p^b. Then 1≤9(0.501)^b 95^k. As 9(0.501)^4<1 and 95(0.501)^7<1, there is no such relation at b≥7k+4, equivalently n≥15k+8. Enumeration and inequalities were independently reproduced. This is improved constants from the same classical real-dominance method, not a new priority or physical result.
