# A connected magnetic cancellation in the exact isotropic grade-four cluster

Track A. The [actual small-b isotropic transfer](2026-12-03-actual-isotropic-strong-coupling-bohr-source.md) has a uniform-in-volume leading slope estimate at each fixed electric grade. Its first plaquette cluster has **no splitting at either the first or second relative order**. The common second-order coefficient relative to the vacuum is −7/24, independent of spatial volume. Remainders and eigenvector variation constants are still fixed-regulator.

## Grade slope and local count

On a cubic spatial torus with all periods at least five links, use T_b=M_b K_b M_b, M_b=exp(bF/2), F=Σ_p ReTr U_p/2, with the common magnetic scalar removed and kinetic trivial coefficient one. With φ=M_b ψ the exact eigen-equation is K_b φ=Λ_i(b)e^(−bF)φ. On the analytic grade-q cluster from the earlier proof, put u=E_q φ and D_q=(b^−q K_b)|_(b=0,E_q). Lower grade components of φ are O(b²) by the exact eigen-equation and parity. Upper components of e^(−bF)φ are O(b²) because K_{>q}/Λ_i=O(b²) in that parity; therefore upper components of φ are O(b). Projecting the equation onto grade q gives
```
D_q u = (Λ_i/b^q)(I−b E_q F E_q)u + O(b²).
```
If η is the leading grade eigenvalue, the first relative slope is an eigenvalue of E_q F E_q compressed to the η eigenspace (first-order degenerate perturbation). The bound ||E_q F E_q||≤2q is uniform in volume. Multiplication by one fundamental face shifts its four link labels by ±1; to preserve total grade exactly two must decrease and two increase. Therefore the projected face term is supported on the projector Q_p of at least two occupied incident edges, at both input and output. Its form is bounded by Q_p because the face multiplier has norm at most one. Then Σ_p Q_p≤(1/2)Σ_pΣ_(e∈p)1_(label_e>0)≤2q. The vacuum relative derivative is zero in this convention.

## Exact grade-four second order after vacuum subtraction

The grade-four Gauss-invariant subspace consists of the single elementary fundamental squares (the size restriction excludes shorter winding or repeated-edge cycles). Gauge invariance excludes configurations of only two adjoint links and all other lower occupancies. With v_p the unit vector χ_fund(U_p), they form an orthonormal basis. Distinct elementary faces share at most one edge, so E₄ F E₄=0: multiplying a different face cannot lower two occupied edges, and multiplying the same face to preserve grade would leave exactly two adjoint edges and no singlet.

Write H for grades above four in the even sector. There is no nonzero lower grade except vacuum. The eigen-equation gives φ₀=O(b⁴) and φ_H=b E_H F u+O(b²). Consequently the grade-four compression of e^(−bF)φ is
```
[I+b²(F₄₀F₀₄−(1/2)E₄F²E₄)]u + O(b³),
```
where F₄₀=E₄FE₀ and F₀₄=F₄₀*. For the vacuum the same calculation with no lower block gives Λ=1+(b²/2)⟨1,F²1⟩+O(b³).

Let P be the number of plaquettes. Then F1=(1/2)Σ_p v_p, so F₄₀F₀₄ has every entry 1/4 and ⟨1,F²1⟩=P/4. For E₄F²E₄ expand four fundamental face characters. A distinct face occurring oddly among at most four distinct face labels has at least one private edge (each other face covers at most one of its four edges), so Haar center parity kills the product. Only even multiplicities contribute. For distinct p,q, independent integration over private Haar links gives E[v_p²v_q²]=1 even for adjacent squares; E[v_p⁴]=2 by the fundamental tensor-square character identity. Thus E₄F²E₄ has diagonal (P+1)/4 and offdiagonal 1/2. The spatial second-order piece after division by the actual vacuum is therefore exactly
```
−F₄₀F₀₄+(1/2)E₄F²E₄−(P/8) I = −(1/8) I .
```
The kinetic grade-four eigenvalue is r₁(b)^4=(b/4)^4[1−b²/6+O(b⁴)]. Combining gives for every true normalized cluster eigenvalue
```
λ_i=(b/4)^4[1−(7/24)b²+O(b³)] .
```
This genuinely cancels both the extensive vacuum piece and every offdiagonal second-order matrix element. It is not a claim that summing uncontrolled terms through all orders is valid.

On all-even spatial periods, a checkerboard fixed center cochain flips every elementary plaquette, giving a unitary J with T_(−b)=J T_b J on even total-label parity. The analytic grade-four projection tends to E₄ by the leakage estimates and satisfies Π₄(−b)=JΠ₄(b)J. Its canonical analytic direct rotation intertwines the same symmetry. Since J acts as −I on E₄, the reduced block divided by b⁴ is even in b. Thus the relative remainder improves to O(b⁴) on those periods. The spacings within this cluster are O(b⁷), or O(b⁸) with that additional symmetry. By the earlier exact derivative-source formula and true original-period blanks, the nonzero-Bohr weight within the cluster is therefore O(b^(4N+6)), or O(b^(4N+8)) on all-even periods, at fixed regulator. No assertion that a splitting actually occurs at the first permitted order.

## Why this is not a uniform Bohr proof

A volume-independent first coefficient or even a scalar second coefficient does not bound eigenvector derivatives within a growing cluster. For example an analytic reduced block I+c b² I+b³ diag(ε,−ε)+b⁴ offdiag(1,1) has bounded coefficients but an eigenbasis derivative at zero on the order 1/ε as ε→0. This abstract control is not a Wilson example; it isolates the missing uniform estimate. Higher connected terms, growth in multiplicity and physical weak-coupling refinement remain to be paid. Independent internal review checked the grade elimination, Haar parity, actual vacuum subtraction and even symmetry. No mass gap or native stress-trace moment follows.
