# The signed Segre character as an independent ambient check

December 5, 2026 UTC. Track B, additive literature and reproducibility audit. Base f0b8185d53f1d9397067ab6ec75b2ba0f98fb2cc. This verifies the **ambient** permutation character in the [all-size quarter-cutoff calculation](INDEPENDENT-QUARTER-CHARACTER-AUDIT-2026-12-05.md) using the established Segre hypersurface, independently of the all-degree cycle-weight algorithm used there. It gives an exact all-degree series and an explicit subleading symmetry term. It does not compute the cut image or change the frozen manuscript.

## Prior art and the correct carrier action

[Howard–Millson–Snowden–Vakil, arXiv:0909.3230, Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=2) gives the classical hypersurface presentation for six equal weights. The same authors' [arXiv:0710.5916, §2.1 pp. 3–4](https://arxiv.org/pdf/0710.5916#page=4) gives the precise equivariance that matters here: the unordered coordinate-permutation action on the Segre model is related to the labeled points by the exceptional outer automorphism, and the linearized degree-one representation is the **signed** outer representation. The outer action and sign are established facts, not a new contribution. Confusing that action with the ordinary five-dimensional standard representation gives even the degree-one transposition trace incorrectly (3 instead of 1).

Write \(H_n=\operatorname{Inv}(V_n^{\otimes6})\), with the actual carrier action and \(H_1\) the Specht module \((3,3)\) by Schur–Weyl. In \(\operatorname{Sym}^3 H_1\) the cubic relation line transforms by sign, from the signed coordinate action above. One may also check without assigning coordinate labels: the transposition has trace 1 on \(H_1\) and 3 on \(\operatorname{Sym}^3 H_1\); on \(H_3\) its trace is 4 by the cycle-weight difference, so its action on the relation line is \(-1\). The polynomial ring is a domain so multiplication by the cubic gives the exact equivariant hypersurface sequence. For every \(g\in S_6\) the resulting direct consequence of the classical presentation is
\[
 \sum_{n\ge0}\operatorname{Tr}(g\mid H_n)t^n
 = \frac{1-\mathrm{sgn}(g)t^3}{\det(1-tg\mid H_1)}.
\]

## Exact factors and what they certify

Write \(L_j=1-t^j\), and set \(Q_3=1+t+t^2,\ Q_4=1+t^2,\ Q_6=1-t+t^2\). The denominator entries below are factored **before** the relation numerator is canceled.

| Carrier cycle type | Denominator |
|---|---|
| \(1^6\) | \(L_1^5\) |
| \(2\,1^4,\ 2^2\,1^2\) | \(L_1^3(1+t)^2\) |
| \(2^3\) | \(L_1(1+t)^4\) |
| \(3\,1^3\) | \(L_1Q_3^2\) |
| \(3\,2\,1\) | \(L_1Q_3Q_6\) |
| \(3^2\) | \(L_1^3Q_3\) |
| \(4\,1^2,\ 4\,2\) | \(L_1(1+t)^2Q_4\) |
| \(5\,1\) | \(L_5\) |
| \(6\) | \(L_1(1+t)^2Q_6\) |

These factors follow from the degree-one traces on \(g,g^2,\ldots,g^5\) and Newton's determinant identity. The identity trace gives \(D_n=((n+1)^3+(n+1))/2\). Among nonidentity traces, only a transposition and a triple transposition have poles of order three after cancellation. In the first case the coefficient of \((1-t)^{-3}\) is \(1/2\); in the second the coefficient of \((1+t)^{-3}\) is \(3/2\). For double transpositions and the two-three-cycle class, the pole at \(+1\) is reduced by the numerator \(1-t^3\); the other possible poles all have order at most two. Therefore for any irreducible carrier character \(\chi_\lambda\) of dimension \(d_\lambda\),
\[
 [H_n:\lambda]
 =\frac{d_\lambda D_n}{720}
   +\frac{n^2}{192}\bigl(\chi_\lambda(2\,1^4)
                   +3(-1)^n\chi_\lambda(2^3)\bigr)+O(n).
\]
Indeed both contributing nonidentity classes have size 15, and coefficient extraction of an order-three pole adds a leading factor \(n^2/2\). This isolates a genuine parity-sensitive bias in the ambient supply of symmetries. The ambient character is eventually quasipolynomial of period dividing 60 from the roots in the table, a claim about \(H_n\) alone. Neither the smaller period nor its explicit subleading bias may be assigned to the simultaneous cut rank. Its cut and syzygy modules have their own moving thresholds.

## Reproduction and manuscript ruling

The [fixture](verify-equivariant-segre-ambient-character-audit.mjs) generates the finite determinant entries from power traces, tests all 11 factorizations, and verifies 1,826 coefficients by comparing the hypersurface recurrence to direct bounded weight convolutions across all classes and \(0\le n\le165\). A separate internal referee independently reconstructed the degree-one spectra and checked the exact twist and pole cancellation. The signed carrier action, cubic relation and resulting series are classified as a direct consequence of established invariant theory. The subleading formula here is an explicitly checked application, not a certified original theorem. The cut-specific moving-power Hilbert function, actual mixed syzygies and Wilson deletion theorem remain separate. No change to readiness B or inference to physical energies.
