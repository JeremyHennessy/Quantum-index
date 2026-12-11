# Variance-weighted transmission on actual strongly pinned Wilson annular networks

December 11, 2026 UTC · Track A C/D1 · base 121e3c0a5d5dcce4f5c8f0bec966db128f10d51f.

**Result.** An actual connected compact Wilson network of annuli with strongly pinned distinct boundary loops admits a source-relative covariance bound controlled by the **products of actual endpoint variances** and a weighted walk through the remaining nodes. The proof works when the sum of the bare incident annular transmission rates grows in proportion to the single-face pin strength; the earlier total-variation condition would instead require a small bare sum. With two loops joined by order \(B/w\) identical annuli and single-face pin \(B\to\infty\), the original covariance is asymptotic to a strictly positive constant times \(B^{-3}\), and to order \(B^{-1}\) for the order-one normalized thermal deficiency marks. Both are matched by the new upper bound. This is nonperturbative in the **number of overlapping transmissions** in this geometry, not the full retained four-dimensional physical stress law.

## 1. Genuine Wilson network and exact conditional precision

Use the [actual compact annular network](2026-12-11-wilson-annular-network-relative-decay.md): nodes are distinct boundary loops carrying the normalized SU(2) fundamental character \(x_v\in[-2,2]\). Distinct annular interiors are integrated exactly, including all representation labels. For each actual edge e, write \(D_e(x,y)=\sum_{n\ge0}W_e(n)\chi_n(x)\chi_n(y)\), \(w_e=W_e(1)>0\). Assume each original annulus is in the long range of that result, \(L_e=\sum_{f\in e}\kappa_f^{-1}\ge L_*\) and \(\epsilon_e=e^{-c L_e}\). Its original character sum gives, uniformly to the endpoints,
\[
 |D_e-1|\le Cw_e,\qquad
 |\partial_x\log D_e|+|\partial_y\log D_e|\le Cw_e,\qquad
 \partial_x\partial_y\log D_e=w_e+O(w_e\epsilon_e).
\]
No replacement of \(D_e\) by \(e^{w_exy}\) is made in the network. Parallel annuli add their exact logarithms. At every node attach a genuine disk of one face (or a disk subdivision inducing the same unary law), of strength \(B_v\ge1\), no new joint interaction. Its original Haar law is tilted by \(e^{B_v x_v/2}\); Haar trace density is \((2\pi)^{-1}\sqrt{4-x_v^2}\). The combined law is exactly its product times \(\prod_eD_e\), divided by the original positive partition. Thus the type of retained field and its normalizer are specified, not inferred from an electric probability.

Write \(W_v=\sum_{e\ni v}w_e\), choose \(M_{vu}=C\sum_{e:v\leftrightarrow u}w_e\) for \(u\ne v\), \(M_{vv}=0\), and take the absolute C large enough to majorize the mixed derivative above. Suppose \(C W_v\le B_v/4\). Conditional on **all** other loops the exponent of the density of \(t_v=2-x_v\), apart from the fixed \(\sqrt{t_v(4-t_v)}\) Haar factor, has derivative in \([-3 B_v/4,-B_v/4]\). The same slope bound holds after conditioning on **any subset** of other loops and integrating the rest: the log-derivative from incident actions is a mean of their actual bounded derivatives. The general version also permits an additional fixed unary potential if its slope is included in this same budget; no flat exterior law is required.

Subtract its constant value at \(t=0\). Its normalized integral on \([0,4]\) is comparable to \(B_v^{-3/2}\), from the two exponential bounds, integrating \(0\le t\le B_v^{-1}\) for the lower bound and \(\sqrt{t(4-t)}\le2\sqrt{t}\) for the upper (probability Haar constants cancel). Consequently the conditional second moment about 2 is at most \(C_0/B_v^2=V_v\), with \(C_0\) absolute. The full actual marginal variance \(s_v^2=\operatorname{Var}(x_v)\) is also at least \(c_0/B_v^2\): two disjoint \(t\)-intervals, for example \([1/(8B_v),1/(4B_v)]\) and \([1/(2B_v),3/(4B_v)]\), each have probability bounded below using the same exponent and normalizer bounds; apply the independent-copy identity. This in fact holds after any subset conditioning as well. In particular \(V_v\le C_* s_v^2\) for the original ambient marginal. None of these steps discards the rare endpoint fields.

## 2. Use conditional variance, not total variation, to propagate a signed mark

For any Lipschitz real f and fixed changes only in neighbor \(x_u\), differentiate the normalized one-site conditional mean at v. It is exactly
\[
 \partial_{x_u} E_v f
      =\operatorname{Cov}_v\!\left(f(x_v),\sum_{e:v\leftrightarrow u}
                                  \partial_{x_u}\log D_e(x_v,x_u)\right).
\]
Derivatives may be taken inside at this finite regulator, with bounded C¹ factors. Both terms in this signed covariance are tested under the **same original conditional law**. The independent-copy difference identity yields
\[
 |\partial_{x_u} E_v f|
 \le \operatorname{Lip}(f)\,M_{vu}\operatorname{Var}_v(x_v)
 \le \operatorname{Lip}(f)\,V_v M_{vu}.
\]
In one dimension the \(W_1\) optimal transport cost for \(|x-x'|\) is the dual supremum over 1-Lipschitz functions; use its quantile coupling for measurable choices. The previous inequality thus bounds conditional transport cost by \(C_{vu}|x_u-x_u'|\) where \(C_{vu}=V_v M_{vu}\), not the older \(M_{vu}\) total-variation cost. This use of the site metric is the classical [Dobrushin comparison principle, Cor. 2.6 of Rebeschini–van Handel](https://web.math.princeton.edu/~rvan/dobrushin130819.pdf#page=9); the conditional Wilson variance and its propagation budget are derived here.

Suppose \(r=\max_v\sum_{u\ne v} C_{vu}<1\). Fix \(x_b=y,y'\) and in both actual conditional laws update the same random site \(v\ne b\) using the one-site quantile coupling. Start with the two corresponding conditional Gibbs marginals (so each remains invariant under its own heat-bath updates). At each update compare different neighbors by a coordinate telescoping, and use the bound just proved. If \(d_v\) denotes the expected absolute difference and \(n\) the number of free sites, the recursion is
\[
 d_{\rm next}\le(1-1/n)d+(1/n)C_{\setminus b}d+
                         (1/n)C_{\cdot b}|y-y'|.
\]
Iterating is legitimate on the finite graph and makes the initial discrepancy disappear; taking the geometric sum gives
\[
 {\rm Lip}\big(E[F(x_a)\mid x_b=\cdot]\big)
 \le {\rm Lip}(F)
 \,\big[(I-C_{\setminus b})^{-1}C_{\cdot b}\big]_a .
\]
No independent approximation of the retained bulk is taken. Use the one-dimensional signed covariance identity a second time with the full ambient marginal at b. For \(a\ne b\),
\[
 |\operatorname{Cov}_\nu(F(x_a),G(x_b))|
 \le {\rm Lip}(F){\rm Lip}(G)\,s_b^2\,
              \big[(I-C_{\setminus b})^{-1}C_{\cdot b}\big]_a .
\tag{1}
\]
The path sum stops at the first visit to b. Factoring out the first \(V_a\) and using \(V_a\le C_*s_a^2\) proves the stated relative two-end bound: its resolvable connection weight is the sum of products of edge \(M\)'s times the \(V\)'s at **interior walk visits**. If disconnected this is zero. The cruder form of (1) is \({\rm Lip}(F){\rm Lip}(G)s_b^2\, r^{d(a,b)}/(1-r)\). In particular if all \(B_v\) are large, the admissible \(W_v\) can grow linearly with \(B_v\) (small constant): \(r=O(1/\min B_v)\). The old condition on the *unweighted* total influence may fail by an arbitrarily large factor. For nonlocal signed source marks this argument applies only when the actual conditional source means are Lipschitz in their indicated nodes and their remaining conditional covariance is known to vanish (for example two distinct disjoint disk interiors). No tail bound on that missing term is inferred.

## 3. Exact high-multiplicity interacting check and sharp order

Take two nodes each pinned by a single-face strength B. Join by J identical disjoint, long annuli, with \(w\to0,\epsilon\to0\) and \(W=Jw\) satisfying \(W/B\to\gamma>0\) a sufficiently small fixed number (the same pin-slope condition). This is an actual compact Wilson family with a diverging bare incident sum, not a perturbation in J. Write \(\xi=B(2-x),\eta=B(2-y)\). Divide the annular factor by its two corner-axis factors: the exact law becomes the product of two unary laws with weights \(e^{Bx/2}D(x,2)^J\) (and its counterpart) times \(e^{\Delta}\), normalized. The rectangular integral of the actual mixed derivative yields
\[
 \Delta=\log \frac{D(x,y)^J D(2,2)^J}{D(x,2)^J D(2,y)^J}
 =\frac{W}{B^2}\xi\eta\,[1+O(\epsilon)].
\]
In the unary law, \(\xi\) converges with all fixed moments to gamma shape \(3/2\), rate \(\tau=1/2+2\gamma\). Indeed Haar contributes \(\sqrt{\xi(4-\xi/B)}\). The exact uniform first-derivative expansion \(\partial_x\log D(x,2)=2w+O(w\epsilon)\) gives the rate, and the slope bounds above dominate its tails exponentially. Likewise for \(\eta\). For sufficiently small \(\gamma\), \(e^{|\Delta|}\le e^{c(\xi+\eta)}\) with \(c<1/8\): use \(0\le\xi,\eta\le4B\), hence \(\xi\eta/B\le2(\xi+\eta)\). It follows from the uniform moments with this mild extra exponential weight and \(|e^{\Delta}-1-\Delta|\le \tfrac12\Delta^2e^{|\Delta|}\) that source expectations, product and normalizer can be expanded with remainder \(O((W/B^2)^2)\) in any fixed polynomial moments. A direct expansion of the **normalized connected** expectation of \(\xi,\eta\) gives
\[
 \operatorname{Cov}(\xi,\eta)
 = \frac{W}{B^2}\operatorname{Var}_{\rm unary}(\xi)
                         \operatorname{Var}_{\rm unary}(\eta)
   + O((W/B^2)\epsilon+(W/B^2)^2).
\]
The coefficient is the centered mixed moment under the true normalized unary product; it is not a difference of two unnormalized intensities. Hence
\[
 \operatorname{Cov}(x,y)\sim \frac{W}{B^4}
                              \left(\frac{3}{2\tau^2}\right)^2 .
\]
Actual ambient variances have the same scaled limits as the unary ones, since the above tilt goes to one in all needed moments. The new \(s_a^2s_b^2 W\) cost is attained to leading order; for the genuinely nontrivial normalized thermal variables \(B(2-x), B(2-y)\), the actual covariance is order \(B^{-1}\), not an artifact of collapsing the raw variables. If the genuine unary pin is removed, the [previous Haar-loop example](2026-12-11-wilson-annular-network-relative-decay.md#4-accumulation-control-and-limit-of-the-result) still has order-one transmission even when each individual w tends to zero. Do not infer conditional variance from individual annulus rarity.

## 4. Physical interpretation and next decisive dependency

The advance is a nonperturbative relative bound for the full retained loop network in the declared geometry, with its actual normalized conditional law and both endpoint variances. It neither assumes independence of its final loop marginals nor substitutes small total variation for a relative source bound. But a single-face strengthening on one compact trace coordinate does not establish conditional precision for **unrestricted exterior harmonic or broad neutral directions** in a four-dimensional Wilson slab. The best check here on normalized deficiency gives only \(B^{-1}\) for the many-route example; by itself it does not pay the physical low-energy moment at logarithmic coupling. No conclusion follows for the complete physically normalized stress, positive-frequency shell, or mass gap. Maxwell/log-soft, coherent curvature, hidden states, rare relative amplification and signed magnetic transmission remain required controls. Next test for a genuine multidimensional conditional precision estimate in the original slab; do not simply increase the number of pinned loop cases or infer a bound from microscopic pinning when a collective coordinate can stay mobile.

[Verification fixture](verify-wilson-annular-variance-weighted.mjs) evaluates actual Bessel kernels and exact corner ratios with scaled Haar quadrature, checks signed two-site bounds and compares the high-multiplicity asymptotic. It is not a substitute for the uniform analytic proof; no external referee.
