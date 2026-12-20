# The positive native reset flags are supercritical at isotropic weak coupling

Track A A2/D1 · December 20 UTC. This is a falsification of extending the [finite magnetic block-bridge gap proof](2026-12-20-wilson-block-bridge-finite-magnetic-cooling.md) to the isotropic path by replacing worst-case flag probabilities with their true typical Wilson probabilities. The flags actually make long connected paths under the full Wilson law. This is a failure of **that certificate**, not a lower bound on a physical covariance, evidence of a gap closing, or a statement about the continuum spectrum.

## Actual flagged law and uniform closure moments

Work on the original periodic four-dimensional Wilson lattice with side lengths multiples of eight, β≥1. Statistical mechanics convention: electric parameter β, magnetic mark s=β/2 in exp(sχ₁), so both temporal and spatial plaquettes have factor exp(β cos θ_p) with the fundamental trace equal to 2 cos θ_p. Use any native coarse block of length at least two; choose one full-weight interior time. All plaquettes discussed below are spatial plaquettes there, in any orientation. They are flags in the **normalized original Wilson path probability**, not samples from a flattened bridge proposal.

In any nonnegative splitting exp(β cos θ)=c+R(θ) with c constant, one must have c≤exp(−β), as cos θ attains −1. Conditional on the true full field, the chance of choosing the constant (closed) term is c exp(−β cos θ), at most exp[−β(1+cos θ)]. Consequently on a nonnegative plaquette the closure probability is at most exp(−β). The maximal floor from the earlier proof is already the most favorable field-independent constant choice. Uniform smallness of the exact conditional open density is not the issue: the opposite holds typically.

For distinct specified faces J, the earlier [original-law site-reflection estimate](2026-12-19-wilson-ambient-sign-screening.md) gives
    Pr(all p∈J have cos θ_p<0) ≤ u_β^ceil(|J|/K₀),
    K₀=6·4⁴, u_β=min(1,C β^1536 e^(−β)),
with the right side interpreted as one for J empty. It uses the original periodic partition function, a small-link-ball lower bound and chessboard dissemination within matched orientation/residue classes; there is no conditioning on a globally flat field. Adjacent faces, common links and winding sectors are retained. In particular u_β can be small uniformly in spatial volume and period.

For any k distinct selected full-weight flags, split according to which b of their faces are negative, use conditional flag independence *given the entire original field* and apply the preceding inequality to those b negative faces. Sum over their locations:
    Pr(all k flags closed)
      ≤ Σ_(b=0)^k binom(k,b) e^(−β(k−b)) u_β^(b/K₀)
      = (e^(−β)+u_β^(1/K₀))^k = a_β^k.
The k=1 bound may be sharpened to e^(−β)+u_β; the multiplicative estimate is what pays dependent strings of closures. At the coarse block level a fully closed magnetic footprint requires the chosen interior flag to be closed. The same moment bound therefore holds for closed footprints. This comparison continues to hold if the electric reset flags are arbitrary, and no independence between plaquettes under the Wilson marginal has been asserted.

## True long crossings, with no Gaussian approximation

Fix a nonwrapping W-by-H planar rectangle of distinct unit spatial plaquettes at that time inside the periodic torus. Treat its squares as sites open when the chosen block magnetic footprint is open. Nearest-neighbor squares share a boundary spatial-link slot in their coarse footprints. Hence a left–right path of open squares is an actual connection in the block graph used by the switching proof, without needing electric flags or a second replica.

If there is no such open nearest-neighbor crossing, there is a top–bottom path of closed squares with edge-or-corner adjacency. This elementary matching-lattice separation can be seen by flooding open squares from the left boundary and tracing the interface separating the flooded squares from the right edge; the closed squares on its far side form an edge-or-corner chain. Any such path can be made self-avoiding and contains at least H sites. For fixed starting top-row square there are at most 8^(k−1) such k-site candidate paths. Use the closure moment on distinct squares; for 8a_β<1:
    Pr(no open left–right crossing)
       ≤ W Σ_(k≥H) 8^(k−1) a_β^k
       = W (8a_β)^H/[8(1−8a_β)].
Thus at any sufficiently large fixed β the probability of an arbitrarily long square crossing tends to one exponentially in its height, independent of the physical Wilson exterior or the original period. The union of two replicas can only increase this connection event. This is stronger than an adverse deterministic configuration, or a marginal bound over a shrinking patch. It refutes substituting a typical-field estimate for the small-connectivity premise at isotropy. A connected event is an upper-bound device in the switch; its occurrence implies **no** nonzero source correlation on its own.

## Falsification decision

A field-independent reset puts even most of the favorable plaquette weight into the open remainder. Optimizing the block length or the constant cannot fix this within the original positive flag representation. Stop trying to extend the anisotropic gap by improved sampling/counting of these flags. A possible next mechanism must compare two field-dependent **normalized** bridge laws or two source insertions and prove a signed/relative cancellation in the dense retained sector. Such a comparison must leave the full neutral exterior and the original physical stress normalization in place. The previously sparse center-disagreement physics concerns different variables; its retained adjoint mean was never paid. Maxwell and hidden-state controls therefore remain, and the inverse-5/2 moment remains open. This note does not claim every positive cluster representation fails.

[Exact replay](verify-wilson-isotropic-reset-flag-percolation-2026-12-20.mjs): 75,579 assertions, including 74,954 exhaustive rectangular matching-lattice crossing patterns and exact binomial closure-envelope arithmetic. It does not sample a Wilson field; the original Wilson input is the identified site-reflection estimate.
