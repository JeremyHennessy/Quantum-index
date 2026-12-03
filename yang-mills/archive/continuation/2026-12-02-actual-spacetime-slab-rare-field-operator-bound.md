# A rare-field operator bound across actual Wilson space-time slabs

December 2, 2026 UTC. This extends the [actual isotropic low-band slice bound](2026-12-02-actual-low-transfer-band-local-action-tails.md) to **arbitrarily placed spatial and temporal plaquettes through an entire time slab**. The bound is relative to the unmarked Wilson transfer norm, with no assumption about a gap, endpoint positivity, independence, or the low spectral band. A useful same-state relative estimate follows if the endpoint vector lies in a known low band. It removes one exceptional-field class; it does not bound the correlations of typical small-action fields.

## A rectangular periodic moment with placements arbitrary in time

Write h_p=1−Re U_p for the actual compact SU(2) face price. Use homogeneous temporal coupling β≥1 and spatial θβ, θ∈[1,2], including θ=1 exactly. Fix a tile side b big enough for every orientation of a face to lie strictly inside a translated tile. Work with spatial side L and temporal count T both multiples of 2b. Let B be an arbitrary set of distinct plaquettes on the rectangular torus, allowed to be near one another, with weights w_p∈[0,2]. There is a uniform δ_0>0 such that for 0≤δ≤δ_0,

    log E_(β,θ;L,T) exp(δβ Σ_(p∈B) w_p h_p)
        ≤ C δ (Σ_(p∈B) w_p) [1+log(2+β)/T].

Here E is the actual bare periodic law. To prove it, color plaquettes by one of the six orientations and the four anchor residues mod b. Each of the fixed number m_b of classes can be placed at a designated interior slot, with no more than one plaquette per tile. Apply Hölder across the classes with exponent m_b. Then apply the [even-slab chessboard inequality](2026-12-02-bare-periodic-joint-circulation-chessboard.md) to the positive bounded tile insertions for that class. This inequality applies on the rectangular torus by the same bounded Hilbert–Schmidt slice-kernel and even-count argument in each coordinate. Unequal fixed couplings in spatial and temporal orientations preserve reflection. The chessboard product treats each slot's own weight: the logarithm of a disseminated moment with no mark at tilt zero is zero and convex as a function of its weight. At tilt 1/2 in units β it is at most the logarithm of the both-couplings-halved partition ratio, because the fully disseminated faces are distinct. Choose δ_0 so m_b δ_0 w_p≤1/2. The [matched tree/forest bound](2026-12-02-actual-low-transfer-band-local-action-tails.md) pays this ratio by exp(CV+C L³ log(2+β)) with V=L³T. Taking the fixed-tile dissemination root and interpolating linearly gives the displayed weight budget. No term depends on the time span or shape of B.

## Reflection turns this moment into a normalized slab operator bound

Fix a time slab of m steps with spatial slice endpoints, m≥1. Let A_δ be its unnormalized integral kernel with the true temporal links integrated, all interior spatial action factors included, half spatial boundary factors at each endpoint, and an insertion exp(δβ Σ_(p∈B) h_p) for k distinct marked faces. B may include any temporal face inside the slab, and any spatial face including either endpoint. Including a marked endpoint's **full insertion** is permitted; its ordinary baseline spatial action is still split into halves. Let T_0 be the unmarked one-step Wilson transfer with top eigenvalue Λ_0. Without the insertion the kernel is T_0^m. The formulas can be written on full slice Haar L² with the gauge projection implicit in integration of temporal links. Both kernels here are gauge invariant at each end, so restriction to the invariant subspace leaves the same nonzero norm.

The kernels are bounded on each finite regulator and Hilbert–Schmidt. The transpose A_δ* comes from reflecting the slab in time, reversing orientation of affected links with Haar preserved. In Tr[(A_δ A_δ*)^N], concatenate the N pairs of original and reversed slabs using the same temporal and spatial integrations as the Wilson torus. At each common slice the ordinary half-weights add to one. Interior marked faces are not duplicated. Some spatial marks at a seam coincide from neighboring slabs; the total multiplicity remains exactly 2Nk and each distinct face has weight at most two. The time count is 2Nm; choose N through multiples that make it compatible with 2b. By the joint moment bound and the exact unmarked normalization Tr[T_0^(2Nm)],

    Tr[(A_δ A_δ*)^N] ≤ Tr[T_0^(2Nm)]
                       exp(C δ · 2Nk [1+log(2+β)/(2Nm)]).

Take 2N-th roots at **fixed** m,L,β and send N→∞. The two trace roots tend respectively to ||A_δ|| and Λ_0^m by the operator norm limit of Hilbert–Schmidt power traces. Thus

    ||A_δ|| / Λ_0^m ≤ exp(C δ k).

The constants are independent of m, L, β and the locations of the marks in that slab. In particular there is no slab-length cost from the transfer away from the marked faces. This is an operator normalization, not a normalization by an unknown fixed-boundary bridge probability.

For a slab event E which forces βΣ_(p∈B) h_p≥H, its genuine event kernel A_E is pointwise nonnegative and is bounded by exp(−δH) A_δ. Pointwise kernel domination bounds the operator norm by testing absolute endpoint functions, even for signed or complex vectors; no false positive-semidefinite ordering of event kernels is asserted. We have the exact-use estimate

    ||A_E|| / Λ_0^m ≤ exp[−δ(H−Ck)].

The same applies to any signed slab multiplier F restricted to E after multiplying the right side by ||F||_∞.

## Full connected bad-field clusters cannot span a physical gap in this tested norm

Call a unit four-dimensional cube bad if any one of its 24 faces has βh_p≥K, where K is a sufficiently large fixed constant. Choose a graph of unit cubes with bounded degree D (for example adjacency by touching). Use the unit cubes all of whose edges lie in the considered slab, with spatially periodic identifications. Under nondegenerate periods a plaquette belongs to at most four such cubes, also at an endpoint.

A bad component of size at least ℓ meeting any of M specified root cubes contains some connected rooted ℓ-set. There are at most D^(2(ℓ−1)) such sets per root, by coding a deterministic spanning tree with its depth-first walk. For a specified set, choose one bad face per cube (at most 24^ℓ choices), and let B be the resulting distinct face set. Then k≥ℓ/4 and its price charge is at least Kk. The slab operator bound and a union of positive event kernels give, after picking K to dominate the fixed walk and assignment counts,

    ||A_(component size≥ℓ meeting the roots)|| / Λ_0^m
        ≤ min(1, M exp(−cℓ)).

The cap at one follows by the same pointwise domination by the unmarked kernel. This is a complete connected bad-cube event in the actual ambient law; the proof does not condition on a field outside a narrow corridor. Even temporal faces and many unrelated time placements are counted together. It also does not require **every** small cell to be good. At a fixed positive physical separation and positive no-wrap clearance, a crossing bad component needs ℓ≥c r/a. A polynomial number of roots at any fixed finite physical volume does not exhaust this error. Consequently this sector also disappears relative to polynomial source envelopes when tested against L² endpoints with verified norm bounds.

For the same nonzero endpoint φ in the actual unmarked spectral band T_0/Λ_0≥e^(−u), the unmarked diagonal amplitude satisfies

    ⟨φ,(T_0/Λ_0)^m φ⟩ ≥ e^(−mu)||φ||₂².

In this case the *relative* rare-amplitude bound with the actual diagonal denominator is at most M exp(mu−cℓ) (and transfers any separate multiplier sup norm as above). It applies to signed or complex φ, with an absolute value on the rare numerator. Taking u=aE and m≈r/a makes the extra factor at most a fixed physical-energy cost. Without that denominator certificate, especially for mutually orthogonal endpoints or raw physical-perimeter loops, the operator bound is not a relative estimate. It does not require that rare configurations are equally unlikely for every **pointwise** conditioned boundary.

## Effect on C, B and D1

The established estimate removes the need for a separate multi-slice exceptional-field bound for the **bare** large-action connected-cluster sector measured in this norm. Unlike the single-slice comparison it covers temporal plaquettes and arbitrary unweighted or qualified source-tested time slabs. It applies before restriction to low transfer energies, although such a restriction gives the stated relative diagonal consequence. It supplies no upper on the complete neutral covariance carried through ordinary low-action configurations, and is not an estimate of the actual stopped/blocked law. A D1 use would still require a proved identification with its full normalized physical scalar insertion, and an interacting upper on the typical sector. A corresponding rare-cluster control is compatible with Maxwell and hidden low-energy spectra. Neutral collective transmission, coherent non-Abelian curvature, arbitrary terminal-depth stability and the first missing trace inverse moment remain open. No spectral threshold or continuum mass-gap claim.

Independent internal review checked rectangular reflection, seam multiplicities, the norm passage and the witness geometry. The [finite slab fixture](2026-12-02-verify-spacetime-slab-event-norm.mjs) checks reflected transfer multiplication, rare-kernel domination and exact plaquette/cube incidence, not the continuum interacting bound.
