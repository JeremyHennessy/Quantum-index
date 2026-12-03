# A volume-uniform short-lag plaquette anchor in the actual Wilson vacuum

**December 1.** Actual compact isotropic SU(2), finite connected ordinary nondegenerate spatial regulators first and any fixed β>0. This removes the global magnetic norm from the [strong-coupling cube anchor](2026-12-01-strong-coupling-open-cube-vacuum-anchor.md) at one or any fixed number of lattice delays. It does not remove the physical-time or normalization obstruction.

## The true ground equation yields only a local ratio

On spatial link Haar space, K is the ordinary Markov-normalized temporal-gauge product convolution, with one-link kernel k(x,y)=exp(β x·y)/z_β in unit quaternion coordinates. M is the multiplication by square root of the ordinary spatial Wilson weight. Both commute with local spatial gauge transformations, so the physical ground Ω of T=M K M can be used as an invariant positive function in the same unprojected product equation. This use of the true physical restriction is compatible with the [actual Wilson transfer construction](https://bib-pubdb1.desy.de/record/396349).

Let E_p denote the four spatial links in one face p and N_p the number of spatial plaquettes touching those links. Let B_p=exp(2β(N_p+4)). The function z_0=MΩ satisfies z_0=Λ^−1 M² K z_0 and is positive. If input X differs only in the four links of E_p, its ratio changes by at most B_p: M² counts local spatial plaquettes and K counts only the four changed link factors before its integral against positive z_0. This never pays the norm of the action on the entire volume. For a usual interior square of a cubic torus with side at least 3, N_p=13.

## Integrate the outside with a positive Gram factor

Write K=K_in K_out for the four marked links and all others. Use the exact positive one-link Gaussian feature, with g a standard four-dimensional Gaussian,

    φ_g(x)=z_β^(−1/2) exp(sqrt(β) g·x − β/2),
    E_g φ_g(x)φ_g(y)=k(x,y).

Let W apply this product feature on the outside links and retain the marked links as ordinary variables. Then W*W=K_out and W commutes with functions of the face links. **One does not assume the operator square root of K_out has a positive kernel.** For each fixed bank value ξ, z_ξ=W z_0 is positive as a function of the four inside links and inherits their same ratio bound B_p because the outside integration kernel is positive and does not depend on the inside link values.

Take F to be the fundamental face character, Haar mean zero and Haar norm one, with |F|≤2. It is an eigenfunction of K_in with eigenvalue r₁⁴, r₁=I₂(β)/I₁(β), since it has spin one-half on each of the four links. Let A=F−⟨F⟩_vac. For each ξ choose a_ξ to be the mean of F against z_ξ dHaar and u=F−a_ξ. Then ||u||²≤5 and

    ⟨u,A z_ξ⟩ = ∫ (F−a_ξ)² z_ξ dHaar ≥ min z_ξ ≥ ||z_ξ||₂/B_p.

The equality uses ∫u z_ξ=0, not an assumption that the vacuum mean and the local weight's mean agree. On span{1,F}, K_in≥r₁⁴ in quadratic form, and it is nonnegative on the orthogonal complement. Project against u and integrate ξ. Because Λ=∫⟨z_ξ,K_in z_ξ⟩ ≤∫||z_ξ||², the outside norms cancel:

    C_vac(1) = Λ^−1∫⟨A z_ξ,K_in A z_ξ⟩ ≥ r₁⁴/(5 B_p²).

Spectral Jensen gives C_vac(n)≥C_vac(1)^n/4^(n−1) for n≥1, since C_vac(0)=Var_vac(F)≤4. In particular the true lag-two covariance has a strictly positive quantitative lower bound **uniform in the spatial volume at fixed coupling**. This extends the nonzero anchor to larger boxes and all positive couplings at fixed integer n, rather than certifying an open-boundary error there.

The one-step bound also applies to a symmetric open pair with equal outer buffers b at both ends, with the actual connected mean of that pair. Replace Ω by T^b M1 and divide the two-insertion term by ⟨T^b M1,T T^b M1⟩. For b≥1 the same local ratio follows from the outermost transfer equation, and b=0 uses M² directly. The two means agree by reflection. This does not estimate the *difference* from the stationary vacuum; in particular it does not certify an open lag-two signal.

## Scope and tests

[Fixture](2026-12-01-volume-uniform-local-anchor-fixtures.mjs) verifies 13 touching faces on four periodic sizes and 512 finite positive-weight witness identities, including arbitrary rather than matched vacuum centering. Separate internal review verified the gauge restriction, positive auxiliary factorization and volume cancellation. The result supplies a true nonzero fixed-lattice-lag anchor without a weak-coupling chart or extensive magnetic cost. Its local factor still decays like exp(−68β) for C(1) in the interior before the harmonic factor; iterating Jensen to n≈physical time/a makes it useless for fixed physical distance. It does not supply a nonvanishing *physical* source norm or an upper decay rate.

**Next:** seek a continuous/source-weighted local comparison that does not pay worst-case action ratios for a fixed physical packet, or a qualitatively different transport argument. Do not report this theorem as a continuum anchor or mass gap.
