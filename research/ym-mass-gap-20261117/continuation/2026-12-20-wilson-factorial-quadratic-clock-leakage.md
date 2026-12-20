# Actual Wilson low-band leakage from the quadratic Schur clock

Track A C/D1 · actual compact SU(2) ordered Hamiltonian, fixed spatial regulator, spatial volume arbitrary · base `1e0587da47e908648ac57e5c3a3f33aa5dca8a00`. This addresses the precise [quadratic clock obstruction](2026-12-20-wilson-schur-linear-clock-false-darkness.md). It proves a local high-spin *clock* bound on the original low band, not a bound on its unchanged scalar stress weight.

## 1. The quadratic rotation factors through the actual discarded low-band tail

Let K=H−E₀ on the physical Gauss space, with genuine bounded potential and the vacuum-relative offset in the [local spin-tail theorem](2026-12-19-wilson-factorial-local-spin-tail.md). Fix a nonempty, finite link patch. Let Q=Q_n cut out the sector with maximum patch highest weight at least n, P=1−Q, and write A=PKP, B=QKP, D=QKQ. Then D≥d:=a n(n+2)−J>0 and ||B||≤J where J is κ times the number of touched plaquettes, counted once. The form domains and gauge covariance are those in the [static reduction](2026-12-19-wilson-static-schur-source.md). Take the entire actual band `Π=1_[0,b](K)` with b<d, including all its multiplicities, and denote H_b=K restricted to this band. Put T=P|Π, Y=Q|Π. The exact shell recursion gives ||Y||≤t_n(b), independent of exterior volume or band rank.

Set S=A−B*D⁻¹B, G=I+B*D⁻²B, M=G⁻¹ᐟ² S G⁻¹ᐟ² (closed form) and V=G¹ᐟ² T. The exact band equations A T + B*Y = T H_b and B T + D Y = Y H_b imply

    S T − G T H_b = −B*D⁻² Y H_b²,
    M V − V H_b = −G⁻¹ᐟ² B*D⁻² Y H_b².                          (1)

For example, the second block gives D⁻¹BT=−Y+D⁻¹YH_b. Substituting into the definitions first gives S T=T H_b−B*D⁻¹YH_b and then G T H_b=T H_b−B*D⁻¹YH_b+B*D⁻²YH_b². Subtract. The low band vectors have their original energies and P preserves the kinetic domain. G is bounded positive with bounded inverse, and V maps into the operator domain of the retimed form by the S T identity; no new clock or finite-dimensional truncation of exterior energy is asserted.

The pullback of the linear clock metric also improves beyond the bare discarded-state norm. If C=Y*D⁻¹Y and E=Y*D⁻²Y, expand the norm of D⁻¹BT to get

    V*V−I = −C H_b−H_b C+H_b E H_b,
    ||V*V−I|| ≤ t_n(b)² [2b/d+(b/d)²].                         (2)

In particular the exact vacuum has its original norm in this metric. Neither formula identifies the full spectra of M and K, and (2) does not assume that C commutes with H_b.

## 2. Separated quadratic clock debit: no counting factor

For any fixed g>b let F=1_[g,∞)(M), and restrict M_h=M|F. Project (1) with F and solve the separated Sylvester equation by the convergent semigroup sandwich. The left operator is ≥g and the right is ≤b; the integral is bounded by 1/(g−b). Because H_b² is on the right and commutes with its own evolution,

    F V = Z H_b²,
    ||Z|| ≤ J t_n(b)/[d²(g−b)].                                 (3)

Here Z is the integral applied to −F G⁻¹ᐟ² B*D⁻²Y, not to its absolute value term by term in an energy basis. Formulation by bounded maps avoids any number of states. The same argument works if the band includes zero; the exact vacuum is annihilated by the right factor.

For a retained test vector w with Fw=w and a positive original shell [b/2,b] this bounds the squared shell norm of V*w by (J/[d²(g−b)])² t_n(b)² b⁴ ||w||². With inverse-fifth weight over the shell the bound is

    32 [J/(d²(g−b))]² t_n(b)² b⁻¹ ||w||².                       (4)

Thus a fixed cutoff generally does not pay the inverse fifth, consistently with the preceding Gaussian countercontrol. On dyadic shells in a fixed energy unit, take b≤min(1,g/2), fix a nonzero J, and start at N with a N(N+2)≥3J+1. For every n≥N the original shell recursion has step ratio at most 1/2, hence t_n(b)≤2^{−(n−N+1)}. Taking n(b)=N+ceil(log₂(1/b)) gives t_n(b)≤b, so the weighted **clock leakage alone** is O(b) for a uniformly bounded hard test family. The constants in (4) then have no volume, shell-rank or high-exterior-energy factor at fixed regulator and patch. With J=0 the coupling term vanishes identically. This is not freedom to apply a different source, patch or fitted clock and infer the original mass measure: a use in an original-source argument requires the actual original source decomposition at each cutoff and uniform control of all its other terms.

## 3. Decision and scope

The new bound isolates one physical mechanism: the hard-to-soft clock rotation costs the *true low-state high-spin occupation*, not generic O(J²/d³) clock proximity. It survives the prior inverse-fifth counterexample only by making that actual occupation small on a moving cutoff; it does not predict that the complete signed Wilson mark lies on the hard side of M. Proving uniformly that its surviving low component is small, while retaining collective exterior correlations, is the remaining C/D1 task. The estimate is for one fixed patch at a fixed spatial regulator: do not replace the physical thermals, sum over extensive patches by an unproved independence assumption, or take the isotropic continuum from it. Maxwell, gapless-log, and hidden neutral sectors can survive entirely on the retained side. No vacuum-source inverse-moment, physical threshold or mass-gap conclusion follows.

[Exact replay](verify-wilson-factorial-quadratic-clock-leakage-2026-12-20.mjs): 8,568 rational checks on 357 noncommuting two-by-two retained/eliminated block systems, with two distinct exact low energies and independently prescribed orthonormal embeddings. These verify the block identities and normalization algebra, not the analytic Sylvester bound or the SU(2) spectrum.
