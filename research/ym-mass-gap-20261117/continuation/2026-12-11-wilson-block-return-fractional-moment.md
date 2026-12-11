# Ward-bounded exact channel removal cannot pay the next fractional inverse moment

December 11, 2026 UTC · Track A C/D1 · exact base c4ed9355ed9bf651d119c50f66eee5ef3609f455.

**Result and scope.** The [previous two-band Wilson test](2026-12-10-wilson-two-band-source-return.md) rules out a single unweighted source return subtraction. There is a stronger obstruction when the source has **already paid its inverse-second-moment budget**. For an arbitrary exact source space with a uniform matrix inverse-second bound, the Schur return, in a fixed explicitly matched source metric, preserves divergence of the inverse-5/2 moment up to a bounded error independent of the rank. A first time difference of the same complete original-period interacting compact Wilson source supplies a concrete bounded-inverse-second, divergent-inverse-5/2 family. This is a quantitative obstruction to a frequency-blind channel subtraction, not the missing isotropic normalized stress bound. The Bohr variable used in that Wilson control is not the physical invariant mass squared without additional proof.

## 1. Exact operator statement with the matrix Ward bound

Let L be positive, bounded, and injective, with ||L||≤M, on the full source Hilbert space. Any genuine exactly zero sector is projected out before this statement; no small positive eigenvalue is suppressed. Let J identify an arbitrary closed proposed source subspace isometrically, P=JJ*, Q=1−P, C=QLQ on Ran Q, and B=QLJ. Assume

    M_2(0)=J* L^(−2) J ≤ W I                                         (A)

as a quadratic-form bound on the entire chosen source space, not just separately estimated diagonal entries. In particular Ran J lies in Dom L^(−1). Put G(t)=J*(L+t)^(−1)J and M_k(t)=J*(L+t)^(−k)J, and R_k(t)=B*(C+t)^(−k)B. The compression C has no kernel: a zero form of C gives a zero form of L on the same vector. There is a norm limit G_0=G(0) with M^(−1) I≤G_0≤√W I and 0≤G_0−G(t)≤tWI. The latter is the scalar spectral inequality s^(−1)−(s+t)^(−1)≤t s^(−2), applied before compression.

At every t>0 the exact block resolvent gives

    R_1(t)= J*LJ+tI−G(t)^(−1).

This is the classical Schur formula; see [Damanik–Pushnitski–Simon, Proposition 2.14, PDF p. 27](https://arxiv.org/pdf/0711.2703#page=27) for coefficient stripping with block Jacobi matrices. No Jacobi recurrence, scalar diagonalization, regular density, or invertibility of B is assumed here. Differentiation twice in the open resolvent domain (using G′=−M_2) gives the two exact *noncommuting* identities

    G(t) R_2(t) G(t) = M_2(t) − G(t)^2,                             (1)
    G(t) R_3(t) G(t) = M_3(t) − M_2(t) G(t)^(−1) M_2(t).           (2)

Each R_k is positive by its actual complementary spectral measure. Formula (1) extends in bounded quadratic forms at t=0 by monotone convergence, boundedness from (A), and G(t)→G_0 in norm. Thus G_0 R_2(0)G_0=M_2(0)−G_0². The existing Ward budget genuinely survives the matched return, with this exact finite subtraction.

## 2. The next inverse moment cannot vanish by such a removal

For every vector x in the source coordinates, compare the original measure of Jx for L with the return measure of B G_0 x for C. The congruence here is fixed at t=0, not optimized separately at every scale and not chosen using the result of an inverse-5/2 test. Write I_orig and I_ret for the positive inverse-5/2 integrals of these two measures.

For 0<t≤1, G(t)^(−1)≤(M+1)I, ||M_2(t)||≤W and ||M_3(t)||≤W/t. Positivity in (2) gives ||R_3(t)||≤(M+1)²W/t. The two errors in replacing M_3 by G_0 R_3 G_0 are therefore bounded in operator norm:

    ||M_2 G^(−1) M_2|| ≤ (M+1)W²,
    ||G_0 R_3 G_0−G R_3 G|| ≤ 2(M+1)² W^(5/2).

The second line uses G_0−G=O(tW) once and ||G||,||G_0||≤√W. No multiplication of inequalities in an unspecified order occurs. For t≥1 both integrands without the power of t are bounded by (1+M²W)t^(−3). The elementary Mellin formula is

    ∫_0^∞ t^(−1/2)(s+t)^(−3) dt = (3π/8)s^(−5/2)  for s>0.

It follows that the difference of the **regulated** moments obtained by starting this t-integral at any δ>0 has a rank-independent absolute bound C_M(1+W)^(5/2)||x||². There is no subtraction of infinite quantities: extend by monotone convergence, so one moment is finite exactly when the other is finite, and in the finite case their mapped difference is uniformly bounded if W is bounded. This rule covers singular or discrete spectral weight, not just a density in a smooth continuum.

A sharper one-sided cost improves the useful obstruction when W gets large. Set h=(1+W)^(−1), H_t=G R_3 G, and D_t=(G_0−G)G^(−1). Then G_0 R_3 G_0=(I+D_t)H_t(I+D_t)*, with ||H_t||≤W/t, ||D_t||≤(M+1)tW. For t≤h, (2) bounds

    ||G_0 R_3 G_0−M_3(t)||
       ≤ (2||D_t||+||D_t||²)W/t+(M+1)W²
       ≤ C_M W².

Integrating up to h costs O_M(W²√h). On t≥h the return integrand is nonnegative and the original one is at most W/t, giving original cost ≤2W/√h before the numerical Mellin divisor. Hence, uniformly also for the δ-regulated moments,

    I_orig(x) ≤ I_ret(G_0 x) + C_M(1+W)^(3/2)||x||².               (3)

Here I_ret(y) uses amplitude B y. This is an additive, usable estimate, not a comparison of two arbitrarily normalized low-energy eigenvalues. If the return were uniformly inverse-5/2 bounded on *all* normalized proposed channels while the original x cost diverges, (3) forces a diverging matrix Ward norm (or failure of the exact source/operator matching). The proof is independent of the rank, so growing the number of channels alone does not avoid it. For a projection onto exact soft eigenvectors B may be zero, but then (A) fails uniformly. That is why it would be incorrect to apply the conclusion to arbitrary untested channel selections.

## 3. A Ward-bounded compact Wilson family for the obstruction

Take the exact positive original-period anisotropic SU(2) transfer of the [two-band control](2026-12-10-wilson-two-band-source-return.md#2-two-separated-soft-bands-from-one-actual-compact-wilson-mark), not the Gaussian flat-holonomy approximation. It has the period-seven spatial torus, original temporal β_i=β+d_iβ²η with (d_x,d_y,d_z)=(1,3,0), the positive isotropic magnetic multiplier with η=β^(−8), and spacing a=β^(−1). The spectral gap above the vacuum is bounded away from zero in physical units. Use the exact mark J_phys={V_p,A}/2 with V_p the sum of the two disjoint central plaquette trace multipliers and A the normalized physical transfer. Use the entire strictly forward guarded vector w_β of [that control](2026-12-10-wilson-two-band-source-return.md#3-carry-the-complete-original-period-normalization-and-both-common-energies), including all common energies. Its squared norm is bounded above uniformly by the original trace estimate. It puts a nonzero bounded-below weight in at least one of the two positive soft frequency bands of order ε=βη, with both endpoints tending to energy 12.

We also need actual hard weight for normalization after a time difference; this does not follow from positivity of the two soft weights. At η=0 let Ω_0=1 be the constant Gauss singlet, and let χ_p be the unit fundamental trace of a contractible plaquette. The Haar product, or the disjoint loop tree gauge, gives the orthonormality of the two distinct χ_p and V_p Ω_0=(χ_(p1)+χ_(p2))/2. The unperturbed normalized temporal operator K_0 has eigenvalue r_1(β)^4 on each, with β(1−r_1^4)→6. For the specified actual anisotropic perturbation, ||A−K_0||=O(βη), by the same one-link Bessel/L¹ derivative and bounded spatial multipliers used in the two-band proof. The top state Ω_β converges to Ω_0 up to phase: the original top is separated by order 1/β and the perturbation is o(1/β). The spectral distance of eigenvalues outside the true energy window [5,7] from r_1^4 is bounded below by c/β; the quasimode residual of each χ_p is O(βη). Consequently their leakage norm from that **whole actual window** is O(β²η). No need to split any accidental degeneracy inside the window. On applying the actual mark to the actual vacuum,

    J_phys Ω_β=(1+A)V_p Ω_β/2,

whose projection onto the hard window has norm bounded below. The retained original-period trace Z_N has a bounded positive limit and the fixed guard factor is bounded below on [5,7], so w_β has a hard positive-frequency norm bounded below there as well.

Choose a fixed positive delay inside the untouched guard, with compatible lattice delay Δ_β→Δ>0 and a period large enough to retain that guard. On the exact strict-forward Bohr space define L_β by multiplication by s=1−exp(−Δ_β ω), so M≤1 and L_β has no zero kernel there. The first difference of the same bounded insertion in the forward representation is L_β w_β; this uses the original time clock, not an auxiliary heat-bath eigenmode. Define its unit vector v_β=L_β w_β/||L_β w_β||. The hard-window weight ensures that the denominator is bounded above and away from zero. Hence

    ||L_β^(−1) v_β||²=||w_β||²/||L_βw_β||² ≤ C,
    I_orig(v_β) = ⟨w_β,L_β^(−1/2)w_β⟩/||L_βw_β||²
                 ≥ c ε^(−1/2).                                     (4)

The lower bound uses the actual soft band for the original source, with s∼ε on that entire band. This is a genuine compact-Wilson family with a uniform Ward-level cost, unlike the comparison on the undifferenced source. Every exact source subspace containing v_β and satisfying uniform (A) leaves the matched divergent return, irrespective of rank. More quantitatively, if all return directions of unit coordinate norm had a uniform inverse-5/2 bound K, (3)–(4) and ||G_0||²≤W would require K W+C(1+W)^(3/2)≥c ε^(−1/2), hence W≳ε^(−1/3) along that claimed removal scheme. This finding is about forward **Bohr-weighted** neutral source directions in the actual control. Neither the timed difference nor the choice of mark is asserted to equal the physically normalized native isotropic trace.

## 4. Checks and strategy

An independent direct-inverse fixture below counts 960 exact matrix identities, including 220 trials where the compressed G and M_2 do not commute and 80 unsoftened Ward comparisons. A two-channel rotating hard/soft family keeps the tested Ward trace below 13.5 while both correctly matched inverse-5/2 moments grow together (six numerical refinements, finite difference between the two); these are not an approximation of the actual Wilson model. An exact soft-eigenvector removal with B=0 and divergent Ward cost witnesses the necessity of the uniform hypothesis.

For a logarithmically improved negative control dμ(s)∝s^(3/2)[log(1/s)]^(−γ)ds near zero, the inverse-second moment is finite while the inverse-5/2 threshold is γ>1. It is unchanged by any matched removal under (A). The argument also permits gapped and massless transverse controls and says nothing about source-invisible states outside the proposed subspace. The obstruction is therefore *not* mass generation, neutral magnetic sign improvement, or a bound on rare normalized source contributions. The complete isotropic interacting retained-law source weight and common-state threshold remain open. In the prescribed physical problem the next mechanism must establish a genuinely stronger bound **before** or independently of frequency-blind return elimination, or demonstrate a justified channel comparison with the normalization and Ward cost paid. Do not add more intermediate source directions and call that decay.

[Exact and numerical fixture](verify-wilson-block-return-fractional-moment.mjs). Internal derivation and separate exact arithmetic route only; no external referee or priority claim.
