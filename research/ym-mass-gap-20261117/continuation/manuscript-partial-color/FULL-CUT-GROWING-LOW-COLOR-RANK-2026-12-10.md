# Exact all-25-cut rank in a growing low-color window

December 10, 2026 UTC · Track B · base 400fc1f17d13aa5b56fcfcf506970e7a6807b7be. The existing [fixed-cutoff pair theorem](FIXED-CUTOFF-PAIR-RANK-2026-12-03.md) pays all fifteen pair ranges simultaneously but expressly does not pay the ten triple ranges against them. Below they are added **to the same exact span**, using a general shared-leg overlap bound and the true partial trace of a low three-carrier projector. This proves exact rank as \(K=o(\sqrt n)\), and a nonzero constant window on the \(\sqrt n\) scale. It does not apply at a linear quarter cutoff or to physical energies.

## Definitions and result

On \(H_n=\operatorname{Inv}(V_n^{\otimes6})\) with common integer highest weight \(n\), take all fifteen pair and ten unordered complementary triple tests with closed highest-weight cutoff \(0\le K<n/2\). Singleton tests are zero in this regime. Set \(d=n+1\), \(q=\lfloor K/2\rfloor\), and
\[
 D=(q+1)^2,\quad E=\sum_{0\le S\le K,\,S\equiv n\bmod2}(S+1),\quad
 \mu=D/d,\quad\nu=E/(d-K),\quad\eta=\sqrt{\mu\nu}.
\]
If \(80\mu+20\eta<1\) and \(9\nu+45\eta<1\), the exact rank of the **union** of all 25 ranges is
\[
 15R_2-45J_2+15J_3+10R_3.
\]
Here \(R_2\) is the dimension of one pair range, \(J_2\) is its intersection with a disjoint pair, \(J_3\) is the triple intersection in a perfect matching, and \(R_3\) is the dimension of one complementary-triple range. Explicitly \(R_2=d(q+1)^2-q(q+1)(q+2)/2\), \(J_2=(q+1)^2+q(q+1)(2q+1)/3\), \(J_3=(q+1)^3-3\binom{q+2}{3}\), and \(R_3=\binom{k+3}{3}\) for the maximal allowed \(k\) of parity \(n\), or zero for empty parity. These are ordinary Clebsch–Gordan counts: the matching triple count subtracts the three mutually exclusive violations of a triangle inequality of the labels \(0,1,\ldots,q\), and the three-carrier multiplicity at \(S<n\) is \(S+1\). The common-kernel dimension is \((d^3+d)/2\) minus the displayed rank. In particular the conditions hold eventually when \(\limsup K/\sqrt n<1/5\), since \(D,E\le K^2/4+O(K+1)\) and \(n-K\sim n\) on that scale. There is no claimed sharp lower limit for the thresholds at growing positive \(K\).

## 1. Exact shared-leg bound for cross-scope tests

For orthogonal projections \(P\) on \(A\otimes B\) and \(Q\) on \(A\otimes C\), acting by identity on their other legs, one has
\[
 \|PQ\|\le\sqrt{\|\operatorname{Tr}_A P\|\,\|\operatorname{Tr}_A Q\|}.
\]
Indeed choose orthonormal bases of the range of each. Holding the shared index \(a\) fixed gives coefficient maps \(A_a:\operatorname{Ran}P\to B\) and \(B_a:C\to\operatorname{Ran}Q\). The overlap from \(\operatorname{Ran}P\otimes C\) to \(B\otimes\operatorname{Ran}Q\) is \(\sum_a A_a\otimes B_a\). Factor it as first stacking \(I\otimes B_a\) and then summing \(A_a\otimes I\). The squares of the two norms are the two partial trace norms. The fixed-cutoff pair proof used this computation with two equal-size pair spaces; here the targeted input is the different three-carrier contraction.

Before restricting to global invariants, a low pair projector has partial trace \(\mu I\) on its remaining leg by Schur irreducibility. For a low triple projector, the remaining two legs decompose multiplicity-free by \(\ell=0,2,\ldots,2n\). On \(V_\ell\), the partial trace is a scalar
\[
 \frac{1}{\ell+1}\sum_{\substack{S\le K\\V_S\subset V_n\otimes V_\ell}}(S+1).
\]
The scalar follows by equivariance and its trace is the sum of the dimensions of the allowed channels; no Clebsch–Gordan phases enter. If there is any contribution, \(\ell\ge n-K\). This gives the bound \(\nu I\), with the zero case included. Thus a crossing pair/triple overlap has norm at most \(\eta\). If a pair is internal to either triple half, the overlap is zero: the compatible pair label \(j\le K\), fused with the remaining \(n\), yields triple label at least \(n-K>K\). On \(H_n\) projecting by either side of a complementary triple is exactly the same. Two distinct triple cuts can therefore be oriented as size-three subsets sharing exactly one leg, giving overlap norm at most \(\nu\). This orientation is used only within a pair of blocks; it imposes no conflicting global choice. Restriction to the invariant space can only reduce each operator overlap.

## 2. Add the triples to the existing pair span, once

Use the prior pair decomposition with its certified dimensions: for each of fifteen perfect matchings \(m\), \(W_m\) is the sum of its three double pair intersections, and for each pair \(e\), \(C_e\) is its orthogonal remainder after removing all disjoint pair intersections. Under \(80\mu<1\), the 30 blocks are linearly direct, span the full pair sum, and their block Gram row sums are bounded by \(80\mu\) for \(W_m\) and \(32\mu\) for \(C_e\). That theorem already subtracts exactly the matching relations, not all noncommuting overlaps. In a matching \(W_m\) has at most four **orthogonal** constituents according to which two or three matching edges are soft. Each constituent belongs to a pair range. Consequently the overlap of \(W_m\) with a triple range is at most \(2\eta\) by the sum of squares on those constituents. The \(C_e\) overlap is at most \(\eta\).

Add the ten actual complementary-triple blocks together. In the new Gram operator the \(W_m\) row sum is at most \(80\mu+20\eta\); the \(C_e\) row sum is at most \(32\mu+10\eta\). A triple row sees at most \(15\cdot2\eta+15\eta+9\nu\). With both stated strict inequalities the synthesis Gram operator is strictly positive, by bounding off-diagonal quadratic terms using \(2ab\le a^2+b^2\). Thus these additional ten blocks are direct **against the same pair sum and each other**. This retains no falsely additive overlap. Adding dimensions gives the theorem. The argument is a new application of the earlier pair decomposition and standard block bounds, not a new Gershgorin theorem; see [Feingold–Varga, Theorem 2](https://msp.org/pjm/1962/12-4/pjm-v12-n4-p08-p.pdf#page=5). The finite case \(n=6,K=0\) below directly falsifies extending directness to all finite labels.

## 3. Sharp full rank for the special cutoff \(K=0\)

For zero cutoff the whole rank is known by the following sharper estimates plus the finite fixture:
\[
\begin{array}{c|rrrr}
 n&0&1&2&3\\\hline
 \text{pair and triple rank}&1&5&15&29
\end{array}
\]
For \(n\ge4\) the pair rank is \(15n-15\). For even \(n\ge4\) add ten to it, **except** \(n=6\) where only five are added (rank 80); odd \(n\) have no triple contribution.

To justify the infinite tails, the pair projector is onto a normalized two-leg singlet on the chosen legs. The intersection of two disjoint soft pairs in \(H_n\) is the line of the completed three-cup matching, since the remaining two legs must be invariant. The 15 normalized matching vectors have off-diagonal magnitudes \(1/d\) if one cup is shared and \(1/d^2\) otherwise, by contracting the union into loops (a normalized cup carries \(1/\sqrt d\), and a closed paired index sums \(d\) terms up to sign). Each row has 6 and 8 of these magnitudes respectively. This is the higher-dimensional normalized intertwiner version of the standard singlet overlap accounting, cf. [Beach–Sandvik §III](https://arxiv.org/pdf/cond-mat/0605103#page=4) for the spin-half case. The matching Gram has lower bound \(1-6/d-8/d^2\). The \(C_e\) remainder, of dimension \(d-3\) when these three matching vectors through \(e\) are independent, is orthogonal to **every** matching line: each matching has at least one edge disjoint from \(e\), and the disjoint pair restriction is the removed common projection. The \(C_e\) blocks have lower Gram bound \(1-8/d\) by the shared-leg inequality. Thus the pair formula for \(d\ge9\) is \(15(d-3)+15\).

For \(n\) even, the six-carrier triple vector is a product of two normalized unique three-leg singlets. Its overlap squared with a straddling two-leg normalized singlet is \(1/d^2\), since the two individual spin marginals are independent and each uniform. It is zero with an internal pair. Two different triple vectors differ up to a phase by exchanging one carrier across the split. Their overlap magnitude is \(1/d\) by the swap trace identity and the uniform one-leg marginal. A matching/triple overlap vanishes if any matching edge is internal to the split and is at most \(d^{-3/2}\) otherwise, since the wholly crossing matching is a unitary maximally entangled tensor across the \(d^3\)-dimensional split. There are 6 such matchings per split and 4 such splits per matching. There are 9 crossing pairs per split and 6 splits crossed by each pair. The Cauchy–Schwarz operator bounds for the two incidence matrices are therefore \(\sqrt{24}/d^{3/2}\) and \(\sqrt{54}/d\). Since the pair residuals and matchings are orthogonal as groups, the Schur complement for the triples is positive when
\[
 1-9/d>\frac{54/d^2}{1-8/d}
        +\frac{24/d^3}{1-6/d-8/d^2}.
\]
It holds at \(d=16\) and thereafter by monotonicity; even \(n\ge16\) is sufficient.

For the remaining \(n\), use the [exact bracket fixture](verify-zero-and-growing-low-cut-rank.mjs). Fixing the sixth spinor at \((0,1)\) and dehomogenizing the other five is injective on the actual invariant space by transitivity on nonzero spinors and fixed multidegree. Each pair has \(d\) witness columns: its bracket to power \(n\), times the \(n+1\) powers of two independent matchings on the remaining four, independent by their nonconstant cross ratio. Each even triple is the product of all three internal brackets to power \(n/2\) on each half. Elimination modulo the prime 65521 provides lower bounds, matched for \(n\ge4\) by \(15(d-3)+15\), plus at most ten for triple rank. This upper bound there does not assume the 15 matching vectors independent: each **three** matching powers through a specified edge are independent for \(n\ge2\), by the three distinct points on a binary projective line and \(n+1\ge3\). For \(n\le2\) ambient dimension supplies the upper bound. For the two exceptional ranks \(n=3,6\), integer fraction-free elimination with exact gcd rescaling verifies both inequalities, not just modular lower bounds. In particular \(n=6,K=0\) has a real mixed overlap: its ten triples are independent by the existing [triple-only theorem](ALL-TEN-TRIPLE-NODE-JET-DIRECTNESS-2026-12-06.md), but only five dimensions survive modulo the full pair sum.

**Verification and priority.** The fixture checked 2,385 exact spinor polynomials (1,269,145 initial sparse coefficients), both exceptional ranks over the rationals, 1,890 matching-cross combinations, 45 complementary split orientations and 38,283 spectator partial-trace cases. Earlier exact finite ranks and the earlier \(\sqrt n\)-regime **pair-only** theorem are credited, as are classical Clebsch–Gordan, valence-bond overlaps and block dominance. The new extension is the simultaneous ten-triple increment for the growing exact all-cut formula with its finite mixed failure explicitly checked. Priority beyond the inspected sources and separate independent proof review remain open. Neither a surviving-dimension fraction at \(K/n=1/4\) nor any spectral/physical conclusion follows. Frozen manuscript unchanged; readiness B.
