# Paper II internal referee: an exact 2/9 window and a quantitative eleven-cut quarter-ray bound

December 13, 2026 UTC · exact base b0b32b902ba4106b60eb36f005752230d0ca4e89 · additive Track B2 proof, internal dependency and primary-literature review. Frozen manuscript and readiness B unchanged.

**Decision.** The [original eleven-cut proof](PAPER-II-ELEVEN-CUT-GLOBAL-DESCENT-2026-12-13.md) survives the checked degree, pole and cohomology objections. Its opposite graph filtrations were not yet optimized. They prove the full matching rank
\[
 U(n,q)=11R_2-23J_2+5D_q
\]
for every \(n\ge 9q+6\), extending the exact eleven-edge window to limiting \(K/n<2/9\). Here \(q=\lfloor K/2\rfloor\), and \(R_2,J_2,D_q\) retain the original equal-carrier definitions. Additionally, for \(1\le g\le q+1\), \(n=9q+6-g\), the actual rank lies in
\[
 U(n,q)-b_g\ \le\ \operatorname{rank}\ \le\ U(n,q),\qquad
 b_g=2\sum_{j=0}^{\lfloor(g-1)/2\rfloor}(j+1)(g-2j).
 \tag{1}
\]
This is a quantitative bound for *the selected eleven cuts* approaching the quarter ray, not exactness throughout that strip or a statement about all 25 cuts. Below the bound we do not assume that filtration pieces or measured chart residuals lift. No energy claim follows.

## 1. Referee reconstruction: the physical debit injects into the global cohomological obstruction

Use \(s=q+1,m=n-q,d=q+2s,k=n-4s\); the letters \(d,k\) in this report denote auxiliary degrees, not a spin or a cut rank. Let \(S\) be the eight-spoke sum, \(x=[ab]\), \(y=[cd]\). On the original space fix
\[
 \mathcal D_{n,q}=
 \frac{\operatorname{im}(U_{ab}\to\mathcal I/S)\cap
       \operatorname{im}(U_{cd}\to\mathcal I/S)}
      {\operatorname{im}(U_{ab}\cap U_{cd}\to\mathcal I/S)} .
\]
Then \(\operatorname{rank}=U(n,q)-\dim\mathcal D_{n,q}\) by the [physical common-product injection](PAPER-II-TWO-CHORD-PHYSICAL-DEFECT-2026-12-13.md) and [central increment](PAPER-II-SIMULTANEOUS-CENTRAL-SPLIT-2026-12-13.md), valid in the full range below. These are exact dimension dependencies, not norm inequalities for noncommuting projectors.

For \(n\ge 6q+5\), the argument of original proof §1 is independent of subsequent vanishing. Assign to a common class represented by \(x^mP\) and \(y^mQ\) the element
\[
  H=\frac{L_{ab}L_{cd}P}{y^m}=\frac{L_{ab}L_{cd}Q}{x^m}.
\]
It is genuinely polynomial: the two chord factors are coprime, and the injection with fixed exterior degrees \(q,q\) actually descends through the other pair's coefficient quotient. Consequently \(H=L_{ab}P_0=L_{cd}Q_0\) in the original leaf degrees \((d,d,d,d)\), center degrees \(k,k\). To verify well-definedness, changing either representative by an actual spoke sum leaves the numerator unchanged, since the product arrow kills every spoke and commutes with its own leaf-chord factor. Changing by a common product chord changes \(H\) by a product-arrow image. Thus it gives a map to \(\mathcal E^{SU(2)}\), where \(\mathcal E=(\operatorname{im}L_{ab}\cap\operatorname{im}L_{cd})/\operatorname{im}(L_{ab}L_{cd})\) in those fixed degrees.

The kernel is zero. If \(H=L_{ab}L_{cd}R\), average \(R\) in its actual original input to make it invariant. Subtract the one product \(x^my^mR\) from both representatives. The two injective low-exterior arrows leave genuine generic opposite-spoke conditions; they alone do not give physical membership. The opposite corner lift of the \(y\)-representative clears with \(x^q\) by the auxiliary label \(j\le q\); the difference of representatives was already an actual spoke sum. The actual reassignment of original proof §3 applies to the \(x^q\)-multiplied other representative with precisely \(q\) extra exterior degrees, since its stricter external diagonal cutoff is \(n\ge5q+4+q\). Its result is membership in the four interior spokes, whose coefficient quotient is free in the two exterior variables; cancel \(x^q\). This exact implication only needs \(n\ge6q+5\), and does not rely on any stronger cohomological endpoint. The pole calculation uses the Laurent terms of each separate corner, so it does not silently assume the corners are individually polynomial. The height-one argument is in the original UFD before invariants are extracted, so no zero-spinor ignore-by-localization occurs. The original contrary examples correctly survive outside this two-representative argument.

With the original Fischer adjoint, \(\mathcal E\) is dual to the quotient of the reverse product kernel by the sum of the two reverse kernels. This is the usual identity \((\ker A+\ker B)^\perp=\operatorname{im}A^*\cap\operatorname{im}B^*\) in the specified finite spaces; no assumption that the reverse maps commute with a truncating projection is needed. On \(T=\mathbb P^1_X\times\mathbb P^1_Y\) the reverse maps are the sheaf surjections of original proof §2, which remain surjective even at coincident centers. Their bundle kernel-sum exact sequence, twisted by \(\mathcal O_T(k,k)\), injects that quotient into
\[
 H^1\big(T,\mathcal K_{ab}\otimes\mathcal K_{cd}(k,k)\big).
\]
Every map is equivariant for simultaneous \(SU(2)\); Fischer pairing and compact averaging justify passing to invariant dimensions. In particular \(\dim\mathcal D_{n,q}\) is bounded by the invariant dimension of this \(H^1\), not necessarily equal to it. This bound continues to work when \(H^1\) does not vanish.

## 2. Opposite equivariant filtrations and the exact range

Write \(E=V_d\otimes\mathcal O_T\), \(F=V_q\otimes\mathcal O_T(s,s)\), and \(\mathcal K=\ker(E\to F)\) for a single reverse leaf. The pointwise map is the transpose of multiplication by the product of two powers of nonzero linear forms. The two fat graph orders give two filtrations of the same \(\mathcal K\), both valid when the graph divisors coincide over the diagonal in the base. If \(D_X\) is peeled first, its dual line entries are
\[
 X\text{ first}: (-d+2j,0),\quad
 Y\text{ second}: (s,-d+s+2j),\quad 0\le j<s .
\]
The entries mean line-bundle bidegrees with natural equivariant structures. Proof: restricting the \(j\)-fold graph ideal decreases the base-direction and leaf-direction degree by \(j\) each; adding the whole first graph twists the second by \((-s,0)\) on the base and \(-s\) in its leaf. The sequence is that of actual Cartier divisors on the total space, so the product equation is canceled there before any fibers are taken; there is no step of splitting colliding reduced points. Interchanging \(X,Y\) supplies the other filtration.

For \(\mathcal K_{ab}\), kernel of \(E_a\otimes E_b\to F_a\otimes F_b\), its two pieces are \(\mathcal K_a\otimes E_b\) and \(F_a\otimes\mathcal K_b\). Use the \(X\)-first filtration for *both* pieces; their entries are the single-leaf lines above with shift \(\epsilon(s,s)\) and coefficient representation \(V_{d-2s\epsilon}\), \(\epsilon=0,1\). Use the \(Y\)-first filtration in both pieces of \(\mathcal K_{cd}\). This independent choice is possible because the tensor intersection is the tensor of the two already defined kernels; it is not a single filtration requiring one common priority order. A two-factor line now has both coordinates at least \(-2d+s\), instead of \(-2d\). After twisting by \(k,k\), both coordinates are at least \(n-9q-7\), which is \(\ge-1\) at \(n\ge9q+6\). Projective-line \(H^1\) and Künneth give zero \(H^1\) for each line, including representation coefficients, and thus for the bundle. This proves exactness in the asserted growing range without any failure at the former proof's sufficient boundary.

## 3. Count possible invariant obstructions down to the quarter ray

For \(n=9q+6-g,\ 1\le g\le q+1\), the two mixed-axis types in the tensor have both coordinates at least \(k-d=2q-g\ge-1\), hence no \(H^1\). The same-axis types occur once for X and once for Y (swapped coordinates). With \(j_1,j_2\in[0,q]\), \(J=j_1+j_2\) and \(\ell=\epsilon_1+\epsilon_2\), their two coordinates, in the relevant order, are
\[
 p=-1-g+2J+\ell s,\qquad r=6q+3-g+\ell s.
\]
Here \(r\ge0\) and \(H^1\) requires \(p\le-2\), so \(2J+\ell s\le g-1\). Since \(g\le s\), there are no contributing lines with \(\ell\ge1\). Both coefficient factors are then \(V_d\). The first \(H^1\) factor is \(V_u\) in invariant dimensions by Serre duality and \(\omega_{\mathbb P^1}=\mathcal O(-2)\), where \(u=g-1-2J\ge0\); the other \(H^0\) factor is \(V_r\). Clebsch–Gordan gives \(u+1=g-2J\) invariant matchings between \(V_u\otimes V_r\) and \(V_d\otimes V_d\): \(r-u=2d-2g+2J\ge0\), \(r+u=2d-2-2J\le2d\), and the parity is even. Thus every allowed summand of the first pair occurs once in the second. There are \(J+1\) distinct pairs of filtration indices since \(J\le(g-1)/2\le q\). The invariant \(H^1\) of the bundle is **at most** the summed invariant \(H^1\) of associated lines by the long exact sequences and exact compact invariants. We do not assume the connecting maps vanish. With both axis types this gives (1). Its alternative closed form is
\[
 b_{2h}=\tfrac23 h(h+1)(h+2),\qquad
 b_{2h+1}=\tfrac13(h+1)(h+2)(2h+3).
\]

In particular at \(n=8q+5\) the strip includes the quarter ray from below and \(b_{q+1}/D_n\to1/3072\), with \(D_n=((n+1)^3+n+1)/2\). Since \(U(n,q)/D_n\to 209/768\), the eleven-cut survivor fraction lies, asymptotically, between \(559/768\) and \(2237/3072\) (about 72.79% to 72.82%). These are liminf/limsup inequalities, not existence of the survivor-fraction limit. The band has width \(1/3072\); the larger original 25-cut problem cannot inherit a survivor lower bound from eleven cuts.

## 4. Adversarial checks and priority classification

The original exact off-range reverse-arrow counterexample and nonzero full-diagonal chart examples still stand. The new [fixture](verify-paper-ii-opposite-filtration-quarter-band.mjs) reconstructs both filtrations from single graph-peeling steps, counts line-pair characters for 706 strip cases, independently checks 95 representations by weight-zero minus weight-two, and verifies that using the *same* oriented filtration in both factors gives a nonzero associated-line bound in 37 controls where the opposite proof vanishes. This is a failure of that stronger vanishing argument, not a claim of actual \(H^1\) nonzero. Independent original-bracket sign-sector ranks are 59, 558, 470, 1,981 and 1,684 at (n,q)=(6,0),(15,1),(13,1),(24,2),(21,2), respectively. The last of each positive-cutoff pair is on the quarter ray. All five meet the analytic upper; the labelled Segre coefficient algorithm modulo a different prime separately gives 470 and 558. The two computational methods are finite lower certificates, not a general equality in the strip.

| Primary comparison (exact location) | What it rigorously supplies | What it does not supply here |
|---|---|---|
| [Howard–Millson–Snowden–Vakil, Thm. 1.2 and §1.4, PDF p.3](https://arxiv.org/pdf/0909.3230#page=3) | Matching/graph description and the sole cubic relation in the equal-weight six-point ring. | No stated numerical formula for a degree-\(n\) sum of these eleven marked powers, nor the kernel-sum restriction or the cohomology error. It gives a distinct way to calculate a degree from a presentation. |
| [Bernal Guillén–Maclagan, Thm. 1.1 and §2, PDF pp.2–4](https://arxiv.org/pdf/1712.08193#page=2) | The full Picard-graded Cox presentation of \(\overline M_{0,6}\), with boundary divisors distinguished. | Supports the existing [exact quotient reduction](COX-RING-PRIORITY-AUDIT-2026-12-03.md). A presentation does not by itself give this moving Hilbert function or its cubic error estimate. |
| [Derksen–Sidman, Thm. 2.1, PDF pp.3–4](https://arxiv.org/pdf/math/0109035#page=3), [Conca–Herzog, Thm. 3.1 and Lem. 3.2, p.6](https://arxiv.org/pdf/math/0210065#page=6) | A regularity bound for a reduced linear-subspace arrangement, and linear resolutions for products of linear ideals in a polynomial ring. | Neither theorem applies verbatim to the degree-specific sum of powers in the Segre cubic quotient or to the tensor intersection of these reverse-arrow kernels with its original leaf weights. Products, reduced intersections and the marked sum are different constructions. |
| [Goodman–Wallach, Appendix F, Thms. F.1.1–F.1.3](https://sites.math.rutgers.edu/~goodman/pub/symmetry/appf.pdf#page=6) | Stable harmonic cup insertion for orthogonal or symplectic tensor powers. | Explains the stable zero-cut pair counts by restriction to SU(2), not a moving positive-cutoff theorem. No new zero-cut claim is needed. |
| [Projective-line cohomology, Lem. 30.8.1](https://stacks.math.columbia.edu/tag/01XS) and ordinary binary Clebsch–Gordan | The line cohomology and character inputs are standard. | The two independently oriented filtrations, the injection from the actual physical intersection, and the resulting finite deficit bound are the specific application. |

Classification: standard geometric inputs and direct invariant algebra are credited; the exact marked rank in a linear range and controlled move to the quarter ray are nontrivial scoped extensions of the comparisons examined. This is not worldwide priority certification or external independent referee release; the manuscript remains readiness B. The next contribution-critical task is to strengthen the actual connecting map analysis (rather than weakening the line bound or repeating chart-only ranks), or develop a separate complete referee packet for the eleven-cut theorem. The all-cut problem and Yang–Mills mass gap are unaffected.
