# Paper I: even full three-carrier reduced states can miss simultaneous soft-cut survival

December 21 UTC · Track B · additive, exact finite-fibre result. The [separate proper-cut spin spectra result](PAPER-I-ALL-PROPER-CUT-MARGINALS-PRIORITY-2026-12-21.md) left all multiplicity-resolved three-carrier density matrices untested. Here they are included. At \(n=3,K=0\) there are two strictly positive permutation-invariant density operators on the same genuine lattice singlet fibre with identical full reduced states on all twenty triples, yet different probabilities of simultaneous survival. This uses the original common-kernel observable, not generic failure to reconstruct an unrelated state.

## 1. Reduce the full local operator span, including multiplicities

Let \(H=\operatorname{Inv}(V_3^{\otimes6})\), with \(\dim H=34\), projector \(P_H\), and \(Q\) the orthogonal projector to the common kernel of every tested proper-cut low-spin projector at inclusive \(K=0\). By the frozen theorem the survivor dimension is at least \(4\), and the pair-zero exclusion is nonempty. Both \(Q\) and \(P_H\) commute with all six-carrier permutations. Let \(W\) be the real space of compressions \(P_H(X_S\otimes I)P_H\), spanned over all Hermitian operators \(X_S\) on all triples \(S\). This includes every one- or two-carrier observable by padding with identity. Unlike the previous measurement set, \(X_S\) can resolve and mix equivalent \(SU(2)\) intertwiners before averaging.

If \(Q\) belonged to \(W\), averaging a representation over \(S_6\) would put it in the span of averages of triple-supported operators. Averaging each local \(X_S\) over the diagonal \(SU(2)\) does not change its compression, because \(SU(2)\) acts trivially on \(H\); subsequently average over permutations internal to \(S\) as a subgroup of \(S_6\). The local averaged operator then commutes with both \(SU(2)\) and \(S_3\). This does not assume the observer originally measured only the symmetric part. It uses \(Q\)'s invariance to test whether unrestricted measurements determine that one target.

For \(V_3^{\otimes3}\) the \(SU(2)\times S_3\) multiplicities, listing trivial / sign / standard, are
\[
  J=1:(0,0,1),\quad
  3:(1,1,1),\quad
  5:(1,0,1),\quad
  7:(0,0,1),\quad
  9:(1,0,0).
\]
Independently get them by counting ordered triples of weights in \(\{3,1,-1,-3\}\) by sum, weakly sorted triples for the symmetric cube and strictly sorted triples for the exterior cube. Subtract counts at \(J+2\) from those at \(J\); subtract the two scalar \(S_3\) types from the ordered multiplicity and divide the remaining number by the standard representation dimension two. Thus every joint irreducible is multiplicity free, although the \(SU(2)\)-only triple is not. By Schur's lemma the compressed global permutation average of the full local operators is spanned by eight averaged effects. This upper certificate would need new columns at higher \(n\), where nontrivial multiplicities reappear.

## 2. Eight nominal columns, five actual directions

Use the table order
\[
 (1,\rm std),(3,\rm sym),(3,\rm alt),(3,\rm std),
 (5,\rm sym),(5,\rm std),(7,\rm std),(9,\rm sym).
\]
For each column use the operator \(M_j=\sum_{|S|=3}p_J(C_S)\,G_{S,t}\) on \(H\). Here \(p_J(x)=\prod_{J'\ne J}(x-J'(J'+2))\) in the listed \(SU(2)\) labels; \(G_{\rm sym}\) sums \(S_3\), \(G_{\rm alt}\) sums with its sign, and \(G_{\rm std}=6I-G_{\rm sym}-G_{\rm alt}\). Each summand is the appropriate joint projector multiplied by \(6p_J(J(J+2))\), a nonzero scalar. All **twenty** triples are used, without treating complementary triple internal multiplicities as the same. These operators hence span the needed averaged space including all multiplicity-resolved data.

The [exact verification](verify-paper-i-full-triple-marginals-priority-2026-12-21.mjs) works over integer monomial coefficients. Its three independent operator relations, with coefficients in the just specified scaled columns, are
\[
 (-70,56,0,12,144,63,0,0),\quad
 (21,42,-140,-5,108,0,84,0),\quad
 (0,48,-32,40,27,0,0,15).
\]
Independence is immediate in columns 6–8, numbered from one. Each relation is checked on every basis vector, 102 zero-vector identities, rather than inferred from a zero modular determinant or from patching an answer. The 34 vectors are all noncrossing bracket monomials at degree three on each carrier, with lexicographic bracket recursion and monomial digit index as in the earlier test. They are a basis here by the following independent check. Choosing \(x_i y_j\) in a bracket \(i<j\) gives its leading monomial in reversed lexicographic order of \(y\) exponents, since every other choice moves a \(y\) from a larger index to a smaller index. For a noncrossing graph the leading exponents determine the right endpoint counts at each vertex, and the complementary degree counts determine the left endpoints. Scanning vertices in order, a right endpoint must consume the latest unclosed left endpoint (up to indistinguishable parallel edges) to avoid a crossing; close before opening at the same vertex. This gives uniqueness, also checked directly. Finally \(\dim H=580-546=34\) from the weight-zero and weight-two coefficients of the six independent carriers; this is separate from the graph enumeration.

To check injectivity on the excluded subspace use only the two integer vectors \(p_0(C_{\{0,1\}})v_i\) for bracket indices \(i=0,1\). In this pair polynomial the labels are \(0,2,4,6\), and the vector is proportional to an exact excluded projection. Evaluate the eight averaged operators on them and read the coefficient rows
\[
 (i,k)=(0,3714),(0,3249),(0,3219),(1,3462),(1,3492),
\]
where \(k\) is the base-four monomial index with carrier zero least significant; recursion uses zero-based \(i\). On the first five columns this gives determinant \(230898\) modulo \(1000003\), so restriction has rank at least five. By the three verified relations, the full span has dimension at most five. Restriction to these excluded vectors is therefore injective. A nonzero \(Q\) annihilates them, so it cannot belong to the averaged span or to \(W\).

## 3. States, original lattice embedding, and literature boundary

Set \(R=Q-\operatorname{proj}_W^{\mathrm{HS}}Q\). Permutation equivariance gives \(R\) invariant, and \(I\in W\) gives \(\operatorname{Tr}R=0\). With \(D=34\) the states \((I\pm R/(2\|R\|_{\rm op}))/D\) are strictly positive, permutation invariant, and equal on all full triple marginals because the difference pairs to zero with every local Hermitian test. Their \(Q\)-probabilities differ by \(\|R\|_{\rm HS}^2/(D\|R\|_{\rm op})>0\). The frozen three-loop isometry embeds the same fibre in the physical lattice space. These are carrier reductions on a fixed-spin star, not a claim about arbitrary link-region reductions with a different gauge factorization, a probability gap uniform at large spin, a physical energy bound, or original-period Wilson-evolved states.

[Crampé et al., Corollary 5.5 and Theorem 5.6](https://arxiv.org/pdf/2105.01086#page=13) give the diagonal centralizer through intermediate Casimirs and products. That supports the distinction between local operator algebras and the linear span of separate measurements, not this restriction rank. [Draper–Gupta, §3.3 and equations (49)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS3) retain actual gauge-singlet intertwiners, not an assumption that all full triple marginals determine simultaneous survival; their coherent operators need not be local triple measurements. [Linden–Popescu–Wootters](https://arxiv.org/abs/quant-ph/0207109) concern generic pure three-party states determined by two-party reductions, unlike the explicit fixed-fibre mixed states and preassigned gauge observable here. The algebraic ingredients and Hilbert–Schmidt separation are standard; the independently replayable finite obstruction is a nontrivial scope extension. No novelty claim beyond the reviewed comparison and no external verification; manuscript readiness remains B. The separate interacting Wilson midpoint priority is not resolved by this example.
