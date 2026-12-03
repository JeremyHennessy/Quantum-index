# A finite spatial center defect supports a localized unstable flow mode

30 November 2026. The [static probability comparison](SPATIAL-FLOW-WHOLE-SLICE-VS-LOCAL-INSTABILITY-20261130.md) distinguishes an improbable whole rough slice from a finite local seed with initially negative curvature. Here the local seed is made stationary, and exhibits arbitrarily long linearized amplification at an exact configuration. This remains a deterministic result at a measure-zero background.

Use a spatial torus L≥8, the full-trace spatial action and the unit-quaternion metric. At a center configuration with only one spatial edge e_0 equal to −I and all other links I, exactly its four incident spatial plaquettes are −I. Every center-valued field is stationary for this action. For one tangent color, let D be oriented spatial plaquette incidence and P the orthogonal coordinate projection on the four negative faces. The Hessian is
```
H = 2D*D − 4D*P D = H_0 − W.
```
This follows by expanding each plaquette about its exact central product: its Hessian has the flat sign for +I and the opposite sign for −I. The three tangent colors are copies of the same Hessian. The unit vector of the edge e_0 has Rayleigh quotient −8, so the bottom eigenvalue λ is at most −8 on every finite torus. For the actual spatial gradient flow at this stationary configuration, a unit eigenvector v with Hv=λv grows in the linearized equation as exp(−λs)v, without any time bound. This is stronger than a negative derivative at time zero. It does not mean a finite perturbation stays small or grows linearly for all time.

## Uniform exponential localization
Let S be the union of the edges of the four negative faces, and use the edge graph where different edges are adjacent if they share a spatial plaquette. Then Wv is supported on S. Each edge of a spatial slice lies in four faces, so ||D||²≤16 by the four-edge Cauchy bound. Hence 0≤H_0≤32I and ||W||≤64. Write the eigenvalue equation as
```
v=(H_0+|λ|I)^−1 Wv
 = (32+|λ|)^−1 Σ_(n≥0) [(32I−H_0)/(32+|λ|)]^n Wv.
```
The bracket has norm ≤32/(32+|λ|)≤4/5 and propagation at most one edge-graph step. The portion of the series on dist(edge,S)≥d starts at n=d. Therefore
```
||1_(dist≥d) v||₂ ≤ (||Wv||₂/|λ|)(4/5)^d ≤ 8(4/5)^d,
```
uniformly in volume. There is thus a genuine local stationary mechanism, not merely an extended checkerboard mode. It is detected by the gauge-invariant spatial action itself: its second derivative along v at this stationary point is λ, and along the flowed perturbation it is λ exp(2|λ|s), since the first derivative of total energy vanishes. The negative Hessian guarantees the mode is not a pure gauge tangent.

Non-certified sparse-matrix replay, starting the shifted power iteration at the defect edge, found eigenvalues −13.21858119 and −13.21858011 on L=8 and 12, respectively, with ℓ² residuals <4×10^−13. The analytic proof only requires the bound λ≤−8 and does not infer a limiting eigenvalue from the replay.

**Remaining gap:** the probability bound for a fixed initial local cap event does not quantify trajectories close enough to this stationary field for s=τ/a². Nor does the local unstable mode by itself determine the response of the specific source used for the gap test. Negative-curvature *persistence* and its weighted influence are now the right questions. No interacting reflected norm or mass gap follows.
