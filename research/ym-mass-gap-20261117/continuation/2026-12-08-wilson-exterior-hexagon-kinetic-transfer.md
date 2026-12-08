# The Wilson cubic's exterior hexagon is an exact physical transfer channel

December 8 UTC · C/D1. The [joint compact corner elimination](2026-12-08-compact-wilson-cubic-exterior-hexagon.md) identified an exterior hexagon but did not say whether it propagates. Change mechanism from local averaging to the physical transfer. At a fixed spatial regulator, the **literal spatial ordered cubic** has an exact nonzero vacuum transfer of the exterior six-link fundamental loop. Under full homogeneous spatial Wilson activation it cannot reach the lowest four-link band at first order. The result is an anisotropic kinetic-endpoint benchmark, not a physical weak-coupling calculation.

## An exact Haar projection and its positive weight

Use a nonaliasing spatial cubic torus, side at least six, and take all three corner directions spatial. Choose the same active links W₁,W₂,W₃ rooted at the common vertex and put x=b_31,y=b_12,z=b_23 for the exterior two-edge paths. This section uses x,y,z as quaternions, not site labels. Set A=W₃ x W₁^{-1}, B=W₁ y W₂^{-1}, D=W₂ z W₃^{-1}, C=B D^{-1}B^{-1}. From `Re(A[C^{-1},B])=−2 det(Im A,Im B,Im C)`, the real spatial observable O is exactly the difference of two unnormalized half traces:
```
O = Re(AC^{-1}B)−Re(ABC^{-1})
  = Re(xyz)−Re(W₃ x y W₂^{-1} W₁ y z W₃^{-1}W₂ y^{-1}W₁^{-1}).
```
This identity is exact, not the quartic approximation to the original compact commutator. The latter has O as its indicated cubic term; the present analysis does not silently include the higher-order difference.

With exterior fixed at the kinetic endpoint, integrate the three active links over independent probability Haar. Integration in W₁ conjugates the middle factor to its half trace, leaving the product Re(W₃xyW₂^{-1}) Re(zW₃^{-1}W₂). Write R=W₃^{-1}W₂, an independent-word Haar variable: the average is E[Re(xyR^{-1}) Re(zR)]=Re(xyz)/4, by uniform quaternion second moments. Thus
```
E_Haar[O | exterior] = (3/4) Re H_ext,    H_ext=xyz.
```
The six outside edges form a simple polygon; its unit-norm gauge-invariant fundamental character is χ_ext=2 Re H_ext, and E O=0 by link center parity. The orthogonal coefficient of χ_ext is 3/8. Also A,B,D are independent Haar conditional on W₁,W₂,W₃ under the full spatial product Haar, since x,y,z are disjoint two-edge products. Hence A,B,C are themselves independent Haar. The determinant-square contraction gives ||O||²=4·6/4³=3/8. The squared norm outside χ_ext is therefore exactly 15/64.

## Propagation across arbitrary blank lengths at the kinetic endpoint

Use the actual [physical Wilson transfer](https://bib-pubdb1.desy.de/record/396349) with fixed positive temporal coupling b, spatial coupling zero, and single-link normalized eigenvalues k_n=I_(n+1)(b)/I_1(b) for highest weights n; write r=k₁. For sufficiently small b the eigenvalue r^l (l=4 or 6) is isolated and its entire kinetic grade consists of l fundamental links and all other links trivial. The proof is the small-b factorial comparison used in the [compact magnetic Bohr benchmark](2026-12-04-wilson-local-cubic-magnetic-bohr-obstruction.md): finite lower types have a different power or strictly lower leading coefficient at the same total grade, and the factorial tail handles higher total grade. In particular odd n≥1 have k_n≤r in this regime. The real vacuum Ω₀ is the constant unit function with eigenvalue one.

The two loop words above have **exactly the same** raw link center parity: precisely the six external links flip O when their individual signs are changed. It is independent of every raw link outside the nine named links. At grade 6 every exterior edge must be fundamental and nothing else is occupied. Gauge invariance at the degree-two vertices makes this a single loop character, with no other intertwiner in that exact parity class. Therefore P₆ OΩ₀=(3/8)χ_ext for the complete spectral projection P₆, not just a selected loop subspace.

There is no further component with fewer than two nontrivial active edges. Indeed O is of degree at most two in each W_l by the exact words; each has even parity and therefore only n=0 or 2. At the central vertex an invariant of exactly one nontrivial incident adjoint does not exist. If all three are trivial, the exterior is just the simple polygon and its representations must match around the loop; the outer edges in x,z have degree one, forcing the entire polygon fundamental. Thus every remaining component has at least two adjoint edges and the same six odd outer edges, giving kinetic eigenvalue at most r⁶ k₂². For integer lag m≥0,
```
⟨Ω₀,O K_b^m O Ω₀⟩ = (9/64) r^(6m) + R_m,
0 <= R_m <= (15/64) (r⁶ k₂²)^m .
```
This is actual neutral color-singlet propagation between separated time slices at the kinetic endpoint, and its coefficient is nonzero. A distinguishable center parity for a different exterior polygon makes the corresponding undressed vacuum cross pairing exactly zero; it is not automatic in the spatially dressed theory. The open-color adjoint factors inside the formula and the color-neutral six-edge eigenvector are not interchangeable.

## First-order selection rule with all spatial plaquettes switched on

Now take T_s=exp(sF/2) K_b exp(sF/2) at fixed b, with F the sum of **all** elementary spatial half traces. Use sufficiently small s≥0 at this fixed regulator. The isolated vacuum Ω_s, normalized continuously, and the complete grade-4 and grade-6 cluster projections P₄(s),P₆(s) are analytic by the convergent resolvent expansion; no within-cluster simplicity is assumed. The grade-4 physical eigenvectors at s=0 are single elementary fundamental cycles: on this simple cubic lattice a nontrivial gauge-invariant network has no dangling edge, and a degree-four all-fundamental support carrying an invariant must be a four-cycle. 
   
One insertion of T'_0=(F K_b+K_b F)/2 toggles center parity by a single four-edge plaquette, since K_b and all its resolvents preserve every per-link center parity. No face contains three edges of the exterior hexagon. To see this, by signed coordinate permutation its vertices are e₁,e₁+e₂,e₂,e₂+e₃,e₃,e₃+e₁; any three consecutive edges use three coordinate directions and cannot be three boundary edges of a square. Thus toggling the six-edge parity by one face leaves at least six odd edges. The derivative of P₄(s)OΩ_s at s=0 is the sum of P₄'(0)OΩ₀ and P₄(0)OΩ'_0; in both cases the first-order expression has precisely the one-face parity change from the hexagon. For P₄'(0) this uses its resolvent formula and the fact that projecting before or after T'_0 is needed to enter the grade-4 block; the initial grade-4 component is zero. No such change can end in the grade-4 parity class. Hence
```
||P₄(s) O Ω_s||² = O(s⁴),       ||P₆(s) O Ω_s||² = 9/64+O(s).
```
The constants can depend on volume and b. Centering O in the true vacuum has no effect on these nonvacuum projections. The two-face parity calculation is different: toggling two of the three faces bounding the outer hexagon produces the third face's parity. No O(s⁶) weight suppression or nonzero second-order amplitude is inferred from geometry alone; that would require the actual signed resolvents. Slice O is not the full temporal/spatial stress trace. The statements are about vacuum matrix elements, and in particular do not bound excited near-degenerate Bohr pairs on the original thermal period.

## Interpretation and verification

The local formula links the particular Wilson cubic to concrete transfer modes, not just an exterior classical mean. It gives a positive contour for falsification: gauge neutrality alone does not kill the six-edge channel, but homogeneously turning on the interaction cannot mix that particular mark into the lightest kinetic shell at first order. This fixed anisotropic benchmark does not establish isotropic weak-coupling, physically amplified fixed-scale propagation, the missing scalar inverse moment, or a mass gap. The next transferable mathematical question is whether a source-specific kinetic-band selection or cancellation persists after the kinetic shell structure is lost in the physical scaling.

Verification: 24,320 compact quaternion Haar nodes (degree two in each eliminated link), 380 distinct conditional residues, exact squared norm and 375 enumerated face parity checks. The full transfer/first-order exclusions use analytical Haar, center parity and physical Riesz projections; separate math referee review pending.
