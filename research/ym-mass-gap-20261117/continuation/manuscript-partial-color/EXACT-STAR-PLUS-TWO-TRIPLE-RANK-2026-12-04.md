# Exact five-star plus two triple cut rank at growing quarter cutoff

December 4, 2026 UTC. Track B. Initial base `7b17a05172f8eadffb2bdd1c299a6a2fc49567d9`; reconciled with concurrent `744b2259f89cca70dcfd68ca43a249b15fec7757`. After the [all-size character obstruction classification](ALL-SIZE-QUARTER-CUTOFF-CHARACTER-OBSTRUCTION-2026-12-04.md), seek a genuine mixed-range directness theorem rather than infer independence from positive virtual characters. A common derivative on a fixed-spinor chart kills every soft pair range through one carrier but is injective on two suitably positioned complete soft triple ranges, jointly. This extends the earlier [star directness](EXACT-EQUAL-QUARTER-STAR-DIRECTNESS-2026-12-04.md) to a mixed seven-cut family for arbitrary growing quarter labels. It is not a full-family theorem, a new overall asymptotic bound, a physical-energy assertion or an originality claim. Independent mathematical review pending.

## 1. Exact rank statement

Use H_n=Inv(V_n^tensor6), V_n=Sym^n(C²), equal nonnegative highest weights n, and common inclusive cutoff 0<=K<n. Write q=floor(K/2), delta=q+1, and k for the largest integer <=K congruent to n modulo two. Assume k>=0 and put b=(n-k)/2, s=(n+k)/2. Assume

    5 delta <= n+1,      b >= 2 delta.                     (1)

Take the five pair cuts {i,6}, i=1,...,5. Choose two disjoint two-element sets B_1,B_2 of the five leaves. For each j, the triple cut is B_j union {6}, or its complementary three-leaf set A_j. Complement cuts are identical on the invariant space. Then all seven soft ranges have direct sum. In particular their removed rank and the dimension of their common kernel are exactly

    rank = 5 R2 + 2 R3,
    survivors = D_n - 5 R2 - 2 R3,

where

    D_n=((n+1)^3+n+1)/2,
    R2=(n+1)(q+1)^2-q(q+1)(q+2)/2,
    R3=binom(k+3,3).

The same method proves directness of the five stars and any single triple, and permits deleting any selected ranges. The two-triple claim requires the indicated disjoint outside leaf pairs; no result for overlapping outside pairs or arbitrary additional cuts is inferred.

For the quarter cutoff K=floor(n/4), conditions (1) hold for every n>=16: 5delta<=5n/8+5<=n+1 and b>=(n-K)/2>=3n/8>=n/4+2>=2delta. The admitted parity is retained for odd n. Thus the exact seven-cut survivor fraction tends to 1295/1536 (about 84.31%) at the quarter ratio. This is a subfamily fraction, and is weaker as a full-family upper bound than the already established 53/64. No change to the frozen manuscript's bounds.

## 2. A common derivative kills all star ranges

Realize H_n as invariant multihomogeneous binary-spinor polynomials. Evaluate v_6 at (0,1) and put v_i=(1,z_i) for i<=5. This is an injective linear chart on H_n: the evaluation at a nonzero sixth spinor determines the polynomial at every nonzero sixth spinor by SL(2) transitivity and invariance, while dehomogenization in the five remaining fixed degrees is injective. Each resulting polynomial is homogeneous of total z-degree 2n (the zero weight condition and y_6^n term) and has individual caps n. It is invariant under simultaneous z translation, as is also seen from the global raising operator. Use the common linear map

    J=product_(i=1)^5 partial_(z_i)^delta.

The soft pair range for {i,6} is exactly the invariant divisibility subspace [i6]^(n-q) by the multiplicity-free two-carrier Clebsch–Gordan filtration. In this chart [i6]=x_i before dehomogenizing, so every such polynomial has z_i-degree at most q. J kills it exactly. In characteristic zero J preserves a monomial with every exponent at least delta, up to a nonzero factorial coefficient and subtraction of delta from each exponent. Thus its kernel in the full capped polynomial space consists precisely of monomials with at least one exponent <=q. No probabilistic or Hilbert-space orthogonality claim is made.

The star family itself is direct by the established binary apolar interpolation argument under 5delta<=n+1: in the central spinor variable freeze the other five generically; the five distinct linear factors raised to power n-q span subspaces of the binary degree-n space of dimension delta each. Their annihilators specify independent jets of length delta at five distinct points, since total length <=n+1. This proves independence over the generic coefficient field and hence in the original invariant polynomial space.

## 3. Injection on a complete triple range

Let B be any outside leaf pair and A its complementary three-leaf set. Decompose the actual soft triple range by common SU(2) label ell, where 0<=ell<=k and ell≡n mod2. Denote L_ell=(3n-ell)/2, b_ell=(n-ell)/2, s_ell=(n+ell)/2. For a nonzero invariant F in the triple range choose the largest ell whose original component is nonzero. In the A variables its smallest possible homogeneous degree is L_ell. The term at that degree is the tensor product of the A highest multiplicity vectors and the opposite B-union-{6} lowest multiplicity vectors, coupled through the nonzero highest–lowest coefficient of the unique singlet. At fixed ell this coefficient map on the two multiplicity factors is injective. Smaller ell components have strictly larger smallest A-degree. Two injections below show that this smallest-degree term survives the actual endpoint specialization and J.

### Highest factor on the three leaves

In the affine chart for the three A leaves, a highest vector f is homogeneous of degree L_ell, with individual caps n and (sum_(i in A) partial_(z_i)) f=0. Suppose the product of the three delta-th derivatives kills it. Every monomial then has some A exponent <=q. In degree L_ell and in degree L_ell-1 no monomial has two such low exponents: their total degree would be at most n+2q, whereas L_ell-1>n+2q by b_ell>=2delta. Split f into three polynomials with their respective single low caps. Applying the sum derivative preserves each cap. Their derivative supports are still disjoint, so each piece is killed separately by the sum derivative.

On the single-low capped polynomial space, the sum derivative is the raising operator of the ordinary tensor product with three labels q,n,n after rehomogenizing. Its domain weight is (2n+q)-2L_ell=q-(n-ell)<0. A negative-weight space has no highest vectors, since every finite-dimensional SL(2) highest weight is nonnegative. Therefore raising is injective there and each piece is zero. The derivative product is injective on the A highest multiplicity space. It commutes with the sum derivative, so the image remains translation invariant in the three A variables.

### Opposite lowest factor with the fixed central spinor

In the other triple B union {6}, a lowest vector is killed by the simultaneous lowering operator. Dehomogenizing all three spinors at y_i=1 gives a polynomial invariant under translations in x_i/y_i. Its evaluation at x_6/y_6=0 is injective: simultaneous translation reconstructs the polynomial at all points from that slice. Rehomogenization in the two remaining fixed degrees followed by (1,z_i) is also injective. The resulting two-variable polynomial g has degree s_ell. This is the exact endpoint specialization, not an arbitrary truncation of its coefficients.

Every such g is divisible by (z_i-z_j)^b_ell for B={i,j}. Indeed realize a lowest multiplicity vector by an invariant polynomial in the three degree-n spinors of this side and a dummy spinor of degree ell, evaluated at dummy (1,0). The integer bracket basis has exactly (3n-ell)/2 internal brackets on the three n-carriers, because exactly ell strands touch the dummy. At most n internal strands can touch carrier 6. Each diagram therefore contains [ij]^b_ell as a factor before setting carrier 6 to (0,1). This holds for their whole span.

If the two delta-th derivatives killed a nonzero g, its homogeneous degree-s_ell support would contain at most 2(q+1)=2delta monomials, by the condition that at least one exponent is <=q. Setting the second variable to 1, the resulting nonzero univariate polynomial would vanish at 1 to order at least b_ell>=2delta. A nonzero polynomial on m distinct nonnegative monomial exponents cannot vanish to order m at 1: the first m derivative constraints give the invertible falling-factorial Vandermonde. Contradiction. Thus this endpoint derivative is injective as well.

The tensor product of these two injections is injective on the highest–lowest multiplicity coefficient of F at A-degree L_ell. J subtracts 3delta from the A-degree of every surviving term, so higher A-degree terms cannot cancel it. Consequently J is injective on the whole triple range. Moreover the lowest A-degree slice of any nonzero JF is nonzero and is annihilated by the A sum derivative, with the two B variables regarded as coefficients.

## 4. Two disjoint outside pairs

Every monomial of an actual triple-range F associated to B has total B-degree at most s: its A-degree is at least L_k=(3n-k)/2. The chart has total degree 2n. Hence each monomial of JF has B-degree <=s-2delta and total degree 2n-5delta.

Suppose a nonzero polynomial belongs to both derivative images, for B_1 and B_2 disjoint. Let v be the sole leaf outside B_1 union B_2. Each of its monomials then has z_v-degree at least

    2n-5delta - 2(s-2delta) = n-k-delta = 2b-delta > 0.

The polynomial is divisible by z_v. View it as JF_1 from the first triple range. Its nonzero lowest A_1-degree slice is annihilated by the sum derivative on A_1 by section 3, and remains divisible by z_v. Since v is in A_1, translating all three A_1 variables lets one set z_v to zero without changing the slice; divisibility then makes it identically zero. Contradiction. Thus the two derivative images are disjoint. Any relation among the stars and these triples would, on applying J, force both triple contributions to vanish by joint injectivity; the remaining star relation is zero by section 2. This proves the stated exact rank.

This is a structural mixed relation restriction: no nonzero relation can be supported wholly on this seven-slot pattern. It does not decompose arbitrary full-family relations into such patterns. In particular high-cap images for overlapping outside pairs can share other monomial regions and the above missing-leaf divisibility argument does not apply.

## 5. Executed independent finite checks

[Verification script](../verify_star_two_triples.py), Python 3.13.5, committed Git blob `840e50231be24f47b952722ff4f0095217264dd4` matches the actual executed local file. The fixture uses original noncrossing integer bracket bases, expands exact coefficients modulo each verified prime, checks the A-highest raising identity and B endpoint vanishing at the specified order, and computes the exact high-cap ranks of both factors. In the full six-carrier test it uses the cut-first noncrossing basis (crossing count <=K) for each triple range, specializes the center, checks the correct B-degree support, and restricts to 1200 deterministically selected high-cap coefficient rows in the union of the two possible supports. Row restriction can only lower rank. J acts on these retained rows by nonzero diagonal factorial coefficients and exponent translation, so the rank of the selected coefficient matrix certifies lower rank of the actual derivative images in characteristic zero. It reaches the full number of source columns. The analytic argument, not these finite checks, supplies the all-size theorem.

The initial attempted streaming command was rejected before execution; the ordinary bounded command then completed. Both subsequent executions (arguments 1009 and 65521) exited zero. Each verified 30 admitted local label cases across n=16,17,20,24,25,32,33,40. Both yielded:

| n | K | Pair of full triple ranges: first / combined rank after J | Analytic seven-cut removed rank | Analytic seven-cut survivors |
|---:|---:|---:|---:|---:|
|16|4|35 / 70|775|1690|
|17|4|20 / 40|790|2135|
|24|6|84 / 168|2018|5807|

The last line of each execution was respectively

    PASS 1009 local label cases 30 full two-triple cases 3
    PASS 65521 local label cases 30 full two-triple cases 3

The finite tests directly check the claimed compressed triple ranks, not a full rank of all 25 filters. They are corroborating exact modular calculations, not independent mathematical referees. The common polynomial chart, bracket basis, raising operator and jet Vandermonde are classical; scientific priority of the mixed-family application is unassessed.

## Disposition

A new exact mixed seven-cut family at the growing quarter cutoff follows from a common star-annihilating derivative and the highest/lowest triple structure. It restricts hidden mixed dependencies but neither solves all-cut exhaustion nor improves the existing overall asymptotic bound. The exact n=24 total and the all-size character certificate remain unchanged. Independent mathematical review is required. Track A remains primary: concurrent [matched weak-temporal derivative cancellation](../2026-12-04-wilson-matched-weak-temporal-derivative-cancellation.md) gives O(t²) off-diagonal amplitudes and O(t⁴) two-low physical mass for a specified fixed-graph anisotropic family, not the literal normalized isotropic native source, a near-degenerate frequency estimate or the required inverse moment. Preserve Calvin's receipt, earlier research register, frozen manuscript, readiness B, approved app and protected main. No external contact, Phase 15, publication or mass-gap claim.
