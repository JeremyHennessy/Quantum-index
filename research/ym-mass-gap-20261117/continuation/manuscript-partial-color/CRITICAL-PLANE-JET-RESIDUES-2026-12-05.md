# Critical mixed-cut plane jets: even extension and the odd node obstruction

December 5, 2026 UTC · Track B · base 6d0eddac15d837998aad8ccd1b2fc9eb552304dd. This extends the [uniform critical theorem](UNIFORM-CRITICAL-MIXED-PLANE-JET-KERNEL-2026-12-05.md) from \(n=32L\) to the second progression \(n=32L+22\) and sharply isolates what remains in the third.

Set the inclusive quarter cutoff \(K=\lfloor n/4\rfloor\), \(q=\lfloor K/2\rfloor=\lfloor n/8\rfloor\), and let \(U\) be the actual mixed sum of all 25 soft ranges. The critical even depth has \(6r=n+q\), r even, and \(m=n-5r\). Write \(n=8u+v\), \(0\le v\le7\). The divisibility condition \(9u+v=0\bmod 12\) gives \(v=0,3,6,9\) for \(u=0,1,2,3\bmod4\), respectively. Discard v=9. The three progressions are
\[
\begin{array}{c|c|c|c|c}
 n&r&m&q &s=\lfloor(n+K)/2\rfloor\\ \hline
32L&6L&2L&4L&20L\\
32L+11&6L+2&2L+1&4L+1&20L+6\\
32L+22&6L+4&2L+2&4L+2&20L+13
\end{array}
\]
Exclude n=0. No assertion is made for a depth with positive defect margin or odd r.

## Same positive torus certificate; new even progression

Use the same anchor, \(\Delta\), \(Z\), spaces \(B,B_<\) and \(J\) as in the previous theorem. For H in \(B_<\), the test \(Z^{2r}H\) has each exponent \( \ge 2r>q\), every pair degree \(\ge4r>s\), and every pair degree \(\le4r+2m-1=n-q-1\). Thus it lies outside the permitted coefficient supports of the star pairs, triples and nonstar pairs respectively. Since r is even, the positive circular pairing again gives \(G\in J\) for an invisible residual \(E^rG\). In particular the node map is injective by the corner-coefficient isomorphism of J. The common plane section and node geometry remain classical [Segre cubic invariant geometry](https://arxiv.org/abs/0909.3230).

For \(n=32L+22\) we have even m. Evaluating \(G\) at ordered triples with the first triple's spinors \((1,0)\) and the complement's \((0,1)\) gives an untwisted node permutation module because reversing them has sign \((-1)^{3m}=1\); the r-even divisor carries no sign. The identical 2-transitive node argument, circular Jack \(P_{(m,m)}^{(2/r)}\), and centered Euler derivatives exclude its trivial and nine-dimensional components. The operator hypotheses still hold: \(1/\alpha=r/2=3L+2\) is a positive integer and \(m\ge2\). Their classical inputs are [Macdonald, VI §10](https://math.berkeley.edu/~corteel/MATH249/macdonald.pdf#page=394), [Baker–Forrester (1.2), (1.5)](https://arxiv.org/pdf/q-alg/9612003#page=2), and [Knop–Sahi, Thm. 1.1 and Lemma 3.1](https://arxiv.org/abs/q-alg/9610016). Uniform detection \(U\cap E^{6L+4}R_{2L+2}=0\) follows for every \(L\ge0\), including n=22.

## Odd residual: exactly one unresolved representation

For \(n=32L+11\) the same support calculation and injectivity apply, but \(m=2L+1\) is odd. The determinant-one matrix exchanging the two basis lines negates three of the spinors, so the node values are modeled by the ten-dimensional module \(V^-=\{f(A^c)=-f(A):|A|=3\}\) of functions on triples among six letters. The \(S_6\)-commutant on all triple functions has entries depending only on \(|A\cap B|\), with four possible indices. Complementing either argument sends index k to 3−k, so projection onto \(V^-\) leaves precisely two independent invariant matrices: choose the entries at k=3,2 and use the opposite signs at k=0,1. Consequently \(V^-\) has exactly two pairwise inequivalent irreducible summands over \(\mathbb C\). The usual five-dimensional standard representation embeds by \(v\mapsto[A\mapsto\sum_{i\in A}v_i]\) for \(\sum_i v_i=0\); injectivity follows from comparing triples differing in just one letter. The other irreducible also has dimension five.

The usual standard summand has a nonzero line fixed by permutations of the five letters away from the anchor; its vector comes from \(v_1=\cdots=v_5=-v_6/5\). The corner map transfers this to the sole symmetric line of J, spanned by the top circular Jack. Since that Jack is strictly positive at the all-ones vector and every positive-degree translation-invariant chart invariant vanishes there, this summand cannot occur in the actual residual. Therefore the odd progression has defect dimension **0 or 5**, and if nonzero it must be the other irreducible.

In the anchored chart the other summand restricts to the five-dimensional row-sum-zero subspace of the pair module. To see irreducibility, the pair commutant has dimension three by its three intersection-size orbits, and removing the trivial and ordinary four-dimensional standard leaves one irreducible. Scalar values and first derivatives at the diagonal are equivariant maps into the trivial and five-letter permutation representations. Thus these tests vanish on this remaining row-sum-zero component automatically; they cannot complete the odd case. For m=1 the corner space is the full squarefree degree-two chart test space; zero row sums make \(\sum_{i<j}c_{ij}z_i z_j\) genuinely translation invariant, giving an explicit reason the one-chart test does not eliminate it. This is not evidence that an actual invisible direction belongs to U. The natural next test is the diagonal second-derivative map on this summand or an exact genuine mixed-rank test at n=11.

## Verification, originality and scope

An independent internal reviewer checked the cut inequalities, the complement sign and commutant reduction. The [fixture](verify-critical-plane-jet-residue-classes.mjs) checks all 3,000 critical grades through n=32,000, all 400 ordered triple pairs, and 900 complement identities; the proofs themselves are uniform. This extends critical **detection**, not the full mixed-cut rank or a survival fraction. The geometry and Jack theory are prior art; originality of the mixed-cut argument remains unconfirmed, readiness B, frozen manuscript unchanged. There is no implication for physical energy or the Yang–Mills mass gap.
