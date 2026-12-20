# Graph splines and the literal eleven-cut complex are different, even in the first physical grade

Track B priority audit · December 20 UTC. This compares actual maps at the same six-carrier multidegree, not just section titles. The frozen manuscripts and readiness B are unchanged.

## Closest established input

* [Gilbert, Tymoczko and Viel, Pacific J. Math. 281 (2016), article starting at p.333, §2 and Theorem 6.3 / Corollary 6.4](https://msp.org/pjm/2016/281-2/pjm-v281-n2-p03-s.pdf): for arbitrary edge ideals, generalized splines are vertex assignments whose oriented differences lie in the edge ideals. A spanning tree gives a cycle-basis presentation of the extended graph incidence matrix, using each shared edge as a common variable. In particular one must **not** infer a direct sum of the cycle cokernels from a description of the solution set as an intersection.
* [Rose, *Graphs, Syzygies and Multivariate Splines*, §§1–2, especially Theorems 1.6 and 2.3](https://fpsac-archive.github.io/FPSAC96/ARTICLES/40Rose.pdf): gives the classical power-of-linear-forms cycle syzygy interpretation, and a criterion to split rows using the free edges when their label spans suffice. The brackets are bilinear in the full six-spinor coordinates and become differences of affine coordinates only on the product chart; neither this chart operation nor splitting the cycle rows preserves the literal capped strand automatically. We test the stronger exact arbitrary-ideal incidence theorem directly; no claim of originality for the graph mechanism.

## Same ring, same degrees, different map

Let H be the genuine six-carrier singlet space at degree (n,…,n), q=floor(n/8)≥1, with U_e the invariant piece of the **individual** powered bracket ideal ([e]^(n−q)). Work over characteristic zero. Pinning this multidegree and then taking invariants is exact, since the grading is preserved and SU(2) averaging splits the functor. For a connected cut graph G, its space of scalar cycles has rank b=|E|−|V|+1. Choose a cycle basis and let c_e be the signed column of edge e in its cycle–edge matrix. Eliminating a spanning tree from the generalized-spline difference equation gives the edge-amplitude map
    Φ: ⊕ U_e → H⊗C^b,   (u_e) ↦ Σ_e u_e⊗c_e.
For an individual cycle this is the usual signed sum, with its cokernel H/(sum of cut ranges on that cycle). With many cycles the same u_e is used wherever e occurs. The manuscript's actual map instead has one row of coefficients all equal to 1 and target H:
    Ψ: ⊕ U_e → H,  (u_e) ↦ Σ_e u_e.
Its higher boundaries come from matching intersections. These are not the graph cycle syzygies.

**Full eleven-cut graph, equal labels.** Every edge belongs to a triangle of the form XYi or Xab/Xac. On each such triangle its three U_e are already linearly independent by [four-point straightening and monomial Lefschetz](PAPER-II-B2-TRIANGLE-EXACT-CHANNELS-2026-12-17.md), independently of the eleven-cut manuscript. Indeed intersection spaces vanish for adjacent cuts at this literal quarter, and the triangle result has zero H₁. If Φ(u)=0 on a cycle basis it vanishes on every cycle, including those triangles. Each triangle equation therefore kills its three edge coefficients separately, and all eleven vanish. Thus Φ is injective, and
    dim coker Φ = 6 dim H − 11 R₂,
where R₂ is the common one-cut rank. But Ψ has a nonzero kernel: the polynomial [Xa]^n[Yb]^n[cd]^n belongs to both U_Xa and U_Yb; place it with opposite signs in the two summands. Hence even using *every* cycle, with the **correct** shared columns, does not prove exactness of the manuscript's matching complex. At n=8 the graph-cycle cokernel has dimension 1851; the native common-kernel quotient has dimension 118 by the [independent exact physical rank](PAPER-II-B2-EXACT-LITERAL-TORSION-ONSET-2026-12-17.md). The difference in maps and kernels does not rely on that latter number.

## Two genuine cycles test the tempting direct-sum shortcut

In the actual theta subfamily XY, Xb, Yb, Xc, Yc, set U₀=U_XY, B₁=U_Xb+U_Yb and B₂=U_Xc+U_Yc. Orient the fundamental cycles to make the common central column (1,1); independent sign changes on the other columns do not change their images. After using the four private columns, the coupled cycle cokernel is
    [(H/B₁)⊕(H/B₂)] / diagonal(U₀).
Splitting the common amplitude produces instead
    H/(B₁+U₀) ⊕ H/(B₂+U₀).
The former maps onto the latter, with kernel one copy of U₀, since each U₀∩B_i=0 by the same native triangle theorem. The lost rank is exactly R₂. At n=8 the two dimensions are 573 and 540, respectively; the missing 33 is the genuine shared central amplitude. At equal-label quarter asymptotics the lost dimension is (15/1024+o(1))n³ using the elementary one-cut rank. The test is not an accusation that Theorem 6.3 splits this column: the theorem keeps it, as it must. The simplest direct-sum substitution would only work here if the central amplitude were zero in one quotient, the opposite of the verified condition.

## Verification and priority disposition

[Independent bracket replay](verify-paper-ii-graph-spline-theta-2026-12-20.mjs) uses the actual multidegree and integer noncrossing polynomials, with exact evaluation matrices reduced at prime 101. Both native triangles have 99 independent columns; the coupled map has 165. Nonzero maximal minors modulo 101 witness independence in characteristic zero; the exact dimension ceilings follow from the carrier and residual ranks, not extrapolation from a modular calculation. Equal-label generalization uses the independent classical triangle proof and elementary cycle linear algebra, not B.2.

**Verdict:** classical graph-spline machinery supplies the graph map and explains why coupled cycles cannot simply be separated. Its maps do not give the fixed-multidegree mixed Koszul boundaries or hereditary native survivor rank. The exact same-strand comparison is a quantitative distinction, not independent originality, publication readiness, a new proposed main theorem or an infrared advance. Next closest overlap remains a literal powered-minor resolution that retains the six caps and their actual higher boundaries.
