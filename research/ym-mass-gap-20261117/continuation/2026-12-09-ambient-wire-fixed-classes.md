# Exact fixed space of the positive antipodal Wilson wire kernel

December 9 UTC · Track A C, finite compact regulator. The [actual positive ambient wire construction](2026-12-09-positive-ambient-wilson-wires.md) exhibited eight conserved center-flux classes. Here they are shown to be the **only** communicating classes at every finite nonaliasing cubic spatial torus, every positive isotropic Wilson coupling, and every allowed antipodal period. There is no additional exact invariant neutral wire variable within a fixed flux class. This is a finite magnetic mixing result for the complete ambient bare-wire law, not a uniform contraction, continuum spectral estimate, or statement about the complete native stress source.

## 1. Clock invariance of the overlap components

Use the same real rank-one Wilson frame on the gauge-invariant slice Hilbert space:

    T = sum_ω a_ω |F_ω><F_ω|,   a_ω>0,
    F_ω = M O_ω,   M²=exp(β sum_(p spatial) Re U_p).

Discard zero-coefficient patterns. Each product of finitely many allowed strand circuits occurs as a product O_ω: append labeled strands for every traversal and pair their touching ends along the prescribed circuits. Shared links, intersections and even repetitions cause no obstruction. The positive Taylor coefficient of this pairing suffices. Each frame function is nonzero (positive near identity). Trace-norm convergence and the strictly positive gauge-projected transfer are as in the [prior ambient calculation](2026-12-09-positive-ambient-wilson-wires.md) and [Lüscher's transfer construction](https://bib-pubdb1.desy.de/record/396349). Equivalently the operator argument below takes place on the positive support of T, which contains every frame vector.

For a real p≥0 join two patterns if <F_ω,T^p F_η> is nonzero. For a component D at p, the spans of v_ω=T^(p/2)F_ω from D and its complement have orthogonal closures. If P_D projects onto the first, it commutes with T^(p+1)=sum_ω a_ω |v_ω><v_ω|, since every summand reduces P_D. Functional calculus gives commutation with T and T^(p/2). Injectivity on the positive support gives P_D F_ω=F_ω in D and P_D F_ω=0 outside. Thus there is no crossing at p=0. Conversely any component of the p=0 graph reduces T by the same reasoning, so has no crossing at any p. The component partitions coincide. Individual edges may disappear, as the exact fixture shows. This comparison gives no lower bound for an edge at positive p.

## 2. Construct a two-edge connector at zero clock

Take two wire patterns ω,η with the same mod-two total spatial winding q. In a deterministic spanning-tree gauge, condition on the tree variables and fix the root gauge. The co-tree coordinates u_e before inserting the action are independent probability Haar, by left/right invariance. For each co-tree edge the fundamental circuit γ_e completed by the tree has normalized trace x_e=Re u_e in these coordinates. Use a true frame product

    R_k = product_(e co-tree) x_e^(2k),   O_(ζ_k)=O_η R_k.

This is a wire with the same flux as η, since all added circuits occur with even multiplicity. The edge η--ζ_k always has strictly positive unshifted overlap: M² O_η² R_k is nonnegative and positive on an open neighborhood of the identity.

For the other edge divide the unshifted overlap by the positive Haar integral of R_k. This is the expectation of M² O_ω O_η under independent co-tree Haar laws tilted by x_e^(2k). Each converges to the equal mixture of I and −I, the only two maxima of |x_e|. More quantitatively, x_e² under tilt has beta parameters k+1/2,3/2 by sphere Haar on S³. If z_e=sign(x_e) then E||u_e−z_e I||_op ≤ sqrt(3/(k+2)): the squared chord is 2(1−|x_e|)≤2(1−x_e²), and one applies the beta mean and Cauchy–Schwarz. The discrete signs are exactly uniform independent.

On these central configurations M² O_ω O_η becomes exp(β sum_p χ_(b_p)(z))χ_v(z), where b_p is the mod-two plaquette boundary projected onto co-tree coordinates and v is the sum of the two patterns' cycles there. Equal winding means the difference is a sum of plaquette boundaries: the cellular first homology of the 3-torus over F₂ is precisely the three winding bits. Dropping tree edges is injective on cycles (a cycle supported in a tree is zero). The sign expectation is then exactly

    C_v=(cosh β)^(#plaquettes) sum_(S : xor_(p∈S) b_p=v) (tanh β)^|S| > 0.

Expand each central magnetic factor as cosh β times (1+tanh β χ_(b_p)); at least one bounding set S contributes. This includes all cancellations in the original SU(2) overlap through its concentrating limit; it is not positivity of an arbitrary unsigned SU(2) product or a replacement of the ambient sampling law by an Ising approximation.

The error of this replacement for the normalized overlap is at most

    exp(β #plaquettes) (J+4β #plaquettes) sqrt(3/(k+2)),

where J counts co-tree traversals in the words of O_ω O_η. Telescope unitary products in operator norm, then products of normalized trace values bounded by one. Use the exponential's Lipschitz constant exp(β #plaquettes) on its range for the magnetic factor; each plaquette has at most four visits. Making this error smaller than any one positive summand in C_v gives a finite exact positive overlap ω--ζ_k, with an explicit, potentially very large, k. No uniform probability is claimed for this long wire.

The center symmetry eliminates cross-flux overlaps, also after T^p. Thus all and only the known eight winding classes are the components. This uses the full spatial magnetic multiplication M²; symmetry alone gave only the lower bound of eight. Classical strand pairings are in [Benassi–Ueltschi, §6](https://link.springer.com/article/10.1007/s00220-019-03474-9), and the ordinary flux-sector Fourier correspondence in [de Forcrand–von Smekal](https://arxiv.org/abs/hep-lat/0107018). No priority claim for the assembled result.

## 3. Ambient wire consequence and sharp remaining limit

For the original antipodal period N=2p+2, use the original Z and physical marginal π_ω=a_ω<F_ω,T^(N−1)F_ω>/Z>0. The joint law is J_(ωη)=a_ω a_η |<F_ω,T^p F_η>|²/Z. On ℓ²(π) its Markov operator K_opp obeys

    <h,(I−K_opp)h>_π = (1/2) sum_(ω,η) J_(ωη) |h_ω−h_η|².

It vanishes precisely for functions constant within each flux class; the fixed space has dimension eight. K_opp is a positive self-adjoint contraction by the original frame argument. Its powers converge strongly to the sector means at every fixed regulator by the spectral theorem, with no rate asserted. These powers iterate an **auxiliary** opposite-seam transition, not Wilson time evolution.

This does not remove the covariance of the sector means of normally ordered wire counts. It also does not bound source overlap with slow neutral modes. The wide long words in the connector have no paid uniform **relative normalized probability** at fixed physical separation and refinement. In fact even positive rank-one frames with one class need not contract uniformly. Use e_1,e_2, ε(e_1+e_2), ε(e_1−e_2) and their frame T=(1+2ε²)I. This connected frame has eigenfunction values (1,−1,0,0) of eigenvalue 1/(1+2ε²) at every clock. That is an abstract negative control, not an actual Wilson coupling claim. Maxwell, logarithmically soft spectra, hidden physical low-energy states, and rare source-normalization failures remain compatible with this result. Both the actual collective exterior transmission and inverse-5/2 stress moment remain open. The next test is quantitative source-weighted within-sector contraction or an exact failure for the native source, not another connectivity certificate.

[Exact arithmetic fixture](verify-ambient-wire-fixed-classes.mjs): 3,840 boundary-span/winding controls across four periodic tori, 144 character-expansion identities, 84 exact ambient marginals, 21 component-preserving clock checks (including a disappearing edge), and 11 exact slow-contraction controls. The fixtures check algebra and negative examples; the proof above supplies the compact-law inference. Separate mathematical referee pending. No change to frozen manuscript/readiness, phase gates, production, or mass-gap status.
