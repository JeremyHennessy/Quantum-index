# Exact trace windows and the exact Ward budget can hide a failing soft tail

2026-12-02 UTC. This rules out a specific shortcut to D1: certifying the first missing physical stress-trace moment from finitely many exact separated observations, the exact scalar Ward inverse-second integral, and the actual leading trace normalization. The models below are scalar two-point comparison spectra, not candidate Wilson measures.

## The set of probe data

Fix any finite list of real kernels `φ_i(s)` in the scalar squared-mass variable. Assume each is real analytic on `0<s<1`, and that the soft measure

    δ_ε(ds) = 1_(0,ε](s) s [1+log(1/s)]^(−2) ds

is integrable against `|φ_i|` with integral tending to zero as ε decreases to zero. Include `φ_1(s)=s^(−2)` on the open soft interval, extended by zero above 1 as a probe if using the restricted Ward integral. Any shared treatment of the endpoint s=1 is harmless. It can also be included as part of a probe on masses above 1 provided that common hard contribution is defined. Optional additional positive atoms below 1 never change the common hard contributions.

This list may include any finite menu of the fixed, compact, separated spatial trace tests already qualified by the [actual ordered Wilson test interface](2026-12-02-fixed-time-spatial-trace-response.md): individual `C(r)` readings, the `r→2r` and bare-cut `r→2r→3r` differences, finite delay/finite radial window tests, and fixed-order off-contact derivatives. The kernels are analytic in s locally around any interior s>0. For example, in the heat representation on a fixed compact separated window, `exp(−s z)` can be differentiated on a complex neighborhood with real part bounded below away from zero; positive spatial clearance controls small z and dominates finitely many spacetime derivatives. Near s=0 the separated radial kernels and fixed spacetime derivatives are uniformly bounded by the massless positive-energy upper and powers of the inverse clearance. Paired compact smears, finite sums, and fixed finite windows preserve these facts. The Ward test is singular but integrable by design. A low-mass indicator or the missing inverse moment itself is **not** an admissible probe, and equality of a full continuum function over an interval is not a finite list.

## A fixed common data vector, not merely nearby readings

Write `Φ(s)=(φ_1(s),...,φ_d(s))` and `S=span{Φ(s):0<s<1}`. Fix a chosen `0<μ<1`. The span using only `μ<s<1` is also S: a linear functional annihilating the latter has a real-analytic scalar composition with Φ that vanishes on that interval, hence vanishes on all of `(0,1)`. Choose a fixed basis of evaluations `Φ(s_j)` at distinct `s_j∈(μ,1)`.

Let `σ_H=1_[1,∞)σ` be the actual hard part of the pinned trace's positive scalar measure. It preserves the exact published leading short-distance coefficient, as shown in the [actual UV contrast](2026-12-02-live-wilson-uv-versus-trace-spatial-tail.md). Fix positive reserves `a_j>0` and let the common fast model be

    σ_fast = σ_H + ∑_j a_j δ_sj.

For each sufficiently small ε, the vector `b_ε=∫ Φ dδ_ε` lies in S and tends to zero. Solve `Σ c_j(ε) Φ(s_j)=b_ε` in the *fixed* basis, so `c_j(ε)→0`. The alternative

    σ_slow,ε = σ_H + ∑_j (a_j−c_j(ε)) δ_sj + δ_ε

is positive for small ε. Every probe exactly matches the **same fixed data vector** of σ_fast; it is not chosen afresh for each alternative. The common high-mass data and vacuum plateau can be left unchanged. Any chosen strictly positive additional Ward budget on `(0,1)` can be set by scaling the positive reserves before taking ε sufficiently small. If the exact budget on the whole soft interval were known to be zero, positivity would instead exclude any soft mass; that degenerate case is not included.

The leading UV coefficient is identical, since every change relative to the hard carrier has finite total mass below 1 and contributes at most `O(d^(−2))` to the radial correlator as the separation d tends to zero. Also the s^(−2)-weighted total variation from the fixed fast measure tends to zero:

    ∫_(0,1) s^(−2) |σ_slow,ε−σ_fast|(ds)
      ≤ 1/[1+log(1/ε)] + ∑_j |c_j(ε)|s_j^(−2) → 0.

Yet `σ_fast` has a positive threshold at or above μ in squared mass and satisfies the missing inverse moment, whereas `σ_slow,ε` has mass arbitrarily near zero with no atom at zero and has infinite `∫ s^(−5/2)σ_slow,ε(ds)`: its soft integral becomes `∫_[log(1/ε),∞) exp(u/2)/(1+u)^2 du`. By the complete [positive spatial-cut criterion](2026-12-02-positive-spatial-bare-cut-trace-moment.md), their `r⁶` integrals thus have opposite finiteness. The difference survives **after** the subtractions that cancel the exact vacuum plateau.

There is an additional quantitative obstruction even if one considers only alternatives with a positive, but unquantified, threshold. Instead take a single soft atom `ε^(9/4)δ_ε^{point}` at `s=ε`. For the bounded separated test kernels and the critical Ward probe (or additional tests satisfying `ε^(9/4)φ_i(ε)→0`), the same fixed hard reserve correction preserves *exactly the same* finite data; it has Ward cost `ε^(1/4)→0` but contributes `ε^(−1/4)` to the missing inverse moment. Thus no finite upper on that moment follows for this common exact data among alternatives all having a strictly positive threshold.

## Which research direction this excludes

The [earlier finite timeline control](2026-11-27-boundary-hankel-finite-data-obstruction.md) matched finitely many abstract delay moments with one soft atom. The [earlier UV comparison](2026-12-02-live-wilson-uv-versus-trace-spatial-tail.md) matched the exact leading UV coefficient and made all separated readings and the Ward integral *close*. Here the exact leading UV coefficient, finite window values and scalar Ward integral can be matched **simultaneously**, against identically fixed readings, with either a failing or arbitrarily large first unknown moment. In particular, tightening finitely many window comparisons, or making the existing scalar Ward estimate numerically exact, cannot independently provide the interacting upper. A uniform low-energy exclusion test, summable physical shells using the actual normalized Wilson law, or an independent structural relation constraining those shells is required.

The logarithmic tail is a comparison against gapless positive weight, not a full Ward-identity solution, a full tensor-stress model, or an alternative Lean construction. Maxwell already supplies a separate massless comparator satisfying the positive subtraction (and a magnetic-square trace diagnostic can even meet the first missing integral); the present test addresses soft hidden modes that the fixed probes cannot distinguish. It says nothing about non-Abelian coherence, perimeter normalization, rare tilted events, or neutral singlets beyond showing that none is ruled out by these scalar finite data. No external mathematical review, novelty or proof of a gap is claimed. The [evaluation of the actual construction](https://alexisdpc.github.io/yang-mills/references/assessment-1-2026-11-10.pdf) does not claim a mass gap.

Internal independent review checked analyticity and the finite-dimensional positivity construction. The [rational fixture](2026-12-02-finite-trace-probes-ward-budget-fixture.mjs) exercises a fixed-reserve exact rational probe suite with 1,794 equalities, positive hard weights, and the soft-atom Ward / missing-moment comparison. It does not implement the actual native packet or prove any premise about its measured finite data.
