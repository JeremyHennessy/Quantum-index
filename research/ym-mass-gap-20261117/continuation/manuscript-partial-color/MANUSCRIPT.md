# Partial-Color Spectral Exclusion and Surviving Neutral Sectors in SU(2) Lattice Gauge Theory

Internal working manuscript, December 3, 2026. Frozen reference `080c4fb5837b92d7e6e387a591c4e051943ede23`; reconstruction baseline `d583f03d748b044b3cc660aa92ff398470cf3b15`. No publication or claim of priority. The counting section is self-contained. The marked midpoint action-tail input is now proved in a companion manuscript module. The finite-regulator deletion theorem is now assembled from the verified steps. The theorem-level priority audit and final manuscript review remain open.

## 1. Exact surviving intertwiner dimension bound

Write V_n for the SU(2) highest-weight n representation, dimension n+1; n is a nonnegative integer and is twice spin. Let H_n=Inv(V_n^⊗6). For nonempty proper subset S let P_S(K) project to total diagonal SU(2) highest weight j≤K in those factors, restricted to H_n. Use inclusive integer K; for a strict real cutoff j<T set K=ceil(T)−1. Negative K gives zero. We state the estimates for 0≤K<n (for n=0 the only invariant is the trivial carrier).

**Theorem 1.** Put q=floor(K/2), p=n mod 2, and s=floor((K−p)/2). Empty sums are zero. Then
```
D_n = [(n+1)^3+(n+1)]/2,
R_1 = R_5 = 0,
R_2 = R_4 = (q+1)^2(n+1) − q(q+1)(q+2)/2,
R_3 = Σ_{j=0}^s (2j+p+1)^2 .
```
Here R_k is rank of any k-leg projector on H_n. Define J_2=(q+1)^2+q(q+1)(2q+1)/3 and J_3=(q+1)^3−q(q+1)(q+2)/2. The dimension of the common kernel of **all** proper-subset projectors is at least
```
max(0, D_n − 5(3R_2−3J_2+J_3) − 10 R_3).
```
In particular if K/n→1/4 its liminf fractional dimension is at least 413/768≈53.776%, strengthening the simple rank sum's 781/1536≈50.846% by 15/512. No commutativity across the five matchings or ten triple cuts is assumed. The [stronger two-sided companion theorem](NONCROSSING-UPPER-2026-12-03.md) gives asymptotic limits 871/1536 and 53/64 using independent matching relations and an exact cyclic family rank. Its stronger lower is 56.706%, with an 82.813% upper. The [unequal-label extension](UNEQUAL-LABEL-ROBUSTNESS-2026-12-03.md) proves the same limiting interval for n_i=n+o(n) with arbitrary individual parities and even total, and provides exact finite-label bounds. The [powered-cut ideal computation](EXACT-ALL-CUT-RANK-2026-12-03.md) independently evaluates the entire simultaneous kernel in selected small cases, without commuting the projectors.

**Proof.** Clebsch–Gordan gives V_r⊗V_s=⊕_{j=|r−s|, step 2}^{r+s} V_j. In three equal factors couple the first pair to 2i with 0≤i≤n. The triangle inequalities give multiplicity m_3(j)=0 outside 0≤j≤3n and j≡n mod2. For those parities it is j+1 at j≤n, and (3n−j)/2+1 at j≥n. Couple two triples to a total singlet; Schur orthogonality gives D_n=Σ m_3(j)^2. Split at j=n: the upper list is 1,…,n and the lower list is p+1,p+3,…,n+1. The two sums of squares yield the displayed D_n. This formula is classical (see the literature matrix), not an originality claim.

For any cut, decompose each side by its irrep. The singlet pairs two equal dual irreps in exactly one way and leaves their two multiplicity spaces. Hence P_S(K)=P_(Sᶜ)(K) on H_n, and rank is Σ_{j≤K}m_|S|(j)m_(6−|S|)(j). Singletons vanish for K<n; triples give the stated parity sum. For a pair use m_2(2i)=1, and m_4(2i) counts 0≤u,v≤n with |u−v|≤i≤u+v. The band |u−v|≤i has (n+1)(2i+1)−i(i+1) entries for i≤n; the discarded triangle u+v<i has i(i+1)/2. Summing in i=0,…,q gives R_2.

Partition the fifteen pairs into five matchings using endpoint labels ∞,0,…,4: matching r is (∞,r),(r+1,r−1),(r+2,r−2), arithmetic modulo five. Every finite edge has exactly one midpoint; all ∞ edges also appear once. Within a matching the three projectors commute on the full product and preserve H_n. In the matching-coupled basis labels (2i,2j,2k), the residual three factors have singlet multiplicity one iff |i−j|≤k≤i+j. Any two soft pair conditions give J_2=Σ_{i,j=0}^q(2 min(i,j)+1) as i+j≤2q≤n, which equals (q+1)^2+2Σ_{d=1}^q d². Three soft pairs give J_3 by excluding the three disjoint strict triangle failures from [0,q]^3; each failure count is binom(q+2,3). Inclusion–exclusion in this commuting group gives the exact rank 3R_2−3J_2+J_3. Across matchings and the ten distinct complementary triple splits sum only the ranks of ranges; the common kernel is perpendicular to their span, even if different projectors do not commute. At quarter cutoff q/n→1/8, the leading coefficients in units n³ are D_n: 1/2, R_2: 15/1024, R_3: 1/384, J_2: (2/3)/512, J_3: (1/2)/512. This yields the stated constants and proves the bound.

**Lattice embedding.** On a nonwrapping cubic star choose the three four-edge loops through the origin pairing (+x,+y), (−x,+z), (−y,−z), with other corner respectively e_x+e_y, −e_x+e_z, −e_y−e_z. They are edge-disjoint and intersect only at the origin. Label all their edges n and other edges 0; use fixed unit bivalent intertwiners at the other vertices. Normalized Peter–Weyl gives an isometric embedding of H_n, with the central projectors acting exactly as above. Incoming dual representations are canonically equivalent for this dimension calculation. Alternatively label all edges n in a nondegenerate periodic cubic slice; the fixed-label invariant Hilbert sector is the tensor product of the local H_n factors over vertices with unitary endpoint identifications, so choices in the local kernel yield a nonzero genuine simultaneous survivor. These are no physical energy estimates. Magnetic multiplication need not preserve the sector.

## 2. Compact Wilson soft proper-subset deletion

Use the exact spatial Hilbert space of a nondegenerate cubic SU(2) Wilson lattice with periodic spatial lengths and temporal count multiples of 2b for a common sufficiently large fixed b. The single coupling is β≥1. Let T=R*R, R=C^(1/2)ΠM, with the original spatial half-action M, unnormalized central kinetic convolution C, and full site-gauge projector Π. Put Λ=||T|| and A=RR*/Λ on the invariant midpoint. A is positive as an operator and has a nonnegative position kernel. Its nonzero spectrum agrees with T/Λ. The theorem uses the original Wilson clock; no Kogut–Susskind approximation or uniform vacuum gap is assumed.

**Theorem 2 (finite-regulator deletion).** Fix an arbitrarily prescribed c>0. Choose a sufficiently small γ>0; for sufficiently large β, let J≥0 be an integer with J+1≤γ√β. At each of m≥1 marked vertices of mutual spatial graph distance at least four prescribe a nonempty proper subset of its six oriented outward carriers. Let P be the simultaneous projector in which every prescribed subset has diagonal highest weight at most J; write Q=1−P. For u≥0 and Π_u=1_[e^(−u),1](A),
```
||P Π_u|| ≤ e^(−cm)(1+e^(u/2)).
```
For each fixed even-compatible period with log(2+β)/N≤B₀, every blank block of integer length ℓ∈[1,N/2] costs
```
||P A^ℓ||_(S_(N/ℓ)) / Z_N^(ℓ/N) ≤ e^(−cm)+e^(−cmℓ/N),
Z_N=Tr A^N.
```
The constants of the period estimate may depend on B₀ and b but not on mark positions, coupling, volume, or period in the stated range. Joint limits are not taken in either conclusion. Below we give the actual signed-source and physical-eigenvalue consequences.

**Proof of geometrical and cap inputs.** The graph of nonparallel oriented directions is the connected graph K_(2,2,2); any nontrivial subset has a crossing pair e,f. Its elementary face in that quadrant contains exactly one of the selected star links, e. At graph separation at least four no chosen face contains an edge of another marked star, and two such faces cannot share an edge: each edge of an elementary face has an endpoint within distance one of its center, so a shared edge would force the centers' distance at most three. Invert each incoming variable to orient it outward, still with product probability Haar. Write V=U_e and U_g=V Z_g for other selected links. This leaves product Haar and the subset left rotation acts solely on V. A gauge at the star acts by left on V; neighbor gauges act by right on V and left or right on relative coordinates Z_g. Since the central Peter–Weyl projection on V commutes with both actions, each test commutes with full gauges and restricts to the invariant Hilbert space. The subset action itself need not preserve that space. Given inactive and relative variables, each exposed face price is a one-coordinate translate or inverse of h(V)=1−Re V, with different faces using different coordinates.

Let E={β Σ_exposed h_p≤K m}. For β≥K, under each inactive Haar fiber,
```
Haar(E|inactive) ≤ e^m [∫e^(−βh/K)]^m ≤ [C(K/β)^(3/2)]^m.
```
The normalized projector diagonal on the active fibers is [Σ_(n=0)^J(n+1)²]^m≤[C(J+1)^3]^m. Evaluating the pointwise reproducing bound on the fiber and integrating gives ||P1_E||=||1_E P||≤[C(J+1)^(3/2)(K/β)^(3/4)]^m. The [complete marked midpoint proof](MIDPOINT-ACTION-PROOF-2026-12-03.md) gives ||R*1_(Eᶜ)R||≤Λ exp[−(tK−C)m] and the exact periodic probability ≤exp[−(tK−C_B)m]. No Wilson independence is asserted. Choose K large first for the squared bad-event bounds, then choose γ small for the deterministic norm on E. A small β with no allowed nonnegative J contributes no assertion.

**True low physical band.** Use the polar map U=R T^(-1/2) only on the positive original band with eigenvalues ≥Λe^(−u). It is isometric there and maps onto the corresponding Π_u midpoint band. Inserting T^(-1/2) on both sides of the bad-event operator gives ||1_(Eᶜ)Π_u||²≤exp[u−(tK−C)m]. Combining E,Eᶜ with the preceding deterministic bound proves the first conclusion. For λ_i≥e^(−u), with λ_i the ith ordered eigenvalue of A (using i=0 for the top) and ε=||PΠ_u||<1, let V_i be the span of its first i+1 eigenvectors. Q is injective on V_i. Since Av∈V_i, for v∈V_i,
```
⟨Qv,AQv⟩ = ⟨v,Av⟩ − 2 Re⟨Pv,PAv⟩ + ⟨Pv,APv⟩
             ≥ (λ_i−2ε²)||v||².
```
Use positivity and ||PAv||≤ε||Av||, not orthogonality of P and A. If λ_i−2ε²>0 one may divide by ||Qv||²≤||v||². Minimax and compression interlacing give λ_i−2ε²≤μ_i≤λ_i for μ_i ordered on Ran Q (pad by zeros), hence μ_0≥1−2ε². If ε²≪e^(−u), the physical energies after normalizing each by its own top differ by at most C e^u ε²/a using the logarithm. For repeated varying projectors at declared cuts, telescoping products with unprojected right factors exploits invariance of the original band; the norm error on that band is at most the sum of the individual ||P_jΠ_u||. No eigenvalue interpretation is made for that varying product.

**Exact periodic blank factors and signed trace.** In the positive midpoint factorization the original unnormalized partition equals Tr T^N=Λ^N Z_N. The midpoint bad mask D=1_(Eᶜ) has Tr(D A^N)/Z_N exactly equal to its genuine periodic probability. For p=N/ℓ≥2, possibly nonintegral, the pth power of ||D A^ℓ||_(S_p) is Tr[(D A^(2ℓ) D)^(p/2)], evaluated on Ran D. Apply scalar convexity x↦x^(p/2) to each normalized eigenvector of this positive compression and sum; the upper bound is Tr(D A^N). In a null eigenspace the compression's expectation is zero, so the expectation of the higher positive power is also zero. The good part of P A^ℓ uses ||P1_E|| and ||A^ℓ||_(S_p)=Z_N^(1/p). This proves the second conclusion including the exponent ℓ/N on the bad part.

Now tile the period into positive integer segments ℓ_j≤N/2 with Σℓ_j=N. A signed window K_j uses a bounded real F_j supported with its complete Wilson stencil strictly inside its assigned segment, no altered step within that window. The actual signed kernel obeys |K_j|≤||F_j||∞ A^(ℓ_j) pointwise. Impose p_j=N/ℓ_j even integer for these windows; writing Tr[(K_j K_j*)^(p_j/2)] as an alternating kernel cycle and using the absolute envelope of each factor bounds it by ||F_j||∞^(p_j) Z_N. This does not assume any non-even Schatten inequality from pointwise signed domination. For a chosen blank segment with admissible P_j insert Q_j A^(ℓ_j) in place of A^(ℓ_j), leaving every other native window unchanged. These edited blank factors have Schatten norm at most that of their original. Telescoping the periodic product and allocating exactly Σ1/p_j=1 bounds the change of the trace divided by **original** Z_N by
```
(∏ signed windows ||F_j||∞) · Σ_deletions [e^(−cm_j)+e^(−cm_jℓ_j/N)] .
```
There is no assertion about preserving a classical probability kernel after compression. Setting the windows to identity insertions yields the relative partition bound; renormalization requires the sum to be less than one. On a compatible fixed positive physical three-dimensional slice with N=O(1/a) one-step changes require m_j of order at least N log(1/a) to make this bound pay a predeclared power of the mesh; this fits the available O(a^(-3)) separated positions for small a. The exact placement, polynomial envelope of each actual normalized source, and allowed geometry must be checked independently when applying this finite-regulator theorem. Even when all common thermal energies are admitted, high-common nearly degenerate pairs in the retained sector have not been bounded.

For two antipodal split cuts with balanced signed half-kernel N_mid divided by Λ to the corresponding half-period power (so its unmarked envelope uses A), one also has ||P N_mid||_HS/√Z_N≤e^(−cm)(||N_mid||_HS/√Z_N+||F||∞) in the same normalization: the good term uses ||P1_E||; for the bad term the pointwise absolute envelope by the native unmarked half-kernel gives ||D N_mid||_HS²/Z_N≤||F||∞² Pr_mid(Eᶜ). Keep the raw source and both cut clearances in this reflected test. The [buffered-return refinement](../2026-12-03-actual-midpoint-return-resummation.md) obtains a quadratic deletion error in a whole gap with a common P and one complete unchanged blank step on each end; that refinement is not needed for Theorem 2.

## 3. Scientific boundary

The result removes specified soft proper-partial-color sectors, not high individual spins, and preserves actual light modes if present. The representation theorem shows Gauss neutrality alone does not force such a sector on any cut. No claim is made that the survivor subspace consists of low physical energies, that magnetic dynamics preserves it, or that the normalized trace overlaps it. No continuum construction, stronger inverse moment, or mass gap follows. A true gapless neutral comparator is compatible with these statements. See the separate literature, referee and readiness records.
