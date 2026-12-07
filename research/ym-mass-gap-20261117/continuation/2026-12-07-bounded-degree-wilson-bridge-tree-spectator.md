# A bounded-degree Wilson bridge tree transmits the spectator thermal bias

December 7 UTC · Track A C/D1 · base `70a4f7bcee3f1bdae2afb870c1191503b07fc689`.

The [shared-root strip example](2026-12-07-isotropic-rooted-strips-spectator-thermal-order.md) left open whether growing root valence was essential. It is not essential for this type of first-thermal-order failure. Attach a distinct four-edge Wilson square to each vertex of a path of free bridge edges. Degree is at most four; no spatial plaquette contains a bridge. Use identical isotropic β on every face and all temporal link plaquettes. This is a bounded-degree graph construction with filled square petals, not an isotropic four-dimensional hypercubic box.

## Exact bridge-tree identity at finite coupling and original period

Gauge-project the unprojected commuting transfer once around the original period N. Conditional on fixed temporal closing gauge transforms g_v at the path vertices, each rooted square contributes the actual twisted rooted-petal trace z_N(g_v) as in the [compact square bouquet](2026-12-06-isotropic-root-bouquet-original-period.md), and each bridge contributes its exact normalized twisted kinetic trace:
```
K_{β,N}(g_u,g_v)
 = ∫ dk k_β^{*N}(k⁻¹ g_u k g_v⁻¹)
 = Σ_{j≥0} κ_j(β)^N χ_j(g_u) χ_j(g_v).
```
In the first expression dk is Haar and the convolution density k_β is normalized. Peter–Weyl expansion and Schur averaging give the second, with characters orthonormal in class Haar and κ₀=1. The integral representation is positive; integrating one endpoint gives 1. Spatial half-weights factor petal by petal; each bridge has no magnetic factor. The internal gauge integrations for the squares are disjoint and leave their corresponding path gauge transform unintegrated. Hence the analog of the bouquet denominator is the integral of ∏_v z_N(g_v) against the **tree Markov measure** with stationary Haar root and edge kernel K. Rooted gauge-invariant marks replace only their corresponding z_N. This equality retains the actual compact measure and original period.

At fixed N and finite path, β→∞ gives κ_j^N→1 for each j, so the class kernel converges to identity on each finite character span and on continuous class functions by uniform approximation and contraction. It synchronizes conjugacy classes in the weak limit, not group axes. That is sufficient because all twisted marked traces here are class functions. An exact quantitative angle check under the **unweighted** tree law at distance d is
```
E[(χ₂(g_u)−χ₂(g_v))²]=2(1−κ₂(β)^(Nd)).
```
It follows either by applying the kernel d times or by conditional expectation. This is not a bound on the fully reweighted law for arbitrary path lengths and couplings.

## First thermal order on the bounded-degree graph

At each fixed N,M take the weak limit, using the fixed-petal marked Hilbert–Schmidt limits uniformly in the closing conjugation (unitary norm one, and trace norm convergence of the relevant trace-class products). Thus all root classes coincide in that ordered limit and the normalized positive density is W_N(θ)^M. For the single-square Mehler oscillator let ρ=3−2√2, ε=−logρ, and v be the coordinate vacuum variance, with the mark F_β=β(1−Re g) tending to |x|²/2. Here W_N(θ)=(1−q)²/(1−2q cosθ+q²), q=ρ^N. Take N→∞ with Mq→λ in (0,∞), at fixed positive integer lags t₁<t₂. The angle density tends to e^(2λ(cosθ−1)) against class Haar after normalization, with positive mean M_λ of tr R. The Gaussian winding matrix has leading trace 2v q cosh(tε) tr R; the squared correction is O(q²), and the retained conditional-mean variance cancels exactly from the lag difference.

The thermal–vacuum lag-deficit difference divided by q consequently tends to
```
v² M_λ (e^(−2t₁ ε)−e^(−2t₂ ε)) > 0.
```
Indeed the vacuum cross scalar is v e^(−tε), and 2e^(−tε)cosh(tε)=1+e^(−2tε). For every finite M,N the compact comparison permits a diagonal β with errors o(q). The unmeasured squares are coupled only through the actual gauge constraints on the bridge tree; they were not assigned the measured source.

This shows increasing valence is unnecessary for the collective leading-order thermal bias, but uses a non-hypercubic graph with blank bridges and a fixed hard petal clock. No uniform compact joint refinement or logarithmic-coupling lower bound follows. The relevant next distinction is between exact blank-edge transmission and the genuinely magnetized interacting corridors of a four-dimensional lattice. The 49 fixture diagnostics check class-kernel normalization, path mixing identities in the heat-kernel comparator, and the spectator-biased angle; the exact finite-Wilson identity above is analytic.
