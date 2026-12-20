# The five divided-Pfaffian obstructions survive every seven-power scaling

Track B · additive Paper II · base `ff467bae5cbda62dd6b9f27f84a695d3dd86c86e`. At every literal all-fifteen degree (m=7^j, n=8cdot7^{j-1}), (jge1), five explicit divided-Pfaffian classes killed by 49 are independent in the full cokernel modulo seven. Thus **at least five** p-local torsion factors of orders 7 or 49 occur at every such degree. This is a structural transport of the [verified degree-eight finite obstruction](PAPER-II-DIVIDED-PFAFFIAN-LITERAL-SURVIVAL-2026-12-20.md), not a new census, an originality determination, or a physical Yang–Mills result.

## 1. Frobenius contraction in the full invariant ring

Write R for the complete six-variable-pair bracket ring over F₇, with multidegrees per spinor. Do not apply the splitting just to the equal-carrier subring: literal residual inputs have different degrees on cut and uncut slots. By the classical straightened Plücker basis R is the homogeneous section ring for Gr(2,6) with its Plücker line bundle. Over an algebraic closure use [Mehta–Ramanathan's splitting of flag varieties](https://annals.math.princeton.edu/1985/122-1/p02); this gives a splitting on the Grassmannian by descent along SL₆/B→Gr(2,6), whose direct image of the structure sheaf is the structure sheaf (flag-variety fibers; the descent via projection formula is also explained in [Ramanathan, Proposition 1.8](https://www.numdam.org/item/PMIHES_1987__65__61_0.pdf#page=8)). [The section-ring construction, Theorem 7.7 and its proof](https://sites.lsa.umich.edu/kesmith/wp-content/uploads/sites/1309/2024/07/732CourseNotes.pdf#page=85) gives a retraction of Frobenius on R after that base extension.

Let I=( [ab]^7 : all 15 pairs ) in R and q=7^{j−1}. The iterated retraction `s_q` has `s_q(u^q v)=u s_q(v)` and `s_q(1)=1`. Consequently

    f^q ∈ I^[q]  ⇔  f ∈ I,    I^[q]=([ab]^(7q): all pairs).

For the reverse implication apply the map to a representation by all the generators; no assertion that each of the fifteen divisors is compatibly split is needed. The check takes place in the whole ring and uses **invariant** coefficients throughout. Taking the appropriate multidegree component of a membership identity recovers exactly the literal residual input grades; the splitting itself need not be graded. Descent of membership to F₇ and independence under the relevant base extension follow by linear algebra on the finite homogeneous pieces, or faithful flatness. In particular Frobenius gives an injection of the full degree-(8,…,8) quotient modulo seven, of dimension 89, into the degree-(8q,…,8q) quotient. Over F₇, raising to q is additive and F₇-linear; the coordinates of a claimed dependence can therefore be extracted via the same contraction.

## 2. Explicit integral lifts retain exponent at most two

Over A=Z_(7), set `C_j,ab=[ab]^(7^j)`, `F_j,ab=x_a^(7^j)y_b^(7^j)−y_a^(7^j)x_b^(7^j)` and `B_j=(C_j−F_j)/7` for a<b, and skew-extend. Then Θ_j=Pf(C_j)/49 is integral. In the expansion with C_j=F_j+7B_j all terms with ≥2 factors from F_j vanish by decomposability. The degree-two terms in B_j, with one F_j factor, give Θ_j modulo seven; degree-three terms vanish there. Division takes place in the saturated integral bracket strand, by the unit-leading straightened basis, not merely in the spinor polynomial field.

For two indeterminates U,V the binomial congruence modulo 49 is

    (U−V)^(7^j) ≡ (U^q−V^q)^7 mod 49.

At j=1 it is equality. Replacing (U−V)^(7^(j−1)) by U^q−V^q changes it by a multiple of seven; its seventh power then changes by a multiple of 49. Taking U=x_a y_b, V=y_a x_b, subtracting F_j and dividing by 7 shows `B_j mod 7 = (B_1 mod 7)^q`. The one-F identity then gives `Θ_j mod 7=(Θ_1 mod 7)^q`.

For every perfect matching P let `g_(j,P)=Θ_j M_P^q` with M_P the ordinary matching monomial. Here n=8q and n−floor(n/8)=7q, so these lifts lie on the prescribed proportional literal degrees. Since every Pfaffian monomial contains three powered brackets, multiplying by 49 lands in the full literal image with correct invariant residual grades, exactly over A. Modulo seven each target is the q-th power of the corresponding original target. Its reductions span exactly five independent quotient classes by Section 1 and the earlier exact 280→285 augmented rank. They also belong to the **ordinary polynomial ambient** cut ideal modulo seven, as Frobenius raises the explicit base ambient membership identity. Thus the distinction between ambient membership and invariant-input membership holds at every scale.

## 3. What follows about torsion, and what does not

The degree-n localized quotient is a finitely generated A-module. The image of its 49-torsion in N/7N is exactly the span of Smith slots of exponent one or two: a free slot has no torsion, and the 49-torsion in a slot of exponent ≥3 lies in 7N. The five independent reductions of g_(j,P) therefore force at least five such slots at every scale. This does **not** force five slots of order 7 alone, propagate the base ten order-49 factors, or classify any other factor. A mixed-characteristic lift of a stronger relation would be needed to settle the exact larger-degree orders. Frobenius splitting is classical; what the argument supplies for the manuscript is its application to the actual literal multiplier degrees and these explicit bounded-exponent torsion witnesses. Originality/priority remains unresolved, readiness B unchanged and frozen manuscript untouched. Track A source and gap obligations unchanged.

[New verification](../verify-paper-ii-divided-pfaffian-frobenius-transport-2026-12-20.mjs) uses 1,542 exact checks through ten scales for the binomial congruence and cut degrees. The [base tableau verifier](../verify-paper-ii-divided-pfaffian-literal-survival-2026-12-20.mjs) independently reran 495 columns and reproduced 280→285. The larger degrees use the analytic splitting argument, not a computed Smith matrix.
