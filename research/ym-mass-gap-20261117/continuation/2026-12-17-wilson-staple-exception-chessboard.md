# Actual Wilson staple-exception weights at growing physical volume

Track A C/D1. Original isotropic four-dimensional compact SU(2) Wilson law on an even cubic torus, side \(N\ge4\), \(V=N^4\). Base 1aec84ae75609516b3a69486cfc1a9d19926fae6. This pays a previously explicit exceptional-field debit for the original signed plaquette predictor, not the covariance on its typical set.

## 1. Mixed-location exponential moments from one unchanged law

Write \(D_p=1-\tfrac12\operatorname{Re}\operatorname{Tr}U_p\), \(Y_S=\beta\sum_{p\in S}D_p\), and \(Z(\beta)=\int e^{-\beta\sum_p D_p}\). For every set of **distinct** plaquettes \(S\), let \(m(S)\) count their distinct lower corners. For \(0<t<1/4\), \((1-4t)\beta\ge1\), there is an \(N,\beta,S\)-independent \(C_t\ge1\) such that
\[
 \mathbb E_\beta e^{tY_S}\le
 \left[C_t\exp\!\left(\tfrac32(3/N+1/V)\log\beta\right)\right]^{m(S)}
 =:K_t^{m(S)} .
\]
The bracket is bounded whenever \(\log\beta/N\) is bounded, in particular for logarithmic bare coupling at fixed physical side along the even subsequence. No assumption of independent plaquette variables, a weakly correlated Gaussian chart, or a gap is made. The estimate is on the original periodic ambient law, not a fixed-exterior uniform estimate.

Use the ordinary site-reflection chessboard estimate [Theorem 5.1 in the machine-checked Wilson treatment](https://computoergosum.com/en/principia/papers/ym-su2-strong-coupling-lean.pdf#page=7), normalized by \(Z(\beta)\). Attach each plaquette to the block at its lower corner. Its pulled-back face is chosen low or high in each of the two transverse coordinates according to that block's coordinate parity. The block reflections then map it back to the required plaquette; planar orientation inversion does not change \(D_p\). For any *single* occupied block, disseminating its local exponential to all \(V\) blocks uses each actual plaquette **at most four times**: in the two planar directions each reflected unit interval has exactly one anchor, while in each transverse direction an even or odd hyperplane can have at most two. A block has at most one face for each orientation, since the original set attached to it shares the same lower corner; different orientations cannot add to the multiplicity. All terms of the action are nonnegative. Thus the disseminated normalized expectation is bounded by \(Z((1-4t)\beta)/Z(\beta)\). Multiplication of the \(V\)-th roots for the occupied anchors gives the claim once the partition ratio is paid. Empty blocks have factor one.

Here is the partition ratio without a spurious volume-density \(\log\beta\). Exact maximal-tree gauge fixing at \(\beta\) leaves \(4V-(V-1)=3V+1\) independent Haar links. Restrict each to chordal distance \(\le 1/(4\sqrt\beta)\) from identity. By the telescoping product bound, each \(D_p=\tfrac12\|1-U_p\|^2\le1/(2\beta)\); Haar cap volume is \(\ge c\beta^{-3/2}\). Therefore \(Z(\beta)\ge c_0^V\beta^{-3(3V+1)/2}\) with a fixed \(c_0>0\). For the upper bound at \(u=(1-4t)\beta\), fix only the forest of nonwrap direction-1 links, and discard all plaquettes except \(1j\) faces at layers \(0,\ldots,N-2\), \(j=2,3,4\), retaining transverse wrapping links. The exact remaining integrals are \(3N^3\) independent open Haar chains of \(N\) variables, each giving \(z(u)^{N-1}\), \(z(u)=\int e^{-u(1-\operatorname{Re} g)}\,dg\le C u^{-3/2}\) by the SU(2) Haar cap density. This factorization follows by sequential endpoint Haar integration, without replacing the original law in the target expectation. The difference in the two counts is \(3N^3+1\), so dividing by \(V\) leaves precisely the displayed surface term. This fixed-ratio bound is weaker than a weak-coupling free-energy expansion. The distinction from the cited paper's Theorem 5.2 is the use of matching-order upper and lower partition counts with a soft exponential tilt, rather than comparing a fixed large-angle event to a fixed-radius full Haar cap.

## 2. Joint source-weighted rare stars, including their clusters

For an edge \(e\) let \(\Delta_e=6\beta-\lvert\beta\sum_{p\ni e}s_{ep}\rvert\) be the [original exterior staple deficit](2026-12-16-wilson-signed-staple-prediction.md). It is bounded pointwise by \(\beta\sum_{p\ni e}D_p\), the true incident energy evaluated on the full configuration. For any distinct edge set \(L\), the union \(S(L)\) of its incident plaquettes has size at most \(6|L|\) and \(\sum_{e\in L}\Delta_e\le4Y_{S(L)}\), since a plaquette has exactly four links. Let \(B_L\) be the event all \(\Delta_e\ge6\rho\beta\), with \(0<\rho<1\). For arbitrary nonnegative integers \(r_e\) and \(v,w>0\) satisfying \(4(v+w)\le t\),
\[
 \mathbb E_\beta\!\left[{\bf1}_{B_L}\prod_{e\in L}\Delta_e^{r_e}\right]
 \le K_t^{6|L|} e^{-6\rho w\beta|L|}
          \prod_{e\in L}r_e!\,v^{-r_e}.
\]
Use \(x^r\le r!v^{-r}e^{vx}\), the indicator bound \(e^{w(\sum\Delta_e-6\rho\beta|L|)}\), and the first estimate. Thus simultaneous rarity survives polynomial source weighting without assigning independence to nearby or distant stars. Single-star moments without rarity also follow from \(\Delta_e\le Y_{S(\{e\})}\). For assigned dimensionful coefficients multiply by their actual values; for an additional correlated factor \(A\), Hölder gives a bound using its actual original-law \(L^p\) norm and a higher rare moment. This is not a relative estimate for arbitrary \(A\) concentrated on the bad set.

For any bounded-degree edge-adjacency graph of degree \(D_*\ge2\), the event of a connected bad component of size at least \(k\) through a fixed root has probability at most
\[
 D_*^{2(k-1)}(K_t^6e^{-6\rho w\beta})^k.
\]
Every component of size at least \(k\) contains a rooted connected \(k\)-set, and each such set has a rooted spanning traversal of length \(2(k-1)\), giving the elementary counting bound. No independence or contour sign has been assumed; no assertion is made about percolation of the complementary good field.

## 3. What this pays and what it does not

At \(\rho=1/2\), the earlier signed predictor error \(\mathcal E_b\) was bounded by \(C\lambda\Delta_e[(1+6\beta)^{-1}+{\bf1}_{B_{\{e\}}}]\), \(\lambda=\max_i |b_i|/\beta\). We now have a complete actual-law, volume-uniform \(L^2\) estimate \(C_t\lambda[(1+\beta)^{-1}+e^{-c_t\beta}]\) on the physical-size logarithmic path, with the exceptional term isolated and a joint bound for multiple defects. This does not assert that unspecified physical coefficients, numbers of sites or refinements can be absorbed: debris of size \(a^{-b}\) costs \(a^{-b}e^{-c_t\beta(a)}\), and the width of the available exponent matters. It leaves the typical signed exterior predictors correlated and the full kinetic-normalized trace untouched. A massless Gaussian quadratic field also has local exponential moments and can retain long-distance common modes; hidden neutral transmission and the logarithmic gapless comparator are not eliminated. The result deliberately makes no inference to the inverse-\(5/2\) moment, spatial clustering, or a mass gap. Prior partition/free-energy and reflection tools are classical; no novelty claim.

[Exact geometry fixture](verify-wilson-staple-exception-chessboard-2026-12-17.mjs): 72 disseminations including every orientation/face and three even widths, 33,888 labeled source anchors, 22,592 star incidence checks, and 2,376 axial chains. The partition estimates and analytic inequalities are separate from the fixtures.
