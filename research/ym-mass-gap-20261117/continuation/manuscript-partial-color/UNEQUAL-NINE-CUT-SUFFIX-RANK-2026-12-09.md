# Exact nine-cut matching rank with six unequal SU(2) carriers

December 9 UTC · Track B, characteristic zero, additive. The [equal-label nine-cut proof](EXACT-NINE-CUT-MATCHING-RANK-2026-12-09.md) relies on exchanging the two equal carriers of the split pair. When their highest weights differ, that exchange is not an involution of the same fixed degrees. A different argument replaces the exchange entirely: the [exact four-carrier three-point saturation](UNEQUAL-FIVE-CUT-EXACT-RANK-2026-12-04.md) gives the mixed quotient rank on a genuine high suffix. These suffixes then separate **all three** one-split groups simultaneously in the original six-carrier invariant space. This is not a rank calculation for all 25 cuts.

## 1. Exact finite formula in a quantitative unequal-label range

The space is \(H=\operatorname{Inv}(\bigotimes_{i=1}^6V_{n_i})\) for nonnegative integral highest weights. Fix any perfect matching of the six sites. The chosen nine cuts are its three pairs and the six complementary triple splits that split exactly one of those pairs. Each cut is soft at inclusive highest weight \(K\ge0\). Write \(m=\min_i n_i\) and \(M=\max_i n_i\). Assume
\[
 2m-M-3K\ge4.
\]
If \(\sum_i n_i\) is odd, \(H=0\) and every rank is zero. Otherwise let \(R_M\) denote the exact union rank of the three matching pair ranges, obtained by counting allowed triangles of the three matched labels with at least one label \(\le K\). For each of the six triples \(\tau\), let \(k_\tau\) be the largest integer at most \(K\) congruent to \(\sum_{i\in\tau}n_i\pmod 2\). Take \(\binom{k_\tau+3}{3}=0\) when \(k_\tau<0\). Then
\[
 \dim\left(\sum_{\rm nine\ cuts}\operatorname{Ran}P_{\rm cut}\right)
   =R_M+\sum_{\tau\ {\rm one\text{-}split}} \binom{k_\tau+3}{3}.
\]
Thus all six triple ranges add their full dimensions modulo the actual matching sum. No parity agreement between the two triple arms in a group is assumed. The condition allows differences proportional to the common large scale, and examples with six distinct labels.

## 2. An exact mixed suffix rank, without exchange symmetry

Use \(C(x,y)=\{|x-y|,|x-y|+2,\ldots,x+y\}\). In the group splitting the pair with labels \(x,y\), fix the other two intact matched labels \(A,B\). The group then acts on the real four-carrier block \(\operatorname{Inv}(V_A\otimes V_B\otimes V_x\otimes V_y)\). The natural matched rows have common label \(J\in C(A,B)\cap C(x,y)\); write their total number \(D\). The two crossed soft ranges have ranks
\[
 t_x=|C(A,x)\cap C(B,y)\cap[0,K]|,\qquad
 t_y=|C(A,y)\cap C(B,x)\cap[0,K]|.
\]
Write \(d_U=|\{J\le U\}|\) in the actual matched interval. The exact rank of the projection of the **sum** of the two crossed ranges onto \(J>U\) is
\[
 \min(D-d_U,\ t_x+t_y).
\]
In fact its kernel is the intersection with the low matched range, and the rank is the dimension of the three-range sum minus \(d_U\). The [unequal five-cut theorem](UNEQUAL-FIVE-CUT-EXACT-RANK-2026-12-04.md#proof-including-saturation) gives that three-range sum exactly as \(\min(D,d_U+t_x+t_y)\) for the three different pairings of the four carriers. Its binary form proof uses three distinct apolar points in the common homogeneous degree after dividing the universal bracket powers. This is why there is **no recoupling-sign, parity-balance or generic-minor assumption** here. It also explains the requirement to keep a genuine suffix: projecting away an arbitrary central interval instead produces a different quotient.

For a general finite label tuple, use \(U=M+K\). For every group and exterior block with \(A,B>K\), \(J>U\) is private: the entire matching sum is zero there, and any other one-split group would have to use \(J\) as an intact pair across a low triple with a single original carrier \(\le M\), forcing \(J\le M+K\). One can therefore sum the exact local ranks \(\min(D-d_U,t_x+t_y)\) on these rows to obtain an unconditional **lower** rank increment in the actual matching quotient. The private groups do not share a nonzero coordinate: the only eligible configurations for a group with a nonzero source block have its other two intact labels at most \(U\). Private zero-source blocks are simply not counted. Rank lost in this suffix need not be lost in the full quotient; the local check is sufficient, not necessary.

## 3. Every private suffix is large enough in the declared range

In any block with \(t=\max(t_x,t_y)>0\), take the arm that attains \(t\). Its consecutive admissible labels have stride two and upper end at most \(K\), so their first label is at most \(K-2(t-1)\). Applying both triangle lower bounds in that arm gives
\[
 A+B\ \ge\ x+y-2K+4(t-1).
\]
This expression is at most \(x+y\) since \(2(t-1)\le K\). Hence the real upper endpoint \(H_0=\min(A+B,x+y)\) of the matched row interval is at least \(x+y-2K+4(t-1)\). The row interval exists because one crossed arm is nonempty. Its lower endpoint \(\max(|A-B|,|x-y|)\) is at most \(U\): both intact labels are in \([m-K,M+K]\), and \(K\le m\). They also satisfy \(A,B>K\) because \(m>2K\). Finally
\[
 H_0-U\ \ge\ 2m-M-3K+4(t-1)\ \ge\ 4t .
\]
The row stride is two with compatible parity (the total six-label sum is even). Hence there are at least \(2t\ge t_x+t_y\) actual private \(J>U\) rows. The exact mixed suffix projection is injective on the sum, which also has the full dimension \(t_x+t_y\). A linear relation in the actual six-carrier space therefore vanishes separately in each one-split group by applying its private projection, and then vanishes in the matching sum. This is one simultaneous independence statement, not the sum of ranks of projections to incompatible quotients.

Under the same global margin, for a triple with singleton \(x\) and two labels \(z,w\), and admissible \(c\le K\) of its parity, the whole interval \([x-c,x+c]\) of stride two fits inside \(C(z,w)\): \(m-K\ge M-m\) and \(M+K\le2m\). The multiplicity at \(c\) is exactly \(c+1\). Its complementary triple has the same parity and the same formula. Thus the rank of the triple cut in \(H\) is \(\sum_{c\equiv k_\tau(2),\,c\le k_\tau}(c+1)^2=\binom{k_\tau+3}{3}\). The formula permits \(K=0\), empty arms and different parities within a group.

## 4. Consequence beyond the earlier equal-label cutoff

For equal labels \(n\), the sufficient margin now allows every \(K\le\lfloor(n-4)/3\rfloor\). This reaches a limiting ratio \(1/3\), and exceeds the earlier finite \(9/29\) threshold for some \(n\) (e.g. \(n=120,K=38\) and \(n=150,K=48\)). It does not supersede the earlier proof at every small finite boundary.

In the [equal cubic cross-pair increment](CUBIC-CROSS-SPIN-RECTANGLE-2026-12-09.md), after supplying the exact nine-cut base the hard-rectangle and spectator disjointness need only \(n-q>(n+k)/2\) and the stated triangle bounds; \(q=\lfloor K/2\rfloor\), \(k\) the parity-compatible triple cutoff. The former \(9/29\) bound entered through the nine-cut base. The new margin implies \(n>2K\), hence \(n>2q+k\), as needed. The polynomial bracket injection and genuine simultaneous rectangle count therefore apply unchanged on the larger equal-label range. The same full-family survivor upper bound \(1-3\alpha^2+\alpha^3/24\) now holds on sequences satisfying the finite margin with \(K/n\to\alpha\in(0,1/3]\), giving \(433/648\) at \(\alpha=1/3\). This is an asymptotic upper bound there, not a new quarter-cutoff bound or a claimed unequal twelve-cut theorem.

## 5. Relation to prior work and exact limitations

The invariant bracket/cross-ratio description, binary apolar zeros at distinct points and the four-carrier three-pair saturation are established ingredients (see the [five-cut comparison](UNEQUAL-FIVE-CUT-EXACT-RANK-2026-12-04.md) and [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/math/0505096)). The arbitrary-spin tridiagonal recoupling theorem of [Crampé–Poulain d’Andecy–Vinet, Proposition 2.2, (27)–(28)](https://arxiv.org/pdf/1905.06346#page=6) gives another established view of one arm, but alone does not give the mixed two-arm suffix rank or private three-group injectivity. This proof does not extend equal-carrier swap parities or need a new Jacobi theorem. Its quantitative advance is exact global additivity for the selected **wide unequal range**, with an independently computable per-block fallback beyond that margin. The equal-label closed \(9/29\) result near its small finite boundary remains separate; this uniform sufficient margin need not reproduce every endpoint exception.

For labels (20,21,22,23,24,26) in successive matched pairs and K=3, the ambient dimension is 6,385, the exact matching union is 304 and six triples add 100, giving rank 404. For (40,41,42,43,44,46), K=10 reaches the exact declared margin and gives rank 4,988 of 41,165 (3,536 matching plus 1,452 triple). Finite equal-label examples beyond the earlier cutoff give ranks 185,180 and 361,225 at (120,38) and (150,48).

The [exact executable check](verify-unequal-nine-cut-suffix-rank.py) independently counts genuine CG rows, computes small characteristic prime binary-matrix ranks, and enumerates the private rows, ambient/matching ranks and both parity conventions in actual unequal examples. It supports but does not replace the characteristic-zero proof. The remaining all-split triples and twelve other pair cuts can occupy these rows. No full-family rank, physical energy inference, scientific-priority determination, separate referee or readiness upgrade. The frozen manuscript is unchanged.
