# Signed normalized covariance across two quiet gaps of a Wilson cylinder

December 10 UTC · Track A C/D1 · base fc8e234215caa1e32315feb6cdece6300124e2fd. Quantitative control of the complete connected covariance, including the retained exterior means, for two arbitrarily interacting Wilson slabs separated on both arcs by explicit magnetically quiet buffers. This extends the [one-square open buffered pulse calculation](2026-12-07-native-wilson-buffered-magnetic-pulses.md) in a different direction: arbitrary transverse spin-network geometry, arbitrary strong magnetic action inside either slab, a genuine periodic denominator, and arbitrary signed complete sources. It does **not** pay a magnetically active buffer of the intact isotropic law.

## 1. Actual action, kernels and observables

Choose any finite transverse cubic slice graph with nonaliasing plaquettes; let L be its number of links, and let g be its shortest cycle length (if it is a forest there is no nonconstant invariant mode). Choose a coordinate as propagation axis; in the isotropic interior it may be a spatial coordinate. Use the [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349), with probability Haar link integrals and all temporal plaquette factors at beta. Put two arbitrary finite slabs into a periodic cylinder. Keep their complete internal Wilson actions and any boundary spatial factors within their kernels B,C; all tangential magnetic plaquette prices on the two remaining bridges, of lengths u,v whole steps, must be zero. At the shared slices assign any slab boundary multipliers to that slab, not to a kinetic bridge. Write the second slab in reverse order for its kernel notation (the actual segment then corresponds to C*). This is just the exact path-integral orientation, not a positivity assumption on individual representation entries.

Use gauge-invariant kernels on the transverse slice, with independent gauge averaging at the two ends, and original Haar. B,C are positive **position kernels** and have b=<1,B1>, c=<1,C1> positive. They are Hilbert–Schmidt for compact finite regulators and nonzero whole slab lengths. Let D,E be the genuine kernels containing the complete real signed marks in the respective slabs. Take positive clearance for their supports, so any full native scalar stencil and multiplication by its actual running normalization may be inserted unchanged, with no boundedness requirement uniform in the regulator. The finite compact cylinder makes the marked kernels Hilbert–Schmidt. No raw L² bound, gauge-variant marker, or approximation by a plaquette is imposed.

Let K be the unit-normalized quiet kinetic step on the invariant space. In position it is the average over relative site gauges of the product of normalized central Wilson convolutions at one step. In particular K preserves the constant vector 1. The products for different links commute with the gauge average. On a spin-network pattern the multiplier is the product over links of k_j=I_(j+1)(beta)/I_1(beta), with k_0=1 and k_j≤k_1^j by the usual Bessel ratio bound (see the [exact bare-interface inputs](2026-12-10-wilson-bare-interface-screen.md)). This is the actual transfer on these kinetic slabs, not an identification of link-update rates with physical energies in an interacting slab.

Writing q=k_1^g, ||K on 1-perp||=q. Indeed, in any nonzero gauge-invariant pattern the nontrivial-edge subgraph has no degree-one vertex: the lone nontrivial carrier at that vertex has no invariant. It contains a cycle of length at least g, paying at least g fundamental powers. The fundamental character along a shortest cycle attains q, by the invariant tensor at each of its vertices; see [Baez's graph Hilbert-space construction](https://arxiv.org/pdf/gr-qc/9411007#page=4). On a forest use q=0. A conservative pointwise bound valid also before Gauss sharpening is
```
delta_m = [1 + sum_(j>=1) (j+1)^2 k_1^(mj)]^L - 1;
|K^m(x,y)-1| <= delta_m.
```
The one-link character has magnitude at most j+1; expand the product and then average the pure kinetic kernel over the full endpoint gauge group. The series including j=0 is (1+t)/(1-t)^3 for t=k_1^m. The gauge average cannot increase this uniform difference from 1.

## 2. Two shorter reflected anchors bound the actual signed connected signal

Define X_A=K^(u/2) A K^(v/2) as an operator allocation in Hilbert–Schmidt space, including for odd u,v (fractional powers are not fractional Wilson slices). Write the real Hilbert–Schmidt inner product as <,>. The exact periodic partition is Z=<X_B,X_C> is positive. The two first moments have numerators <X_D,X_C>, <X_B,X_E>; the mixed one is <X_D,X_E>. For example <X_D,X_E>=Tr(K^u D K^v E*) by cyclicity, with u and v on the same arcs throughout. Thus the literal connected covariance numerator is
```
Z^2 Cov(F,G) = <X_D wedge X_B, X_E wedge X_C>.
```
This is the full connected pairing, not a conditional covariance alone. Algebraically it is the Gram determinant; it vanishes when either mark is changed by a constant times its unmarked kernel.

Fix an integer w≥1 with w≤min(u,v), and define Y_A=K^(w/2) A K^(w/2). Define C_B(w) to be the actual connected source covariance in the periodic B-plus-reflection-of-B experiment with length-w quiet arcs, and similarly C_C(w). The same determinant identity gives
```
||Y_D wedge Y_B||^2 = ||Y_B||_2^4 C_B(w);
||Y_E wedge Y_C||^2 = ||Y_C||_2^4 C_C(w).
```
Both anchors are nonnegative and use fixed separated copies of the complete signed marks. They do not measure a coincident ultraviolet norm. They are genuine shorter-bridge comparison cylinders; the original mixed covariance and its denominator are still evaluated at its original period. No ordering of continuum and volume limits is changed by identifying these explicitly separate finite-regulator tests.

The operator A->K^((u-w)/2) A K^((v-w)/2) fixes precisely the common constant matrix as its only possibly undamped mode when both increments are positive, and contracts its orthogonal complement by at most q^((min(u,v)-w)/2). In a transfer eigenbasis its entry multipliers are the products of the two powers. If an increment is zero the bound is the trivial one; the criterion of at most one unit multiplier is used only for positive increments. The operator on two-fold wedges has norm at most the same number, since distinct entry eigendirections cannot both be the unique constant. Cauchy–Schwarz, once in this wedge Hilbert space, now yields the exact regulated upper
```
|Cov(F,G)| <= q^(min(u,v)-w) *
  [ ||Y_B||_2² ||Y_C||_2² / Z² ] * sqrt(C_B(w) C_C(w)).
```
No sign cancellations within either observable or across ambient exterior means were dropped. The large absolute coefficients of a normalized stress polynomial remain inside its signed anchors. For a forest and a positive increment the expression is zero; at zero increment use contraction one.

For delta_u,delta_v<1, the positive position kernels give
```
Z >= (1-delta_u)(1-delta_v) b c,
||Y_B||_2² <= (1+delta_w)^2 b²,
||Y_C||_2² <= (1+delta_w)^2 c².
```
Expand each actual cyclic integral and bound just its two quiet kernels before integrating B and C. Therefore the bracket is no larger than
```
(1+delta_w)^4 / [(1-delta_u)^2 (1-delta_v)^2].
```
This removes all extensive inner slab partition factors and needs no control of the global heat traces on either side. If any anchor vanishes, the same wedge argument gives zero exactly, regardless of raw source size.

## 3. Physical range, sharp control, and the missing interacting payment

At logarithmic running beta and polynomial L in 1/a, fix compatible physical bridge widths, with wa≥W_0>0 and (min(u,v)-w)a≥Delta>0. The [standard fixed-order Bessel asymptotic](https://dlmf.nist.gov/10.40.E1) gives k_1=1-3/(2 beta)+O(beta^-2). Thus each delta_m here tends to zero faster than any mesh power. The relative attenuation between the **actual signed** physical anchors is at most (1+o(1)) exp(-c g Delta/(a beta)), independently of the strengths and volumes of both internally interacting slabs. This implies an absolute vanishing statement if the separately specified shorter-bridge anchors are uniformly bounded, or grow slowly enough; we have not proved that for the literal stress in this altered action. It does not need a finite coincident norm, a small absolute error multiplied by a divergent normalization, or pointwise small nonflat slab fields.

The slower-arc power is real. On an ordinary transverse SU(2) loop, take a kinetic block of 2t steps marked by the fundamental holonomy character at its center, D=K^t M_chi1 K^t, B=K^(2t). The character reverses under the center operation and the actual mean vanishes. In the class character basis D_01=D_10=q^t, and the original normalized reflected trace includes both positive terms q^(2t)(q^u+q^v)/Tr K^(u+v+4t). That denominator tends to one when the period grows. Thus transferring only one of the two arcs to a long buffer is insufficient; the path along the other arc remains. When both grow together the leading exponent of the shorter arc cannot be improved generically. The proof does not rely on this simple loop having the same source or phase as the native trace.

**Limit.** The constant rank-one direction and explicit nonconstant q above are properties of actual *magnetically quiet* slabs. A single genuine spatial plaquette multiplier M_s=exp(s Re U_p), s>0, already has <1,M_s chi_1> >0 on its loop, by the monotonic positive Haar tilt. One cannot commute the constant projection through interacting gaps and reuse q; replacing it with the unknown full-transfer gap would be circular. The logarithmically soft and massless Maxwell controls are not contradicted: no certificate for their full neutral spin-zero sector is assumed, and even a projected scalar bound would not cover hidden states. Coherent and exceptional fields in the interior slabs were never clipped, while arbitrary typical magnetic fields **in the gaps** remain unpriced. Original source overlap, full physical C/D1, the first inverse-5/2 trace moment, and the common gap remain open. The decisive next question is which explicit signed physical constraint, not a raw coupling or unsigned cluster bound, can replace the kinetic wedge contraction on a magnetically active gap.

[Exact finite-matrix audit](verify-wilson-quiet-gap-connected-wedge.mjs): independently constructed position-basis traces versus weighted exterior minors, 128 nonidentical signed slab pairs, signed shifts, pointwise normalization, and 144 one-arc sharpness cases (13,456 assertions total). This is internal algebra verification with a finite comparator, not a referee release or numerical integration of the full Wilson theory.
