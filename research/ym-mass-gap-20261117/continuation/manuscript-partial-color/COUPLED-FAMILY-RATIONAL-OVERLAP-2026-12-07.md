# Exact cross-family prefactor overlap in a common quartet chart

December 7 UTC · Track B · additive internal derivation and referee check on the newly reconciled [shifted-family certificate](SHIFTED-COUPLED-FAMILY-SEPARATION-2026-12-07.md). The previous finite-slope direct-opening argument and manuscript freeze are preserved.

## Review of the separated-block certificate

**PASS** within its stated bounds. The [34], [45] and a,c changes leave the six degrees and pair reserves invariant by pairwise incidence. In each block the two shift-sensitive openings change by (+δ,−δ), so the reference opening lies inside the certified rectangle for the whole interval [−m,m]. The triangle-exclusion comparison uses 15m−2(8q+4+4s)>8m at m=20q, q≥10. Distinct δ separated by 2s+1 give disjoint fifth-coordinate intervals including both endpoints. The asymptotic 200 blocks and the 16200/131072000000 decrement follow using the existing exact filtration and bounded-gap actual-rank transfer. The certificate chooses independent leading directions, not arbitrary directness of the original residual subspaces. No inference from the large C++ fixture to general rank is required.

## Exact rational chart using the fourth free carrier

Use the same bracket convention [ij]=t_i−t_j. At the top t0 coefficient, divide by the fixed nonzero residual and edge factors at t=j=δ=0. Define three independent rational coordinates
```
X=[12]/[13],  Y=[12]/[15],  W=[34][15]/([45][13]).
```
Indeed at t1=0, t2=1, t3=1/X, t5=1/Y, changing t4 varies W by a nonconstant fractional linear rule for generic X,Y. Relative to the common top coefficient, a δ family with residual translations t,j has exactly the form
```
W^δ A^t B^j P_(δ,t,j)(X,Y),
A=[12][34][45]/([14][24][35]),
B=[23][45]/([24][35]).
```
The supported polynomial P is still from the two actual exponent triangles in this δ family; it is not an arbitrary rational coefficient. The ratios follow directly from the edge powers in the previous note. Bracket exchange gives
```
B=(1+C W)^(-1),   A=D W/[(1+W)(1+C W)],
C=(1−Y)/(1−X),    D=(X−Y)/(1−X).
```
For the first equality use [24][35]=[23][45]+[25][34]. For the second use [14]=[13]+[34], [45]=[35]−[34], and [15]=[13]+[35] to get [34]/[14]=W[35]/([15](1+W)); substitute this in A/B. All identities are in characteristic zero on the common rational chart.

## Consequences that do and do not lift

**Actual fixed-residual subspaces are independent for every integer shift**, not only the 2s+1-spaced subset. Fix t,j. After dividing by the common A^t B^j, any vanishing rational combination of top coefficients would be Σ_δ W^δ P_δ(X,Y)=0. Since W is transcendental over Q(X,Y), each Laurent coefficient is zero. Thus on the active delta interval [−m,m], the actual high-order subspaces for this single residual contribute exactly (2m+1) dim H_L independent vectors. Here dim H_L is the exact opposing-triangle count. This conclusion applies even when the leading opening intervals of adjacent shifts overlap. It does not claim the entire fixed-residual sum is independent *modulo* the direct-cut span, so it is not a second gain to add to the separated-block certificate.

**All translations have a small exact prefactor rank over the rational coefficient field.** Let δ vary through an integer interval of width d (d+1 shifts) with d≥2s. Over Q(X,Y), the span of W^δ A^t B^j, 0≤t,j≤s, has dimension exactly d+3s+1, not (d+1)(s+1)^2. After removing the first W power and clearing the common denominator (1+W)^s(1+CW)^(2s), its generators up to invertible scalars are
```
W^(δ+t)(1+W)^(s−t)(1+CW)^(2s−t−j),       0≤δ≤d.
```
They have degree at most d+3s. Choosing t=j=s gives every monomial of degrees s through d+s. Then t=0,j=s and δ=s−1 down to 0 supplies the lower degrees: the coefficient at degree δ is one, and all larger degrees are known by the descending construction. For the upper degrees choose t=0,j=s and δ=d−s+1 through d to reach degrees d+s+1 through d+2s with nonzero leading terms and no as-yet unpaid higher term. Finally t=0,δ=d and j=s−1 down to 0 gives the last s degrees. The upper triangular step uses C≠0 in the rational field. This proves exact saturation in that field. It shows why naive multiplication by the number of all residual translations cannot be justified by a prefactor argument alone.

The rational-field relation coefficients need **not** preserve the bounded support and Taylor order of P. Therefore the field count cannot upper-bound the desired characteristic-zero actual span by simply substituting unbounded rational multiples. The next decisive calculation is to impose the known ideal generators of the opposing triangles on the W-coefficient identities and determine which prefactor syzygies survive with those exact supports. This is a structural overlap problem, not refinement of the tiny rank decrement. It leaves the full rank, scientific originality, and readiness B open.

The companion script passed 2,966 modular identities and evaluation-rank checks; they independently corroborate the rational formulas and finite rank examples, not a replacement for the above characteristic-zero proof. No physical mass gap or state-energy conclusion.
