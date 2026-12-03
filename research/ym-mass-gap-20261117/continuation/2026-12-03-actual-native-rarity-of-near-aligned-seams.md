# The aligned conditional counterexample's comparison neighbourhood is source-weightedly rare

December 3, 2026. The [aligned Wilson seam](2026-12-03-actual-aligned-seam-neutral-memory-control.md) has order-one continuous conditional memory, with a robust but extremely small neighbourhood obtained by comparing endpoint action in total variation. Here that precise sufficient neighbourhood is excluded in the **actual original signed source trace**: a gauge-invariant small-ball cost pays it as a single site insertion, without a coincident moment or a fractional ordinary-event probability argument. This does not exclude all endpoint configurations with persistent neutral memory.

## A gauge-invariant endpoint event and genuine Wilson pivots

On a compatible finite spatial normal-transfer slice define D_B to indicate that some site gauge makes the sum of chord distances of all transverse links to the identity at most B/beta, with B>0 fixed. This is gauge invariant (a compact minimum suffices for measurability). The sufficient near-alignment condition used to compare the two endpoint kernels in total variation lies in D_B at both endpoints. It is enough to exclude the event on one designated endpoint. This is **much narrower** than merely requiring small plaquette action or weak nonflatness on average.

Choose m spatial plaquettes per slice with pairwise disjoint supports and pivots sufficiently separated that no action plaquette contains two pivots at that slice; a fixed-spacing grid in the transverse directions gives m of order the transverse volume on compatible tori. Each chosen face has one designated pivot link. For any gauge, the chord of its oriented plaquette product is no larger than the sum of chords on its links, by quaternion norm invariance and the product triangle. Summing over the disjoint plaquettes gives
```
D_B implies Σ_(p marked) ||U_p−I|| <= B/beta .
```
Plaquette real traces and these chords are gauge invariant. No enumeration of site gauges is needed.

Consider a set of these pivots not sharing any full four-dimensional action plaquette and freeze the complement. Under the actual compact full Wilson Gibbs law, their conditional distributions factor, since each action term contains at most one pivot. Each conditional has real exponential density proportional to exp(β Re(g K)), with |K| at most the number of incident staples (six on the usual lattice); this is the ordinary [SU(2) heat-bath conditional](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.21.2308). The density relative to probability Haar is at most C(1+beta)^(3/2): after rotation its normalizer is comparable to exp(b)(1+b)^(-3/2), with b=beta |K|≤6 beta. The normalization follows from the S³ radial integral near identity. In each chosen face the plaquette product is a left/right translate of its own pivot or inverse, depending only on its pivot and the frozen complement.

For beta>=1 and any λ>0, the Haar radial cap volume O(r³) gives a conditional estimate
```
E[ exp(−λ ||U_p−I||) | complement ] <= C beta^(3/2) (1+λ)^(-3).
```
For a selected site slice, use the joint product of these bounds and exponential Markov on the sum of the m chords. Choose λ=3m beta/B (assuming it is at least one, as in the regime of interest). This gives the uniform conditional probability bound
```
P(D_B on that slice | complement) <= [ C B³/(m³ beta^(3/2)) ]^m
```
when the right side is useful. This factorial-size small-ball cost avoids a union bound over small caps and does not assume independence of arbitrary plaquettes.

## Repeated physical site insertion at the original period

Let A be the vacuum-normalized positive Wilson transfer on the full physical slice and use the actual even normal time period N with Z_N=Tr A^N. Set K=A^(1/2) D_B A^(1/2), a PSD operator. No nonnegative position kernel for the fractional power is required. By cyclicity and the idempotent site indicator,
```
||K||_(S_N)^N / Z_N = Tr[(D_B A)^N]/Z_N
                        = P_original(D_B at every normal slice).
```
Keep only the event on every other normal slice, choosing alternating slices on the even torus. The pivots selected in all these slices jointly share no full action plaquette: a temporal-normal plaquette spans only two consecutive slices, and same-slice pivots are spatially conflict-free. Thus with the complement frozen all mN/2 pivots factor, and the preceding product bound applies simultaneously to the N/2 retained slice constraints. Therefore the original site-insertion cost is
```
||K||_(S_N) / Z_N^(1/N)
 <= [ C B³/(m³ beta^(3/2)) ]^(m/2) .
```
Use the trivial bound one when needed. The cost is paid for this site mask at the original period, not by raising its single-copy ordinary probability to power 1/N. Allocate A^(1/2) at both sides of the site inside genuine blank powers, keeping the signed source windows and their [original separated S_4 padding](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md) unchanged. Use Hölder at exactly that period. For qualifying reflected packets of normalized budgets q_F,q_G, the absolute signed insertion of this near-aligned endpoint event is bounded by q_F q_G times the displayed cost. The support and available half-step allocations are required; a neighbouring raw source cannot be silently overlapped. Identity windows also give a conventional probability bound, without treating a signed insertion as a probability.

## Effect and remaining problem

For m polynomially large in 1/a on a fixed physical transverse volume, and logarithmic beta, the explicit near-flat TV-comparison neighbourhood has negligible contribution on these signed pages. The O(4) counterexample remains valid as a failure of a uniform boundary theorem, but its demonstrated robust neighbourhood does not by itself carry ambient Wilson memory. This is **not** a rarity bound for every endpoint pair with small relative twist or for weakly non-Abelian coherent fields at physical scale. Such fields may have ordinary thermal plaquettes with no rare tiny-cap event. The next decisive input is a source-visible quantitative lower bound on actual twists for those typical nonflat endpoints or an alternative actual connected estimate. No dense near-flat clipping assumption, stress-trace moment, or physical gap. Independent internal review checked pivot independence on alternating slices, exact trace normalization, and allocation of the site mask. [Finite checks](verify-native-aligned-seam-rarity.mjs) support the geometry and scale algebra. Classical one-link heat bath and site mask identities are not priority claims.
