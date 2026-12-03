# A joint Wilson-energy exponential bound through one actual block

2026-12-02 UTC. This advances proof obligation B for actual compact SU(2), with all native site and bond branches and central noises present. It is an absolute plaquette-energy bound at a degraded microscopic scale, not the relative physical-source bound.

## Normalized input statement and output

Let h(g)=1−Re(g)=chord(g,1)^2/2 in unit quaternions. For any input law satisfying

    log E exp(b ∑_g w_g h(U_g)) ≤ ∑_g w_g       (0 ≤ w_g ≤ 1),              (1)

consider the actual [pinned block](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L36-L72) of ratio L and patch parameter J (J(j+1) at the native step). Write H=(2(J+3)+1)L for a sufficient padded fine-box side around each coarse plaquette. Write λ>0 for the actual central noise penalty parameter, and take boxes locally embedded in the fine torus, permitting wrapping of coordinate labels but no self-overlap in a lifted box. Let M be the maximum number of these boxes, over **all** output plaquettes, containing any given fine plaquette. There are at most K= C₀(H+1)^8 possible route stencils per target, with C₀ fixed. Then the blocked law satisfies (1) at the coarse faces with b replaced by

    b' = c min( λ, b / [H²(H²+M log(eK))] ),                                (2)

where c>0 is universal. The [bare joint fractional moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) implies (1) for b a fixed positive multiple of the bare β, uniformly in the admitted native fine periods. In the native large-L range J≲√log L, the bound M≲(1+H/L)^4 implies M log(eK)=O((J+1)^4 log H)=o(H²). Thus the actual one-layer scale is b' comparable to min(λ,β/H⁴). This applies to **arbitrary marked sets**, including nearby targets with overlapping predictors. There is no new periodic tile divisibility requirement, no small-field assumption and no reflection positivity assertion about the output law.

## Non-Abelian geometry with finitely many charged surfaces per route

Gauge the lifted box by the corner-ordered coordinate paths. In that gauge an ordered route from x to y is conjugate at the endpoints to a comparison between the corner→x path followed by that route, and the corner→y path. In concrete gauge coordinates the former is multiplied by the inverse of the latter. The concatenated path has at most eight signed coordinate runs. Stable sort by axis, exchanging adjacent out-of-order runs without changing the order within an axis. Each exchange is exactly a rectangle, which can be filled by unit square swaps. Its intermediate coordinates stay inside the box, also with a negative run: the signed walk in any given axis is unchanged by sorting, and that axis's initial and final coordinates on each original run are inside the box. Once sorted, retracing segments of the same axis cancel exactly. This produces the corner→y path. There are at most 28 rectangle exchanges and at most 28H² unit faces counted with multiplicity; each given face occurs at most once per rectangle.

Bi-invariance and telescoping, without commutativity or sign cancellation, show that the route chord is at most the sum of those face chords. Squaring, using Cauchy–Schwarz, and absorbing the bounded multiplicity gives

    d(route,1)^2 ≤ C H² ∑_{g∈S} h(U_g),       |S| ≤ C H²,                  (3)

for the distinct faces S of that route. Include all the [native ordered frame and axial routes](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5e7c6bc8fba2d68f464/YM/RG/Patch.lean#L99-L155), in particular both raw routes from the fallback root to the center and to the requested endpoint, and include every straight connector at its offset. All actual fallback choices are then covered. There are O((H+1)^8) choices by the two endpoints and a bounded number of orders and route families (four frame patches and four sides in one target). If Γ is the maximum chord of these routes, the [all-tag comparison](2026-12-02-actual-block-predictor-fine-witness.md) gives d(Q_p,1)≤72Γ for every allowed tag. Indeed when Γ≤1/32 the aligned minimizer and axial fallback bounds apply; otherwise the universal chord bound 2≤64Γ suffices. It follows that

    h(Q_p) ≤ C₁H² max_{S for p} ∑_{g∈S} h(U_g).                            (4)

This argument allows actual nonflat input, with no assertion that a given frame or bond branch remains selected when the input changes.

## Joint moment: pay only chosen routes, then interpolate

For a finite target set P take t₀=b/(C₁ M H²), increasing C₁ if needed. Exponentiating (4) and replacing the maximum over one chosen stencil per target by the sum over choices gives at most K^|P| positive terms. In each term a fine face is selected at most M times, so its coefficient in units of b is at most one, and the sum of coefficients is at most C|P|H²/M. Applying (1) to each term yields

    log E exp(t₀ ∑_{p∈P} h(Q_p)) ≤ |P| ( log K + C H²/M ).               (5)

The dual use of box and stencil is important: the box bounds incidence M, but its volume is **not** charged per term. By log-convexity of the exponential moment, lowering t₀ by a factor proportional to M/(H²+M log(eK)) makes the right side at most |P|/2, with a universal sufficiently small proportionality constant. This pays the route-choice entropy without an extra log H loss at the native scale. M≲(1+H/L)^4 follows by counting coarse base points within distance O(H) of a fixed fine face in all coordinates, with six possible orientations per base. No independence of overlapping boxes, earlier frames or bond predictions was used.

For the actual output V_e=W_e Q_e, the W_e have independent radial Haar densities proportional to exp(−λ h(W_e)) and can be drawn independently of the input and both tag arrays at this layer. Chord peeling and the squared triangle imply

    h(V_p) ≤ 2 h(Q_p) + 8∑_{e∈∂p} h(W_e).                               (6)

Each positive edge occurs in at most six plaquettes, all multiplicities m_e sum to 4|P|, and E exp(k h(W_e))=Z(λ−k)/Z(λ). The [exact radial estimate](2026-12-02-stopped-wilson-noise-and-flag-density.md) bounds Z(λ/2)/Z(λ) uniformly (also for bounded λ); convexity bounds the log ratio by C k/λ for 0≤k≤λ/2. Choose c in (2) small enough for the factor of two in (6) and for the noise product log moment to be ≤|P|/2. Then log E exp(b'∑_P h(V_p))≤|P|. Independent auxiliary Bernoulli choices with mean w_p and joint convexity of the log moment recover (1) for arbitrary fractional weights. These Bernoulli choices are only a convexity device, not Wilson link independence.

## What did and did not change

This supplies a reusable positive-moment step for the actual law; it can be iterated whenever the local boxes embed and the geometric parameters are available. The guaranteed scale then shrinks by successive factors H²(H²+M log(eK)); the theorem gives no scale bounded below as the UV terminal level goes to infinity at fixed output. A source tilt can be put outside the moment by Hölder only with an extra higher source norm, which is not bounded at physical normalization by this argument. In particular neither clipping-relative error, signed transported cancellation, nor the complete stress-trace inverse moment follows. Unlike the [previous multiblock maximum-alarm screen](2026-12-02-actual-wilson-bounded-multiblock-screen.md), this obtains a genuine joint coarse moment including overlapping targets without using an effective reflection-positive law.

Falsification controls: the deterministic surface price explicitly retains possible coherent non-Abelian accumulation and is not claiming cancellation. A massless Gaussian analogue also has local energy exponential moments: a finite subset of scaled lattice Maxwell curl components has covariance operator bounded by the transverse gradient projection, so its quadratic moment at small parameter is bounded by a constant to the number of components (Gaussian determinant bound). More generally let every scaled face price in an abstract probability test equal one shared fair Bernoulli X. Then the normalized fractional moment (1) holds, while the covariance of centered scaled prices at all distances is 1/4. This abstract test is not a Wilson field or a trace spectrum; it rules out deriving connected decay, loss of neutral transmission, or exclusion of hidden small spectral weight from (1) alone. A log-improved gapless spectrum is not ruled out. Rare amplifications under normalized source tilts and physical perimeter attenuation are likewise not addressed by (2). The viable next step needs a **signed** law-sensitive physical-source estimate rather than optimizing the scale factor of this absolute bound.

Internal mathematical review independently checked the path geometry, overlap, interpolation and actual noise. The [fixture](2026-12-02-joint-exponential-block-energy-fixture.mjs) checks 384 compact quaternion paths with noncommuting random links and signed runs; 512 interpolation cases; and 512 fully correlated moment countercontrols. It is not a Wilson simulation or external verification. The bare input uses the established [reflection/chessboard method](https://www.math.ucla.edu/~biskup/PDFs/private/2008-2010/Biskup-LNM08.pdf#page=51); no literature-priority claim is made.
