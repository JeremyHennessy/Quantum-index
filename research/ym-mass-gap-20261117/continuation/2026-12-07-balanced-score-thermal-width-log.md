# Thermal occupations restore a logarithmic cost for the balanced score on a growing Wilson strip

December 7, 2026 UTC · Track A C/D1 · base `b814ca67cf3452a29564e89eeb148e1a382ab8a6`.

The balanced even score suppresses each isolated soft vacuum line, but on the connected r-face Wilson strip the thermally populated **same original-period** Gaussian response has a log enhancement when period N is short relative to width h=r+1. Write I for its positive inverse-fifth sum per face, counting both orientations of unequal energy pairs. For the fixed path length g≥2 and even integer N≥2, as h/N→∞,

    I = [3/(512 π√g)] N⁻² log(h/N) + O_g(N⁻²).

In particular at fixed original lattice period its positive-frequency inverse-fifth cost is unbounded with width, even for the balanced score. Conversely, at N/h in a fixed positive compact interval, I=Θ_g(h⁻²). These are two different clocks; neither is the prescribed physical four-dimensional stress measure. The Gaussian result gives an actual compact lower bound on the selected response along the ordered fixed-geometry weak-coupling limit; no joint compact upper bound is claimed.

## Use the same score and the same Gauss projection

Take the [connected adjacent-path Wilson geometry](2026-12-06-isotropic-adjacent-path-full-log-score.md) with all original temporal and spatial strengths equal to β at the base. Differentiate spatial log strength minus temporal log strength as in the [five-face balance](2026-12-07-compact-crossing-even-balanced-line.md), with the chart fixed. At fixed r,g its Gaussian transfer has 3-color modes with

    ε_j=2 asinh(√g sin(πj/2h)),  z_j=4 sinh²(ε_j/2),  v_j=tanh(ε_j/2),
    b_j=exp(−Nε_j),   1≤j≤r.

The simultaneous adjoint singlet projection is kept throughout. Write S_j=Σ_c a_(j,c)². The balanced midpoint mark on a pair-raising entry is −v_j z_j/4 times the S_j† entry (the earlier vacuum formula divides by √6 to give this coefficient). Pair lowering is its adjoint; the occupation-diagonal part is a plateau and does not enter. There are no other Gaussian transitions for this global diagonal squeeze. This is checked before energy grouping in a simultaneous occupation basis; grouping by physical energy projections does not add cross terms to the squared norm. In both orientations at separation 2ε_j the total normalized thermal weight is 2 b_j (v_j z_j/4)² Γ_j, where

    Γ_j = Tr_singlet[e^(−NH) S_j S_j†] / Tr_singlet[e^(−NH)].

Thus the exact per-face cost is

    I = r⁻¹ Σ_j b_j v_j² z_j² Γ_j / (256 ε_j⁵).

There is no division by an extensive unprojected partition.

## A local exact thermal estimate with the original twist

Integrate one SO(3) Haar twist to implement the simultaneous SU(2) adjoint projection. In a complex spherical color basis the twist fugacities for mode j are b_j and b_j exp(±iθ). Their occupation generating factors multiply, and after normalization the positive angle density is proportional to

    sin²(θ/2) ∏_k [1+4b_k sin²(θ/2)/(1−b_k)²]⁻¹.

Use S_j=a_0²+2 a_+ a_− in these coordinates. Cross terms have zero occupation trace. For the same positive angle law the exact conditional normalized insertion is

    Γ_j(θ) = 2/(1−b_j)² + 4/|1−b_j exp(iθ)|².

For example factorial geometric sums give the 2 for the fixed-axis pair and the product of the two one-quantum terms for the transverse pair. This complex representation still yields a real nonnegative angle integrand. Thus 2/(1−b_j)²≤Γ_j≤6/(1−b_j)², irrespective of the full heat trace. In particular one cannot use the projection to remove the high occupation factor. These local two-sided estimates do not require increased volume to be globally cold.

For α=N/h small the angle law moreover satisfies E θ²≤C_g α². To see it use ε_j comparable to j/h. For θ≤α, the sum of all logarithms in the density is bounded by C_g Σ θ²/(α² j²), giving denominator ≥c_g α³ by the Haar factor. For the numerator of the second moment keep any fixed M≥4 low factors, each no larger than [1+c_g(θ/α)²/k²]⁻¹, since their Nε_k≲_g α k and sin(θ/2)≳θ throughout 0≤θ≤π. Together with the Haar factor the integral is O_g(α⁵); finitely small widths are irrelevant when α→0. Consequently for j≤h/N,

    Γ_j = [6+O_g(j⁻²)]/(1−b_j)².

Indeed the relative deficit in the transverse term is at most b_j E θ²/(1−b_j)², with denominator comparable to (α j)² in this range. This argument retains the twist rather than replacing its law by a Gaussian or setting its angle to zero.

## Logarithmic coefficient and opposite clock

For j≤h/N, expand the bounded smooth scalar factors at u=Nε_j=0 and ε_j=0. Uniformly on their bounded intervals,

    b_j/(1−b_j)² = [1+O_g(Nε_j)]/(Nε_j)²,
    v_j² z_j²/ε_j⁵ = (ε_j/4)[1+O_g(ε_j²)],
    ε_j = (π√g j/h)[1+O_g((j/h)²)].

The per-mode cost is 3/(512 N² ε_j) times 1+O_g(j⁻²+Nε_j+ε_j²). After division by r the errors in the harmonic sum are O_g(N⁻²). For j>h/N use the global Γ bound above and ε_j comparable to j/h, bounded above by a constant depending on g. The normalized tail is at most C_g r⁻¹ Σ (j/h) exp(−c_g N j/h)=O_g(N⁻²) when N/h→0, by the geometric sum. The difference h/r−1 costs only O(log(h)/h). These facts give the stated leading logarithm. If N/h stays bounded away from zero and infinity instead, Γ_j is bounded uniformly, b_j≤exp(−c_g j), and the leading lower bound from j=1 and the same upper geometric sum give Θ(h⁻²). No Gauss-sector endpoint was discarded.

## Compact scope and falsification

At every **fixed** r,g,N, the earlier common-score and transfer convergence in Hilbert–Schmidt norm extends to the spatial derivative alone: it is the same bounded compact magnetic multiplication times one half-step on either side, and its chart limit is the endpoint quadratic; the fixed-geometry Gaussian envelope absorbs the extra polynomial factor in both kernel variables. The balanced derivative is twice spatial minus common. The normalized spectral sum restricted to frequencies bounded away from zero therefore converges on that fixed geometry by the [same original-period spectral-window argument](2026-12-06-isotropic-adjacent-growing-acoustic-score.md). For instance use a nonnegative continuous cutoff equal to (frequency)^(-5) on the finitely many nonzero Gaussian frequencies of the balanced score and zero near zero, and bounded by the inverse fifth elsewhere. Its compact limit is the displayed Gaussian budget and its compact integral is at most the total compact cost. For every r one can choose β after r,N to preserve this lower bound to arbitrary specified tolerance. The argument provides no uniform β(r) rate and does not rule out additional intracluster compact contributions, even in the proportional-period clock.

This is a source and clock obstruction to using a one-line cancellation as uniform thermal control, not a mass-gap argument. The ordered strip can share this mechanism with massless comparators, and lattice frequencies cannot be relabeled physical energies. No passage to fixed physical separation, complete normalized stress, or native exterior means is justified. The next primary estimate needs actual interaction and source weighting with the physical normalization, rather than another fixed-width threshold.

[Independent angle/occupation numerical check](verify-balanced-score-thermal-width-log.mjs) reproduces the logarithmic coefficient by width differences at N=2,4,8 through width 4096 and tests the contrasting N=h regime. It uses explicit positive twist products, not diagonalization of a finite compact matrix. The theorem uses exact factorial traces and scalar bounds above.
