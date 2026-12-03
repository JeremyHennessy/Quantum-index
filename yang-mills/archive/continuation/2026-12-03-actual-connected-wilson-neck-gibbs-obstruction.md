# A connected compact Wilson neck leaves the common-energy obstruction intact

December 3, 2026. The [same-period common-energy bound](2026-12-03-actual-native-common-energy-gibbs-tail.md) needs an independent source-free Gibbs tail. Mere **connectedness** of the spatial gauge graph does not supply it. On an actual compact Wilson subcomplex, plaquette-free bridges suppress charged transfer across a neck while preserving the factorized neutral Gibbs weight and local normalized signed-source data. A sequence of connected subcomplexes can drive their high absolute-energy tails to one. This is not a counterexample for the homogeneous connected torus in the prescribed physical construction.

## Exact operator gluing across a bare neck

Take two finite connected spatial Wilson components (for example open cubes), each with one chosen vertex, and join those vertices by a chain of l edges whose interior vertices have degree two. The spatial complex has no plaquette containing a neck edge. The ordinary temporal plaquette term exists for every neck edge, the Wilson coupling is the same throughout, and there are no extra variables or modified interactions. Such finite complexes can be embedded as open lattice regions with a narrow edge-only path; they are not full hypercubic boxes.

In component i impose Gauss projection at all but its gluing vertex. Its partial Hilbert space decomposes at the remaining SU(2) root as a direct sum of V_n ⊗ M_(i,n). Its real positive Wilson transfer is equivariant, so its restriction is identity on V_n times a positive transfer on the multiplicity space M_(i,n). Its unique top lies in n=0: the partial-gauge transfer has a strictly positive kernel on the partial quotient because the kinetic convolution kernel and magnetic multipliers are strictly positive; the positive top vector is invariant under the remaining unitary root action. Normalize each component by that top and call the multiplicity-space contractions A_(i,n). For N>=2 the partial transfer is in S_N, since bounded kernels on the finite Haar product are Hilbert–Schmidt. Consequently
```
Z_(i,n) = Tr A_(i,n)^N,     sum_n (n+1) Z_(i,n) < infinity.
```

On a neck edge the central kinetic convolution is diagonal in spin n. In the convention h(U)=1-Re U its eigenvalue relative to n=0 is κ_n=I_(n+1)(beta)/I_1(beta), by the same [SU(2) class integral](2026-12-03-actual-angular-spin-network-transmission-price.md). Each internal degree-two Gauss constraint forces matching spins and uses their unique singlet. Each endpoint pairs its last neck irrep with the matching residual root charge in the adjoining component, again uniquely (SU(2) irreps are self-dual). This is the standard [spin-network subdivision](https://arxiv.org/pdf/gr-qc/9411007#page=10) (Baez §2, Lemma 4), [matching-representation edge gluing](https://arxiv.org/pdf/1109.0036#page=3) (Donnelly §II, Eqs. (8)–(15)) and [Wilson single-edge diagonal factor](https://arxiv.org/pdf/2611.11534#page=45) (Mihajlovic §4.1–4.2, Eqs. (4.5), (4.7)–(4.8)) applied to the connected compact transfer. There is no factor n+1 left per neck or per match. Since spatial magnetic factors do not touch the neck, each neck label is conserved by the full transfer and the physical transfer sectors are **exactly**
```
κ_n^l A_(1,n) ⊗ A_(2,n)
```
after division by the two top eigenvalues and the l vacuum kinetic constants. At n=0 this contains the two product vacua and top one. At n>0 κ_n<1 so this is also the full vacuum-relative normalization. Using the consecutive Bessel ratio bound already proved gives κ_n<=κ_1<1 for n>=1 and κ_1<=1/(1+3/(2 beta)).

The original connected normalized heat trace is thus
```
Z_(l,N) = Z_(1,0) Z_(2,0) + sum_(n>=1) κ_n^(l N) Z_(1,n) Z_(2,n).
```
At a fixed finite page the nonzero-neck fraction is at most κ_1^(l N) times [sum_n Z_(1,n)] [sum_n Z_(2,n)]/[Z_(1,0) Z_(2,0)]. This attenuation controls **charged** transmissions along the neck, while the neutral product component pays no attenuation and still carries the exact spectator thermal mixture. The prefactor is component-dependent; it is not uniformly bounded in the intended physical connected limit.

## Complete signed core sources and a quantitative limit

Take a same-period signed packet or product of packet insertions wholly supported in the first component, without neck links in the full native stencil. Assume each complete inserted block has a bounded Wilson kernel on its finite regulator with the requisite true transfer/padding; this includes the fixed separated finite-regulator two- or four-source tests at issue, no bound uniform in beta is asserted here. The root action commutes with each block because the actual insertion is gauge invariant and uses only the original component variables (on each boundary use the correct original incomplete root projection). The neck retains spin throughout. Let S_(1,n)(F) denote the trace of the original full marked-period product on the first component's charge multiplicity space, measured in the SAME vacuum-normalization convention as Z_(1,n). The sums are absolutely convergent whenever that product is trace class on the full partial space: sum_n |S_(1,n)| <= its trace norm, by the charge decomposition (which actually inserts n+1 in the full trace norm). The designated separated signed pages give this by bounded finite regulated kernels and Schatten Hölder. For one-time bounded multipliers it also follows directly from the appropriate original blank transfer powers. Then the normalized expectation on the connected complex is exactly
```
[sum_n κ_n^(l N) S_(1,n)(F) Z_(2,n)] / Z_(l,N).
```
Its difference from S_(1,0)(F)/Z_(1,0) is at most κ_1^(l N) times
```
sum_(n>=1) Z_(2,n)[ |S_(1,n)(F)| + |S_(1,0)(F)/Z_(1,0)| Z_(1,n)]
    / [Z_(1,0) Z_(2,0)] .
```
The coefficient is finite for the declared page and independent of neck length. One may approximate any finite collection of these normalized native measurements arbitrarily well by increasing the neck length, without changing their original period, inserting artificial source normalization, or requiring independent Wilson links inside the cubes.

## Strictly connected high-energy examples and limitation

Start with one genuine compact core and attach m genuine open cube spectators through successive sufficiently long necks, realizing a finite connected spatial complex. Inductively the preceding formula makes the probability of all neck labels zero arbitrarily close to one at each fixed m: on the new neck's zero sector the earlier connected component and the new spectator carry their exact separate Gibbs laws, and the added charged fraction can be made summably small. In the all-zero-neck sector the exact vacuum-relative energy is the sum of the independent core and spectator energies. For each cube at this fixed finite beta and period, choose some excited energy lower bound e_*>0 with positive thermal probability p_*; the actual positive injective compact core has excited physical modes and a unique top. The number of spectators above e_* then has binomial distribution (m,p_*), so at any fixed absolute threshold M the Gibbs probability of exceeding M tends to one as m increases. At the same time the normalized core measurements remain arbitrarily close to their original values, by choosing each neck sufficiently long for the finitely many measured signed words and probability tolerances. This holds even though the actual spatial graph is never disconnected.

Therefore connectedness plus scale-free local normalized source norms cannot bound a source-free absolute energy tail on arbitrary Wilson subcomplexes. One needs a property of the **uniformly filled connected torus** or a genuine transition-frequency method insensitive to spectator-like thermal energy. Long necks are not present in the required homogeneous regulator and these finite-regulator limits are not that construction. The result neither disproves its heat ratio nor estimates its physical trace moment. It also supplies a concrete benchmark: color attenuation along a cut path cannot substitute for controlling the singlets which carry the bulk thermal energy. Independent internal review checked the exact sector normalization and absence of a dimension factor, and the fixed-regulator signed-block scope. [629 finite checks](verify-connected-wilson-neck-obstruction.mjs) verify sector formula algebra and accumulation. No novelty claim.
