# Bound the dependence of a physical positive-time packet on signed transfer-boundary data

**Scope:** true stationary Wilson cylinder at each fixed spatial dyadic regulator first. This strengthens the [one-band result](./2026-12-01-one-sided-temporal-quotient-chain.md) in an asymmetric direction: the earlier observation can see the full SU(2) field, not merely its quotient. The future observation may be a full Wilson curvature packet, but not charged under a flat center twist.

Use a full chronological quotient band S separating signed earlier links P and later links L. Let A be faces meeting L, let H be the adjacent faces outside A, and assume P- and L-incident faces are more than w layers apart. The opposite time end is sufficiently far from the band. Let Y be any fixed finite selection of full earlier links and let Z be later links on a finite complete time slab modulo multiplication by flat mod-two link cochains on that slab. In particular later bounded Wilson plaquette packets and contractible loop traces are functions of Z. A fundamental loop winding around a periodic spatial direction is not generally a function of Z.

The stationary comparison is

    E TV(Law(Y,Z|Q_S), Law(Y|Q_S) × Law(Z|Q_S))
       ≤ ε = min(1, |H| τ_vac^w/400),

with the actual vacuum tail and counting parameter from the one-band result.

## A primitive chosen to vanish on the signed side

On a finite free-open-time cylinder draw two full Wilson replicas sharing only Q_S. Write links using the same measurable quotient section and center link signs σ,σ′. Select every *reference-curvature* disagreement component of dσ versus dσ′ meeting A. On the good event each stays at distance less than w from A, hence away from the entire earlier region. Their union C is closed and zero on all faces up to a complete spatial slice on the earlier side. Choose α_0=0 and all spatial α on the left end zero, then integrate α_i(t+1,x)=α_i(t,x)+C_(0i)(t,x). Closure propagates the spatial face equations, so dα=C and α is zero on earlier links. The primitive depends deterministically on C, not on either replica's otherwise-free choice of lift. Verified 79,872 cochain face identities and 24,576 untouched earlier-edge positions on 32 spatially periodic four-dimensional open fixtures.

Toggle σ and σ′ by α, and swap the two later **quotient** fields. This leaves Y fixed and is a measure-preserving involution. Face energies in the later region exchange (reference signs exchange there whenever they differ); earlier signs and quotients are unchanged; where only Q_S is read, exchanging signs leaves the pair energy invariant. On the later slab, the new first field has the old second quotient and the old second face signs. Its local link difference from that field is flat, so the Z-orbits agree. Here one must quotient by all flat center cochains, not just site-center gauge, since the later slab has spatial winding cycles. A contractible local box would require only the latter. The complement of the good event is paid for by the same w connected differing faces entirely in the shared band and the two true marginals. The finite-window TV passage and conditional product continuity are as in the earlier stationary notes.

## The actual physical boundary vector

For a bounded future real F(Z), let Y=X_0 be all signed spatial links on the reference transfer slice before the band. In the positive stationary transfer representation the future observable creates the physical state ψ_F(X_0)=E[F|X_0] for gauge-invariant F (subtract the vacuum for centered vectors). This is the one-sided Markov representation in temporal gauge: gauge fixing the intermediate temporal links preserves gauge-invariant marks and the full spatial slice law. Let f_S=E[F|Q_S]. By the joint bound followed by conditional Jensen,

    ||ψ_F−E[f_S|X_0]||₂ ≤ 2 ||F||∞ sqrt(ε).

In detail, the L² difference of E[F|Q_S,X_0] from f_S is bounded by 4||F||∞² times the averaged conditional TV, and projection onto X_0 is a contraction. Both are true conditional laws, not a free boundary truncation. If the band lies strictly at positive time, E[f_S|X_0] is itself the physical state of a quotient-only band observation; the gauge-invariant version follows by equivariant conditional expectation. This allows transferring bounded contact-projected plaquette packets to band representatives in the **physical Hilbert norm**. Such a projected packet depends on local plaquette staples and is invariant under flat twists on its whole enlarged supporting slab. Finite polynomial norms can be paid by a band width slowly growing in lattice units while its physical width shrinks, with the two marks kept separated. No assertion of density in a continuum Hilbert space or of convergence of a particular calibrated stress packet follows.

This strengthens the sign elimination across the true transfer boundary without ever claiming the representative is a function of the quotient on **one** exact time slice. The conditional prediction f_S can still retain slow continuous directions. Next test an actual positive-time norm or transferable spectral window for a concrete band mark rather than another reduction of discrete signs.