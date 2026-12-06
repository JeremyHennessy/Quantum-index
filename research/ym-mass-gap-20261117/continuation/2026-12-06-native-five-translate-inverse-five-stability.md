# Five actual time translates preserve the native inverse-five test up to a finite error

December 6, 2026 UTC · Track A C/D1 · base 31347fffa051dc9871d761442686552a2f614ec5.

The [coupling-averaged magnetic rank-cut bound](2026-12-06-wilson-magnetic-rank-cut-coupling-average.md) cannot be evaluated at the original coupling. This note instead gives a fixed-coupling operation on the **actual signed native packet** at its original period: compress any even finite temporal profile of translates of that packet to five placements, with quantitative inverse-fifth **absolute spectral-measure error**, even for pairs of excited states with arbitrarily close energies. This is not an upper bound on the common low-frequency tail.

## Geometry and exact five-point coefficients

Use the actual compact Wilson step A=T/||T|| with positive physical spectrum, time mesh a>0, original total period N=2(g+h+d), and the complete fixed signed normalized d-step native insertion B. All links, native running coefficients, spatial pattern and time detail inside B are held fixed. For guards g,h≥m+1 and integer m≥2, define the genuine translated half-kernels
\[
H_j=A^{g+j}B A^{h-j}\qquad(-m\le j\le m).
\]
Their total lengths always agree. The original period trace Z_N is unchanged by shifting the marked support. These are physical lattice translations in the source block, not a unitary phase edit of the Wilson law.

Take real profile coefficients v_{-j}=v_j, L=Σ|v_j| and τ=am. Choose s=ceil(m/2), r=s/m∈[1/2,2/3], and keep just 0,±s,±m. If M₂l=Σ v_j(j/m)^{2l}, choose the total new weights at the three absolute radii to be
\[
b_s=\frac{M_2-M_4}{r^2(1-r^2)},\qquad
b_m=\frac{M_4-r^2M_2}{1-r^2},\qquad
b_0=M_0-b_s-b_m .
\]
Split b_s,b_m equally between their positive and negative placements. The new coefficients q_j are real, may be signed, exactly match the zeroth, second and fourth time moments, and have Σ|q_j|≤C L uniformly in mesh, m and v. Odd moments through fifth vanish for both profiles. No claim is made that this fits a source not expressible as translates of the same packet or allows the physical stencil to be modified.

## Fixed-coupling inverse-five estimate in the original thermal law

In an eigenbasis of A with physical energies E_i and ω=E_i−E_j, the exact matrix element is (H_j)_ij=e^{-ajω}(H_0)_ij. Positive guards omit null legs, if any. Define μ₀ as the positive measure with per-pair weight |(H_0)_ij|²/Z_N. It uses the complete original path insertion before squaring. Define W(ω)=Σ v_j e^{-ajω}, Q(ω)=Σ q_j e^{-ajω}. The two exact profile measures satisfy μ_v=|W|² μ₀ and μ_q=|Q|² μ₀, including degeneracies and all common endpoint energies. In particular their atoms at zero coincide, whether or not the zero atom is a vacuum contribution.

The even Taylor expansion with matching moments gives
\[
|W-Q|\le C L\min\{(\tau|\omega|)^6,1\}e^{\tau|\omega|},\qquad
|W|+|Q|\le C L e^{\tau|\omega|}.
\]
The first follows by Taylor through order five with an exponential remainder and, separately, by a trivial sum absolute bound. The two extreme placements supply exactly the needed exponential budget:
\[
{\cal C}:=\frac{\|H_m\|_{\rm HS}^2+\|H_{-m}\|_{\rm HS}^2}{Z_N}
   =\int(e^{-2\tau\omega}+e^{2\tau\omega})\,\mu_0(d\omega).
\]
These are actual separated reflected pairings, with the full native normalization, not norms at coincident supports or a shorter heat trace. All estimates below retain this measurable cost; deriving it uniformly through the physical limits is not asserted by this proof.

Pointwise multiplication of positive μ₀ by the modulus difference and the displayed budgets give
\[
 \int_{0<|\omega|\le\eta} |\omega|^{-5}\,|d\mu_v-d\mu_q|
   \le C L^2\tau^6\eta\,{\cal C},\qquad
 \int_{|\omega|>0}|\omega|^{-5}\,|d\mu_v-d\mu_q|
   \le C L^2\tau^5{\cal C}.
\]
For the second, the factor |\omega|^{-5} min{(\tau|\omega|)^6,1} is bounded by τ^5 for all ω≠0. These are genuine total variation bounds after frequency pushforward: atoms/frequencies do not need simplicity or separation. They retain both excited endpoints, do not divide by a vacuum anchor of unknown size, and require neither an inverse-one a priori bound nor Ward regularity. With uniform separated extreme-pairing budgets this replacement cannot create a new inverse-five low-window error in the ordered limits. Passing sharp indicators through any continuum limit remains subject to the existing ordered spectral analysis. The bound says nothing about the still-common positive mass of the original and compressed profiles.

## Why just three placements are insufficient for an absolute inverse-five error

With the same zeroth and second moments alone, the *squared amplitude error of the difference packet* is O(ω⁸ e^{2τ|ω|}), hence its inverse-five integral on the soft interval is O(L²τ⁸η³ C). But the absolute difference of the two positive measures generally starts at order four, not eight. For example use the two shifts at ±a in equal proportion, so W=cosh(aω), and the three placements 0,±2a with weights 3/4,1/8,1/8; Q=(1+cosh²(aω))/2. Their exact amplitude difference is −(cosh(aω)−1)^2/2. Thus their squared-modulus difference has a nonzero order-four coefficient. If the base positive measure has a fixed-size atom in each member of a sequence of increasingly close excited doublets, the inverse-five difference can diverge at their detuning while the two separated costs remain bounded. For a gapped finite transfer control choose the explicit strictly positive three-state magnetic spike from the [rank-cut note](2026-12-06-wilson-magnetic-rank-cut-coupling-average.md#falsification-of-a-fixed-coupling-inference), use its diagonal spatial mark V between unchanged blank steps, and take ε↓0 at fixed a and N. Its marked excited pair has overlap bounded below, and all separated costs on the finite page are bounded. This is a gapped comparator, not a new Wilson counterexample. Five matching placements avoid precisely that absolute-error shortfall.

Unlike the [continuum smearing stability estimate](2026-12-02-low-trace-tail-stability-under-native-smearing.md), this argument concerns the full finite-temperature Bohr measure, including high common energies, without using a continuum shell identification or the Ward budget. It compresses a profile while leaving its shared infrared signal intact. No new inverse moment of the trace itself, ambient mixing, fixed-coupling D1 closure or vacuum gap follows. Use the reduction only if it makes a substantive estimate on the common tail tractable.

**Verification.** Separate internal referee checked exact original-period translation, conditioning of the coefficient solve, low/high absolute errors and the distinction between squared amplitude and absolute measure differences. [The 39272 finite diagnostics](verify-native-five-translate-inverse-five-stability.mjs) check exact moment matching and original-period weights; it is not a numerical limit of the Wilson theory.
