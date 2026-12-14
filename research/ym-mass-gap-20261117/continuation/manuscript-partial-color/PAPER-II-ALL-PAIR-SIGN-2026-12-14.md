# Paper II: the growing alternating obstruction with all fifteen actual pair cuts

December 14, 2026 UTC · additive Track B2 · base 099aa63b9f59404b5ff1b0d0ab56aab2a7905997 · frozen manuscript and readiness B unchanged.

## Theorem and scope

Let \(V_n=\operatorname{Sym}^n\mathbf C^2\), \(\mathcal I_n=\operatorname{Inv}(V_n^{\otimes6})\), and take all fifteen inclusive soft pair cuts at highest weight \(2q\) (\(2q+1\) gives the same ranges). For \(n\ge3q+2\), let \(H_1\) be the space of linear relations among the actual ranges modulo the pairwise overlap relations. Fixing slot six, the \(\mathfrak S_5\) sign subspace satisfies
\[
 \dim H_1^{\mathrm{sign}}\ \ge\
 \max\left(0,\ \frac{-n^3+30nq^2-60q^3}{240}+O(n^2)\right);
\]
more precisely the lower bound is the exact integer \(\max(0,a_1+b_1-a_2-b_2+b_3-a_0)\) below, and that integer before truncation has the displayed asymptotic uniformly for \(3q+2\le n\le7q/2\). On this interval the leading term is at least \(17q^3/1920\). The explicit finite certificate also forces a relation for every \(q\ge1\) when \(n=3q+3\) or \(3q+5\), and for every \(q\ge2\) when \(n=3q+2\) or \(3q+4\).

This proves a growing relation defect *after all five pair cuts meeting slot six have been admitted*: the original ten-cut estimate did not justify that. It establishes existence in the full pair family, not inclusion of every particular ten-cut class into its homology. It does not cover the ten triple cuts or the literal quarter \(q=\lfloor n/8\rfloor\), identify the complete rank, imply an energy bound, or establish mass generation.

## Exact chain and signs

Put \(m=n-q\). By multiplicity-free Clebsch–Gordan and primitivity of the bracket, the actual range on \(ij\) is \(U_{ij}=[ij]^m R_{\mathbf n-m(\mathbf e_i+\mathbf e_j)}\), with \(R\) the six-spinor invariant ring and \(\mathbf n=(n,\ldots,n)\). Indeed \(V_n\otimes V_n=\bigoplus_{k=0}^n V_{2k}\); the summand with highest weight \(2k\) has bracket power \(n-k\), with homogeneous residual total \(2k\). A simultaneous divisibility by any set of distinct brackets is divisibility by their product because the distinct determinants are prime in the full polynomial ring; the quotient remains invariant. Since \(2m>n\), a nonmatching set has zero intersection in this degree. Thus the augmented intersection complex \(C_3\to C_2\to C_1\to C_0=\mathcal I_n\) has exactly the three matching levels. The two-cut boundary subtracts the overlap in its two coordinates, so \(H_1=\ker d_1/\operatorname{im} d_2\) is precisely the desired defect. Equivalently this is the \(\mathbf n\) slice of the ordinary Koszul complex for the fifteen powers in \(R\): divide by each product and multiplication in the Koszul boundary becomes the same signed inclusion. No claim of a regular sequence.

Critically \(d_3\) is injective: any two-edge matching on six labels has a *unique* perfect-matching completion. The corresponding component of \(d_3\) therefore receives at most one triple input and is a signed injective inclusion. We do not assume injectivity of \(d_2\) or exactness at \(C_2\). In characteristic zero the sign projection is exact; with \(H_3=0\), Euler gives
\[
 \dim H_1^{\rm sign}=a_1+b_1-a_2-b_2+b_3-a_0+
       \dim H_0^{\rm sign}+\dim H_2^{\rm sign}.
\]
Discarding the last two nonnegative counts is justified even if the five extra cuts destroy some old classes.

Set \(A=\bigoplus_{k=0}^q V_{2k}\) and \(W=\bigoplus_{0\le k\le q,\ n+k\ {\rm odd}}V_{2k}\). In \(\mathfrak S_5\), the transposition of the two endpoints of an internal bracket acts by \((-1)^m\) on its primitive power and by \((-1)^{q-k}\) on the residual summand. The sign restriction is thus exactly \(W\). An edge meeting the fixed slot cannot have its endpoints swapped by this group and contributes \(A\), without parity selection. For a matching orbit, take a single stabilizer-equivariant representative. Unused active vertices carry the usual alternating tensor, and transposing two internal edges is an even permutation of vertices but reverses the chain orientation, so it imposes an exterior square. The exact sign counts are:
\[
\begin{array}{c|l}
 a_0&\dim\operatorname{Inv}(\wedge^5 V_n\otimes V_n)\\
 a_1&\dim\operatorname{Inv}(W\otimes\wedge^3 V_n\otimes V_n)\\
 b_1&\dim\operatorname{Inv}(A\otimes\wedge^4 V_n)\\
 a_2&\dim\operatorname{Inv}(\wedge^2 W\otimes V_n\otimes V_n)\\
 b_2&\dim\operatorname{Inv}(A\otimes W\otimes\wedge^2 V_n)\\
 b_3&\dim\operatorname{Inv}(A\otimes\wedge^2 W).
\end{array}
\]
The \(a_i\) are the ten-cut components; a perfect matching always contains the distinguished edge. These are not single-edge counts multiplied by orbit sizes.

## Explicit arithmetic and uniform leading term

The [ten-cut proof](PAPER-II-GROWING-K5-SIGN-2026-12-14.md) gives exact integers \(a_i\); independently the multiplicity of \(V_h\) in \(\wedge^d V_n\) is the number of increasing \(d\)-tuples in \(\{0,\ldots,n\}\) summing to \((dn-h)/2\) minus the count summing one lower. Equivalently take coefficient \((dn-h)/2-d(d-1)/2\) of \((1-x){n+1\brack d}_x\). This convention counts zero if the index or parity is impossible. If \(P(t)\) counts partitions into parts 2,3,4, zero at negative \(t\), this gives
\[
 b_1=\sum_{k=0}^q\left[P(2n-k-6)-\sum_{j=0}^3 P(n-k-4-j)\right].
\]
In this range no double numerator term enters. For \(b_2\), count triples \((i,j,x)\) with \(0\le i\le q\), \(j\) in \(W\), \(|i-j|\le x\le i+j\), and \(n+x\) odd. The upper bound \(x\le n\) is redundant. For \(b_3\), count \(j\le k\) in \(W\) with \(|j-k|\le x\le\min(j+k,q)\); if \(j=k\), count only odd \(x\). These are finite integer counts with inclusive endpoint and exact parity.

The known \(a_1-a_2-a_0\) leading term is \((20nq^2-30q^3-n^3)/240\): the homogeneous partition count yields \(a_0=n^3/240+O(n^2)\); the ordinary triple multiplicities in the two intervals give \(a_1=nq^2/12-q^3/24+O(n^2)\) after parity thinning and antisymmetrizing (the transposition and 3-cycle terms have weight differences uniformly bounded before the two sums); the zero-weight square sum gives \(a_2=q^3/12+O(q^2)\).

For the new terms \(P(t)=t^2/48+O(t+1)\) for \(t\ge0\), by partial fractions at roots of unity. Hence \(b_1=(2nq^2-q^3)/48+O(n^2)\). In \(b_2\), the \(x\) parity leaves \(\min(i,j)+O(1)\); thinning \(j\) by its parity gives \(q^3/6+O(q^2)\). For \(b_3\) the \(j=k\) correction lies in \(O(q^2)\); thinning two labels and imposing their order gives \(1/8\) times the volume of the triangle-inequality subset of the unit cube, in units \(q^3\). That volume is \(1-3(1/6)=1/2\), so \(b_3=q^3/16+O(q^2)\). Bounded lattice boundary errors are uniform in the asserted interval. Adding yields the stated cubic; as a function of \(n/q\) it is concave on \([3,7/2]\), and the smaller endpoint polynomial is \(17/8\).

For the four fixed rays the exact Euler surplus is a degree-at-most-three quasi-polynomial in \(q\ge4\) with period dividing 60. The prior argument pays the \(a_i\). In \(b_1\) the partition part has period 12 and polynomial degree two; summing over residues and the indicated affine arguments gives degree three. In \(b_2\) split \(i\) at \(j\), reduce the \(x\)-count on parity classes of \(i,j\), and sum affine expressions over the two ordered intervals. In \(b_3\) split at \(j+k=q\) and \(j=k\); the counting functor is an affine length on each parity-restricted triangular region, with one breakpoint at \(j=\lfloor q/2\rfloor\). This gives polynomial sums on \(q\bmod4\). All three periods divide 60. Exact forward differences of orders 0 through 3 on each first \(q\in[4,63]\), increment 60, have strictly positive minima; Newton's formula makes the finite checks a proof on each progression, not an extrapolation.

On the four rays \(j=2,3,4,5\), the minima at orders 0–3 are respectively `(3,3693,18000,16200)`, `(4,3752,18090,16200)`, `(3,3794,18180,16200)`, and `(5,3864,18270,16200)`. The small endpoint values at \(q=1,2,3\) are `(0,1,2)`, `(1,1,3)`, `(0,1,2)`, `(1,2,3)`.

The [verification script](verify-paper-ii-all-pair-sign-2026-12-14.mjs) reproduced all six counts by independent exterior weight enumeration plus Weyl differences or the explicit partition/Clebsch–Gordan formulas at 737 grades, checked unique completions, and verified the four ray certificates and the small endpoints. For example \(n=303,q=100\) gives a full pair sign lower bound 13,654, and \(n=700,q=200\) gives 78,230. The stronger old-to-new injection claim is deliberately not used. The corner \(n=5,q=1\) has zero Euler lower bound, not a proven zero homology. The exterior and asymptotic calculations are internal, not outside referee acceptance.

## Closest primary results and readiness

* [Howard–Millson–Snowden–Vakil, Theorem 1.2 and §2.1](https://arxiv.org/pdf/0909.3230#page=3) give the ambient bracket relations and the Segre cubic presentation for the symmetric section ring. They supply generators and relations **before** inserting a moving family of fifteen powers. The inequality here is for first *Koszul homology in the original multidegree* of those powers, after removing all ordinary overlap boundaries, not a new Segre equation. The presentation can be used to compute these dimensions, but the cited theorem does not evaluate or bound this moving slice.
* [Bernal Guillén–Maclagan, Theorem 1.1 and §2](https://arxiv.org/pdf/1712.08193#page=2) give the 40-generator, 225-relation Cox presentation with its Picard degrees. The [prior audit](COX-RING-PRIORITY-AUDIT-2026-12-03.md) already identified the quotient by prescribed boundary powers in a corresponding degree; neither this identification nor the present lower bound is a claim to a new Cox presentation.
* [Maszczyk, Theorem 1 and Corollary 1](https://arxiv.org/pdf/0811.3997#page=3) establish the abstract intersection-complex criterion when distributivity holds and the equivalence quantified over all families in the lattice. The Euler argument is classical; the exact stabilizer counts and nonvanishing in the actual moving SU(2) family establish non-distributivity in this scope. The cited theorem does not prove those counts or nonvanishing.
* [Ardila–Postnikov, §4, power ideals of arrangements](https://math.mit.edu/~apost/papers/PowerIdeals.pdf) treats powers in an ordinary polynomial ring prescribed by arrangement incidence. The type-A affine differences can arise here by dehomogenizing with slot six at infinity, but replacing the target by an unrestricted arrangement ideal loses the per-slot binary degree caps and the truncated stabilizer ranges. Neither such an unrestricted dimension nor a Cox-ring presentation alone supplies the signed lower bound.

Classification: nontrivial multigraded extension of the ten-cut witness and a narrower possible Paper II theorem; literature priority unresolved. Keep the frozen simultaneous bounds, the verified literal-quarter exceptions and readiness B separate. Return the main research effort to actual collective magnetic or stress-source control; a later Paper II batch should attack the literal-quarter rank or test old-to-new class injection, not infer it from Euler.
