# Original-period anisotropic Wilson bridge clustering and a finite-period soft-weight bound

Base c5a7f1295c7a3b5c20ecd7459cb34d2619021894. Track A. The [open-time bridge theorem](2026-12-04-wilson-anisotropic-bridge-ambient-clustering.md) bounds ambient Wilson covariance and the vacuum transfer ratio at arbitrary temporal coupling and small \((1+\beta_t)\beta_s\). Here retain the actual periodic closing holonomies and work at the **original finite period**. In the same restricted anisotropic regime the covariance comparison holds around the circle. Its antipodal version controls the full positive near-diagonal spectral weight of a centered gauge-invariant multiplication probe, without an endpoint energy ceiling. No statement is made for isotropic refinement or for the full physically normalized stress trace.

## Exact periodic bridge specification

Use \(N=mL\) time slices, \(L\ge4\), spatial periods at least three, and the same \(m=\lceil D(1+\beta_t)\rceil\) and smallness hypotheses as the open theorem. Let \(k\) be the same normalized central single-link temporal kernel, whose \(m\)-step convolution satisfies \(\|k^{*m}-1\|_\infty\le1/4096\). Keep all original spatial action layers, one block containing times \(jm,\ldots,(j+1)m-1\). Use temporal gauge only along the first \(N-1\) temporal edges at each spatial site. The last temporal edge is the retained periodic holonomy \(\Omega_x\), which is Haar under the reference measure together with the other gauge-fixed coordinates. Indeed the transformation from the original temporal links to their first \(N-1\) link variables and the product \(\Omega_x\) is Haar preserving by translation in the last link, and the spatial Haar variables are multiplied by the recursively chosen site gauges. See [Greensite–Langfeld, arXiv:1209.5697, §2](https://arxiv.org/pdf/1209.5697#page=3) for the standard fixed-holonomy temporal gauge formulation.

At a positively oriented spatial link \(e=(x,y)\), the final bridge now connects \(U_{(L-1)m,e}\) to \(\Omega_x U_{0,e}\Omega_y^{-1}\) under the usual face convention, or the equivalent inverse convention if the closing holonomy is parameterized inversely. As in the open chain, sample the exact conditional \(m\)-step bridge by a separate uniform auxiliary seed per link and per block. Use independent Haar blocked endpoints and site holonomies, and product seed measures, as the reference. The actual density consists of:
- Kinetic \(k^{*m}\) endpoint factors, of scope two except for the closure factor, with scope at most four.
- One factor per spatial plaquette per block, with log oscillation \(\le2m\beta_s\), of scope at most twelve ordinarily (eight endpoints and four seeds) and at most sixteen at closure (also four corner holonomies). All spatial plaquette values in a given block are kept exact in this factor.

The normalized marginal is exactly the original periodic Wilson law for gauge-invariant probes in these coordinates. In particular averaging the retained \(\Omega\) inserts the physical spatial Gauss projector; omitting this integration or substituting identity is not allowed. No modified Wilson measure or approximation to the holonomy law is introduced.

## Direct influence bounds including the seam

A link endpoint joins at most two kinetic and eight spatial factors. A seed joins at most four spatial factors. A holonomy variable joins at most six kinetic factors (incident oriented links in the undirected spatial star) and twelve closure plaquette factors (four corners per plane pair, three plane pairs). The log oscillations are \(\le3/4096\) for a kinetic and \(\le2/4096\) for a face when \(m\beta_s\le1/4096\). By the [same elementary conditional total-variation calculation](2026-12-04-wilson-anisotropic-bridge-ambient-clustering.md#true-ambient-comparison-and-vacuum-spectrum), the maximal total influence of all other variables on any one is at most
\[
4(6\cdot3\cdot3+12\cdot15\cdot2)/4096<1/2 ,
\]
where the worst bound is at a holonomy. Retaining the holonomy locally is what makes this estimate volume independent. In particular treating the entire closing slice as a single variable would give the wrong budget.

Assign index \(0\) to the holonomies and assign each seed the left index of its block. Every factor changes circular block index by at most one. The comparison path series in [Rebeschini–van Handel, §2.3](https://arxiv.org/abs/1308.4117) then yields for bounded real probes on blocked slices \(j,k\)
\[
|\operatorname{Cov}_N(F_j,G_k)|
\le 2\,\operatorname{osc}(F)\operatorname{osc}(G)\,
|\operatorname{supp}F|\,2^{-\min(|j-k|,\,L-|j-k|)} .
\]
Here the support counts the active link endpoints on one slice; the diameter factor could be replaced by the sum of individual oscillations. The same comparison applies to functions on qualified block supports using the actual minimum support-set distance. This is an **ambient finite-period** covariance bound, including correlation mediated by \(\Omega\); no outside fields are conditioned away in the output.

For a spatial check, assign each link endpoint and seed the start vertex of its positively oriented edge. All variables in a factor have periodic spatial graph distance at most two. The normalized fundamental Polyakov mark \(P_x=\Re\operatorname{tr}\Omega_x/2\) has mean zero by the global center flip \(\Omega_x\mapsto-\Omega_x\) (all twisted link endpoints unchanged), and oscillation two. The same comparison yields
\[
|\mathbb E_N P_xP_y|\le8\,2^{-\lceil d_{\rm space}(x,y)/2\rceil}.
\]
This is only an upper bound in this strong spatial-coupling regime, not a string-tension limit or a weak-coupling theorem. As expected from classical strong-coupling confinement comparisons, the retained holonomy does not have to be small or replaced by identity.

## Absolute same-period near-diagonal weight

Assume \(L\) is even and \(F\) is real, bounded, gauge invariant and a spatial slice multiplication observable. Center it by its **original-period** mean. Let the strictly positive compact Wilson transfer on invariant states have eigenvalues \(\lambda_i>0\), define \(E_i=-a_t^{-1}\log(\lambda_i/\lambda_0)\), and set \(Z_N=\operatorname{Tr}T^N\) in that same normalization. The real antipodal covariance is exactly
\[
\operatorname{Cov}_N(F_0,F_{N/2})
=Z_N^{-1}\sum_{i,j}(\lambda_i\lambda_j)^{N/2}|F_{ij}|^2.
\]
The multiplication operator is self-adjoint, so the expression is nonnegative, and the trace is finite. For an ordered thermal frequency weight of width \(\delta\ge0\),
\[
\nu_N([-\delta,\delta])=
Z_N^{-1}\sum_{|E_i-E_j|\le\delta}\lambda_i^N|F_{ij}|^2
\le e^{Na_t\delta/2}\operatorname{Cov}_N(F_0,F_{N/2})
\le
2e^{Na_t\delta/2}\operatorname{osc}(F)^2|\operatorname{supp}F|\,2^{-L/2}.
\]
The first comparison is termwise because the ratio of weights is \((\lambda_i/\lambda_j)^{N/2}\). This includes all common absolute energies and the zero-frequency atom; no purity, operator-norm tail on high common energies, or statistical subtraction is used. At fixed \(Na_t>0,\ \beta_t=O(\log(1/a_t))\) and \((1+\beta_t)\beta_s\le c_s\), on compatible meshes the right side decays faster than every power of \(a_t\) for bounded physical \(\delta\) and polynomially growing \(\operatorname{osc}(F)\) and support. This illustrates why it is possible to pay common thermal energies by a full-period source-weight bound rather than by a global Gibbs purity assertion.

The bound has no positive power of \(\delta\); it cannot alone establish a finite inverse moment at fixed regulator or interchange infrared and continuum limits for unqualified probes. It applies to the indicated slice multipliers, not arbitrary signed time-spanning stress packets. Isotropic logarithmic running violates the blocked face-factor budget; no physically normalized trace, D1 or continuum mass-gap claim is made. The exact obstacle for this mechanism is replacing the full magnetic log oscillation while retaining the genuine seam influence and source normalization, not the existence of a closing holonomy itself.

Independent internal review checked the seam twist, scope and row budgets, finite-period trace and ordered-frequency comparison. [Fixture](verify-wilson-periodic-bridge-holonomy-bohr.mjs): 24173866 exact seam incidence, graph distance and spectral-weight checks. The fixture tests exact incidence/time–space distances and the termwise spectral algebra, not ensemble samples or weak-coupling physics.
