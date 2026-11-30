# Exactly which fallback tags can transmit a retained Wilson observation

**2026-11-30. Actual pinned one-step block law at a fixed finer field. Exact cluster separation and conditional comparison; integrating the finer field leaves a separate signed response.**

The [local posterior estimate](2026-11-30-pinned-local-complex-score-window.md) treats the observed coarse likelihood as a mixture over tags and fine fields. The tags are not arbitrary latent variables. Under the actual pinned block law, once the input field is fixed, all shared frame-tag interactions are confined to components of the fallback sites. This reduces the within-input response without replacing the interacting input law by a product law.

## The local conditional model and exact component separation

Fix the complete input \(U\) at level \(m+1\), and write \(t_x\) for the frame tag at coarse site x. For an output bond \(e=(x,y)\), sum out its one bond-predictor tag in the actual [Block.lean likelihood and Haar noise](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L36-L72). The result is the positive one-edge factor
\[
 K_e(v_e;t_x,t_y,U)=\sum_r p_e(r\mid t_x,t_y,U)\,
                 q_c(v_e\mid Q_e(t_x,t_y,r,U)),
 \qquad c=\beta_{m+1}\,\mathrm{penalty}.
\]
The predictor mass is normalized for the actual admissible kernel, so each \(K_e\) is positive and integrates to one in \(v_e\). The conditional joint mass for site tags and output thus factors as \(\prod_x p_x(t_x\mid U)\prod_e K_e(v_e;t_x,t_y,U)\) on the true local support of the site masses. This keeps a single frame tag shared across all incident edges. It is not the product of unconditional bond marginals when there is a shared active tag.

At a site satisfying the open \(\mathrm{usesMin}\) branch, [Patch.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L107-L180) makes the selected frame independent of the sampled site tag. Its tag therefore integrates away in every incident edge, also when the **bond predictor** itself uses the fallback formula. Call sites failing \(\mathrm{usesMin}\) active and use the induced nearest-neighbor graph on those sites. After deleting the inert tags:

* A bond with two inactive endpoints is an output singleton factor.
* For each active connected component C, all remaining factors touching C use no active tag outside C, and no bond can touch two different components. The factor \(Z_C(v)\) is obtained by summing those component site tags with their masses and the incident edge factors. It depends only on the outputs on edges incident to C and integrates to one jointly on those edges.

Consequently the conditional density of all output given U is the product of these component factors and singleton factors. Given U and even *all* V, site tags in distinct active components are conditionally independent. This holds before taking any limits, with overlapping input patches permitted because the complete input was fixed. It does not say the active graph is the later coarse output's forced-flag graph, or imply that its components are typically small under the actual interacting law.

## A quantitative conditional comparison for tags

For fundamental SU(2), up to a common constant \(q_c(v\mid Q)\) is \(\exp(c\,v\cdot Q)\). Therefore each positive \(K_e\) has a ratio between its largest and smallest values for unit v and all allowed tags at most \(e^{2c}\). Holding U and V fixed, the conditional tag law at x changes, under modification of a single neighbor tag, by reweighting by a ratio with log oscillation at most \(4c\). Its total variation change is at most \(\tanh c\). To see the constant, if a likelihood ratio lies in \([a,b]\) before normalizing, its maximal change in total variation occurs at a two-endpoint distribution and is \((\sqrt b-\sqrt a)/(\sqrt b+\sqrt a)\); optimize \(E|r/E r-1|/2\) over the mean using convexity in r. Here \(b/a\le e^{4c}\).

Thus the conditional tag comparison has influence matrix supported **only on edges of the active graph**, entries at most \(\tanh c\) (sum the log oscillations if a tiny torus has parallel edges). This supplies a uniform row-sum contraction on ordinary four-dimensional tori if \(8\tanh c<1\). That is a sufficient condition, not a verified condition for the pinned parameter. For arbitrary c, disjoint-component independence above is exact and needs no Dobrushin contraction. No unrestricted long path estimate is invoked at the pinned coupling.

## What crosses between components after restoring the input law?

Use real ambient quaternion derivatives of the positive likelihood for disjoint output edges e,f. If \(f_e(U,V)=\partial_e\log K(V\mid U)\), the exact log-Hessian of the observed output is
\[
 \partial_f\partial_e\log w(V)
  =E[\partial_f f_e(U,V)\mid V]
       +\operatorname{Cov}(f_e(U,V), f_f(U,V)\mid V).
\]
This is differentiation of the normalized input posterior; local noise gives bounded log derivatives at fixed scale and justifies differentiation despite the unsmoothed tag branch tests in U. For each U in which e,f are in distinct conditional output factors the integrand of the first term is exactly zero. The second term need not be zero even if that separation holds for **every** U. In particular the actual trace mark depends on U (or the earlier history) rather than on the final auxiliary tags alone. Controlling the interaction between their posterior laws is still necessary; one cannot use independence conditional on U to discard this term in the actual marked response.

A small exact binary replay with a five-site line, inert site 2 and active pairs \(\{0,1\},\{3,4\}\) used edge noise weights 3 and 1. All 16 output assignments agreed with the product of the two incident-edge component marginals (integer common normalizer 4096). That replay checks the conditioning algebra, not the Wilson component-size law. No rate for the actual fine posterior, trace sector or full mass gap is proved.
