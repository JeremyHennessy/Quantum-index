# Track B — actual coupled cohomology obstruction: filtered reflection-isotype dimension bound

Dec29 04:00 root extension of independently derived B-MATCHING-GLOBAL-COHOMOLOGY-ANCHOR-RESTRICTION.md. For remaining K2,2,2 matching graph, n≥7q+6, q=floor(n/8), m=n−q,r=q+1, E=n−3r,L=n−4r,s=2q+1. The local membership high margin and actual cohomology exact sequence are as in that proof. This is a global bound on the compatible projected normalization classes, not a dimension of original H1 and not full matching closure. Lower moving grades not covered.

## 1. Check actual sheaf and coupled maps

On (P1)^3 in leaves a,b,d, powered brackets [ab]^m,[ad]^m locally regular sequence near triple; on common chart quotient R/(u^m,v^m) free in diagonal coordinate; generic zero of equivariant polynomial section implies zero everywhere on triple diagonal (charts cover support). Exact twisted Koszul sequence and H¹(O(−E−2))≈V_E^* give obstruction module M_U=Inv(V_q^X,V_q^Y,V_E^Z,V_E^{A},V_s^b,V_s^d), analogous M_V with X/Z swapped. (Here A is dual-a slot symplectically identified, not original a.) Multiplication by a coordinate in H¹ is derivative on dual A, factorial apolar convention (local Čech monomials a0^(-i)a1^(-j) map to A0^(i−1)A1^(j−1)/(i−1)!(j−1)! before symplectic identification). Thus induced maps really Fhat_XY and Fhat_YZ as center derivatives, with mixed invariant A/X contraction for the r a-derivatives, all other b,d multipliers ordinary. Irreducibility of [XY] and leading valuation argument independently checked: maximal anchor spin j has factor [XY]^(n−j); all 5r center derivatives striking distinct factors produce unique lowest valuation n−j−5r and leading after fusion coefficient
   constant·[bw]^(2r)[dw]^(2r)(w·∂_A)^r h_j(w,Z,A,b,d).
Nonzero because any directional derivative kernel in A of degree E is divisible by [Aw]^(E−r+1), yet h_j has w-degree 2j<E−r+1. Fraction-field assertion descends by prime divisibility. Thus both maps injective. Actual classes satisfy Fhat_XY h_U+Fhat_YZ h_V=0; both nonzero or both zero. This is a true global linear space C of compatible pairs containing the images of actual original relation classes under the cohomology projection.

## 2. Reflection symmetry and exact filtered upper

Graph reflection S exchanging X,Z preserves original edge set and leaf reference. On cohomology equation it interchanges the two induced central maps up to the same orientation sign (bracket reversed because Y middle), and swaps components; choose involution on pair kernel (h_U,h_V)↦(S h_V,S h_U), any common orientation sign has no effect on complementary ± eigenspaces. This has square identity and preserves C. For a nonzero eigenpair, h_V=±S h_U, so maximal fused anchor spin k=j. Projection to first component is injective by Fhat injectivity. Filter C^± by both maximum anchor spin≤j; the top leading h_j is injective on each successive filtered quotient (if h_j=0, reflected component also lower).

In a nonzero top quotient, equality of images gives exact [XY] and [YZ] divisibility powers d_j'=n−j−5r. Divide by [XY]^d_j', set X=Y=w. The leading root expression above is divisible by [wZ]^d_j'; remove independent [bw],[dw] factors by UFD. Hence
    (w·∂_A)^r h_j = [wZ]^(d_j') R
where R is actual invariant of individual degrees
    w: 2j+r−d_j'=3j+6r−n,
    Z: E−d_j'=j+2r,
    A: L=n−4r,
    b,d: s=2q+1 each.
If the w degree is negative, no top quotient. This map to R is linear and injective on top h_j by same directional derivative kernel argument, so it is genuinely an upper bound for actual compatible pairs, not an unproved sufficient condition. Set
    M_j=(2j+1)(2q+2)−j(j+1),
    R_j=dim Inv(V_(3j+6r−n)⊗V_(j+2r)⊗V_L⊗V_s⊗V_s)
    (zero for negative w degree).
Then EXACT finite-char0 bound
    dim C^± ≤ Σ_(j=0)^q min(M_j,R_j).
This is stronger than only retaining high-anchor j≥ceil((n−6r)/3), which would retain all M_j. No inference that compatibility space equals actual H1 (it may contain class pairs not realized by a true relation); no lower bound or exactness claim.

## 3. Explicit R_j and asymptotic bound at moving n

Write n=8q+d, d=0..7. Native high margin q≥6 for full interval; some smaller admitted n also fine for abstract bound above. At q≥6 the two highest weights w=3j−2q+6−d and Z=j+2q+2 satisfy Z≥w when w≥0. Pair w,Z to spin t (unit increments) in [2q−j−2+d/2, 2j+4−d/2]. A spin is l_A=2q+d/2−2; b,d pair spin l=0..2q+1, triangle with A,t requires |A−t|≤l≤A+t. Here A+t≥2q+1, |A−t|≤2q+1. Let u=t−l_A integer, range [−j,2j−2q+6−d]. Therefore exact
    R_j=Σ_(u=−j)^(2j−2q+6−d) (2q+2−|u|)
for nonnegative w, and 0 otherwise.
For x=j/q in [2/3,1], uniformly d in finite allowed set, normalized leading R_j/q²→(3x²+4x−4)/2 with uniform O(1/q) remainder (bounds use finite arithmetic sums, cutoff shift O(1) absorbed). Below x=2/3 vanishing except O(1) adjacent grades. Meanwhile M_j/q²→4x−x², strictly larger on this interval (difference uniformly positive). Riemann sum:
    limsup_(q→∞) q^-3 dim C^± ≤ ∫_(2/3)^1 (3x²+4x−4)/2 dx = 13/54.
Single unprojected M_U has leading (5/3)q³, so each isotype's upper ratio ≤13/90; combined compatible pair space projection ≤13/45 of M_U leading dimension. These are upper ratios of a projected obstruction space, not survival fraction of the final singlet space. Signed symmetric pairs could still exist at high anchors.

## 4. Verification and next actual constraint

Independent exact spin counting and arithmetic checks (script) compare R_j to direct CG for all admitted n at tested q, including moving residues, and compute explicit symmetry-isotype bounds. Prior agent exact b,d pole valuation is complementary: b,d filtering may further reduce C and force a true global vanishing. The strongest remaining necessary condition is compatibility of leading dual-a directional contraction after both central bracket valuations and b,d pair filtration. If C is proved zero, both projected normalization obstructions lift, but two actual leaf coefficient rows still require separate global control. No all-grade matching closure, no 13+ extrapolation, originality/readiness unresolved. The already established 440/455 cases preserved.
