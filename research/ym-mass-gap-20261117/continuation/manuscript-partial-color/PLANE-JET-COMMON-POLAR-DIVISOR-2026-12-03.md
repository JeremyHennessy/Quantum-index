# Pole cancellation in plane jets at two Segre nodes

Additive Track B strategy audit. A naive transverse jet step would force each paired coefficient to gain divisibility from poles of the ratio of two node quadratics. This mechanism is false in the actual cubic quotient, not merely insufficient numerically.

In the classical Segre cubic X, the polar quadric Q_p of a node contains all six matching planes through that node: opposite signs pair on each plane and their squared terms cancel. The degree of its Cartier section on X is six, so its divisor is exactly the union of those six reduced planes. For p,q oriented to differ at two coordinates, common matchings pair opposite signs in both, giving two common planes (two ++ locations pair the two −− locations, and the remaining +- pair −+). For the underlying classical geometry see [Dolgachev, Prop. 2.2 and Eq. (2.1)](https://arxiv.org/pdf/1501.06432#page=3); the divisor conclusion also follows directly from degrees and the coordinate description.

On the matching plane that pairs p and q in the [signed coefficient tests](COMMON-QUADRATIC-NODE-PRESENTATION-2026-12-03.md), write x in pairs v_i±u_i with Σv_i=0. Take the first pair ++, second −− and third with opposite orientations in p,q. The cubic relation is Σu_i² v_i+v_1v_2v_3=0. Put q₀=u₁²−u₂²+v₁²−v₂² and B=u₂²−u₃²−v₁². Then Q_±=2(q₀±2u₃v₃), while the exact cubic identity gives q₀ v₁=B v₃. On B≠0 this yields
```
Q_±=2 q₀(1±2u₃ v₁/B).
```
Thus the two quadratics share their apparent near-plane divisor factor q₀. Their ratio is a regular unit near the generic shared divisor in the matching plane. Differentiating paired cancellation cannot force divisibility of the original coefficient there via an apparent pole. In particular a generic single-plane pole argument will not prove growing quarter independence. The next available strategy would have to use compatibility between jets near *different* planes or the loci where all three ratios meet, not more orders of the same pole argument. The computation was independently checked. No new global rank, theorem priority, or readiness upgrade is asserted.
