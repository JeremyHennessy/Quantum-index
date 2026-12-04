# Spatial and temporal bare Wilson profiles cannot cancel across the first magnetic splitting

December 4, 2026 UTC. Track A D1. Extend the [local spatial scalar test](2026-12-04-wilson-local-cubic-magnetic-bohr-obstruction.md) to the combined actual bare one-strip mark. At a finite anisotropic Wilson endpoint, the spatial and temporal pieces of its compressed commutator occupy different center-parity supports. Its small-frequency weight can vanish to leading order **only when both profiles are spatially constant**. This is not the complete native stencil result or a physical refinement estimate.

## Combined strip and exact limiting compressed source

Use the same fixed even spatial torus of side ≥6, fixed sufficiently small temporal coupling b>0, real gauge-invariant Hilbert space, and exact kinetic eigenspace P at λ=r^12. Retain its complete multiplicity as before. For each spatial elementary face p put W_p=Re U_p, F=Σ_p W_p, F_f=Σ_p f_p W_p for real profile f. Let K_c' be the derivative of the actual normalized temporal kinetic transfer when the link convolution coupling on e varies with real rate c_e. For homogeneous spatial strength s>0 let M_s=e^(sF/2), T_s=M_s K M_s and mark the strip by
```
B_s=M_s K_c' M_s + (F_f T_s+T_s F_f)/2.
```
It is exactly the derivative of the Wilson step with these simultaneous variations. Differentiating unnormalized temporal factors would add a scalar multiple of T_s, which changes no distinct-energy transition. This is the standard Wilson sandwich, cf. [Lüscher](https://doi.org/10.1007/BF01614090).

The derivative K_c' commutes with the gauge projection and is scalar on each list of individual link types. Since the band P uses exactly twelve fundamental links, compression divided by λ gives
```
Q= Q_f + ζ D_c,  Q_f=P F_f P,   D_c|u⟩=(Σ_(e occupied in u)c_e)|u⟩,   ζ=r'(b)/r(b)>0.
G=PFP.
```
Positivity of ζ follows from the strict variance of the real quaternion coordinate in the positive kinetic law: r(b) is its normalized mean. Under the exact finite cluster transport, B_s/λ tends to Q and the first slopes of T_s/λ are those of G.

## Two-flip spatial entry and one-flip temporal entry

The grading by link-center signs is exact on P. Each W_p changes the signs on exactly its four edges. The matrix entries of [D_c,G] only have one-face sign change. The entries of [Q_f,G] have sign change given by the symmetric difference of two face boundaries (including zero). A one-face boundary cannot be the sum of two such boundaries: otherwise a nonempty mod-2 closed chain of one or three faces would exist. Each face in a nonzero chain needs four distinct neighbors just to cover its four edges on this nonaliasing torus. The same reasoning for ≤4 faces is used in the prior spatial test.

**Spatial rigidity.** For perpendicular edge-sharing p,q use the three-loop construction from the prior test, related to this p,q by a signed lattice symmetry and translation. The matrix entry of [Q,G] between its two terminal loops is (f_q−f_p)/16. There is no temporal contribution in that two-flip entry. Perpendicular face adjacency is connected. Via dual cubic edges it is the graph of incident perpendicular dual links; an adjacent collinear pair can be joined by going through another direction at the common vertex. The underlying edge incidence is connected. Hence [Q,G]=0 forces f constant.

**Temporal rigidity.** On any plaquette denote its four cyclic-presentation links by A,B,C,D and also write A,B,C,D for their weights in c. The two adjacent-edge path swaps across the two diagonals both act between unit simple twelve-link characters in P (use the prior loop and its reflection). They have unique compressed one-face coefficient 1/4. In each corresponding entry of [Q,G] the magnetic part vanishes by the one-face parity condition. Dividing by ±ζ/4, the temporal differences are A+B−C−D and A+D−B−C.

There is also an opposite-edge swap. Take p in the XY plane. Start with the product of characters of disjoint 1×2 XZ rectangle loops at y=0 and y=1, their bottom x-edges being the two parallel x-edges of p; the original support contains twelve distinct edges. In the kinetic band, multiplication by W_p must turn both initially occupied x-edges into trivial types while adding the two y-edges. This produces a single twelve-edge simple loop with unit character norm. The projected coefficient is exactly 1/8: write the original loop characters as χ(U R)χ(V S), and the plaquette as χ(U Y V^(-1) Z)/2. Integrating U,V with the ordinary SU(2) trace contraction gives χ(S Z R^(-1) Y)/8, the new loop character. Center parity singles out p in the total magnetic sum. Thus the third temporal difference A+C−B−D is detected with coefficient ±ζ/8 and again no magnetic contribution. The three equalities force all four c_e equal on every face. The graph of lattice edges linked by a common face is connected: perpendicular incident edges share a face and collinear continuations can be bridged using a perpendicular edge. Thus all c_e are equal.

More quantitatively the operator norm of [Q,G] is at least each of
```
(1/16) max_(perpendicular incident p,q)|f_q−f_p| ,
(ζ/8) max_(e,e' on some common face)|c_e−c_e'|.
```
For the second, each of the six differences between the four link weights is a signed half-sum of two of the three displayed temporal differences. These tests are independent of the simultaneous values of the other profile. Conversely constant profiles give Q=fG+12ζcP and commute with G exactly.

## Positive small-frequency consequence and limitation

For either profile nonconstant, one of these exact entries is nonzero. On the fixed regulator this forces a nonzero block of Q between two distinct G-eigenvalues. The prior isolated-cluster argument gives for small s>0 a nonzero order-one (in s) original-period positive Bohr weight on a block with frequency proportional to s/a, with the sign of the frequency chosen by exchanging the two indices of this self-adjoint mark. It is the full compact anisotropic transfer with every spatial plaquette active at that s. Readiness is only at a fixed page; no uniform lower over volume, b or period follows. Even the constant-profile case only gives **absence of this first-order test**, not an interacting frequency bound.

This rules out an elementary electric-magnetic cancellation in the class of spatially local **linear bare-face marks** at this endpoint, including a nonconstant spatial-plus-temporal bare proxy with matching smooth curvature symbol. It does not identify the pinned Ψ with this proxy: the [fixed-section calibration](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) only controls smooth fields, not the true thermal difference in the physically normalized source. Nor does the test take the actual isotropic weak-coupling limit. The core stress-trace and mass-gap obligations remain open. Pivot from endpoint cancellations if they do not control the exact fixed stencil: aim at a source-weighted estimate of the high-pass section defect or the actual retained exterior means.

Independent internal referee checked the full compressed grade, coefficients, connectivity and the permitted gauge-invariant scope. [Exact fixture](verify-wilson-combined-bare-rigidity.mjs) verifies 494,909 incidence, quaternion contraction and profile inequalities. The compact-Haar calculation and same-period passage are analytic.
