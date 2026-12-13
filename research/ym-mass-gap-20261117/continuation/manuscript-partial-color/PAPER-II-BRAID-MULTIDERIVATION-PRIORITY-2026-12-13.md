# Paper II priority audit: the two-residue collision module is a classical braid multiderivation

December 13, 2026 UTC · Track B · exact base 4e21ec96a132a6df65996478fd30d83e6d7d269a · additive internal manuscript companion.

**Decision.** The uncapped polynomial module behind the two-residue collision equations is **exactly** the known type \(A_2\) braid multiderivation, with multiplicity 3, modulo common translation. This is stronger overlap with prior work than a resemblance to scalar Coxeter quasi-invariants. The lowest two degrees and explicit integral generators are prior mathematics. The original six-carrier descent and its separate coordinate degree caps are not furnished by that module theorem. Applying those caps gives an analytic **joint** \(SL_2\times S_3\) character, and the three partner-raising lines exhaust its two-dimensional invariant part with one exact signed relation. This is a useful scoped extension of the existing two-residue proof, not a novelty verdict on the full cut-sum theorem or a mass-gap claim.

## 1. Exact translation of the local equations

Use the pair-overlap module \(\mathcal K_q\) in the [two-residue physical descent](PAPER-II-TWO-RESIDUE-PHYSICAL-DESCENT-2026-12-12.md), with equal degrees \(n=3q,\ q\ge1,\ m=2q\). Let \(R=\mathbb C[t_1,t_2,t_3]\), \(\Delta=\prod_{i<j}(t_i-t_j)\) and
\[
 \mathcal M=\{(A,B)\in R^2:
 (t_i-t_j)^2\mid A+(t_i+t_j)B/2\text{ for every }i<j\}.
\]
There is no degree cap yet. For \((A,B)\) associate the polynomial derivation whose \(i\)-th coefficient is \(f_i=A t_i+B t_i^2/2\). Since \(f_i-f_j=(t_i-t_j)(A+(t_i+t_j)B/2)\), the image lies in \(D(\mathcal B_3,3)\), the derivations taking every \(t_i-t_j\) to its own third-power ideal, modulo the free common-translation direction \(R\theta_0,\ \theta_0=\sum_i\partial_i\).

This map is an isomorphism. For any derivation of that contact order, interpolate its three values \(f_i\) by \(C+A t+B t^2/2\) over the field of fractions of \(R\). The Vandermonde determinant is a nonzero scalar times \(\Delta\). Modulo each prime \(t_i-t_j\) the corresponding rows in the three Cramer determinants are equal, because \(f_i-f_j\) is divisible by \(t_i-t_j\). Their numerators are therefore divisible by all three distinct factors, and \(C,A,B\) belong to \(R\). The third-power conditions after division by the first factor are precisely those defining \(\mathcal M\). Common translations change only \(C\). This works in characteristic zero, with one unambiguous factor of \(1/2\); it is not a division on a singular locus. It is equivariant for the **ordinary** action permuting three variables and the derivation coordinates. The sign from reconstructing the physical residue tuple is treated separately below.

## 2. Theorem-level prior comparison and explicit bridge

| Primary source and exact locator | What it gives after the above change of variables | What it does not give |
|---|---|---|
| [H. Terao, *Multiderivations of Coxeter arrangements*, Theorem 1.1, preprint p. 2](https://arxiv.org/pdf/math/0011247#page=2) | Essential \(\mathcal B_3\) is \(A_2\), with Coxeter number 3 and exponents 1 and 2. Set \(k=1\) and odd multiplicity \(2k+1=3\). The free homogeneous degrees are \(4,5\); adjoining the common coordinate and then quotienting translation is the exact lift used here. Thus in the numerator grading the least nonzero \(A\)-degrees are 3 and 4 for the two basis elements. | It imposes no separate coordinate cap in the original residue numerator, no six-slot \(SL_2\) equivariance, and no compatibility test between opposing physical rows. |
| [D. Suyama, M. Yoshinaga, SIGMA 17 (2021) 038, Eq. (2.1), Proposition 2.1 and Corollary 2.2, p. 4](https://sigma-journal.com/2021/038/sigma21-038.pdf#page=4) | With \(\ell=3,m=1,k=0,1\) the stated integral basis generates exactly this module. Their \(i\)-th coefficient is \(\sum_j\int_{t_i}^{t_j}u^k\prod_l(u-t_l)\,du\); modulo common translation it is \(-3\int_0^{t_i}u^k\prod_l(u-t_l)\,du\). Both integral generators used below are thus a direct specialization of published generators, not new explicit multiderivations. Prop. 2.1 credits the underlying [Bandlow–Musiker integral formula](https://arxiv.org/abs/0707.3174) and Feigin's communication. | It does not calculate the cap-filtered residue character or what one extra physical bracket does. It is not itself a statement about SU(2) invariant projectors. |
| [H. Terao's hyperplane-contact theorem above](https://arxiv.org/pdf/math/0011247#page=2) versus [Feigin–Veselov scalar Coxeter quasi-invariants](https://arxiv.org/abs/math-ph/0105014) | The correct exact category here is derivations subject to conditions on coordinate **differences**. Scalar quasi-invariants are a useful historical link, not the closest theorem statement. | One must not transfer a scalar reflection condition directly to the individual coefficient \(A\) or \(B\). |

For an independent elementary check of the specialized module, put \(e_j\) for the elementary symmetric polynomials in the three leaves. Reduce the two indefinite integrals modulo \(g(u)=\prod_i(u-t_i)\), discard the constant coefficient, and scale by 12 and 60 respectively. In the \((A,B)\) coordinates the two generators are
\[
 \begin{aligned}
 P&=(e_1e_2-9e_3,\quad 6e_2-2e_1^2),\\
 Q&=(3e_1^2e_2-8e_2^2-3e_1e_3,\quad
                  -6e_1^3+22e_1e_2-36e_3).
 \end{aligned}
\]
Each arises from integrals whose endpoint differences contain the two endpoint factors and the interval differential; substituting \(u=t_i+v(t_j-t_i)\) gives third-order contact. The \(2\times2\) determinant of these columns is divisible by every \((t_i-t_j)^2\) by the defining congruence for \(\mathcal M\). It is homogeneous of degree six, and at \((0,1,2)\) it is \(-48\), hence it is exactly \(-12\Delta^2\). The same divisibility holds for Cramer determinants with any other element of \(\mathcal M\) replacing a column, proving directly that \(\mathcal M=RP\oplus RQ\). This is an independent check on the correspondence, not a new general freeness proof.

## 3. The actual capped character, including the leaf-permutation signs

The original residue homogenization has the **separate** cap \(\deg_{t_i}A,\deg_{t_i}B\le3\) for each of the three leaves. Recall its exact weight formula: \(SL_2\) weight \(w\) means \(\deg A=d=(10-w)/2,\quad \deg B=d-1\) in total degree. It follows also by the affine rescaling \(t_i\mapsto\lambda^{-2}t_i\), homogeneity of each leaf of degree \(n\), and rescaling the residue variable: the base factor has exponent \(3n-n-2+6(q+1)-6(m-1)=10\). Odd weights do not occur. With \((A,B)=U P+V Q\), \(U,V\) have degrees \(d-3,d-4\) respectively, with negative degrees absent. Hence \(w>4\) is excluded by the known free generator degrees alone.

For \(w=4\) all that remains is one constant \(U\); its basis member satisfies the cap. For \(w=2\), all linear \(U\) and constant \(V\) satisfy the cap, since \(P,Q\) have individual variable degrees at most two and three respectively. For \(w=0\), take quadratic \(U\) and linear \(V\). At a leaf \(x=t_i\), holding the other two leaves \(y,z\) independent, the leading coefficient vectors of \(P\) at \(x^2\) and \(Q\) at \(x^3\) are respectively \((y+z,-2)\) and \(3(y+z,-2)\). There can be no powers beyond \(x^4\) in \(UP+VQ\); killing exactly that power gives the three independent equations
\[
             [t_i^2]U+3[t_i]V=0 .
\]
Thus \(V\) is eliminated equivariantly and the ordinary \(S_3\)-module of weight zero numerators is \(\operatorname{Sym}^2\mathbb C^3\), of dimension 6. This supplies an analytic computation of the previously fixture-checked \(SL_2\) character, not an appeal to the ungraded arrangement alone.

For the physical tuples, the numerator transformation has an extra sign. The intrinsic residues \(R_i\) simply permute as the three labels are permuted, but the common \(\Delta^{m-1}\) has odd exponent \(m-1=2q-1\). Thus each numerator weight module is twisted by \(\operatorname{sgn}\). Write \(\mathrm{Std}\) for the two-dimensional standard \(S_3\) representation. The ordinary polynomial modules at weights \(4,2,0\) are \(1\), \(2\cdot1\oplus\mathrm{Std}\), and \(2\cdot1\oplus2\mathrm{Std}\). For the last assertion the degree-two diagonal squares and the mixed pair monomials each form a permutation representation. The two group actions commute as they do on the original spinors. Subtract consecutive weight characters in the completely reducible \(SL_2\)-module, using \(\mathrm{Std}\otimes\operatorname{sgn}\simeq\mathrm{Std}\). The actual joint character is
\[
  \mathcal K_q \simeq
 (V_4\boxtimes\operatorname{sgn})\ \oplus\
 (V_2\boxtimes(\operatorname{sgn}\oplus\mathrm{Std}))\ \oplus\
 (V_0\boxtimes\mathrm{Std}) .
\]
The result is independent of \(q\ge1\): the collision module and cap are exact for these physical grades. It does not give an \(S_3\) action on an arbitrary chosen full cut subfamily, which need not be invariant under the leaf permutations.

## 4. Three genuine higher-partner lines and the scope of the priority decision

Raising partner \(i\)'s bracket order requires \(A+t_i B=0\) in the true residue. In \(\mathcal M\) this forces \(B\) to be divisible by \((t_j-t_i)(t_k-t_i)(t_j-t_k)^2\) for the other two labels \(j,k\), by the exact second-order collision congruences. This is degree four. The truncated invariant submodule thus has no strictly positive weight, hence consists only of weight-zero trivial \(SL_2\) representations; at weight zero there is exactly one allowed scalar multiple of that product. For \(\Delta=(t_1-t_2)(t_1-t_3)(t_2-t_3)\) take
\[
 B_i=\Delta(t_j-t_k)\quad ((i,j,k)\text{ cyclic}),\qquad A_i=-t_i B_i .
\]
These polynomials obey every separate cap. The three pairs sum to zero by the two elementary cyclic identities, no two are proportional, and so they exhaust the \(V_0\boxtimes \mathrm{Std}\) summand. The actual line condition still depends on the physical orbit and residue homogenization, not just on the exponents of \(D(\mathcal B_3,3)\). The prior opposite-row exclusion and its \(q=1\) exceptional graph are unchanged.

**Classification.** Uncapped module, homogeneous generator degrees, and integral generators: **previously established**, with an elementary interpolation translation. Capped symmetry calculation and linkage of physical partner lines: **nontrivial specialization**, priority unconfirmed. The two-residue descent and its application to actual \(\ker d_1\) rely on original bracket orders, rank and slot caps; the cited papers do not directly imply that physical theorem, and the latter does not imply their general arrangement results. In particular these references do not calculate \(\ker d_0/\operatorname{im}d_1\), the full ten-cut or 25-cut survivor rank, the claimed limiting interval, or any Wilson transfer energy. A short rank-one line analysis is not a substitute for the full relation analysis. The decisive remaining Track B work is actual sum relations at growing cutoff or the priority audit of those precise statements, not further embellishment of the uncapped module. Frozen manuscript, external restrictions, readiness B and Track A physical obligations remain unchanged.

[Independent exact fixture](verify-paper-ii-braid-multiderivation.mjs) checks polynomial identities, actual capped relation ranks and permutation traces by direct collision matrices, and the alternating residue sign by evaluating actual rational residues in a large finite field away from their collision divisors. Computational checks are internal, not external review.
