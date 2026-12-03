# Cutoff-free symmetric transport of a bounded spatial mark to the Wilson midpoint

December 3, 2026. On the original full Wilson transfer step, moving a fixed-bandwidth spatial-slice multiplication mark from the symmetric average of its two endpoints to the genuine kinetic midpoint costs O(β⁻¹), including all electric labels. The antisymmetric endpoint difference is O(β⁻¹/²). These are actual normalized operator and original-period Schatten estimates. They do not identify the complete time-spanning, physically amplified native stress scalar with a bounded spatial mark.

## Wilson comparison and fixed Fourier shifts

Let T=R*R=MΠ C ΠM with the actual unnormalized tensor kinetic C, M the spatial half-action, full Gauss projector Π, and R=C^(1/2)ΠM. Take a bounded gauge-invariant polynomial F of link matrices on s declared transverse links on one slice, with fixed Peter–Weyl bandwidth q independent of the regulator. Multiplication by F commutes with M and Π. Keep its support separate from any already paid signed source windows. Marking the other slots as before, the differences to estimate on the true step are
```
D_s = (T F + F T)/2 − R* F R,
D_a = (T F − F T)/2.
```
There is no replacement T^(1/2) F T^(1/2) in this identity: the midpoint is the original **kinetic** factor.

On those s links increase the kinetic coupling by a fixed fraction δ∈(0,1/2], leaving all other factors unchanged, to obtain C_+, R_+, T_+. The [original high-electric midpoint comparison](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md#an-operator-priced-selected-electric-tail) gives for every selected edge
```
c_n(β)/c_n((1+δ)β) ≤ C_δ exp[−c_δ n(n+2)/(β+n+1)]
```
using **unnormalized** coefficients. It also gives the coordinate-kernel inequality 0≤T_+≤T pointwise, not PSD order. For a fixed shift |m−n|≤q, use the [Bessel recurrence](https://dlmf.nist.gov/10.29#E1) and I_(ν+1)/I_ν≤1:
```
I_ν/I_(ν+1) = I_(ν+2)/I_(ν+1) + 2(ν+1)/β ≤ 1+2(ν+1)/β .
```
Thus |log(c_m/c_n)|≤C_q log(1+C_q(n+1)/β) on an allowed shift, and corresponding selected tensor ratios multiply. Outside the selected links F is the identity in coordinate variables and has no Fourier shift.

## No representation cutoff is needed

Relative to C_+^(1/2) on both sides of each defect in the kinetic word, its scalar matrix multiplier at multi-labels n,m is, for the symmetric defect,
```
sqrt(c_m c_n / (c_m^+ c_n^+)) [cosh(½ log(c_m/c_n))−1],
```
and for the antisymmetric defect replace the square-bracket factor by sinh(½ log(c_m/c_n)). Here c denotes the selected tensor coefficient. With all fixed shifts, uniform bounds on these multipliers are respectively C/β and C/sqrt(β). To see this, put x=(1+max n_e)/β. The log difference is O(x) for x≤2 and at most C log(1+Cx) for all x. On max n_e≤β the coefficient ratio pays exp(−c(max n_e)^2/β); its product with x² or x is O(β⁻¹) or O(β⁻¹/²). Beyond β the ratio decays exponentially in max n_e and dominates the fixed power from cosh or sinh. Constants can depend on the fixed s,q,δ only.

To turn the scalar estimates into operator bounds, split F into the finitely many multi-shifts d=m−n. Within each shift the label domain blocks are mutually orthogonal and so are their range blocks. Multiplying by a bounded block scalar therefore costs at most its supremum times ||F||∞, with no factor for the number of admissible labels or the full lattice size. The sum over the finitely many shifts yields bounded operators B_s,B_a on the Haar Hilbert space with corresponding norms ≤C||F||∞/β and ≤C||F||∞/sqrt(β). The genuine defect factors **exactly** as D_s=R_+* B_s R_+ and D_a=R_+* B_a R_+, first on Fourier polynomials and then by bounded extension. The formal inverse of C_+ is not applied as an unbounded operator.

Operator norm and Schatten Hölder now give
```
||D_s|| / ||T|| ≤ C||F||∞/β ,
||D_s||_(S_N) / (Tr T^N)^(1/N) ≤ C||F||∞/β ,
```
with β^(-1/2) instead for D_a. For the period compare ||T_+||_(S_N)≤||T||_(S_N) on the even original period by their nonnegative coordinate kernels in the cyclic trace; for operator norm use |T_+ f|≤T|f|. Neither comparison asserts pointwise dominance of arbitrary signed operators. The one-step original S_N allocation permits placing the defect in a genuine blank factor of an already paid original signed word, with unchanged source budgets and denominator. It does not assert closeness of altered thermal measures or pay an unlimited number of changes; such changes cost at least the corresponding sum of errors in this estimate.

This is a uniform interacting transfer comparison for spatial marks and makes the symmetry gain explicit without discarding a high electric sector. The actual fixed scalar includes temporal links, and its coefficients and the physically normalized stress amplitude cannot be inserted into a bound proportional to ||F||∞ and then declared small. Indeed the earlier [time-spanning source tests](2026-12-02-actual-site-to-kinetic-midpoint-trace-transport.md) use fixed physical reflected anchors for the **complete** source, not spatial multiplication in its place. Neither result controls the surviving neutral source weight at long distance. The first trace moment remains open. Internal independent review checked the recurrence, shift norm, operator identity and original-period allocation. [10,359 numerical coefficient checks](verify-wilson-symmetric-mark-transport.mjs) are sanity checks, not a proof or a physical-data result.
