# Paper II: unequal three-cluster residues and recovery of a missing chord spin

2026-12-13 UTC · Track B B2 · exact base ab5153b9124b613c41ff05b4aa72d30b928e2e9a · additive original-space theorem. Frozen manuscript and readiness B unchanged.

**Result.** Three different cluster lengths can support the exact central increment even when every chord-preserving split into two clusters fails. More importantly, a missing irreducible in the generic chord test need not obstruct descent: unequal physical leaf carriers can rule out that irreducible in the *actual* invariant polynomial after the first derivatives. This recovers an unbounded family of pronic grades where the earlier generic orbit test genuinely loses rank. It proves an original-invariant rank, not a Yang–Mills energy bound.

## Exact ten-cut statement

Let \(V_d=\operatorname{Sym}^d\mathbb C^2\), and let \(A,B,C>0\) be integers with \(A\) and \(n=A+B+C\) even and \(2\max(A,B,C)<n\). Set \(1\le i\le A/2\), \(d=n+1-i\), \(h_c=n+1-B,\ h_d=n+1-C\). Take the invariant space on the original six slots \((X,Y,a,b,c,d_{\rm leaf})\) of degrees
\[
 (n,n,d,d,h_c,h_d).
\]
A pair subspace consists of invariants divisible by \([uv]^{m_{uv}}\). Use eight spoke lengths \(s_{Zu}=n+1-m_{Zu}\) given by
\[
 (A-i,i,B,C)\quad\text{at }X,\qquad (i,A-i,B,C)\quad\text{at }Y.
\]
Write \(S\) for their sum, \(L\) for the full chord \([ab]^d\), \(M\) for the full center \([XY]^n\). Assume
\[
 \sum_{\ell=0}^{i}(-1)^\ell {A-J\choose\ell}{J\choose i-\ell}^{\,2}
      \ne0\quad\text{whenever }0\le J\le A,\quad 2J\ge |B-C|.                 \tag{H}
\]
Out-of-range binomials are zero. Put \(R=\min(h_c,h_d)+1\). Then
\[
 \dim(S+L)=\dim S+R-2,\qquad
 \dim(S+L+M)=\dim S+2R-2-\mathbf1_{B=C}.                                    \tag{1}
\]
As in the [eight-spoke descent](TWO-CENTER-ASYMMETRIC-DESCENT-INTERNAL-REVIEW-2026-12-12.md#1-exact-setup-and-statement), \(\dim S\) is the sum of eight one-cut counts minus the twelve opposite disjoint-spoke counts. Each count is exact by completing to three disjoint pairs and testing the fused highest weights for parity and the triangle inequalities. This is not inclusion–exclusion for general noncommuting projectors.

A genuinely new admissible growing series is \(i=1,\ A=P(P+1),\ B=A,\ C=A+2P+2,\ P\ge3\). The general orbit omits spin \(P\) at each one of these grades. The three lengths have a strict triangle, and the surviving physical band of (H) starts at \(P+1\). For nonpronic examples take \(A=6k+4,\ B=A,\ C=A+2,\ i=1\). Neither the previous equal-cluster central calculation nor the former all-orbit hypothesis gives the pronic series.

## 1. Pay the actual chord image, not the whole generic binary space

For \(F\in S\cap L\), \(K=F/[ab]^d\) is a polynomial invariant independent of \(a,b\). Apply both centers' eight commuting directional test factors, writing \(E_{u,Z}=u\cdot\partial_Z\). The test vanishes because every genuine spoke is killed by its own factor. The divisor \([ab]^d\) commutes with the test. First apply \(E_{c,Z}^{B}E_{d_{\rm leaf},Z}^{C}\) in both centers. The resulting polynomial \(Q\) retains true multidegrees
\[
 (A,A,n+1+B,n+1+C)\quad\text{in } (X,Y,c,d_{\rm leaf}).
\]
This simultaneous directional operation commutes with the joint \(SU(2)\) action on all slots. Coefficients from the two leaf directions cannot be dropped in the following selection rule.

For fixed \(c,d_{\rm leaf}\), the remaining test pairs \(Q\) against the orbit of
\((a^{A-i}b^{i})\otimes(a^{i}b^{A-i})\) in the two dual symmetric powers. In \(V_A\otimes V_A=\bigoplus_{J=0}^A V_{2J}\) the orbit includes precisely the spins with nonzero coefficient in (H). Indeed, in spin \(J\), lower the vector \([XY]^{A-J}X_0^JY_0^J\) exactly \(J\) times. The determinant is killed by common lowering; the two pure powers give \(J!\binom{J}{k}^2\). Thus the indicated weight-zero coordinate is \(J!\) times the stated sum. Distinct monomial weights in each individual factor are orthogonal, and invariance and multiplicity one permit dual identification.

Project \(Q\) onto any remaining spin. That projection is again an invariant, and its leaf pair has least highest weight \(|B-C|\), with labels differing by two. There is no spin match below that value. Consequently the **actual** \(Q\) vanishes under (H), whether or not the generic orbit has all spins. An independent check is to specialize \((c,d_{\rm leaf})=(e_0,e_1)\); by the simultaneous diagonal torus the evaluated \(Q\) has \(X_1+Y_1\) degree \(A+(B-C)/2\), which no center spin \(J<|B-C|/2\) contains. Equivariance, scaling and density of the nonzero leaf determinant recover the global vanishing. For \(i=1\) the coefficient is \(J(J+1)-A\); the equality case \(|B-C|=2P\) for a missing spin \(P\) is not excluded by this argument. This boundary is a diagnostic failure, not proof of a new original overlap.

Over the leaf fraction field the fixed directional product in each center is onto the degree-\(A\) binary, with kernel its two fixed spoke families. For example, specialize the two independent directions to basis vectors and inspect the monomial strip removed by the two derivatives. The kernel of the product on the tensor is the sum of the two kernels pulled back to their respective factors. Thus \(K\) belongs to the generic internal \(c,d_{\rm leaf}\) sum. To return to the polynomial ring, all four leaves satisfy the strict condition of the [integral chord descent](PAPER-II-AUGMENTED-COLLISION-PROJECTORS-2026-12-13.md#1-original-space-statement-and-surviving-guards): the center excesses are one, and for each leaf the larger of its two spoke powers has zero residual leaf degree. All powers are active. The merged-pole cost is \((B+C-2)/2\), below both internal sums \(B+C\); there are no residual \(a,b\) degrees. Hence the overlap consists of the four original chord/internal-spoke intersections with only their opposite disjoint subtractions. This step is essential; counting dimensions after localization alone would not prove (1).

If \(B<C\), the \(c\) spoke leaves pair weight \(B-1\), smaller than the minimum \(C-1\) of the other two slots, so both \(c\) intersections vanish. Each \(d_{\rm leaf}\) intersection has rank one since \(C-1\) lies in the remaining pair's allowed band and \(B,C\) have equal parity. If \(B>C\), exchange \(c,d_{\rm leaf}\). When \(B=C\) all four intersections and the two opposite disjoint subtractions have rank one. Thus \(\dim(S\cap L)=2\). Matching the center pair and the leaf pair in \(L\) gives \(\dim L=R\): its latter highest weights are even and do not exceed \(2n\). The first formula of (1) follows.

## 2. Exact complete classification of the balanced three-cluster central residue

For any positive lengths \((A,B,C)\) assigned equally at the two centers after \(a,b\) collide, the central scalar on \([XY]^n\) is nonzero at three pairwise distinct projective directions **if and only if** the lengths satisfy the weak triangle inequalities and \(n\) is even. This part does not require \(A\) even, although the full invariant theorem does.

Write the three spinors \(u_1,u_2,u_3\), lengths \(\alpha=(A,B,C)\); introduce two formal triples \(z,w\). In
\[
 \Big[\sum_jz_j u_j,\ \sum_j w_j u_j\Big]^n
   =\Big(\sum_{j<k}[u_j u_k](z_j w_k-z_k w_j)\Big)^n
\]
take \(z^\alpha w^\alpha\) and multiply by \(\prod_j(\alpha_j!)^2\) to obtain the two directional tests. Only one edge exponent triple is possible: \(e_{jk}=n-2\alpha_\ell\), with \(\ell\) the omitted point. This follows from the degree \(2\alpha_j\) at each point. Negative edge exponents give zero; odd \(n\) gives zero by interchanging \(z,w\). Otherwise \(e_{jk}=2t_{jk}\) with \(t_{jk}\ge0\). Since edge degrees fix the \(w\)-exponents once the \(z\)-exponents are selected, set \(w_j=1\). The remaining coefficient, after nonzero factorials and brackets, is the constant term
\[
 \mathrm{CT}\prod_{j<k}\frac{(z_j-z_k)^{2t_{jk}}}{(z_j z_k)^{t_{jk}}}.
\]
The denominator is exactly \(z^\alpha\). On the unit torus this has a constant sign \((-1)^{\sum t_{jk}}\) times a product \(\prod_{j<k}|1-z_j/z_k|^{2t_{jk}}\), strictly positive on an open set. Hence there is no cancellation of the scalar. Unlike the uniform Dyson specialization this argument allows all three edge powers to differ. It does not imply nonzero residues for arbitrary different collapsed \(X\)- and \(Y\)-length tuples.

Apply the original two-center test to \(G_S+[XY]^n W\in L\). It kills \(G_S\) and commutes with the chord divisor, leaving the scalar times \(W\) divisible by \([ab]^d\). The scalar is a unit at the prime \([ab]\) by the above test at \(a=b\) and distinct \(c,d_{\rm leaf}\). Thus \(W\) is divisible by \([ab]^d\) in the original UFD. It follows that \(M\cap(S+L)=M\cap L\); \(M\cap S=0\) also holds. The untouched \(a,b\) pair in \(M\) can realize all leaf weights through \(h_c+h_d\) because \(2i\le A<B+C\); hence \(\dim M=R\). After both literal divisions the residual space is the two-leaf invariant of dimension exactly \(\mathbf1_{B=C}\). This proves the second formula of (1).

All old ordered first-endpoint tests fail, since after omitting that leaf its donor degrees are exactly its individual lengths at both centers. The old chord-preserving two-part rule also fails throughout the strict triangle: the only three indivisible groups have combined lengths \(2A,2B,2C\), each strictly below \(n\), so any two-part split has a side with combined length greater than \(n\). These are failures of sufficient tests, not flaws in the prior theorems.

## 3. Reproduction and what is actually new

The [fixture](verify-paper-ii-three-cluster-pronic-recovery.mjs) compares the literal \(X,Y\) differential and independent three-edge coefficient in 1,728 exact cases, including triangle failures, triangle boundary and odd zeros. In the original torus weight slices the modular polynomial orbit has precisely the missed rank predicted by (H). For example, at \(A=12,i=1\), \(|m|=3\) leaves one missing direction and \(|m|=4\) leaves none. Two independent finite-field evaluations of actual six-slot bracket polynomials corroborate eight/nine/ten ranks `366/374/384` and `608/619/632` in the two small unequal cases. At the first pronic grade the exact matching counts give `7017/7041/7067`; the large pronic checks enumerate allowed matching labels, not full modular elimination. The mathematical proof, not the samples, gives the growing rank statement. This is an internal check, not external review.

The spin projections are classical: [Koornwinder §4, pp. 150–152](https://staff.fnwi.uva.nl/t.h.koornwinder/art/1981/1981_NieuwArchWisk.pdf#page=11) expresses Clebsch–Gordan entries in Hahn polynomials. The balanced central scalar's zero criterion agrees with the classical [zero-magnetic-weight 3j formula, DLMF 34.3.5](https://dlmf.nist.gov/34.3#E5), so its scalar classification is not a priority claim. [Speyer, Theorems 1.1–1.2](https://content.algebraicgeometry.nl/2014-1/2014-1-002.pdf#page=2) concerns flat families of osculating Schubert conditions, not these exact finite multidegree sums of literal divisibility ranges. Neither the classical scalar nonzero test nor Clebsch–Gordan decomposition alone proves polynomial descent or the ten-cut sum with the actual post-derivative leaf support. The combination and the recovered pronic original-invariant ranks are a nontrivial extension of the existing proof packet; external priority and separate complete referee review remain open.

The next useful test is the unequal-center shifted family whose balanced central residue lacks injectivity: one must pay higher jets or use original leaf degrees, rather than apply the three-cluster scalar rule where a residual binary is present. No all-25-cut theorem, quantitative frame, physical source inequality or mass gap follows.
