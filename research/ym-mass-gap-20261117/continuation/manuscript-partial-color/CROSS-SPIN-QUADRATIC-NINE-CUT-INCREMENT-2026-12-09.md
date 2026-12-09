# A quadratic cross-spin increment in the actual nine-cut quotient

December 9, 2026 UTC · Track B, research-only. Use the matching and one-split triple spaces of the [exact nine-cut theorem](EXACT-NINE-CUT-MATCHING-RANK-2026-12-09.md). The [previous cross-pair increment](CROSS-PAIR-NINE-CUT-INCREMENT-2026-12-09.md) allowed spin zero only, giving a simultaneous linear increment. A growing prefix of actual cross spins now gives a quadratic increment at fixed positive cutoff ratio. Neither result computes the full mixed rank.

## Statement

Let \(n\ge29\), \(0\le K\le\lfloor9n/29\rfloor\), and let \(k\ge0\) be the largest integer at most \(K\) of the parity of \(n\). Put \(q=\lfloor K/2\rfloor\), \(L=(n-k)/2\), \(U=(n+k)/2\). In the six-carrier singlet space let \(B_9\) be the sum of the three soft matching pair ranges and the six one-split triple ranges. Let \(P_\times\) be the sum of the twelve other soft pair ranges. Then
\[
 \dim((B_9+P_\times)/B_9)\ \ge\
 (q+1)\,[3(n-2q-k-2)+(q+1)] .
\]
The two increments are separate lower bounds; take their maximum, do not add them. In particular the present increments at \((n,K)=(29,9),(32,9),(58,18)\) are \(175,235,700\), giving total lower ranks \(3375,3330,23390\) in this 21-cut scope. At \(K/n\to\alpha\in(0,9/29]\) the new lower bound divided by \(n^2\) tends to \(3\alpha/2-11\alpha^2/4>0\). Division by the full \(\Theta(n^3)\) singlet dimension still gives no improved leading survivor fraction.

## Genuine cross spin \(r\), not a higher jet of the same zero state

Fix spectator matched spin \(J\) with \(q+1\le J\le n\) outside \([L,U]\). On nonspectator matched pairs \(01,23\), for \(0\le r\le q\) take the highest vector
\[
 F_r=[02]^{n-r}[13]^{n-J+r} (x_0x_2)^r (x_1x_3)^{J-r}.
\]
Every spinor has homogeneous degree \(n\). Under the \(02\) action it lies exactly in the spin-\(r\) highest line and under \(13\) exactly in the spin-\((J-r)\) highest line. This follows by factoring the invariant brackets, then applying the common raising operator to the remaining highest monomials. The tensor is the stretched highest weight \(2J\). Couple its equivariant \(V_{2J}\) embedding to the unique spectator copy in \(V_n\otimes V_n\). The resulting nonzero singlet is in the actual \(02\) soft pair range because \(2r\le K\). Fixed-\(J\) singlet coupling is injective on these embeddings. One oriented crossing pair per spectator choice suffices.

Test the genuine matched rows \((j_0,j_1)=(n,n-t)\) for \(t=0,\dots,q\). They obey all triangles, since \(J>q\) and \(J\le n\). Also \(q<L\) and \(n-q>U\), by the stated cutoff and parity. These rows have all spins hard and no spin in \([L,U]\); they annihilate the three matching pair ranges and all six one-split triples. To test a row one may first fuse \(01\) to maximal spin by setting \(z_0=z_1=z\), then extract spin \(n-t\) on \(23\). Evaluate the first fused variable at \(z=(1,0)\); it commutes with the second projection and is used only as a necessary row-zero test. The remaining monomial before that projection is exactly
\[
 e_r=x_2^r y_2^{n-r} x_3^{J-r}y_3^{n-J+r}.
\]
In the fixed total weight \((J-n)\) of \(V_n\otimes V_n\) these monomials for \(r=0,\ldots,J\) are a basis. Every spin \(n-t\) with \(0\le t\le J\) contributes one line there.

## Exact endpoint-prefix rank

In this basis the Casimir \(C=M(M+1)+F E\) (total \(M=J-n\), \(E=x_2\partial_{y_2}+x_3\partial_{y_3}\), \(F=y_2\partial_{x_2}+y_3\partial_{x_3}\)) obeys
\[
 C e_r=a_r e_{r+1}+d_r e_r+b_r e_{r-1},\quad
 a_r=(n-r)(J-r),\quad b_r=r(n-J+r).
\]
Use the absent term conventions at the two ends. The diagonal is \(d_r=M(M+1)+(n-r)(r+1)+(n-J+r)(J-r+1)\). The shell projection gives a nonzero left eigenrow \(\ell_t\) at \(\lambda_t=(n-t)(n-t+1)\). Its value at \(e_0\) is nonzero: otherwise irreducibility of the recursion with \(a_r>0\) for \(r<J\) would force every value to vanish. Normalize that value to 1. On column \(e_r\) the row value is a degree-\(r\) polynomial in \(\lambda_t\), by the recurrence with leading coefficient \(1/(a_0\cdots a_{r-1})\). Thus the matrix for \(0\le t,r\le q\) is a triangular polynomial-basis change of a Vandermonde on distinct \(\lambda_t\); it is invertible in characteristic zero. This proves \(q+1\) independent genuine hard-row images for every selected spectator grade. No generic nonvanishing or arbitrary inner column minor is assumed. The direct spinor derivative implementation uses the usual crossed antisymmetric contraction; the irreducible recursion is derived here, not offered as a new classical recoupling theorem. See also [Crampé–Poulain d’Andecy–Vinet, Prop. 2.2](https://arxiv.org/pdf/1905.06346#page=6) for related classical tridiagonality in the Racah basis.

## One genuine shared quotient across the three spectator choices

For each choice take ordinary spectator grades \(q+1\le J<n-q\) outside \([L,U]\). Their number is \(n-2q-k-2\), since the full interval \([L,U]\) is included in \([q+1,n-q-1]\). A witness from any different choice has a fixed ordinary grade in one of the two tested nonspectator slots, while the row there always has spin at least \(n-q\). Thus it vanishes on those tests. Include the \(q+1\) top grades \(n-q,\ldots,n\) in one spectator family only. Every other family still vanishes on all tests for this enlarged family, so eliminate the enlarged family first and the two ordinary families afterward. Different grades in any one family have disjoint spectator support on its tests. This proves the simultaneous bound without counting any all-top row twice.

The [exact modular fixture](verify-cross-spin-quadratic-increment.mjs) checks the left recurrence against a separate explicit transvectant implementation on 28,166 entries over two primes, 298 full ranks and 298 duplicate-row failures, 3,993 hard-row support cases and 8,859 grade-count/cutoff cases. Arithmetic fixtures corroborate, not replace, the proof. Separate mathematical referee scrutiny and a theorem-level priority comparison remain open. The remaining question is growth of order \(n^3\) or the full mixed rank; the chosen stretched companion spin supplies only one direction per cross spin. No change to the frozen manuscript or readiness B, and no physical energy, trace moment, or mass-gap claim.
