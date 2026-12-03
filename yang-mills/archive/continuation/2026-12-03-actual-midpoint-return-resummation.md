# Quadratic return bound for the actual retained Wilson transfer

December 3 UTC. Work at a qualifying finite isotropic SU(2) Wilson regulator. A=RR*/Λ is the actual positive normalized kinetic-midpoint transfer, P is one fixed allowed simultaneous soft proper-subset projector, and Q=1−P. Write B=QAQ on Ran Q, D=PAP on Ran P, V=PAQ, and ε=||PA||<1. The [actual proper-subset estimate](2026-12-02-actual-proper-subset-color-constrained-transfer.md) bounds ε by exp(−cM) with the stated small cutoff and M exposed marks. This note resums all returns into Q across arbitrary unmarked finite gaps. There is no modification of the spatial Wilson action and no assumed magnetic sign or physical gap.

## Stationary transfer bound

Let X_n=QA^nQ, Y_n=PA^nQ, with X_0=I_Q and Y_0=0. Block multiplication gives X_(n+1)=BX_n+V*Y_n and Y_(n+1)=VX_n+DY_n. Both ||D|| and ||V|| are at most ε, and ||X_n||≤1. Thus ||Y_n||≤ε/(1−ε) and
```
||QA^nQ−B^n|| ≤ (n−1) ε²/(1−ε),         n≥1.
```
This includes arbitrarily many excursions; the first departure and final return are both paid, and time spent in P has summable cost. It is linear rather than quadratic in the number of actual steps. At a fixed physical time na the error is O(ε²/a) on retained source endpoints, without a gap assumption. Moving arbitrary unprojected endpoint vectors onto Q must be paid separately: the norm estimate does not assert those vectors have little P weight.

An independent resolvent statement uses the nonnegative generator Y_A=(I−A)/a, Y_B=(I_Q−B)/a, and z=1+aδ, δ>0. The Q block of (z−A)^(-1) is [z−B−V*(z−D)^(-1)V]^(-1). The middle positive self-energy has norm ≤ε²/(z−ε). Since the inverses in the difference have norms ≤1/(aδ), including the compressed block of the true inverse, the inverse identity gives
```
0 ≤ Q(Y_A+δ)^(-1)Q−(Y_B+δ)^(-1),
norm ≤ ε²/[a δ²(1+aδ−ε)].
```
On bounded physical bands Y_A differs from −log(A)/a by O(aE²); the statement does not identify them on the entire spectrum. It neither locates the low spectrum nor bounds the resolvent as δ→0.

## Same-period all-energy gap bound

For the true period N≥2 let h=Z_N^(1/N), Z_N=Tr A^N, and r=||PA||_(S_N)/h. The [same-period estimate](2026-12-02-actual-all-energy-soft-color-deletion-through-slab.md) gives r≤exp(−c₁M)+exp(−c₂M/N). Assume r<1. Define the norm at length j to be ||K||_(S_(N/j))/h^j for 1≤j≤N and operator norm at j=0. Products satisfy the length-additive Hölder inequality. Each X_j has norm ≤1 at length j, and B^j does too since B is a positive compression, ||B||_(S_N)≤h. D,V,V* each cost at most r at length one. The exact recurrences above imply Y_j costs at most r/(1−r) at length j, so
```
||QA^n Q−B^n||_(S_(N/n)) / h^n ≤ (n−1) r²/(1−r),    1≤n≤N.
```
Thus real blank gaps **with retained endpoints** admit a quadratic same-period error in signed traces, by inserting one difference at a time with precisely balanced exponents and source windows satisfying the existing even-exponent condition. This is not a comparison between thermal and stationary source measurements; unchanged signed windows retain their actual support and normalization. Replacing the original endpoint amplitudes by retained amplitudes is a separate estimate, with the earlier linear price where needed; the new bound does not make the full signed trace error automatically quadratic. No commutativity with gauge-invariant magnetic multiplication or positivity of the compressed position kernel is used.

## Buffer the complete signed sources without projecting them

Leave one genuine unmarked step at each end of an edited gap. A gap of n+2 steps is then changed from A^(n+2) to A Q B^n Q A, keeping each complete source window unchanged. Allow n=0, so this can simply insert one Q between two actual blank steps. For n≥1 expand the inner difference A^n−Q B^n Q into its four P/Q blocks. The QQ term has the previous estimate. For either cross term the outside A on the P side costs r at length one, while the cross block Y_n costs r/(1−r) at length n. The PP term is paid by both outside factors and ||P A^n P||_(S_(N/n))≤h^n. Therefore
```
|| A^(n+2)−A Q B^n Q A ||_(S_(N/(n+2)))/h^(n+2)
 ≤ (n+2) r²/(1−r),    0≤n≤N−2.
```
At n=0 use A P A=(AP)(PA). The stationary operator inequality is identical with r replaced by ε. Telescoping these **buffered** gaps against the genuine signed source windows (and also against their unmarked versions) now pays a *quadratic* price for the full same-period signed trace and its partition, with no projection or alteration of source windows. For several disjoint gaps the trace numerator error divided by original Z_N is at most (product of original source envelopes) times the sum of their displayed prices. Each edited full gap has normalized Schatten norm at most one (two outside native steps and the positive compression in between), so other replacements do not increase the telescoping bound. Setting the sources to identity gives the same relative partition error; renormalize only when that sum is <1. Each gap keeps its old allocated length. Positivity is operator positivity only; no probabilities for the compressed position kernel are used. There is no such conclusion for a requested deletion that touches the full source stencil without a genuinely available blank step. This supplies a Wilson-specific improvement in the error of eliminating the paid sector, not a bound on the surviving correlations.

## Exact soft-weight obstruction: pivot to the retained dynamics

Even this bound cannot move inverse moments uniformly through a closing infrared window. For a mesh a and ε→0 faster than any mesh power set Δ=−log(1−ε²)/a. Take a fixed orthogonal vacuum of eigenvalue one, and on a two-dimensional neutral block let A=e^(−aE)|u><u|, u=√(1−ε²)q+εp, E=Δ², with P projecting onto p. Q retains q, the source w=Δ^(9/2)q and the same vacuum. The nonzero contributing energy is E originally and E+Δ in B. The exact norm ||PA||=ε e^(−aE) is smaller than ε. Under the model mass-squared pushforward s=E², the original ∫s^(−2)σ is (1−ε²)Δ, while ∫s^(−5/2)σ is (1−ε²)Δ^(-1); for B the latter is Δ^9/(Δ+Δ²)^5→0. Perfectly innocuous cutoff error at any fixed regularization can thus coexist with complete failure of uniform inverse-moment control. The tiny mass disappears in both fixed weak limits: this is an obstruction to a uniform prelimit estimate, **not** a counterexample to transferring a genuinely uniform limit bound by lower semicontinuity. This model is not a claim about the Wilson invariant mass measure or a computation of the actual trace.

For a gapless limit control itself, density s^(3/2)/log(e/s) on (0,1] pays ∫s^(−2)σ but has ∫s^(−5/2)σ=∞; filters that remove the far infrared can converge in bounded observables regardless. Maxwell or a log-soft neutral component is not excluded by the return bound. Hidden states can have arbitrarily small but nonzero source overlap. The calculation uses the exact same midpoint normalization, so it needs no quiet-field or loop-perimeter approximation, but does not constrain coherent curvature, magnetic sign cancellations or remaining exterior means.

**Effect on C/D1.** No extra high/low electric deletions are needed to improve this removal cost, and further improvements of that cost are not the infrared mechanism. The needed interacting input is an upper bound on the retained term itself, with usable power as the physical spectral window shrinks (or controlled source-specific cancellations). Periodic signed sources still require the prior complete source window proof and the new endpoint buffers; no identification with a stationary scalar packet or the Jaffe–Witten spectrum. [Fixture](2026-12-03-verify-midpoint-return-resummation.mjs) checks 26,382 finite power, buffered power, Schur and near-zero-weight inequalities. These are algebra fixtures, not a simulation of the interacting law. Independent internal review checked the recurrence, Schatten allocation, Schur estimate and counterexample.
