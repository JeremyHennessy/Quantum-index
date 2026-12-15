# Full Gauss thermal covariance pays the signed rest shell before frequency division

December 15, 2026 UTC · Track A C/D1 · reviewed base 6412f7b4ccbc26ad2a288114f59f0ea79f860269. Ordered compact SU(2) Wilson Hamiltonian, fixed spatial mesh; research only.

**Result.** Let \(g\) be the magnetic coefficient in electric units and \(B\) the original thermal period. There are \(B_*,g_*,c_*>0\) such that \(B\ge B_*,\ 0<g\le g_*,\ Bg\le c_*\) give the following volume-uniform actual positive commutator bounds at spatial rest:
\[
 \begin{aligned}
 \mu_{J,B}([\eta,2\eta])&\le Cg^4\min(1,B\eta)&&(\eta>0),\\
 \mu_{S,B}([\eta,2\eta])&\le Cg^2\min(1,B\eta)&&(\eta>0),\\
 \mu_{S,B}([\eta,2\eta])&\le Cg^4\min(1,B\eta)&&(g^5\le\eta\le g).
 \end{aligned}
\]
\(S=V^{-1/2}(H+2gW)\) is the actual signed rest source, and \(J=O_{\rm loc}(g^2)\) is the surviving connected electric-diagonal mark in the [uncut local cohomology theorem](2026-12-15-wilson-uncut-submagnetic-rest-bound.md), with the same \(V^{-1/2}\) convention. The first estimate, unlike the earlier \(Cg^5/\eta\) first-moment route, decays at fixed allowed \(g,B\) as \(\eta\downarrow0\). It pays the unconditional variance of the complete \(J\) under the **actual** thermal law. There is no rank cutoff, vacuum hypothesis, spatial volume restriction, \(gV\) restriction or removal of high common thermal energies. It does not pay forward shell decay, fixed-\(g\) cooling to \(B=\infty\), the singular inverse moment, or continuum normalization.

## 1. A static estimate on the full Gauss trace

Let link space be \(L^2(SU(2))\); \(K=\sum_eK_e\) has positive first one-link level \(3/2\) and one-dimensional constant projection \(P^0_e\). Let \(P_G\) integrate the actual product Haar action of lattice vertices. For a sum \(F=\sum_XF_X\) of supported gauge-invariant bounded terms let \(v(X)\) be the set of endpoints of the support edges \(X\), and set
\[
 \|F\|_\kappa=\sup_x\sum_{X:x\in v(X)}e^{\kappa |v(X)|}\|F_X\|.
\]
Only a particular decomposition with this bound is needed. Consider \(G=K+T\) with \(T=T^*\), \(B\|T\|_4\) small, and an arbitrary such self-adjoint \(F\) with \(\|F\|_4=f\). The two sources here are the bounded perturbation \(T\), applied throughout the thermal interval, and the moment insertion \(F\), applied **once** at its cyclic endpoint; they are not interchanged. We prove
\[
 \operatorname{Var}_{B,G,\mathrm{phys}}(F)\le C V f^2
 \quad\text{if}\quad \epsilon_B=\operatorname{Tr}(e^{-BK_e}(1-P^0_e))
 \ \text{and}\ B\|T\|_4\ \text{are sufficiently small}.
\]
The SU(2) Peter–Weyl heat trace has \(\epsilon_B=\sum_{j\ge1}(j+1)^2e^{-Bj(j+2)/2}=O(e^{-3B/2})\) uniformly at large \(B\). In particular the small parameter is local, not \(V\epsilon_B\).

For the variance use
\[
 Z(z)=\operatorname{Tr}\!\left(P_G e^{-B(K+T)}e^{zF}\right).
\]
Expand \(T\) by the ordered Dyson series and \(F\) by its endpoint exponential, retaining the order of all operators with overlapping support. This expansion converges absolutely on every finite torus by Schatten Hölder with exponents \(B/t_i\) on the heat intervals \(t_i\) summing to \(B\), and exponent infinity on bounded insertions and the gauge unitary. Before Haar averaging, write \(P_G\) as the integral of tensor products of edge gauge actions at their endpoints.

For each term let the **active edges** be the union of all insertion supports. On an inactive edge split \(e^{-BK_e}=P_e^0+(e^{-BK_e}-P_e^0)\). The vacuum choice has trace 1 including the edge gauge action, since constants are invariant. Label each other choice a heat defect: its trace norm is \(\epsilon_B\). On the active edges do **not** make this split. For a chosen connected group of insertions and defects, the norm of its trace coefficient for fixed times and gauge variables is bounded by
\[
  (1+\epsilon_B)^{\#\text{ active edges}}\epsilon_B^{\#\text{ defects}}
       \prod_{\text{insertions}}\|\text{inserted operator}\|.
\]
Here Hölder is applied to the full tensor product of that group's active edges: every edge has the complete heat period, even if it touches only one insertion. The trace on the defect edges costs \(\epsilon_B\) each. Haar integration does not increase the bound. This argument retains unbounded electric labels.

The exact grouping is by **vertex** overlap of an interaction-support object, an endpoint-source object, or a single heat-defect edge. Separate groups then act on different active tensor factors **and** depend on disjoint Haar gauge variables. Interleavings of time-ordered insertions across separate groups partition the product of the groups' simplexes, while relative order within a group is unchanged; endpoint insertion interleavings cancel the corresponding multinomial factorials. Thus grouping produces exactly a hard-core polymer gas indexed by occupied vertex subsets, including the vacuum term 1. Defects are permitted only on inactive edges; that restriction factors across different groups. A weakened compatibility rule treating two edges with no edge in common as separate, even when they touch the same vertex, does not prove factorization.

For convergence, dominate each insertion type \(i\) (an interaction term or source term on an edge set \(X\)) by the parameter
\[
 b_i=(1+\epsilon_B)^{|X|}
          \begin{cases}B\|T_X\|,&\text{interaction},\\ |z|\|F_X\|,&\text{source}.\end{cases}
\]
Using \(1/N!\) from the time simplex and \(1/M!\) from the endpoint series, the absolute cost for multiplicities of specified types is at most \(\prod_i b_i^{m_i}/m_i!\). Hence a nonempty occurrence of one type costs at most \(w_i=e^{b_i}-1\) after summing multiplicities. A defect type has \(w_i=\epsilon_B\), with no repetition. Dropping the condition that defect edges are inactive only increases this bound. Since a cubic induced edge set with vertex set \(v(X)\) has at most \(3|v(X)|\) links, for sufficiently small \(\epsilon_B\), \((1+\epsilon_B)^{|X|}\le e^{|v(X)|}\). For \(|z|\le \rho/f\) (if \(f=0\) the claim is trivial) and \(B\|T\|_4,\epsilon_B,\rho\) sufficiently small, these majorants satisfy
\[
  \delta:=\sup_x\sum_{i:x\in S_i}w_i e^{2|S_i|}\le\tfrac14 ,
\]
where \(S_i\) is its vertex set, and \(e^{b_i}-1\le 2b_i\) when \(b_i\le 1\).

For completeness a connected set of occupied types contributes to at least one rooted intersection tree, rooted at a type containing the requested vertex. Give each tree vertex weight \(w_i e^{|S_i|}\), which dominates the exponential of the size of the union. For each fixed root species \(i\), summing over child lists with the factor \(1/d!\) counts each distinct-label unordered tree once; allowing species repetition, including ancestors, only increases the sum. The truncated depth sums are bounded inductively by \(w_i e^{2|S_i|}\), since the total child majorant over all \(j\) intersecting \(i\) is at most \(\delta|S_i|\). It follows that the sum of activities through a vertex, weighted by \(e^{|\gamma|}\), is at most \(\delta\). The complex hard-core activity criterion in [Ueltschi, Theorem 1 and bound (4)](https://arxiv.org/pdf/math-ph/0304003#page=2), in the tradition of [Kotecký–Preiss](https://doi.org/10.1007/BF01211762), now applies: the absolute incompatible activity through a polymer is at most \(\delta|\gamma|\), with size function \(a(\gamma)=|\gamma|\). Marking one polymer in each connected log term bounds its absolute log series by \(\sum_\gamma |\zeta(\gamma)|e^{|\gamma|}\le V\delta\). This also applies to the scalar gauge partition, not a ratio assembled from unconstrained Gibbs states.

Cauchy at the origin gives a second derivative \(O(V f^2)\). At real zero the trace derivatives are exact moments in \(F\) at the single endpoint, and \((\log Z)''(0)=\langle F^2\rangle-\langle F\rangle^2\). Self-adjoint \(F\) and positive original Gibbs weights identify the branch and ensure a nonnegative variance. Gauge covariance in the proof is never taken to imply independence inside a connected component. Consequently this is an unconditional source-weighted bound, including exterior-induced connected contributions; it does not prove any calibrated physical large-distance decay.

## 2. Convert the static bound at the original period

For any such \(F\), the forward weight of positive-frequency transitions, per site, is bounded by \(\operatorname{Var}(F)/V\) after omitting the static block. Each positive **commutator** pair multiplies that weight by \(1-e^{-B\omega}\). Thus on the actual true frequencies
\[
 \mu_{F,B}([\eta,2\eta])\le C f^2\min(1,B\eta).
\]
This does not assert a vanishing forward spectral shell at fixed volume limit: the factor comes from detailed balance. Apply it to \(W\) in \(H=K-gW\). Since the \(H\) part of the exact rest source is diagonal, this immediately pays the second stated bound, without an inverse and for every positive \(\eta\).

In the rotated frame of the earlier theorem, \(G=\widetilde H=K+D+R\) with \(\|D\|_4=O(g)\), \(\|R\|_4=O(g^6)\). The size-weighted version of those local estimates follows directly from the same bounded-generator commutator expansion: each successive supported commutator has at most a fixed number of added vertices, so a term of length \(\ell\) incurs at most a constant to power \(\ell\) in the size weight. The factorial convergence proof holds for any fixed size exponent by reducing \(g_*\). The bounded commutators used below are taken in a slightly smaller size norm, by constructing the parent estimates at a larger fixed exponent and absorbing support factors. Gauge invariance, original period and exact trace are preserved by the unitary. Taking \(F=J\) gives the first claimed estimate.

For the sharper joined window use the exact same cohomology identities. \(Q=\widetilde H-D\) has the same positive amplitudes as \(-D\); also \([\widetilde H,Q]=[D,R]=O_{\rm loc}(g^7)\). Its two static bounds are therefore \(C\min(1,B\eta)\min(g^2,g^{14}/\eta^2)\) on the shell. \(J\) costs \(Cg^4\min(1,B\eta)\); the twice-inverted off-electric term contributes \(C\min(1,B\eta)[g^2\eta^4+g^{12}(1+\eta^2)]\) using the exact \(X,E_1,E_2\) identities and \(E_0\) residual from the earlier result. Use multiplication by \(i\) for anti-Hermitian terms. Squaring the triangle inequality on the same thermal pair array gives the sum of these costs times an absolute constant. For \(g^5\le\eta\le g\le1\) the bracket is \(O(g^4)\). The physical eigenvectors and their thermal weights are unchanged throughout, including all common-energy pairs. The cutoff \(g^5\) here is a competition of controlled remainders, not a claimed spectral threshold.

## 3. Controls and next decisive test

This is a static clustering route with a detailed-balance gain, not a proof of magnetic mixing in real time. The known [six-loop timelike thermal pair](2026-12-14-wilson-six-loop-opposite-slope-rest.md) is compatible: its balanced lower at \(\omega\asymp g\) costs \(g^4 e^{-9B}/Z'_B\), with an extra detailed-balance factor for comparison here. Massive and gapless thermal models can both have finite static variance; therefore even genuinely decaying commutator weight of this order does not exclude hidden soft weight. No charge, sign, or ultraviolet cutoff is used to convert this into a vacuum result. The bound crosses neither the fixed-\(g,\ B\to\infty\) barrier (the small parameter \(B\|T\|_4\) fails) nor the continuum barrier. In particular an \(\eta\) power in the commutator does not establish an inverse-fifth frequency test or the mandated inverse-5/2 moment. The next mechanism should seek a source-selective cooling estimate, or a real-time decay estimate for the connected mark that improves on detailed balance. Increasing the formal order alone does not change the obstruction.

[Exact finite control](verify-wilson-gauss-polymer-source-shell-2026-12-15.mjs): 128 directed insertion selections of a parity Gauss heat model, yielding 2,178 exact ghost-level identities, 2,005 with separate components and nine negative weights. The two adverse checks catch edge-only factorization and wrongly collapsing distinct heat positions. Forty-one power checks cover the stated \(g^5\) window. This is an independent arithmetic test of the grouping and domain bookkeeping, not a replacement for the compact SU(2) operator bounds and abstract polymer criterion above.
