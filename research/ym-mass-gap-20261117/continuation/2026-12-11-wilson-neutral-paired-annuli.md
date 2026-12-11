# Center-neutral Wilson transmission: paired paths, sharp tree covariance, and the first cycle

December 11, 2026 UTC · Track A C/D1 · exact base 83fbacf73b1ff5926ee0f3ed9c4d47eaa755cf68 · research only.

**Result.** Under the exact compact SU(2) Wilson law on a tree of loop-boundaries joined by stacks of actual annuli, integrating the common center signs gives a sharp, source-relative bound for connected **neutral** transmission. The rate across one stack is the direct adjoint weight **plus the products of fundamental weights from distinct annuli**; the adjusted path bound holds with the actual site variances and **without any smallness condition on the sum of incident interactions at a vertex**. On the smallest cycle, an actual all-fundamental odd-edge circuit instead generates a leading, connected third cumulant of three neutral loop marks. This defeats edge-by-edge center projection even in a degree-two complex. This is a Wilson character-sewing result, not a reconstruction of the full isotropic four-dimensional stress law.

## 1. Positive actual law and even/odd transfer factors

Use the [actual annular Wilson complex](2026-12-11-wilson-annular-network-relative-decay.md). Each vertex carries a distinct simple loop, each stack consists of annuli whose interiors share no links, and the loops are integrated in Haar. Face couplings \(\kappa_f\ge1\) are real positive; no center-twisted weights are inserted. Integrating every interior by character orthogonality with its exact Wilson factors gives for annulus \(a\)
\[
 D_a(x,y)=\sum_{n\ge0}W_a(n)\chi_n(x)\chi_n(y),\quad
 W_a(n)=\prod_{f\in a}I_{n+1}(\kappa_f)/I_1(\kappa_f),\quad x=\chi_1(U)\in[-2,2].
\]
As usual \(\chi_n(x)=U_n(x/2)\), with \(\chi_2=x^2-1\). Character gluing is standard ([Lévy, *Two-dimensional Markovian holonomy fields*](https://arxiv.org/abs/0804.2230), [Gross–Matytsin cylinder calculation](https://arxiv.org/abs/hep-th/9410054)); the graph and asymptotic rates below use the literal compact Wilson coefficients rather than replacing them by heat kernels. A center-even unary factor at any loop is allowed if specified as part of its actual contracted conditional law; the examples below use just Haar. The unmodified normalized density is the product over the stacks \(K_e=\prod_{a\in e}D_a\) and these unary laws.

Put \(r=x^2,\ s=y^2\), and write \(x=\sigma\sqrt r,\ y=\tau\sqrt s\). Haar has uniform independent sign and squared-trace marginal \(\nu\) on \([0,4]\); notably \(\nu r=1\), \(\operatorname{Var}_\nu r=1\) by character orthogonality. Write \(D_a=A_a(r,s)+\sigma\tau\sqrt{rs}\,b_a(r,s)\). Denote the **individual** fundamental and adjoint weights by \(w_a=W_a(1)\), \(u_a=W_a(2)\). The [uniform Bessel estimate](2026-12-11-wilson-surface-signed-neutral-response.md) implies \(W_a(n+1)\le\epsilon_a W_a(n)\) for \(n\ge0\), with \(\epsilon_a=\exp[-c\sum_{f\in a}\kappa_f^{-1}]\) and a fixed \(c>0\). For example the bound follows from the monotone-order adjacent ratio and the Riccati upper root for \(I_{\nu+1}/I_\nu\); see [the recurrence](https://dlmf.nist.gov/10.29) and the derivation in the [calibrated Wilson kinetic estimate](2026-12-11-wilson-calibrated-time-scale.md#2-uniform-kinetic-residuals-including-arbitrarily-high-colors). For \(\epsilon_a\) sufficiently small, uniformly in \(r,s\) including their endpoints,
\[
 A_a=1+u_a(r-1)(s-1)+O_*(u_a\epsilon_a^2),\qquad
 b_a=w_a+O_*(w_a\epsilon_a^2).                                     \tag{1}
\]
Here \(O_*\) bounds the function, its two first partials and its mixed partial. To justify the endpoint derivative norm, \(\chi_{2k}(\sqrt r)\) and \(\chi_{2k+1}(\sqrt r)/\sqrt r\) are polynomials. The recursion \(\chi_{n+1}=x\chi_n-\chi_{n-1}\) bounds absolute coefficient sums by \(2^n\); evaluation and a first derivative on \([0,4]\) cost at most another fixed exponential. The relative two-label geometric tail then dominates these derivative bounds for either parity. No \(r^{-1/2}\) cost at zero is introduced. In particular \(A_a>0\) and \(b_a>0\) on the stated long-annulus range.

## 2. Effective neutral rate of the *whole* stack

For one edge stack put
\[
 \Lambda=\sum_a w_a,\quad U=\sum_a u_a,\quad
 P=\sum_{a<b} w_a w_b,\quad
 \eta=U+P,\quad \delta=\epsilon_*^2+\Lambda^2,\quad
 \epsilon_*=\max_a\epsilon_a.
\]
Assume only \(\epsilon_*,\Lambda\) sufficiently small **for this edge**, not an incident sum at a vertex. The sign-even part of \(K_e\), exactly, is
\[
 E_e(r,s)=\Big(\prod_a A_a\Big)\left[1+
 \sum_{\substack{S\subseteq e\\|S|\ge2\ {\rm even}}}
                 (rs)^{|S|/2}\prod_{a\in S}\frac{b_a}{A_a}\right].
\]
It is strictly positive as an average of two true positive stack weights. Expansion with a uniform relative remainder gives
\[
 \big\|\log E_e-U(r-1)(s-1)-P\,rs\big\|_*
              \le C\eta\delta,\qquad
 \|\log E_e\|_*\le C\eta,\qquad
 \left|\,\partial_r\partial_s\log E_e-\eta\,\right|\le C\eta\delta. \tag{2}
\]
Here is the joint remainder argument. By \(u_a\le w_a\epsilon_*\le\epsilon_*^2\), the logarithms of the \(A_a\)'s sum with error \(O_*(U\epsilon_*^2)\) by (1). Write \(b_a/A_a=w_a(1+O_*(\epsilon_*^2))\). The exact two-member subsets have error \(O_*(P\epsilon_*^2)\). In each \(k\)-member subset term the first and mixed derivatives give at most \(C^k(k+1)^2\prod_{a\in S}w_a\), including \(r,s=0\), since \(k\) is even. The elementary symmetric sum satisfies \(e_k(w)\le P\Lambda^{k-2}/(k-2)!\): expand the pair and the other \(k-2\) distinct factors in the positive right side. Thus the combined \(k\ge4\) error is \(O_*(P\Lambda^2)\). Taking the log adds error \(O_*(P^2)\), already paid since \(P\le\Lambda^2/2\); the argument remains valid when \(P=0\). This is not a substitution by the leading interaction. Also \(\eta\le\epsilon_*\Lambda+\Lambda^2/2\le C\delta\), used below. For a single annulus the exact leading rate is \(u_a\), **not** \(w_a^2\); pairing requires distinct sheets.

## 3. Exact signed-to-neutral reduction on trees, with a two-sided relative path bound

For a forest, global averaging over the original uniform vertex signs equals independent averaging over all edge signs: on each component the map from signs to edge sign products is two-to-one, and is onto. Therefore the actual neutral marginal is **exactly** the tree Gibbs law with pair factors \(E_e\). This operation keeps the ambient shared loop, rather than averaging the same shared sign independently in each sheet. Since the boundaries on a tree separate, integrating branches off the unique path from \(v_0\) to \(v_d\) gives unary factors without altering the path factors. In particular the pair marginal of neighboring path vertices factorizes into its two cavity unary laws times \(E_e\); this is an exact Markov property of the real retained squared-trace law, not an independence claim for neighboring sites.

Let \(s_i^2=\operatorname{Var}_{\mu}r_{v_i}\) in the full actual tree, and set \(L_F=\operatorname{Lip}(F)\). If the per-edge constants of (2) are sufficiently small, then for the center-neutral mark \(F(r_{v_0})\) and any Lipschitz \(G(r_{v_d})\) with \(d\ge1\),
\[
 |\operatorname{Cov}_\mu(F,G)|\ \le\
 L_FL_G\ \prod_{i=0}^{d}s_i^2\ \prod_{j=1}^{d}\eta_j(1+C\delta_j).   \tag{3}
\]
For \(F(r)=G(r)=r-1\), the actual adjoint-loop character on each distinct boundary, there is the matching positive lower bound with every \(1+C\delta_j\) replaced by \(1-C\delta_j\).

Proof: the \(r_{v_{i-1}}\) conditional distribution at any fixed \(r_{v_i}\) and its ambient marginal differ by a density ratio bounded between \(e^{-4C\eta_i}\) and \(e^{4C\eta_i}\), by comparing each to the same cavity unary using \(\|\log E_i\|_\infty\le C\eta_i\). The variance of \(r_{v_{i-1}}\) respectively differs by the same bounds using \(\mathrm{Var}\,r=\inf_z E(r-z)^2\). No unconditional bound on the other unary factors is needed. For \(F_i(v)=E(F_{i-1}(r_{v_{i-1}})\mid r_{v_i}=v)\) use the actual normalized conditional response
\[
 F_i'(v)=\mathrm{Cov}\big(F_{i-1}(r),\,\partial_v\log E_i(r,v)\mid v\big).
\]
The independent-copy difference identity and (2) give the upper derivative rate \(\eta_i(1+C\delta_i)s_{i-1}^2\) times the previous Lipschitz bound. When \(F_0(r)=r-1\), its derivative is one; induction gives a positive lower derivative bound by the corresponding \(\eta_i(1-C\delta_i)s_{i-1}^2\) times the previous lower derivative. Conditional derivatives are justified by the bounded smooth actions; for a Lipschitz initial source only its differences are used. Finally \(F_d\) paired with \(G\) has covariance bracketed by the same independent-copy identity times \(s_d^2\). This proves (3) and the lower bound even for arbitrarily many off-path branches. No large-degree high-temperature assertion for **all** observables follows: we use only the tree property and exact center-invariant marginals; center-odd probes in particular have a different rate. Where a path middle loop separates the marks, their conditional covariance is zero, so this is precisely the ambient covariance of their exterior-conditioned means. That contribution is neither discarded nor estimated by a one-point norm.

Two identical \(\kappa_f=1\) long annuli certify a distinct neutral transmission mechanism: \(u_a=o(w_a^2)\). Indeed \(I_2(1)\ge 1/8\), \(I_1(1)\le e^{1/8}/2\), \(I_3(1)\le e^{1/16}/48\) from the positive series, so \(I_1(1)I_3(1)<I_2(1)^2\); taking the repeated product proves the claim. The stack then transmits at rate \(\eta\sim w^2\), whereas separately averaging signs in the two annuli would give only the order \(2u_a\). This is a parametric failure in the actual neutral signal, even on a tree with just two vertices and without any rare normalization.

## 4. A triangle is a true neutral cycle obstruction, not three tree edges

For any simple graph of stacks write \(O_e=(K_e(+)-K_e(-))/2\), where the arguments give the product of the two vertex signs. The original sign average has the exact expansion
\[
        \Big(\prod_e E_e\Big)
         \sum_{A\subseteq E:\,\partial A=\varnothing}
                             \prod_{e\in A}\frac{O_e}{E_e}.       \tag{4}
\]
Indeed every vertex sign in a term must have even exponent. This is the ordinary even-subgraph identity for a sign sum, applied here at the **actual link-loop magnitudes**; no positive-bond stochastic replacement of the original law is invoked. On a triangle of distinct loops with one identical long \(\kappa_f=1\) annulus per edge and no unary pin, the second summand of the unnormalized density is exactly
\[
      r_1r_2r_3\,b_{12}b_{23}b_{31}
        =w^3 r_1r_2r_3+O(w^3\epsilon^2).
\]
The first summand, \(\prod_e A_e\), is \(1+\sum_e(A_e-1)+O(u^2)\). Under product squared-trace Haar the three centered adjoint marks \(F_i=r_i-1\) have zero means and \(\nu(F_i r_i)=1\). Each linear single-edge term in \(\prod A_e\) integrates to zero against the three marks, because it misses the third site. Thus the original mean-subtracted connected third cumulant is
\[
        \kappa_\mu(F_1,F_2,F_3)=w^3+O(w^3\epsilon^2+u^2).
\]
Indeed the normalizer differs from one by \(O(u+w^3)\), the means and pair covariances are \(O(u+w^3)\), and the lower-order cumulant subtractions consequently cost \(O((u+w^3)^2)\), included in the displayed remainder using \(w\le\epsilon\). At \(\kappa_f=1\), \(u=o(w^2)\); the positive \(w^3\) term is leading. If signs were projected separately in every edge, the same three-source cumulant would instead be \(O(u^2)=o(w^3)\). The exact example is a degree-two graph at the retained-loop level; the graphs are still annular Wilson complexes, not an automatic embedding into every plaquette of an isotropic four-dimensional torus.

## 5. Interpretation, controls and what remains

This improves the previous [ordinary annulus propagation bound](2026-12-11-wilson-annular-network-relative-decay.md) in a specific different sector: no odd observable, no vertex incident-sum assumption on a tree, paired odd sheets are counted even for explicitly center-invariant sources, and the exterior retained means are controlled with **actual** variances. It is not the same as [strongly pinned endpoint transport](2026-12-11-wilson-annular-variance-weighted.md), which controls the original signed coordinates under a pin slope budget. The new cycle calculation is an exact control on an obvious but incorrect extrapolation of the tree argument. It shows why a projected one-path estimate does not discharge the ambient magnetic response; a proof there must pay neutral weights generated by coupled routes and connected subgraphs, not just an individual adjoint transfer. SU(2) supplies the rates and the exact Haar character mark, but even-subgraph algebra by itself also occurs in Abelian comparators and cannot be a mass-generation criterion. No auxiliary heat or fitted model is used, and no claim follows about the native stress insertion, physical normalization, isotropic fixed spatial separation, continuum limits, inverse-5/2 moment, null exclusion, or common threshold. Next test whether a signed, source-weighted invariant grouping of crossings in the actual four-dimensional slab can pay the paired and cyclic contributions, rather than presuming its retained graph is a tree.

[Internal verifier](verify-wilson-neutral-paired-annuli.mjs): 320 exact sign-sum checks; 121 exact Haar character inner products; 24 one-/two-annulus moment checks; 27 triangle dominance/cumulant controls from the actual Wilson character series with a stated finite test cutoff. For six faces in each \(\kappa_f=1\) annulus the computed connected triple divided by \(w^3\) is 1.00000561. The proof controls the full character tail; numerical fixtures do not replace that bound, provide external review or decide scientific priority.
