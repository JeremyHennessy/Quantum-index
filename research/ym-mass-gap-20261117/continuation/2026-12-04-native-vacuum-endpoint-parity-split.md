# Even vacuum endpoint reduction and an odd low-energy bound for the true Wilson source

December 4, 2026 UTC · Track A / C–D1 · base `625b17d2bae45384823b120b77b304353376235e`. The [true-anchor Dirichlet substitution](2026-12-04-native-dirichlet-halo-exact-kernel.md) preserves the entire original block kernel. We now test where the surviving physical signal can reside. The reflection-even source has an endpoint correction that eliminates both vacuum legs **exactly**, leaving a purely excited-to-excited residual. The odd sector has a quantitative one-power bound on its actual vacuum weight. This is a finite-page upper estimate with an explicit source budget, not a bound on the complete periodic stress trace.

## Finite-page assumptions and parity

Let A=T/||T|| on the compact physical Wilson slice Hilbert space, with its normalized positive simple vacuum φ. Use the actual h-step block, including the original guard, and its full real signed mark F. The adjoint P* corresponds to the whole reflected mark. Write F_±=(F±F_ref)/2 and P_±=(P±P*)/2. These are actual signed marks on the same block; nothing is truncated or assumed reflection-even. In the four-frequency test each unordered pair carries the sum of |P_ij|² and |P_ji|² with one common nonnegative coefficient. Since the transfer and the marks are real, choose a real basis, so this sum equals twice the sum of the even and odd squared entries in one orientation. Thus **I(F)=I(F_+)+I(F_−)** on the original period. Even–odd interference is zero in this summed observable, not for one arbitrarily chosen orientation.

Use the ground-state Doob operator Q on μ=φ² dHaar: Q f=φ⁻¹ A(φf). It is a positive self-adjoint contraction (operator positivity as well as its Markov kernel property). Form the actual **open stationary vacuum path law** over the block using φ at both boundaries. This law is used to calculate vacuum columns, not substituted for the finite periodic Gibbs law. An h-step mark P_X has endpoint conditional predictor u_X=E_vac[X|X0]=φ⁻¹ P_X φ. The two endpoint evolution is Q^h. Full gauge invariance follows from working on the physical space; regularity for a bounded endpoint surrogate below only needs positive continuous compact transfer kernel and bounded F on the finite page. The proof otherwise uses L² identities with their stated domains.

## Exact even endpoint–residual split

Center F_+ by its stationary vacuum mean, which subtracts a multiple of A^h and does not affect nonzero Bohr weights. Put u=u_(F_+) after that centering. Define g=(I+Q^h)^−1u, with
```
||g||_2 ≤ ||u||_2,
||Π_[0,e]g||_2 ≤ (1+exp(−ah e))^−1 ||Π_[0,e]u||_2.
```
Here Π is a spectral projection of the genuine vacuum-relative physical Hamiltonian after the unitary Doob map, with a the lattice spacing. These are spectral-calculus inequalities, not estimates for auxiliary heat-bath energies. The centered g is bounded at a qualified compact page: g=u−Q^h g, |u|≤||F_+||∞, and Q^h maps L² to L∞ there because of the bounded continuous kernel and strictly positive continuous φ. There is no claimed uniform L∞ bound under refinement.

The actual symmetric endpoint mark g(X0)+g(Xh) inserts G A^h+A^h G, G multiplication by g. Applied to φ it gives φ(g+Q^h g)=φu. Self-adjointness then gives both vacuum legs of P_+ identically, so R=P_+−G A^h−A^hG satisfies Rφ=R*φ=0. Consequently it has zero vacuum spectral weight at *every physical energy*, and any interference with the endpoint packet in the original positive frequency form is confined to excited-to-excited matrix entries. Under the open stationary path law the corresponding residual mark has zero conditional mean at either single endpoint. It follows by Markov property that its covariance with a test wholly beyond either endpoint on a stationary open path vanishes. None of these one-end conditional assertions treats a periodic loop as an open path.

## Odd-sector interacting vacuum upper bound

For the reflection-odd mark F_− put u_−=E_vac[F_−|X0] (mean zero). Time reversal gives for every real f∈L²(μ)
```
⟨u_−,f⟩ = 1/2 E_vac[F_− (f(X0)−f(Xh))].
E_vac[(f(X0)−f(Xh))²] = 2⟨f,(I−Q^h)f⟩.
```
By Cauchy–Schwarz, duality against the range of (I−Q^h)^(1/2) therefore gives
```
||(I−Q^h)^(-1/2) u_−||_2² ≤ ||F_−||_(2,vac)²/2.
||Π_(0,e] u_−||_2² ≤ (1−exp(−ah e)) ||F_−||_(2,vac)²/2.
```
The first inequality uses only an inverse square root on the mean-zero range via the spectral theorem (or test bounded inverse regularizations); it does not postulate a uniform inverse. In the positive finite-period measure of the [original certificate](2026-12-04-native-four-frequency-inverse-seven-certificate.md), its true vacuum-to-excited two-orientation **unfiltered** mass in (0,e] is exactly 2||Π_(0,e]u_−||²/Z, where Z is the original partition trace vacuum-normalized on that period. Hence this mass is bounded by (1−exp(−ah e))||F_−||_(2,vac)²/Z. The original signed scale is included in F_−; the bound does not magically bound its norm. It supplies at most one low-energy power in this restricted part and cannot pay the full trace moment.

## Actual surviving channel and next decisive test

Even a bounded actual endpoint mark on a compact strictly positive Wilson page can have both vacuum columns zero and nonzero finite-temperature weight. Take any two real nonvacuum eigenfunctions with distinct positive energies and positive transfer eigenvalues. Put J=|i⟩⟨j|+|j⟩⟨i|, and use the genuine endpoint mark J(x,y)/A^h(x,y) on the physical quotient. The denominator is strictly positive on the compact page, the indicated eigenfunctions continuous, and the operator inserted is exactly J. It is reflection even, bounded on that regulator, and its original-period positive weight comes wholly from the two excited endpoints. The skew choice with a minus sign demonstrates the same warning for a reflection-odd scalar path mark. These are permitted mathematical controls on such pages, not claims about the content or locality of the actual normalized trace as the regulator changes. In particular no uniform size, existence of low-gap pairs along the physical limit, or gauge-channel coverage is established by this example.

The exact even split separates a single-end predictor problem from the true interacting excited-endpoint contribution. To advance D1, bound the normalized actual even predictor and both-excited contribution in the original limit order; do not drop either by a vacuum replacement, general stochastic contraction, or a short guard. The result is compatible with Maxwell and logarithmically soft spectra, and does not remove hidden-state or source-normalization controls. No interacting full-halo upper, critical inverse moment, common threshold or proof follows.

[Exact fixture](verify-native-vacuum-endpoint-parity-split.mjs): 2,750 exact fraction checks on finite positive four-state reversible kernels, including both vacuum legs, odd inverse-square-root cost, even–odd separation and a surviving excited block. Tests are algebraic, not Wilson data. A first fixture parse error was corrected before the executed version. Separate internal mathematical review of the operator and endpoint argument; no external review.
