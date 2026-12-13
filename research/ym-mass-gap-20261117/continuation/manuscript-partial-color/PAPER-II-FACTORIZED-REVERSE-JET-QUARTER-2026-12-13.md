# Paper II: exact eleven-cut rank through the quarter cutoff

December 13, 2026 UTC. Track B2, research branch only. Exact base 9bf6b30a8ad346631c7b52b506273c812f6ba14e. Additive proof; no changes to the frozen manuscript or readiness B.

**Theorem.** Let \(n\) be the common integer highest weight on the six binary slots \(X,Y,a,b,c,d\); let \(K\ge0\) be the inclusive highest-weight pair cutoff and \(q=\lfloor K/2\rfloor\). Select the eight center-to-leaf pair projectors, the two disjoint leaf chords \(ab,cd\), and the central pair \(XY\). In the original invariant space \(\mathcal I_n=\operatorname{Inv}(V_n^{\otimes6})\), for every \(n\ge7q+6\) the rank of the sum of their ranges is exactly
\[
U(n,q)=11R_2-23J_2+5D_q,\qquad
R_2=(n+1)(q+1)^2-\tfrac12q(q+1)(q+2),\quad
J_2=(q+1)^2+\tfrac13 q(q+1)(2q+1),\quad
D_r=\tfrac12((r+1)^3+r+1).
\]
Equivalently, the simultaneous kernel has dimension \(D_n-U(n,q)\), whether or not the projectors commute. This replaces \(n\ge9q+6\), covers the entire former finite deficit strip for \(q\ge1\), and determines the quarter-cutoff limit exactly: \(559/768\), about 72.79%, for these **eleven selected pair tests**. It includes every limiting cutoff ratio \(K/n\to\rho<2/7\), not just the quarter cutoff. It does not identify energies, control projection angles, or compute the other fourteen cuts.

## 1. The exact operator to be controlled

Put \(s=q+1\), \(m=n-q\), \(e=q+2s=3s-1\), \(k=n-4s\). The [actual two-chord overlap theorem](PAPER-II-TWO-CHORD-PHYSICAL-DEFECT-2026-12-13.md) identifies rank \(U-\dim\mathcal D_{n,q}\), where \(\mathcal D_{n,q}\) is the intersection of the two chord images modulo the eight spokes, modulo the actual common chord product. It applies at \(n\ge6q+4\) and uses the [simultaneous central increment](PAPER-II-SIMULTANEOUS-CENTRAL-SPLIT-2026-12-13.md), not the sum of two separate marginal ranks.

The [degree-specific descent](PAPER-II-ELEVEN-CUT-GLOBAL-DESCENT-2026-12-13.md) and [explicit defect injection](PAPER-II-OPPOSITE-FILTRATION-QUARTER-BAND-2026-12-13.md#1-referee-reconstruction-the-physical-debit-injects-into-the-global-cohomological-obstruction) hold for the injection itself at \(n\ge6q+5\), independent of the originally sufficient vanishing threshold. Explicitly, from actual representatives \([ab]^m P,[cd]^m Q\) take the common original-degree image of the center directional arrows, dividing their equal product by \([ab]^m[cd]^m\). The low-exterior arrows remain injective in the original degrees (worst donor-minus-recipient is \(n-4s-q\ge s\)); if the common image is exact, chase the two genuine representatives, use the bound by \(q\) on the corner denominators and reassign mixed spokes integrally. The precise physical debit is thus bounded by
\[
\dim H^1\!\left(T,\mathcal K_{ab}\otimes\mathcal K_{cd}\otimes\mathcal O_T(k,k)\right)^{SU(2)},\qquad T=\mathbb P_X^1\times\mathbb P_Y^1.
\]
Here \(E=V_e\otimes\mathcal O_T\), \(F=V_q\otimes\mathcal O_T(s,s)\); \(\mathcal K_{ab}\) and \(\mathcal K_{cd}\) are the kernels of the tensor products of the true reverse arrows \(\alpha_u=(Y\cdot\partial_u)^s(X\cdot\partial_u)^s:E_u\to F_u\). In finite degrees, Fischer adjoints identify the dual of the original intersection defect with a quotient of the kernel of the four-leaf product by the sum of the two separate reverse kernels. The bundle kernel-sum sequence injects this quotient into the displayed \(H^1\). No identification with arbitrary sections of a localized chart, or equality with all of \(H^1\), is used.

## 2. Pay the cohomology with the exact directional kernels

A single reverse arrow, with an arbitrary integer input degree \(D\ge s\), fits into the equivariant exact sequence
\[
0\to V_{s-1}\otimes\mathcal O_{\mathbb P_Z^1}(-(D-s+1))
 \xrightarrow{\ [Zu]^{D-s+1}\ } V_D\otimes\mathcal O_{\mathbb P_Z^1}
 \xrightarrow{(Z\cdot\partial_u)^s}
 V_{D-s}\otimes\mathcal O_{\mathbb P_Z^1}(s)\to0. \tag{1}
\]
Indeed \(Z\cdot\partial_u[Zu]=0\). Choose a linear coordinate \(\ell\) on which \(Z\cdot\partial_u\) is one and use the other coordinate \([Zu]\). The map kills exactly the homogeneous monomials of \(\ell\)-degree less than \(s\); the surviving derivative coefficients are nonzero in characteristic zero and cover the whole target. Each killed monomial has \([Zu]\)-power at least \(D-s+1\), and all such multiples are killed. Multiplication by the determinant has the indicated relative degree; its fibers have constant rank. This proves bundle exactness and is independent of the choice of \(\ell\). Pairing conventions may dualize the written copies of \(V_j\); SU(2) self-duality then gives the same equivariant sequence. In particular the directional operator uses the original leaf derivatives at exterior centers, not a new polynomial metric.

The two factors of \(\alpha_u\) are separately surjective, from degrees \(3s-1\) to \(2s-1\) to \(s-1\), and commute before twisting. For surjections \(A,B\) in composition \(BA\) there is an exact sequence \(0\to\ker A\to\ker(BA)\xrightarrow{A}\ker B\to0\). Taking \(A\) along \(X\) gives a filtration of the single-leaf \(\mathcal K\) with the **two whole pieces**
\[
V_q\otimes\mathcal O(-2s,0),\qquad V_q\otimes\mathcal O(s,-s);
\]
the second piece carries the existing \(X\)-twist \(s\). Taking \(A\) along \(Y\) gives \(V_q\otimes\mathcal O(0,-2s)\) and \(V_q\otimes\mathcal O(-s,s)\). This remains exact where \(X=Y\); it does not model two distinct reduced points on the diagonal. Neither proof splits the two-center extension itself. Retaining each determinant kernel whole is crucial: the earlier one-jet-layer filtration discarded the nontrivial gluing that balances these degrees.

Locally split just the surjection \(E\to F\) to see that \(\mathcal K_{ab}\) has successive pieces \(\mathcal K_a\otimes E_b\) and \(F_a\otimes\mathcal K_b\), with the latter map induced by \(\alpha_a\) on the first tensorand. This sequence is global. Use the \(X\)-first decomposition for both pieces of the \(ab\) pair, and the \(Y\)-first decomposition for both pieces of the \(cd\) pair. On the tensor product every line-bundle twist (with its constant finite-dimensional coefficient space) is one of
\[
(-2s,-2s),\quad(-3s,s),\quad(s,-3s),\quad(0,0)
\]
plus a nonnegative common shift \(\ell(s,s)\), \(\ell\in\{0,1,2\}\). Hence after twisting by \((k,k)\) each coordinate is at least \(k-3s=n-7s\). If \(n\ge7s-1=7q+6\), neither coordinate is below \(-1\). Each such line has zero \(H^1\) by the projective-line cohomology and Künneth formula. Successive extensions preserve this \(H^1\) vanishing; no generic-rank or spectral-sequence degeneration assumption is needed. The entire cohomology group is zero, before taking invariants. The physical defect is therefore zero. This proof replaces the connecting-map upper estimate rather than setting its maps to zero.

For a count check, \(R_2\) sums, over the cut pair label \(2j\), \(0\le j\le q\), the ordered pairs \((u,v)\in[0,n]^2\) with \(|u-v|\le j\le u+v\). Their number is \((n+1)(2j+1)-3j(j+1)/2\). In the doubly cut pair case \(J_2=\sum_{u,v=0}^q(2\min(u,v)+1)\) since \(n\ge2q\). Insert the exact central increment and physical debit zero into the established rank formula. The kernel statement follows from \((\sum_i \operatorname{ran}P_i)^\perp=\bigcap_i\ker P_i\) for the actual orthogonal projectors. With \(q/n\to\rho/2\), its limiting fraction is
\[
1-\tfrac{11}{2}\rho^2+\tfrac{55}{12}\rho^3 .
\]
Thus at \(\rho=1/4\) it equals \(559/768\); in particular \(K=\lfloor n/4\rfloor\) is covered for all \(n\ge48\), and \(n=8q+5\) is covered for every \(q\ge1\). The limit also holds along admitted sequences tending to \(2/7\); it does not assert the integer bound there for every sequence.

## 3. Verification and falsification

Run [the reproducible verifier](verify-paper-ii-factorized-reverse-jet-quarter.mjs). One independent calculation differentiates exact integer homogeneous polynomials in a fixed frame (BigInt) and checks the determinant kernel by matrix rank, then verifies reversal of direction order and surjectivity in a separate finite-field rank calculation. It includes exactly coincident nonzero directions. A separate check constructs the genuine reverse matrices in the specified multidegrees, with no chart; a third check evaluates actual bracket polynomials, including the eight separate swap-character sectors, in three endpoint grades. The checked ranks are 59, 470 and 1,585 at \((n,q)=(6,0),(13,1),(20,2)\), respectively; \((20,2)\) is already below the previous strip. [The extended verifier](verify-paper-ii-factorized-reverse-jet-quarter-extended.mjs) independently reproduces all three original ranks with a different prime and sample sequence, verifies rank 3,756 at \((27,3)\), also below the former strip, and reaches 9,534 checked original reverse columns. The short verifier checks 112 single-factor cases, 224 composed cases (56 coincident), and 30 literal reverse weight slices with 3,173 original columns. For each character projector, columns in a swap orbit of an edge are generated by its one edge representative because applying another swap changes a projected column only by its character sign. Positive modular minors only certify characteristic-zero **lower** bounds; the analytic upper and the characteristic-zero line bundle argument are separate. Prior q=0,n=4 off-range reverse counterexample is reproduced verbatim, and the chart-only nonlift examples are unaffected. Using the same order in both pairs gives a possible \(H^1\) even at the new endpoint; using opposite orders one step below the endpoint also gives possible \(H^1\). Those are failures of these sufficient filtrations, not evidence of a nonzero physical defect.

A separate Clebsch–Gordan triangle enumeration and exact six-character weight-zero minus weight-two calculation agree with the closed finite formulas at \((n,q)=(6,0),(13,1),(20,2),(27,3),(48,6),(53,6),(101,12)\). This checks the claimed cutoff, parity, and arithmetic independently of the bracket minors.

The proof introduces no analytic claim about a physical Hamiltonian, low-energy mass or Wilson continuum limit. No Maxwell, hidden-neutral, or rare-field obstruction is removed by counting an exact finite singlet subspace.

## 4. Priority and proof boundaries

The separate one-center identity is known. [Maakestad, Lemma 2.3, Theorem 2.4 and Corollary 2.5, PDF pp. 4–6](https://arxiv.org/pdf/math/0203021#page=5) uses the same homogeneous derivative and its vanishing-ideal kernel, with principal-parts order \(D-s\) and homogeneous degree \(D\); (1) is its binary form (order zero is ordinary evaluation). [Maakestad, Corollary 3.5 (3.7), PDF p. 10](https://arxiv.org/pdf/math/0412048#page=10) records the balanced left-module twists on the projective line. [Perkinson, Section II, PDF pp. 12–13](https://www.numdam.org/article/CM_1996__104_1_27_0.pdf#page=12) gives the homogeneous derivative construction for principal parts on projective space. The elementary exact directional-kernel argument (1) independently yields the equivalent single-graph input; neither source establishes the opposite-order tensor-sum vanishing in the two-center reverse spaces or the subsequent original eleven-cut rank. [Stacks, Lemma 30.8.1](https://stacks.math.columbia.edu/tag/01XS) supplies the standard line-bundle cohomology, not the choice of twist. [Howard–Millson–Snowden–Vakil, Theorems 1.1–1.2](https://arxiv.org/pdf/0909.3230#page=3) and [Bernal Guillén–Maclagan, Theorem 1.1](https://arxiv.org/pdf/1712.08193#page=2) give respectively the invariant and Cox presentations, but not this moving marked Hilbert function. They may serve as independent routes, not priority certification.

The exact original multigrade bound through the quarter cutoff is a nontrivial, scoped extension supported by the present mathematical comparison. Worldwide priority and a separate independent referee report are still open, so readiness remains B. The next strong contribution test is whether the factorized-kernel idea can handle an adjacent pair of leaf chords without sharing the same factorial slot, or the assembly of a self-contained independent referee packet for this exact eleven-cut theorem. It is not useful to optimize this integer endpoint again without a route to new graphs.
