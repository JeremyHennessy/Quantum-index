# The ambient pair relaxation erases the odd-prime triple-torsion witnesses

December 19 UTC · Track B / Paper II B.2 · additive exact obstruction to extending the [triple-only splitting](PAPER-II-B2-TRIPLE-TORSION-PERSISTENCE-2026-12-19.md) by the same coefficient relaxation. For every odd prime and all prime-power carrier towers, the *entire* spin-zero triple torsion maps to zero when the invariant pair constraints are replaced by arbitrary complementary polynomials multiplying the pair bracket powers. This does **not** show that it maps to zero for genuine pair cuts. It shows why the complementary invariant structure cannot be dropped from a persistence proof.

## Exact statement and connection to the existing retraction

Use $A=\mathbb Z_{(p)}$, odd $p$, $k=p^e$, $n=2k$. Let $M$ be the dehomogenized ambient coefficient module of individual degrees at most $n$, $V\subset M$ the genuine saturated invariant lattice, and $I\subset V$ the ten spin-zero triple image sum from the [tower theorem](PAPER-II-B2-SINGLET-PRIME-POWER-TOWER-2026-12-19.md). In the reduced ambient polynomial module define
$$
L_p=\sum_{a<b}(x_a-x_b)^{2k}\left\{Q(x_j:j\notin\{a,b\}):\deg_j Q\le2k\right\}\pmod p .
$$
There is no complementary invariance condition in this definition. The natural map $V/I\to M/(I+pM+L)$, where $L$ is the same expression before reduction, kills all five odd-primary torsion factors.

Indeed a genuine fixed-cutoff $2r$ pair vector is divisible by $(x_a-x_b)^{2k-r}$ over $A$ by the two-carrier Clebsch–Gordan decomposition and primitivity of this polynomial multiplication. The quotient has endpoint degrees at most $r$. Multiplying by $D^r$ as in the triple-only retraction, where $D=\prod_{i<j}(x_i-x_j)$, permits extraction of the pair factor $(x_a-x_b)^{2k}$. The remaining polynomial has endpoint degrees at most $5r$ and complementary degrees at most $2k+5r$. When $\ell=p^{e-1}>5r$, the prescribed residues select a term independent of the two endpoints after subtracting the residue exponents: the pair factor is in the $x_i^\ell$ subring. Complementary exponents after selection are multiples of $\ell$ and at most $2k$, because $2k$ is a multiple of $\ell$. Thus the coarse upper enclosure on those outputs is exactly the ambient shape of $L_p$. The statement below proves that using this enclosure alone loses every triple torsion class it was meant to separate.

## Proof by the first binomial correction and exact alternating identities

First take $e=1$. Any odd-primary torsion representative has $p\,t=\sum_U c_U F_U^p$, with $F_U$ the signed product of two complementary triangle Vandermondes. The reductions of $c_U$ lie in the kernel of the ten exponent-one columns, since Frobenius just dilates exponents. By the integral unit minor and exact five-column basis of the tower theorem, this kernel lifts to an exact integral-local relation $\sum_U c'_U F_U=0$ with $c'_U\equiv c_U\bmod p$. Replacing $c$ by $c'$ changes $t$ only by an element of $I$.

Set $Y_i=x_i^p$. Modulo $p^2$, expand each of the six factors as
$$
(x_i-x_j)^p=Y_i-Y_j+p\,R_{ij}(x_i,x_j).
$$
Every monomial of $R_{ij}$ has the endpoint exponents $(a,p-a)$, $1\le a<p$. The zero-correction terms sum to zero by the exact relation evaluated at $Y$. After division by $p$, only terms with exactly one corrected bracket remain modulo $p$. Suppose the corrected bracket lies in triangle $\{i,j,d\}$ and the opposite triangle is $\{a,b,c\}$. Up to its fixed orientation sign, each summand has shape
$$
R_{ij}(x_i,x_j)(Y_i-Y_d)(Y_j-Y_d)\Delta(Y_a,Y_b,Y_c).
$$
Orientations can change an overall sign but not the following membership. Expand the two linear factors in $Y_d$: their other factors involve only $i,j$, and the three possible complementary polynomials are $Y_d^m\Delta(Y_a,Y_b,Y_c)$, $m=0,1,2$.

For formal variables $a,b,c,d$, write $\operatorname{Alt}_{abc}$ for the signed six-permutation sum without division. With $\Delta(a,b,c)=(a-b)(a-c)(b-c)$ the exact identities are
$$
\Delta=\operatorname{Alt}_{abc}[(a-d)^2 b],\qquad
2d\Delta=\operatorname{Alt}_{abc}[(a-d)^2 b^2].
$$
In the first identity the cross term alternates to zero and the leading term alternates to $\Delta$. In the second the squared-squared term and the term with $d^2$ vanish under alternation; $\operatorname{Alt}_{abc}(ab^2)=-\Delta$. The degree-two case follows by applying the polynomial reversal $f\mapsto (abcd)^2 f(1/a,1/b,1/c,1/d)$ on the individual-degree-two box to the first identity: it sends $\Delta$ to $-d^2\Delta$ and preserves the allowed squared-pair span. Each exhibited summand consists of a pair square times a polynomial independent of those two endpoints; it respects the degree-two box. Since $2$ is a unit at odd primes, all three terms are in the allowed shape. On substitution $a=Y_a$ and so forth, a pair square is $(x_a-x_d)^{2p}$ modulo $p$. The corrected endpoint factors retain individual degree at most $2p$ and are disjoint from the pair in every exhibited term. This proves the membership for $k=p$.

For $e\ge2$, the coefficient Frobenius congruence at precision $p^2$ reduces all $F_U^{p^e}$ to the exponent-$p$ polynomials evaluated at $x_i^{p^{e-1}}$. Division by $p$ now preserves the congruence modulo $p$. The same dilation transports the squared-pair multipliers to $(x_a-x_b)^{2k}$ modulo $p$, respecting all degree bounds. Thus every torsion class admits a representative in $L_p$ after reduction. No p-adic precision was lost before division.

## Consequence and remaining question

Any positive persistence certificate must distinguish the actual saturated *invariant* pair sum from its ambient upper enclosure. The displayed square multiples need not be invariant in their complementary four carriers; simply projecting them back at the prime is not justified. The vanishing is proved only for the indicated ambient quotient, not for the actual mixed-cut quotient, and does not revoke the split injection after all fixed triple cutoffs. The binary order-four case is intentionally not addressed; its expansion has extra precision and the division by two here fails. The next actual check is on the four-carrier invariant coefficient constraint, not more ambient rank sampling.

[Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/0909.3242) study global invariant-ring relation ideals after inverting small primes, not this lattice localization map for specified saturated cuts. The alternating identities and coefficient Frobenius are elementary; external originality remains unresolved. Frozen manuscript and readiness B unchanged. No physical Wilson energy inference.

[Reproducible exact check](../verify-paper-ii-b2-ambient-pair-erasure-2026-12-19.mjs): 49,992 literal coefficient checks, including all triangle orientations, reversal, exact divided supports and first-order expansions at 3, 5 and 7. The all-odd-prime proof above is analytic.
