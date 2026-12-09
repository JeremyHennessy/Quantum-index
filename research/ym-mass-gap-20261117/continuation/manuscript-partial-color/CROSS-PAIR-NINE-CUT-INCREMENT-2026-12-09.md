# All twelve cross pairs add a certified increment to the nine-cut span

December 9, 2026 UTC · Track B, characteristic zero. Keep the physical three-pair matching and the six one-split triple ranges of the [exact nine-cut theorem](EXACT-NINE-CUT-MATCHING-RANK-2026-12-09.md), at the same inclusive cutoff. Explicit spin-zero vectors drawn from all twelve remaining pair ranges add a **simultaneous**, provable rank increment to that actual nine-cut sum. This is not the full 21-cut rank, does not determine the four all-split triple channels, and is a linear-in-\(n\) improvement, not a new leading survivor fraction.

## Statement

Let \(n\ge29,\ 0\le K\le \lfloor9n/29\rfloor\), take \(k\ge0\) the largest integer at most \(K\) of parity \(n\), and \(q=\lfloor K/2\rfloor\). Put \(L=(n-k)/2,\ U=(n+k)/2\). Write \(B_9\) for the actual sum of the three pair-cut spaces of a fixed perfect matching and its six one-split triple spaces. Let \(P_\times\) be the sum of the other twelve soft pair spaces. Define \(e=1\) if the unique possible positive integer \(J\) solving \(J(J+1)=2n\) lies in \([q+1,L-1]\cup[U+1,n]\), and \(e=0\) otherwise. Then
\[
\dim((B_9+P_\times)/B_9)\ \ge\
 12(n-k-q-3)+8-3e .
\]
In particular \((n,K)=(29,9),(32,9),(58,18)\) give additional certified ranks 164, 212, 344 and simultaneous rank at least 3,364, 3,307, 23,034. The nonnegative parity-adjusted \(k\) case is the stated scope. At most one spectator grade is exceptional; the proof does not assert its fourth direction is absent from the full quotient.

## Four actual cross-pair directions with one spectator

Index the two nonspectator pairs by \(01,23\). Fix the spin \(J\) of the spectator pair, with \(J>q\) and \(J\notin[L,U]\); in particular \(1\le J\le n\). In the four remaining spinors a highest vector of highest weight \(2J\), whose \(02\) channel is spin zero, is
\[
 F=[02]^n[13]^{n-J}x_1^J x_3^J.
\]
The powers give degree \(n\) separately in each of the four variables. The brackets are invariant, and the \(x\)-monomial is a highest vector (choose the common raising convention with \(x\) highest). Its nonzero equivariant embedding of \(V_{2J}\) couples uniquely with the fixed spectator copy to an invariant. The three other crossing spin-zero vectors are obtained by exchanging \(0,1\), \(2,3\), or both. Each is in the corresponding **actual** soft pair range for every \(K\ge0\). Using the highest vector instead of its coupled singlet does not change channel zeros or linear relations; after projection to a fixed pair of matched spins the target spin \(J\) has multiplicity one by Clebsch–Gordan.

Test the four matched rows \((j_0,j_1)\in\{n,n-1\}^2\). These are allowed by the triangle condition with spectator \(J\). Each row annihilates \(B_9\): \(n-1>U\), all three spins are hard, and each one-split triple would require two intact pairs in \([L,U]\). This checks the **same** quotient for all witnesses, not a combination of separate quotient bounds.

Use \(\Omega_{ab}=\partial_{x_a}\partial_{y_b}-\partial_{y_a}\partial_{x_b}\). For a pair, restrict its two spinors to the same value after applying \(\Omega\) zero or one time. These are the equivariant maps to \(V_{2n}\) and \(V_{2n-2}\), respectively, so each tests only its indicated matched spin (classical [Olver, Chapter 5](https://www.cambridge.org/core/books/abs/classical-invariant-theory/transvectants/F2AEF478F284CE3C389DF7AC2BC4BB14)). On \(F\), set \(z_0=z_1=(1,0)\), \(z_2=z_3=(1,1)\) **after** taking the selected derivatives. The resulting four scalars, indexed by orders \((0,0),(1,0),(0,1),(1,1)\), are
\[
1,\qquad nJ,\qquad -nJ,\qquad n^2(2n-J(J+1)).
\]
For an explicit double-derivative check, write \(Q=[02]^n,\ R=[13]^p x_1^J x_3^J,\ p=n-J\). At those spinors the mixed derivative arrays in coordinate order \(xx,xy,yx,yy\) are \((0,n^2,-n,-n(n-1))\) for \(Q\) and \((nJ,np,-p(1+J),-p(p-1))\) for \(R\). Contracting with the two antisymmetric tensors gives the displayed fourth scalar. The single-derivative scalars follow by the two-term determinant and the undifferentiated factors are 1.

Exchange of the members of a matched pair contributes its exact row sign \((-1)^{n-j_i}\). Thus the four-row matrix on the four crossing vectors is the parity character matrix of \((\mathbb Z/2)^2\), with rows multiplied by the four displayed scalars. It has rank four, or three at the explicit triangular-number resonance. This test uses distinct parity rows; duplicating a row cannot support independence. Each observer can restrict to one spectator grade without mixing the others.

## Use the three spectator choices together

First consider test rows with both nonspectator spins in \(\{n,n-1\}\) and the spectator outside that two-element set. Another such family of witnesses has a fixed grade outside \(\{n,n-1\}\) on one of the two nonspectator pairs, and hence its image on these rows is zero. This establishes directness in the nine-cut quotient jointly across the three families. Each choice has \(n-U+L-q-1-2=n-k-q-3\) selected grades. None of the two removed grades \(n,n-1\) can solve \(J(J+1)=2n\) for \(n\ge29\).

Next include those two top grades for **one** spectator choice only. They give eight additional directions: on the rows for that spectator all witnesses belonging to the other two choices still vanish, because their own fixed spin is outside the two-element set. In any relation first use the rows for the enlarged spectator family to kill that family's coefficients, then use the other two families. At a resonance discard one of the four vectors, or use any independent three-column set; the remaining 3-by-4 character rows have rank three and a three-column independent subset. This triangular elimination yields the claimed lower bound without counting the eight all-top rows three times.

## Verification and limits

The [arithmetic fixture](verify-cross-pair-nine-cut-increment.mjs) differentiates in a separate multiaffine exact-integer algebra: 2,924 jet values, 731 exact parity ranks, 230 cutoff cases, and 141,040 joint row and vanishing checks. Resonant ranks and repeated parity are negative controls. The classical transvectant and exchange identities are not claimed as new. The contribution is the concrete simultaneous hard-row quotient increment for these moving six-carrier cut ranges. It remains subject to a separate mathematical referee and priority comparison. It supplies neither a lower physical energy nor a bound on the stress-trace moment, and no continuum or mass-gap claim. Frozen manuscript and readiness B are unchanged. A potentially leading increment would require a growing range of cross spins or a different quotient; the four all-split triple ranges are still open in this quotient.
