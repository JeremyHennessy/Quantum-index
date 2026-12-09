# Two opposing carrier triangles: exact seven-cut rank and the saturation boundary

December 9 UTC • Track B, additive scope audit. On the physical six-carrier singlet, this computes the union of the six pair-cut ranges internal to two complementary three-carrier groups, with or without the common 3+3 cut. The individual cutoff and label on every edge may differ. For equal carriers this yields a closed asymptotic rank, including the regime where three pair ranges are dependent even though their pairwise intersections are zero. The unrestricted 25-cut rank and manuscript priority remain open.

## 1. The local ingredient is prior, including in this repository

Let N=n1+n2+n3 for a triple of nonnegative highest weights. For label T=N−2d with 0≤d≤floor(N/2), define c_i=(d−n_i)_+, D=d−c_1−c_2−c_3, M=(D+1)_+. Set the multiplicity to zero when d is outside the integer interval or T has the wrong parity. For the edge opposite i, of cutoff K_i, put a_i=max(0,ceil((n_j+n_k−K_i)/2)), k_i=(M−max(0,a_i−c_i))_+ when K_i≥0 (zero when K_i<0). Its range multiplicity in T is k_i. The sum of the three range multiplicities as subspaces has rank R=min(M,k_1+k_2+k_3), or the same formula with inactive edges set to zero. This is the [December 3 single-triangle theorem](TRIPLE-PAIR-SPAN-2026-12-03.md) in a different coordinate chart, not another original theorem.

Here is a short independent derivation for the caps. A highest-weight vector of weight T is (product x_i^n_i) f(z1,z2,z3), z_i=y_i/x_i, with total degree d and individual degree ≤n_i. The raising operator gives sum ∂_zi f=0, so f is a binary homogeneous form in u=z2−z1, v=z3−z1. In adapted coordinates a homogeneous form has degree ≤n_i along the direction varying z_i precisely when divisible by the transverse linear form to power (d−n_i)_+. The distinct factors, indexed by opposite edges, are v−u, v, u. Remove their forced product (which preserves all three caps exactly). If D<0 the entire space is zero. The pair-range criterion from multiplicity-one Clebsch–Gordan is divisibility by [jk]^a_i, hence exactly the remaining power of the same linear factor. This includes impossible cutoff values: if the minimal pair label is above K_i the resulting range is empty.

Under the polarized differential pairing a subspace l^h Sym^(D−h) has annihilator the degree-D forms vanishing to order D−h+1 at [l]. This follows by choosing [l]=[1:0] and testing each monomial. The three vanishing factors are coprime, so their simultaneous multiplicities add. This proves the claimed rank, including empty or full ranges. It is the binary case of [Emsalem–Iarrobino, as stated and applied in Iarrobino's §1.3, Lemma E](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/310B3B09C05CD35FCC58D04D1FDBB110/S0010437X97099995a.pdf#page=13). [Geramita–Schenck 1998](https://doi.org/10.1006/jabr.1997.7361) treats arbitrary powers of distinct binary linear forms, including their resolutions; the publisher's article abstract and the authors' later [§4 statement](https://arxiv.org/pdf/1008.2377#page=8) support that scope, while an accessible full copy of the former was not verified here. There is no claim of priority for this interpolation, its recoupling realization in the existing record, or standard tensor algebra.

## 2. Two independent triangles and their common label cut

Partition carriers into L and R, each of size three. At each common legal T the six-carrier invariant block is M_L⊗M_R, where the M symbols now denote the multiplicity spaces as well as their dimensions. The physical singlet contraction of V_T⊗V_T has dimension one. The pair-cut sum is A_L⊗M_R + M_L⊗A_R where A_L, A_R are the local joint ranges with dimensions R_L, R_R. By splitting each multiplicity space into A and a complement, the omitted block is exactly the tensor product of the two complements. The resulting six-pair rank and optional seven-cut rank are respectively
\[
\sum_T \big[M_L M_R-(M_L-R_L)(M_R-R_R)\big],
\quad
\sum_T \big[M_L M_R-\mathbf 1_{T>K_0}(M_L-R_L)(M_R-R_R)\big] .
\]
The seventh projector is the exact physical 3+3 cut of inclusive cutoff K_0; it fills the whole common block when T≤K_0. This is a dimension formula; the constituent pair projectors on one triangle need not commute. It is valid on the fixed-label spin-network embedding of the [crossing polygon audit](CROSSING-POLYGON-OVERLAP-PRIORITY-2026-12-09.md); it estimates no Wilson transfer energy.

In the six original cut slots, write S_i for the sum of the three slot dimensions on triangle i at a block. The exact relation dimension is
\[
 (S_L-R_L)M_R+M_L(S_R-R_R)+R_L R_R.
\]
The first two terms are internal relations with arbitrary spectators; modulo those relations, the final term is the shared product A_L⊗A_R (represented with opposite signs in the two group slots). These are exact blockwise accounts, not pairwise inclusion-exclusion without an intersection argument. At equal n and K<n, pairwise intersections inside either triangle vanish by the common-carrier degree, but n=3, K=2, T=3 has three 2-dimensional ranges in a 4-dimensional local space, hence two internal relations without any pairwise intersection. At this cutoff ignoring internal relations does not give the right rank even before admitting outside edges.

## 3. Exact equal-label asymptotic for the selected cuts

Let all n_i=n, take common K for all chosen cuts, and suppose K/n tends to 2t with 0<t<1/2. Put q=floor(K/2). At d=n−j or d=n+j the single-pair rank is (q+1−j)_+. The local ambient dimensions on the minus and plus branches are n−j+1 and n−2j+1, respectively. The duplicate j=0 is counted once. Thus internal triangle relations are absent on every block exactly when n≥3q+2. The necessity follows already at T=n; the two expressions 3(q+1−j)−M decrease away from j=0. Although every crossing pair has zero shared direction for K<n, internal relations have a positive leading contribution once t>1/3.

For x=j/n, the scaled local dimensions are m_−=1−x and m_+=1−2x, and total slot rank scales as v=3(t−x)_+. There is no six-pair removal outside x≤t. The normalized leading six-pair rank is
\[
F(t)=12t^2-18t^3+(3t-1)_+^3 .
\]
Indeed the block value is m²−(m−v)_+², which equals 2mv−v²+(v−m)_+². The first two terms integrated over both branches and normalized by dim Inv ~ n³/2 give 12t²−18t³. With a=(3t−1)_+, excess on the minus and plus branches is (a−2x)_+ and (a−x)_+, respectively (their supports lie within x≤t); the two squared integrals times 2 are a³. This correction is nonnegative in the rank because the naively subtracted cross-triangle overlap as well as the naive individual ranks would be overstated. The formula gives an exact asymptotic, not an interpolation conjecture.

The seventh 3+3 cut adds the scaled missing rank on the plus branch for x≥1/2−t. Its leading normalized contribution is
\[
G(t)=
\begin{cases}
8t^3/3,&t\le1/4,\\
(1-2t)^3-\tfrac23(3/2-4t)_+^3,&t\ge1/4 .
\end{cases}
\]
For the first case the low label is disjoint from the pair windows. In the second case integrate the squared deficit (1−3t+x)_+² from 1/2−t to t and (1−2x)² from t to 1/2, each with factor 2. Both formulas agree at 1/4. Parity only determines the Riemann sum grid, and does not affect this limit. At the original quarter cutoff t=1/8 the seven-cut union fraction is 121/768, leaving exactly 647/768 in its common kernel at leading order. This subfamily bound is weaker than the frozen full-family upper bound 53/64, and does not replace it.

## 4. Verification and originality boundary

The [fixture](verify-two-triangle-soft-rank.mjs) generates constraints in un-factored affine coefficient coordinates, computes right nullspaces and modular ranks, checks local multiplicities against independent Clebsch–Gordan loops, and directly builds product-space columns for the two triangles. It checked 12,288 local blocks (3,522 saturation controls) and 534 six-carrier blocks, with six numerical polynomial-integration sanity checks. The argument, not modular/numeric checks, proves characteristic-zero and asymptotic statements. For the finite quarter test, the rank reduces to 6R₂−9J₂+R₃ where the frozen R₂,J₂,R₃ are the individual, disjoint-pair and complementary-triple counts (under n≥3q+2 and 2K<n). This also checks the 121/768 value separately.

**Disposition:** the local result and its mathematical machinery are established or direct consequences of prior art. The two-sided assembly is a direct consequence of the exact local rank plus multiplicity-space splitting; the explicit all-cutoff saturation formula is a useful scope benchmark, not a strong standalone originality claim. In particular, a shared-label tensor slot and binary interpolation do not imply global rank after adding cross-partition edges or additional triple cuts: those no longer stay on one side's multiplicity factors. Focus priority review on which of those genuine mixed quotients require support-preserving arguments beyond the classical result, and on the interacting Wilson part. Frozen manuscript and readiness B unchanged; no claim about existence, physical mass gap, outside review or priority.
