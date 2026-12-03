# Actual isotropic low transfer states pay local large-action tails uniformly

December 2, 2026 UTC. This is a nonperturbative estimate at the **fixed isotropic Wilson law**, not an average over nearby couplings. It controls exceptional magnetic fields for every state in a low **physical transfer** band, including coherent superpositions, using actual local deformations only to prove the estimate. It supplies a noncircular localized transfer comparison in that band, but not control of the covariance of typical small-curvature neutral fluctuations or a stable choice of vacuum within the band.

## Arbitrary localized lowering has a bounded cost per marked plaquette

At fixed spatial L and β≥1, use the periodic SU(2) Wilson transfer of the previous [anisotropy note](2026-12-02-periodic-neutral-layer-anisotropy-averaged-bound.md). Take homogeneous temporal β and homogeneous spatial θβ, θ∈[1,2] (θ=1 included). Let B be **any** set of k distinct spatial faces in one slice, and put A_B=βΣ_(p∈B) h_p, a nonnegative multiplication operator on a slice. The normalized transfer is not changed in the statement of the eventual tail. Temporarily lower the coefficient of just these faces on every time slice by δβ; write Λ_−δ for the top eigenvalue for this actual periodic spatial transfer. The one-step sandwich relation is exact:

    T_−δ = exp(δ A_B/2) T_0 exp(δ A_B/2).

Work on compatible rectangular periods: fix b large enough to house one interior spatial face, take L a multiple of 2b and T→∞ through multiples of 2b. At finite T, color the marked plaquettes repeated at every time by (spatial orientation, all four anchor residues mod b). There are a fixed number m of colors. For each color choose a translated fixed tile grid with the common representative face strictly in the tile interior. There is at most one mark of that color per tile. The orientation and translation need not agree across colors. Use Hölder with m factors so the exponent for one color is at most m δ_0 β times its sum of prices; take fixed δ_0≤1/(2m).

For each such color apply the [even-slab chessboard estimate](2026-12-02-bare-periodic-joint-circulation-chessboard.md) to its positive tile insertions exp(m δ_0 β h_p). Its kernel proof is unchanged by the homogeneous θ weights since reflections preserve spatial/temporal face classes. Each fully disseminated tile has one selected interior face, possibly reflected, and these faces are distinct. Thus the disseminated weight spends at most half the action on those faces; all remaining faces spend none. It is bounded by the unmarked partition with **both** couplings halved. The full ratio (both couplings halved over actual baseline) is at most exp(CV+C L³ log(2+β)), V=L³T: use the tree Haar cap lower in the denominator and keep only the open temporal chains for the numerator, exactly as in the [matched periodic comparison](2026-12-02-bare-neutral-star-center-fiber-adjoint-reduction.md). Its fixed-tile root is at most exp(C_b[1+log(2+β)/T]). It follows, with multiplicities paid only through Hölder, that the original exponential moment at δ_0 is at most exp(C kT[1+log(2+β)/T]). No stochastic independence between tiles is assumed. Convexity of the logarithmic moment and its zero value at zero give, for all 0≤δ≤δ_0, the same estimate with C δ in place of C (absorbing δ_0^(-1) in C). Taking T→∞ at each fixed L, β is a top-eigenvalue limit for positive trace-class transfers. Therefore

    0 ≤ log(Λ_−δ/Λ_0) ≤ C δ k.

This is uniform in the position and shape of B and in L,β on the qualifying pages. It does not assert temporal moment control for a changing shape in the operator statement or a comparison with an already-blocked law. The exponential tile comparison at finite T did not use a volume gap.

## Operator bound on every low-band state

Let Π_u be the spectral projection of the actual unperturbed T_0/Λ_0 onto [e^(−u),1], u≥0. This is the spatial **Wilson transfer**, not an auxiliary link-update operator. Positivity gives T_0≥e^(−u)Λ_0 Π_u. From T_−δ≤Λ_−δ I and the exact sandwich, congruence gives T_0≤Λ_−δ e^(−δ A_B). Combining the two inequalities yields

    Π_u ≤ exp(u+C δ k) e^(−δ A_B),
    ||exp(δ A_B/2) Π_u||² ≤ exp(u+C δ k).

The second line is another congruence (equivalently the norm of exp(δ A_B/2)Π_u exp(δ A_B/2)). For *any* normalized vector φ in this spectral band, |φ|² in slice Haar therefore has moment E_φ exp(δ A_B) ≤ exp(u+C δ k). This includes signed or complex source vectors after taking their squared modulus and permits arbitrary superposition within the band. No assumption that φ is a positive tilt of the stationary law enters.

For D_B={all selected h_p≥ε}, so A_B≥βε k on D_B, the explicit uniform compression bound is

    ||Π_u 1_(D_B) Π_u|| ≤ exp[u−δ k(βε−C)].

More generally 1_(A_B≥Ck+x) costs exp(u−δx) as a squared relative norm. The exact isotropic fixed-coupling statement is useful even when u=aE on the physical transfer clock: when β/log(1/a)→s>0 and kε sufficiently large, the displayed exceptional part can pay a specified polynomial normalization. For a single bad plaquette there is no such arbitrary-power claim. Also B is a set of **purely spatial faces in one time slice**, not an arbitrary source in a space-time slab, and this is not a signed two-marker bound. Under isotropy one may choose the transfer axis by rotation on compatible isotropic geometries, without changing this planar support restriction. There is no defect suppression asserted on the complementary high-transfer-energy space.

## Localized transfer shifts and their sharp limitation

A matching high-band leakage bound does not require the perturbed vacuum gap. For an upward perturbation s≥0 on B write D_s=exp(−sA_B/2), K_0=T_0/Λ_0 and K_s=T_s/Λ_s. From the nonnegative perturbation and convexity of log Λ_s (finite periodic proof followed by T→∞), the local pressure estimate implies 0≤log(Λ_0/Λ_s)≤C s k. The preceding exponential tail also gives ||A_B Π_u||≤C(k+u+1) by integrating P_φ(A_B>Ck+u/δ_0+x)≤exp(−δ_0 x). Since 0≤D_s≤I and |1−e^(−sA_B/2)|≤s A_B/2, we obtain

    ||(K_s−K_0) Π_u|| ≤ C s (k+u+1) exp(C s k).

For the proof, in D_s K_0 D_s−K_0 write D_s K_0(D_s−I)+(D_s−I)K_0 and use K_0Π_u=Π_u K_0, then account for Λ_0/Λ_s. For the original ground vector ψ_0 this bounds ||(I−K_s)ψ_0||; its projection onto the part of K_s below 1−v thus has norm at most the residual divided by v. This is a finite noncircular comparison **above** a prescribed tilted low-energy cluster. For the full homogeneous perturbation k is volumetric; the bound is genuinely local only for a localized B.

It does not control which vector inside a nearly degenerate cluster is the perturbed ground. The [positive two-state sandwich](2026-12-02-periodic-neutral-layer-anisotropy-averaged-bound.md) gives a sharp obstruction: start with off-diagonal ε and ground (1,1)/√2, and penalize the second coordinate with s→0 and ε/s→0. The new ground tends to (1,0), even though the operator residual of the original ground goes to zero. This countercontrol is not a Wilson counterexample. It shows why low-band exceptional-field control and localized leakage do not transfer the previously averaged susceptibility to the prescribed isotropic vacuum.

## Effect on the proof obligations

This advances C and the rare-field part of B: low-energy vectors of the **actual** fixed-coupling transfer, even arbitrary superpositions, cannot concentrate on sufficiently costly marked spatial fields. The premise removed is a separate tail assumption on their vacuum/source weights. The part that remains is precisely typical low-disagreement fields, within-band source overlap, and a genuine physically normalized separated upper; no direct D1 moment or summable decay follows. The transfer estimate is compatible with free Maxwell and hidden low states, and it does not remove raw-loop perimeter attenuation, coherent non-Abelian curvature accumulation, or errors outside the tested projected support. No gap, Phase 15, or continuum completeness claim.

Internal independent mathematical review and [finite geometry/positive operator fixtures](2026-12-02-verify-low-band-action-sandwich.mjs) verify the local covering and operator inequality. These are not an external review or a complete formal proof replay.
