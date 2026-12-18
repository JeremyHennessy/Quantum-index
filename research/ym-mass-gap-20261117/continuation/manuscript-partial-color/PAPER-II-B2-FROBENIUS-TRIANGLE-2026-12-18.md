# Literal-quarter triangle loses exactness at every prime along a Frobenius sequence

December 18 UTC · Track B priority/verification companion to the [characteristic-zero assembled B.2](PAPER-II-ELEVEN-CUT-ASSEMBLED-B2-2026-12-16.md), exact blob 7d5d4033812a219807605436cb27b62b3f436a25. This is a statement about polynomial invariants after change of characteristic, not about modular SU(2) Hilbert projectors. It does not change any characteristic-zero theorem, and it is not evidence of a physical energy gap.

## Claim in the literal, admitted carrier degrees

Fix any prime \(\ell\), let \(m=\ell^k\ge7\), \(q=\lfloor m/7\rfloor\), and \(n=m+q\). Then \(n=8q+r\) with \(0\le r\le6\), so \(q=\lfloor n/8\rfloor\) and \(m=n-q\), exactly the prescribed power at equal labels \(\delta=\varepsilon=0\). Over any field of characteristic \(\ell\), let \(I_n\) be the degree \((n,\ldots,n)\) polynomials invariant under the algebraic group \(\mathrm{SL}_2\) in the six columns \(X,Y,a,b,c,d\). Use the three actual cuts \(L=\{XY,Xa,Ya\}\) from the eleven-edge family. Define \(U_e\) in \(I_n\) by divisibility by \([e]^m\), not by an assumed semisimple modular tensor decomposition.

For this triangle the summation map \(\bigoplus_{e\in L}U_e\to I_n\) has kernel dimension at least
\[
 B(q)=\binom{2q+3}{3}-4\binom{q+2}{3}
     =\frac{2q^3+6q^2+7q+3}{3}.
\]
Every pair intersection is zero, so none of these dependencies is an intersection boundary. The bound is already six at \(q=1\); divided by the characteristic-zero six-carrier reference dimension \(((n+1)^3+(n+1))/2\), its limiting size is \(1/384\) on each prime-power sequence. No assertion of exact modular dimension or full eleven-cut homology is made.

## Proof and constructive certificate

Use the ordinary four-column identity
\([XY][ad]-[Xa][Yd]+[Xd][Ya]=0\).
Frobenius raises each term to \(m\) and preserves the signs interpreted in the field, including characteristic two. This gives the signed coefficient vector
\[
 \left([XY]^m[ad]^m,\ -[Xa]^m[Yd]^m,\ [Ya]^m[Xd]^m\right).
\]
Its three scalars sum to zero, it has degrees \(m\) at \(X,Y,a,d\) and zero at \(b,c\), and each component belongs to its *own* displayed generator range after any invariant multiplication to the final degree. For two distinct triangle edges, their bracket polynomials are distinct irreducibles in the full polynomial UFD (primitive linear in either column, with coprime other-column coefficients). If a polynomial is divisible by both powers it is divisible by their product, requiring at least \(2m>n\) at the shared slot. Thus no pair boundary is possible in the triangle subcomplex. This proof uses polynomial divisibility before taking invariants and does not apply exactness of a reductive functor in positive characteristic.

For \(i\in\{X,Y,a,d\}\) and any tuple \(0\le r_i\le q\) with \(\sum_i r_i=2q\), define
\[
  H_{\mathbf r}=[bc]^{n-2q}\prod_i [i b]^{r_i}[i c]^{q-r_i}.
\]
These are invariant and have degrees \(q\) at the four marked columns and \(n\) at \(b,c\). With \(b=(1,0), c=(0,1)\), their specializations are distinct signed monomials in the four remaining columns, hence independent over every field; the specialization proves independence, not an assumed invariant basis theorem. Multiplying the three-component vector by all such \(H_{\mathbf r}\) injects their span into the kernel: its first component is multiplication by the nonzero bracket product \([XY]^m[ad]^m\) in a domain. The tuple count is the coefficient of \(z^{2q}\) in \((1+\cdots+z^q)^4\), and at most one bound can be violated by an unrestricted tuple of that sum. This proves the formula. Since \(n=8q+O(1)\), the denominator has coefficient \(256q^3\), while \(B(q)\) has coefficient \(2q^3/3\). The resulting ratio is only a lower-bound normalization, not a claim about the dimension of all modular invariant states.

A separate evaluation \(X=(1,0), Y=(0,1), a=(1,1), d=(1,-1)\) makes the three unsigned bracket products \((-2,-1,1)\). Their signed power sum in characteristic zero is \((-2)^m-(-1)^m+1\ne0\) for \(m\ge7\). The accepted characteristic-zero triangle injectivity is stronger than this individual test. No modular failure may be imported as a rational upper bound: for each fixed prime, there are infinitely many admissible labels at which this precise hereditary test has false negatives. Conversely a nonzero rank minor modulo a prime at a particular grade still certifies that minor is nonzero over the integers.

## Exactly what is classical and what is distinguished

* [Howard–Millson–Snowden–Vakil, §1.2–§1.4, Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=2) gives the bracket graph formalism and relations for the ordinary invariant ring, including the integral six-point Segre relation. The four-column Plücker identity used here is classical. Ordinary invariant generation does not assert a uniform rank of this separately powered **fixed-degree** triangle summation map.
* [Hernández–Teixeira–Witt, §2.1, Definition 3.1 and Proposition 3.5](https://arxiv.org/pdf/1802.02705#page=5) give the Frobenius ideal power and its generator description: at a prime power, \(([XY],[Xa],[Ya])^{[m]}\) is exactly the ideal of these three individual powers. Thus the ambient Frobenius mechanism is already known; the contribution of this check is to place it on infinitely many **literal B.2** degrees and exhibit a large explicit family of invariant homology classes. No independent novelty is asserted for Frobenius syzygies.
* [Symbolic powers of binomial edge ideals via d-sequences, Theorems 1.2–1.4](https://arxiv.org/html/2612.04627v1#S1) classifies d-sequence graphs and gives associated-prime and ordinary/symbolic power conclusions in stated graph classes. Those results concern the whole ideals and embedded primes, not the Frobenius powers' fixed singlet strand or this source rank. Even a symbolic-equals-ordinary statement on a chosen graph does not turn either into the literal separately powered construction. The previous [ordinary-power separation](PAPER-II-B2-ORDINARY-POWER-SEPARATION-2026-12-17.md) independently exhibited a leading discrepancy in characteristic zero.

This settles an explicit scope question: an all-characteristic hereditary extension of B.2 is false; the accepted characteristic-zero theorem and its specific differentiations are not an artifact one may replace by a flat-in-characteristic rank formula. It does not assert a rank loss for the full eleven-cut graph, since adding edges changes the available boundaries, or physical state survival. [Exact fixture](verify-paper-ii-b2-frobenius-triangle-2026-12-18.mjs): 8,575 checks including integer Plücker identities, modular prime powers including 65,521, admissibility and independent monomial counts. Priority of the original characteristic-zero calculation remains unresolved, readiness B. Track A retains the unchanged normalized stress response and exterior-mean covariance as distinct requirements.
