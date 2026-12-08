# Whole two-cut refresh has a source-normalized outward collar budget

December 8 UTC · Track A B/C/D1. The [actual radial diffusion](2026-12-08-actual-packed-radial-refresh-logit-gap.md) leaves the nonradial part of refresh unpaid. On a *moving outward collar* one can pay the complete simultaneous two-plane refresh through the strict unmarked side, including all angles, centers and inactive fields that would be frozen in a radial argument. The average loss over fixed physical collar width W is at most O(a/W) times the original reflected signed-source norm. This is a bound on **refresh loss**, not on the size or physical propagation of the signal retained across the collar.

## 1. Original compact law, actual source and admissible geometry

Fix one ordinary four-dimensional compatible compact SU(2) Wilson torus, even longitudinal period N, spacing a, and transverse slices with complete spatial link variables. The real signed fully normalized source F is supported strictly in one of the two half-slabs. Use cuts at (0,N/2) to start, with the same geometric clearance and complete source as in the [balanced collar norm](2026-12-02-balanced-planar-collar-norm-and-unequal-slab-control.md). Let theta be the original reflecting involution fixing those two stored cut fields and interchanging the halves. No period, action, source coefficients or marginal is changed.

For integer j>=0 move the two cuts outward from the source interval, to (-j,N/2+j) modulo N, keeping enough width in the complementary arc that the cuts never touch or wrap over each other. Write B_j for both full spatial cut fields, R_j for the full strictly exterior raw field (not either cut, but including normal bonds on the exterior side), and E_j= sigma(B_j,R_j). Split all incidence by the nearest-neighbor plaquettes: each face belongs to the source side with its cut edges, the other side with its cut edges, or a single transverse cut. There is no linking plaquette bypassing the complete planes. Raw compact conditional factorization therefore gives, exactly,
```
h_j = E[F | E_j] = E[F | B_j].
```
Every raw link in E_(j+1), including the new transverse cuts, lies strictly outside the previous two cuts. Thus E_(j+1) ⊂ R_j ⊂ E_j. A positive fixed physical space between initial antipode and collision allows m of order W/a consecutive positions, even if the page is later enlarged. The initial norm B0(F)=||h_0||_2² is E[F theta(F)] in the same original law. That is the genuine separated reflected norm with the full physical normalization. No coincident norm or sup norm of F, unequal-slab density ratio, or auxiliary vacuum state is used. At later positions the pay is inherited by the tower for this particular outward family, not by a reflection identifying unequal kernels. This is consistent with the asymmetric inner-slab counterexample in the earlier norm note.

## 2. Entire refresh, bilinear average, and exact difference split

The full strict-exterior refresh draws R_j conditionally on B_j and then draws a new **complete** B_j' conditionally on R_j, integrating over the original source half without inserting F in the law. Its exact stationary squared loss divided by two for h_j is
```
D_j = E Var(h_j | R_j) = ||h_j - M_j||_2²,     M_j=E[h_j | R_j].
```
At j=0 the unmarked-side cut kernel equals the source-side strict-half kernel by literal reflection of the unmarked action; they need not be equal at j>0. Conditional on the strictly outside fields this update can replace both entire sheets, not just a packed subset or a choice of tangent directions. Even complete conditional ambient variation of the thermal center is included. For a deterministic packing of cut links, the field freezing all other raw links plus their actual radial angles contains R_j, so the actual packed and radial losses are each <=D_j by projection monotonicity. No uniform relative-density assumption enters on exceptional fields.

The nesting gives the exact orthogonal identity
```
||h_j||² - ||h_(j+1)||² = D_j + ||M_j - h_(j+1)||².
```
Both terms have the initial physical norm budget, not a sum over links. For example, for any probability weights w_j on m consecutive starting positions and any family K_j of conditioning fields containing E_(j+q), where q>=1 and all cuts remain compatible, the exact same comparison yields
```
sum_j w_j E Var(h_j | K_j)
 <= (max_j w_j) sum_j (||h_j||²-||h_(j+q)||²)
 <= q (max_j w_j) B0(F).
```
Use K_j=R_j for the whole refresh and q=1. For q>1 this also pays any genuine replacement leaving at least E_(j+q) observed, including a q-step exterior-observation buffer. The last inequality counts each adjacent nonnegative decrement at most q times. Uniform weights give B0(F)/m for the strict-exterior refresh, or q B0(F)/m for the weaker q-step condition. Across a fixed-width physical collar this is O(a/W) for q=1. The same deterministic weights and constant apply simultaneously in quadratic-form order to every finite linear combination of fixed signed sources in the same initial interior. By real polarization the absolute mixed refresh response averaged over the collar is <= q (max w) sqrt(B0(F)B0(G)); the stronger average of absolute mixed forms follows by per-position Cauchy and weighted Cauchy across positions. Neither source has been substituted by a raw plaquette proxy.

If the end norm is at least epsilon B0, the strict-exterior losses are also relatively small on most positions: when B0>0,
```
sum_(j=0)^(m-1) D_j / ||h_j||²
 <= sum_j (1 - ||h_(j+1)||²/||h_j||²)
 <= log(1/epsilon).
```
If the end norm falls instead, that is actual decay of this particular retained projection, not an implication from the upper bound on the innovations. For any fixed exterior test G supported beyond the final cuts, E[F G]=E[h_m G] throughout; a physical bound using this identity also needs an independently paid norm of the external partner.

## 3. What the bound cannot pay

**Moving cuts are essential to this estimate.** The budget does not prove O(a) at the prescribed j=0 cut, does not control the strict original source-side Q at all moved positions, and does not synchronize separately chosen positions for every source geometry. It does not control `||h_m||`: a shared hidden coordinate unchanged by every exposure can have unit variance with all refresh losses identically zero. A Maxwell/transmission or logarithmically soft sector can retain the relevant mode; no completeness or physical generator inequality follows. The proof neither invokes high-temperature dilution nor excludes coherent curvature. It is compatible with a genuinely gapped extensive product: a two-level gap lambda>0 has fixed-period heat trace `1+exp(-L lambda)`, so a product of k copies has unbounded total heat trace as k increases, but still obeys the same normalized collar form without any such trace bound.

**Wrong-half control.** Even exact reflection at the anchor does not justify carrying the source-side variance along the outward collar. On the ordinary 12-site two-spin ring, take positive symmetric edge transfer matrices with equal-spin diagonal weight 2, off-diagonal 1; change the four bond diagonals with starting indices {1,4,7,10} to a common M. The set is invariant under reflection at {0,6}. Take F=spin at 5 and move to the two cuts {11,7}. As M→infinity, the exterior neighbors 10 and 8 determine the cut fields through the frozen strong bonds, so the strict-exterior refresh loss tends to zero. The other two frozen bonds are fully inside the source-side field; the source-side condition does not fix either cut and the projected source is nonconstant. Exact limiting loss on the strict source side is 1639541088/144788722169>0, while the strict exterior loss is 0. This is a compact finite-state transfer control, not a claim about the isotropic SU(2) law; it excludes a geometry-and-tower-only comparison. Do not replace the unequal-side update or infer a mass gap from a small innovation loss.

## 4. Evidence and next test

The probability/tower argument is classical; the new use here is a fixed-physical-width, fully normalized original Wilson estimate for the **complete** unmarked-side two-cut refresh, including all components of the conditional angular/radial decomposition, with an explicit obstruction to moving the bound back to a fixed source-side update. The prior [microscopic shell tower](2026-12-06-native-shell-tower-retention-obstruction.md) used a shrinking Gaussian window to obtain adjacent retained-shell correlation lower bounds, not this complete antipodally anchored whole-cut estimate. The prior [distant-endpoint sweep](2026-12-02-actual-distant-endpoint-innovation.md) bounds packed low-band innovations at a prescribed central cut by physical one-step energies; neither estimate implies the other.

The [exact fixtures](verify-native-outward-collar-full-cut-refresh-budget.mjs) separately enumerate positive finite periodic transfers and check 45 shell Markov identities, 36 tower/complete-loss decompositions, 27 collar inequalities, six signed Gram inequalities and 45 remote pairings. There are 18 balanced and 27 unequal comparisons, plus the separate exact forced-edge limit and hidden/heat-trace controls. They verify the algebra, not continuum behavior or a gap. Separate mathematical referee review pending. The missing interacting estimate is now the size of the retained conditional mean across the collar (or a Wilson-specific quantitative connection to the required fixed source-side physical response). No bound on the inverse-five-halves physical trace moment is claimed.
