# Two genuine Wilson slices screen the mixed adjoint channel, including its former singlet

December 8 UTC · Track A C/D1. In [single-field adjoint screening](2026-12-04-actual-wilson-adjoint-covariant-green-screening.md), putting two adjoint carriers on the **same** transport leaves an exact tensor singlet. Here two distinct retained spatial slices of the actual isotropic four-dimensional Wilson law admit a different estimate: a specified nontrivial carrier on **one** slice screens the entire mixed two-slice tensor space, including the direction that would be an exact singlet for identical transports. The other slice need not be independent or favorable. The unregularized inverse of this auxiliary connection is paid at physical separation, including rare fields, and can enter the [actual normalized forward guard test](2026-12-08-native-antipodal-guard-forward-bohr-bound.md). It is not the physical Hamiltonian or a representation of the complete local stress source.

## 1. Actual law and mixed connection

Use nonaliasing periodic spatial slices with compatible original Wilson probability law at β≥1. Let U and V be the full spatial link fields at two distinct times on the same original page, for example successive slices. Compare them on the common spatial coordinate torus but retain their independent site-gauge actions. On the real nine-dimensional fiber of 3×3 matrices define
```
R_st D = Ad(U_st) D Ad(V_st)^T ,
Q(D)=Σ_edges {s,t} ||D_s−R_st D_t||_F²,
L_uv = 2d_s I − Σ_j (R_j shift_j + its adjoint),     d_s=3.
```
Thus Q is the form of L_uv with each undirected edge counted once. Independent gauge changes on the two slices act orthogonally in each tensor fiber. If V=U, the constant identity matrix is always exactly parallel, on **every** original field. Nothing in the proof below can be applied when the second carrier reuses that same active link field.

Within a fixed-size spatial motif, pack K based plaquettes in the U slice, using disjoint private pivots e_i. They share one designated root by frozen paths. Choose the plaquettes a fixed number of lattice units apart, with the paths avoiding all pivots; for example translate identical parallel coordinate faces along a perpendicular direction, with a straight path of that perpendicular direction and use a parallel far edge of each face as its pivot. Entire motifs can be packed with fixed separation so no original Wilson face contains two pivots, even across motifs. Use the corresponding geometric loops in V, all **retained**. Given every original link except the marked U pivots, their based holonomies u_i are independent: the actual single-link Wilson laws are probability Haar tilted by b_i times a unit quaternion linear form, 0≤b_i≤6β. A based holonomy is a fixed left/right multiplication of its pivot or its inverse, and thus has the same form of bath with a translated center c_i. The V holonomies v_i are simply any fixed unit quaternions in this conditioning. No independence of the two **slices** or of the retained field is used.

## 2. Uniform simultaneous pinning: an adapted net, not a mesh-sized net

Put `S_i=sqrt(1+b_i)(I−R(c_i,v_i))` and `B_i=sqrt(1+b_i)(I−R(u_i,v_i))` on the matrix fiber. For every fixed D with ||D||_F≥1/2, we have uniformly in all allowed conditional centers and V loops:
```
Pr(||B_i D||_F ≤ ε | exterior) ≤ C ε²,   0<ε≤ε_0.
```
Indeed choose a column x=D e_j with norm at least 1/(2 sqrt 3). Right multiplication by Ad(v_i) preserves Frobenius norm, so the event forces Ad(u_i)x close to the specified column of D Ad(v_i). If nonempty, it puts the direction Ad(u_i)(x/|x|) within O(ε/sqrt(1+b_i)) of one fixed direction. Quaternions mapping the first direction to the second form a translate of a Cartan circle. The exact identity |Ad(u)n−n|=2|Im(u)×n| converts the event to a transverse tube about that circle.

For clarity the required one-coordinate tube bound is uniform even for weak baths. Parametrize S³ by two transverse coordinates z and the angle in the complementary two-plane: the Haar element is proportional to d²z dθ. In the tube |z|≤δ≤1/2 its intersection with an arbitrary chord cap of radius r has Haar volume at most C δ² min(1,r). At fixed z the angular curve has radius≥sqrt 3/2, giving that arc-length upper. The normalized bath density is at most C(1+b)^(3/2) exp(−b|u−c|²/2), by the radial cap normalization. For b≥1 sum annuli with radii j/sqrt(1+b), taking δ=O(ε/sqrt(1+b)); the j-th term is at most C ε² (j+1)e^(−j²/4), including j=0. For b<1 the uniform bound relative to Haar suffices. The same radial estimate gives Pr(sqrt(1+b)|u−c|>R)≤C exp(−cR²), uniformly.

We need this test **simultaneously** in all fiber directions. A global net at resolution β^(−1/2) would give unnecessary powers of β. Instead at fixed exterior use the deterministic ellipsoid norm
```
||D||_*²=||D||_F² + Σ_i ||S_i D||_F².
```
On the event that all K pivot chords satisfy sqrt(1+b_i)|u_i−c_i|≤R, each B_i−S_i has operator norm≤C R by the Lipschitz adjoint map. Therefore every unit D with Σ_i||B_iD||²≤ε² lies in an ellipsoid ball of radius at most 1+ε+C R sqrt K, and each B_i is Lipschitz with norm ≤1+C R from the ellipsoid norm. Use a net in that ball with radius ε/[2(1+C R)] in its own norm. This is a Euclidean nine-dimensional covering after an invertible deterministic linear change, with cardinality at most (1+C(1+ε+R sqrt K)(1+R)/ε)^9. Every witnessing D has a corresponding net vector of Frobenius norm at least 1/2 whose K image norms are below 2ε. The small-ball events for that fixed net vector are conditionally independent. Union with the chord-cap failure gives
```
Pr( inf_(||D||=1) Σ_i ||B_iD||² ≤ ε² | exterior)
 ≤ C K e^(−cR²) + (1+C(1+ε+R sqrt K)(1+R)/ε)^9 (C ε²)^K .
```
For any fixed p choose K large enough and then R=C_p sqrt(1+log(1/ε)) to bound this by C_p ε^p for sufficiently small ε. Constants and motif size depend on p, not on the lattice, β, pivot concentrations or the entire V field. A net can be chosen from a fixed finite grid in coordinates of the ellipsoid square root, so the estimate does not require a nonmeasurable exterior-dependent choice. This gives a positive-probability good anchor with unscaled mixed form at least c/(1+β) on **all nine** directions, and a quantitative small-eigenvalue tail for the same local form. It handles typical nonflat exteriors without making them uniformly close to identity.

## 3. Spatial floor, absolute physical-distance screening, and inverse moments

At a good root, telescope D around each mixed-transport based loop using its unitary edges:
```
||(I−R_loop)D_root||² ≤ loop_length Σ_(loop) ||D_s−R_st D_t||² .
```
Loop lengths and congestion are fixed in each motif. Since 1+b_i≤1+6β, this gives ||D_root||²≤C(1+β) times the patch energy. Divide the spatial torus into boxes of side lengths in [J,2J]; each packs at least c J³ separated motifs for J large. Given the full inactive field, all pivot sets are independent, so the probability that a box fails to contain a fixed positive density of good anchors is ≤e^(−c J³). A union bound costs only the number of boxes. No assumption of independence for unconditional exterior means is made.

Use nearest-neighbor Poincaré on each J-box for the scalar `||D_s||`, whose gradient is bounded by the covariant one. Control the box mean by its values on the dense set of good roots plus the same Poincaré error. Sum patches and boxes, with bounded path overlap, to get on the good event
```
L_uv ≥ γ I,     γ = c/(1+β+J²).
```
At fixed physical spatial lengths choose J=ceil[(log(1/a))^(1/2)] (eventually larger than the fixed motif). The bad probability is then smaller than every mesh power, while γ≥c'/log(1/a) for β=O(log(1/a)). This is a static estimate under the original Wilson measure, not a Hamiltonian gap.

A single fixed motif also controls the inverse on the complement. If its scaled min singular norm is ξ, the anchored inequality holds with an additional factor ξ^(−2). Telescoping D from its root to any vertex along a shortest path gives for the full minimum eigenvalue γ_actual
```
1/γ_actual ≤ C |S| [(1+β) ξ^(−2) + diam(S)] .
```
The previously proved conditional tail for ξ yields finite moments of ξ^(−2t) for any fixed t by choosing p>2t. In particular L_uv is invertible almost surely; its inverse norm has polynomial mesh moments at fixed order. The bad event can be charged by Cauchy–Schwarz through these actual-law moments, without arbitrarily choosing an infrared regulator.

For the off-diagonal inverse on good fields, conjugate by multiplication e^(α dist(·,t)). The symmetric part of the conjugated L_uv differs from L_uv in operator norm by at most C(cosh α−1), just pairing the two orientations of each unitary nearest-neighbor edge. Choose α=c sqrt γ, to keep real part at least γ/2 on the finite graph. Inverting and undoing the multiplication gives
```
||(L_uv^(-1))_(s,t)|| ≤ (2/γ) exp[−c sqrt(γ) dist(s,t)] .
```
This is the elementary weighted-resolvent estimate below a positive floor. At fixed positive physical separation dist(s,t)≥c/a it beats every mesh power, including after any fixed polynomial physical prefactor. Equivalently the lazy walk I−L_uv/(4d_s) has vanishing (s,t) block before dist(s,t) steps, and afterwards its unnormalized mixed transport amplitude is at most exp(−c n/(1+β+J²)); no comparison relative to an exponentially small prescribed path probability is inferred.

## 4. A qualified signed source application, and what remains

For example contract the inverse block with the rank-one end tensors Im(P_s(U))⊗Im(P_s(V)) and Im(P_t(U))⊗Im(P_t(V)), with any indicated polynomial prefactor in 1/a and β. Call this real contraction W_a. It is gauge invariant because the end tensors and the block transform in the same two-slice fibers. Its fourth moment is smaller than every mesh power at separated physical positions, by the good-field inverse estimate and the bad-field probability with an eighth-moment inverse fallback (choose p>16). This pays exceptional configurations **relative to the exact unregularized observable**, not an artificial clipped auxiliary spectrum.

Place both sheets strictly within the antipodal guard quadrant of the [actual forward norm bound](2026-12-08-native-antipodal-guard-forward-bohr-bound.md). The complete spatial support is allowed there. On the original periodic law,
```
|E[ W_a θW_a πW_a πθW_a ]| ≤ E|W_a|⁴
```
by four-factor Hölder and reflection invariance, not independent copies. Thus the signed native half-insertion dressed by this explicit guard has superpolynomial error in any fixed bounded forward Bohr window, including all common thermal energies, with the full source normalization kept. More precisely the repacked four-source norm is the same one from that result, so its square-root spectral norm is bounded by M4^(1/4) ||W_a||_4, times the same bounded filter and short-pad factors. If W_a is unbounded at a fixed regulator, truncate and pass in L⁴ using this inequality; the inverse moment proves the required completion. There is no coincident raw source norm or changed Gibbs denominator. Large Bohr multipliers require their own bounded-window factor.

This is a genuine control of the **different-sheet mixed transported** term, not proof that the native stress pair can be written using that term. Exact same-word singlets and neutral scalar products on a single slice still survive, as do general paths not generated by the displayed inverse/walk kernel. In particular no claim of screening after setting V=U or setting the second path's active links equal to the first conditional realization. With commuting Cartan transport on both sheets a common tensor axis remains, so Maxwell is not ruled out. The missing inverse-5/2 invariant moment and common physical gap remain open. The next test is whether a source-qualified native pair can isolate this mixed-slice carrier without reinstating the shared-word singlet or an uncontrolled scalar remainder.

[Exact fixtures](verify-wilson-two-sheet-biadjoint-screening.mjs): 2,568 quaternion product, tensor Lipschitz, loop-telescope, Haar orthogonality and conjugation-weighting checks, plus exact rank on a genuinely mixed two-loop discrete fixture and an exact same-field null vector. These are arithmetic checks of the geometry, not ensemble simulations. Separate mathematical referee review pending.
