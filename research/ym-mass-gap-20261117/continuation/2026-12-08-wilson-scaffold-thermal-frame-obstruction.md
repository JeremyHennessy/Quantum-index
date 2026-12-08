# Thermal transverse curvature blocks pointwise two-axis frame alignment

December 8 UTC · C/D1. The [covariant scaffold](2026-12-08-wilson-covariant-scaffold-capacity.md) preserves the reference quartic law by pinning the deformation on one plane. It does not imply that the frame can be transported consistently on the actual rough exterior. Here the unsigned alignment criterion fails for **every** orthonormal frame, even one chosen after inspecting the full configuration, under the original isotropic compact SU(2) law.

## Deterministic constraint

Use now any ordered pair of orthogonal unit adjoint vectors u_x,v_x at each site. For an oriented transverse edge xy set D_xy=|u_x−Ad(U_xy)u_y|²+|v_x−Ad(U_xy)v_y|², invariant under simultaneous site gauge change. Around a 34 plaquette p, telescope both vectors in the common base fiber using isometries and apply Cauchy–Schwarz to four terms:
```
4 Σ_(e in p) D_e ≥ |u_x−Ad(W_p)u_x|²+|v_x−Ad(W_p)v_x|²
               ≥ 4 [1−(Re W_p)²].
```
For the last inequality, a quaternion q implements rotation of angle 2 arccos(Re q). For axis n and unit u the squared rotation displacement is 4[1−(Re q)²](1−(u·n)²). Bessel's inequality for the two orthonormal vectors gives the bound, including the central case. On these transverse plaquettes the previous coherent reference connection is exactly the identity, so its deterministic transport compensation cannot remove this necessary discrepancy. The argument does not depend on the anchor condition number or the paths chosen.

## Actual compact Wilson probability, not reference-field closeness

Fix a rectangular region at positive physical distance from the pin, with each dimension containing a fixed positive fraction of the corresponding torus. From every fourth site along each direction, omitting the boundary layer, select a 34 plaquette and its forward direction-3 link. There are M≥cN⁴ choices for large N. The plaquettes have disjoint edges and no elementary plaquette of the full Wilson action contains two selected links. Condition on all other links. The selected links are independent and each conditional Haar density is proportional to exp(h·q) on S³, with |h|≤6β for action Σ_p(1−Re W_p), since one link occurs in six plaquettes and each staple is a unit quaternion. The Haar density supremum is at most C(1+|h|)^(3/2): integrate about the maximizer on a geodesic ball of radius (1+|h|)^(-1/2), where the exponent drops by at most a constant and Haar volume is bounded below by a constant times radius cubed. Multiplication by the fixed three-link path preserves Haar, so the same supremum bounds the conditional plaquette law. The set 1−(Re W_p)²<ε²/β, β≥1, lies in two caps of Haar volume at most C ε³ β^(-3/2); uniformly over the exposed exterior each selected plaquette has probability at least 1/2 of violating that inequality for ε sufficiently small.

Conditional independence gives P(number of violations < M/4 | complement)≤(2^(1/4)·3/4)^M by the moment of 2 to the negative count. The same bound holds unconditionally. All chosen plaquettes are exterior 34 plaquettes for the actual scaffold partition, so the resulting discrepancy event is also an event of the marginal scaffold law (no claim after arbitrary further conditioning on the entire scaffold, where the event is already fixed). Since the selected plaquettes are edge-disjoint, the deterministic inequality on this **one event simultaneously for every frame** yields
```
Σ_(transverse edges in region) D_e ≥ c N⁴/β
```
with probability at least 1−exp(−c′N⁴). The same lower bound up to a constant holds with any deterministic edge weight bounded below there. In physical Dirichlet scaling the two-frame cost N⁻² ΣD_e is therefore at least cN²/β, which grows at logarithmic coupling. A gauge choice, shorter paths, or globally optimizing the frame cannot make that unsigned comparison to the reference flat transport small.

## Limits and pivot

The cost describes simultaneous two-axis alignment, not a lower bound on the Hessian along any specific one-axis shift, on the signed trace covariance, or on the physical spectral measure. In particular the actual action derivatives include cancellations, and an arbitrary source weight might concentrate on the exceptional low-cost event. An abelian/massless thermal comparator can also have large unsigned transport discrepancies, so this is not evidence of mass generation. Finite-volume gauge context: [van Baal](https://arxiv.org/abs/hep-ph/0008206). This rules out a second frame-closeness strategy, after raw-axis stiffness; pivot from bare frame transport to a centered, gauge-invariant comparison of the actual action/source derivatives, or keep the reference calculation only as a falsification benchmark.

Verification: deterministic SO(3) transport proof and exact conditional-factorization probability argument. A separate seeded quaternion fixture checks 12,000 four-edge transports and 36,384 selected-edge sites for packing. The fixture is neither a Wilson sample nor proof of the probability bound.
