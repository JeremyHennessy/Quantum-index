# The native spatial action derivative has a sharp deep-tube response

December 7 UTC · Track A C/D1. The [previous reversal](2026-12-07-compact-wilson-connected-price-reversal.md) used the ratio for deleting an end plaquette. Replacing that ratio by the **actual infinitesimal Wilson spatial action derivative** changes what can be proved: in the same compact SU(2) tube, sufficiently deep temporal propagation has strictly positive single-price response and a sharp, uniform, already-centered first-channel scale. This is not an isotropic continuum or stress-trace identification.

## Precise scope and exact positive expansion

Take an open tube with one spatial square per slice, spatial plaquette prices t,u≥2 at the two marked ends, zero interior spatial prices, and arbitrary positive temporal-plaquette prices b_e≥2 independently on every link-step. End sources are the spatial Wilson deficit 1−x, with x=Tr(U)/2; replacing by x at both ends leaves the connected covariance unchanged. No auxiliary energy is identified with physical energy. In the Gauss-invariant class-function space, the end weights exp(tx), exp(ux) have real character coefficients A_n(v)=2(n+1)I_(n+1)(v)/v, by the Haar integral and [Bessel recurrence](https://dlmf.nist.gov/10.29). The product of normalized temporal convolutions is diagonal with q_n=∏_e λ_n(b_e), λ_n(b)=I_(n+1)(b)/I_1(b). In particular q_0=1 and write q=q_1. Overall factors from normalizing the kinetic links cancel.

Set r_n(v)=A_n(v)/A_0(v)=(n+1)λ_n(v), d_n(v)=∂_v log r_n(v), w_n=r_n(t)r_n(u)q_n, and Z=Σw_n. The actual normalized connected response is the mixed derivative of the log of the full partition function; prefactors A_0(t)A_0(u) have zero mixed derivative. Equivalently,
```
C(t,u) = Cov_(w/Z)(d_n(t),d_n(u))
       = N/Z²,
N      = Σ_(i<j) w_i w_j [d_j(t)−d_i(t)] [d_j(u)−d_i(u)].
```
All terms are nonnegative. This is a property of the *two actual endpoint derivative insertions*, not of arbitrary fixed marks. On finite price intervals, all needed derivatives are justified by the factorial tails of the positive Bessel series (or directly by boundedness of the finite original action before decomposing).

## Uniform sharp leading term and sign of one temporal perturbation

For ν≥1 write g_ν(v)=v I'_ν(v)/I_ν(v), so v g'_ν=v²+ν²−g_ν². If ν'>ν the difference is strictly positive by the positive forcing ν'²−ν² and its positive near-zero initial value. Thus d_n(v)=(g_(n+1)−g_1)/v increases strictly in n, and d_0=0. Put f_n=v d_n. The ODE for f_n has forcing n(n+2) and damping g_(n+1)+g_1. Comparing f_n/[n(n+2)] with f_1/3 by the initial limits 1/(n+2)≤1/3 and the larger damping gives the exact bound
```
d_1(v) ≤ d_n(v) ≤ [n(n+2)/3] d_1(v)   (n≥1).
```
For the other required inequality use R_ν=I_(ν+1)/I_ν: the same recurrence gives R'_ν=1−R_ν²−(2ν+1)R_ν/v. At small v, R_ν~v/[2(ν+1)]; it is below one and strictly decreases in ν by the crossing inequality for these scalar ODEs. Consequently λ_n≤λ_1^n, r_n≤n+1 and q_n≤q^n.

For q≤1/16, the first term (0,1) dominates with a uniform relative error:
```
C(t,u) = 4 λ_1(t)λ_1(u) d_1(t)d_1(u) q [1+O(q)].
```
Indeed Z=1+O(q), and terms with j≥2 are bounded by d_1(t)d_1(u) times a fixed convergent power series starting at q², using w_i≤(i+1)²q^i and the charge ratio above. The coefficient of the leading term is bounded below relative to d_1(t)d_1(u) because λ_1(v)≥λ_1(2)>0. The earlier Riccati upper barrier gives d_1≤9/v². For a lower barrier use g_2+g_1≤2v+3 from R_ν<1 and choose 0<k≤1/2 with k/2≤f_1(2). The function k/v is a subsolution for f_1 on v≥2: v(k/v)'=−k/v≤3−(2v+3)k/v. Hence d_1(v) is comparable to v⁻² throughout this range. The deficit covariance therefore has scale q/(t²u²), or q/(tu) if the marks themselves are multiplied by the fixed end prices t,u. This is a relative result for the exact compact law, not just an upper bound on the uncentered mark.

Vary just one temporal price b, all other temporal prices and both end marks fixed. Write h_n=∂_b log q_n=d_n(b), with h_0=0. Each positive pair in N picks up h_i+h_j≥h_1, so N'/N≥h_1. On the other hand Z'/Z≤h_1 Σ_(n≥1)(n+1)² n(n+2) q^n/3 = 4 h_1 q(1+q)/(1−q)^5. Therefore
```
∂_b log C ≥ h_1 [1 − 8 q(1+q)/(1−q)^5] > 0  for q≤1/16.
```
The strictly positive bound follows by substitution at 1/16 and monotonicity of the rational scalar function. This controls the sign of the exact connected third insertion from differentiating a literal temporal plaquette, including the changing normalization and changing means. No derivative sign is asserted in the short tube. For b≥2 fixed-order Bessel asymptotics give −log λ_1(b) comparable to 1/b, so q is exponentially small in Σ_e 1/b_e, uniformly over nonuniform temporal prices. This is an electric-channel attenuation in a tube without interior magnetic mixing, not a four-dimensional physical mass estimate.

## Boundary of the result

The proof rests on the common diagonal representation and monotone ratios for the specific spatial end derivatives. It does not apply when genuine interior magnetic factors mix those labels, or to the complete signed normalized stress trace. The deep-tube estimate can coexist with Maxwell and gapless continuum controls: low modes, exterior means, volume, and physical refinement are not paid. In particular it does not undo the prior reversal for a finite end-weight deletion, nor show that all native spatial endpoint derivatives are monotone at short effective depth. Next use a true interior plaquette insertion and ask whether a source-relative control persists without commuting it through the tube.

[Reproduction fixture](verify-native-wilson-action-deep-tube.mjs): 15,101 exact polynomial/derivative checks, 1,578 numerical checks of character inequalities and relative asymptotics, including a separate finite difference of the normalized connected response. The differential comparisons and positive sum are the proof; no numerical extrapolation is used.
