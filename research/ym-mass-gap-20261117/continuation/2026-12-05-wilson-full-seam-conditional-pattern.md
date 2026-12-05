# Exact suppression of finely pinned side patterns on the fully active Wilson law

December 5, 2026 UTC · Track A C/D1 · base f6fec86c19978dbe85a7e519113678baa4c01f35. The [multiple-pulse result](2026-12-05-wilson-multiple-adjacent-seam-contraction.md) gave strict contraction for finitely many disjoint active crossing pairs and identified rigid patterns that beat moment-only composition. This batch proves a stronger, **actual fully active Wilson** restriction on precise matches to an exterior pattern. A continuous non-Wilson control shows why this still does not establish a size-uniform neutral transfer estimate. The next mechanism must distinguish coarse, collective side degrees of freedom.

## Uniform conditional density of the actual thermal scalar

Use a nonaliasing four-dimensional compact SU(2) Wilson page, \(\beta\ge1\), with its original period and all couplings active (the proof also admits local nonnegative couplings at most \(\beta\)). Select a spatial link that appears exactly once in the marked one-step temporal plaquette. Conditional on all other links, the selected variable is a quaternion with density proportional to \(e^{b\operatorname{Re}(UV)}\) for some unit V and \(0\le b\le6\beta\): each incident plaquette is linear in that quaternion, and at most six staples enter. Inversion and multiplication by known unitary factors changes from the selected variable to the marked plaquette by Haar isometries. Thus the marked plaquette has spherical tilt \(e^{b\langle A,W\rangle}\) on quaternion \(S^3\), with arbitrary center \(A=(a,A_{\mathrm{im}})\), \(|A_{\mathrm{im}}|=q=\sqrt{1-a^2}\). This is the ordinary [von Mises–Fisher family](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/limiting-behaviour-of-the-von-misesfisher-distribution/25BA567C53FE52559B94937CD327D6C2); its Gaussian limit is not used here.

Write \(s=\operatorname{Re}W\), \(r=\sqrt{1-s^2}\), \(x=\beta(1-s)\). Haar slicing gives density \((2/\pi)r\) in s, and the conditional angular integral is \(\sinh(bqr)/(bqr)\), because the uniform \(S^2\) axis has uniform projection on \([-1,1]\). The normalizer is at least \(c e^b(1+b)^{-3/2}\) by the angular cap of radius \((1+b)^{-1/2}\). Using \(\sinh u/u\le C e^u/(1+u)\), we obtain a density bound in x:
\[
 f(x)\le C\frac{(1+b)^{3/2}r}{\beta(1+bqr)}
                  e^{-b(1-as-qr)} .
\]
For \(0\le b\le1\) it is bounded directly. For \(b\ge1\) and \(q\ge r/2\) drop the exponential and use
\[
 f(x)\le C(b/\beta)\frac{\sqrt b\,r}{1+b r^2}\le C'.
\]
If \(q<r/2\), use \(1-as-qr=((a-s)^2+(q-r)^2)/2\ge r^2/8\), giving \(f(x)\le C(b/\beta)\sqrt b\,r\,e^{-br^2/8}\le C'\). This includes near-central, near-antipodal and transverse exterior centers. The conclusion is an absolute **global bounded density on the thermal x scale**, including at x growing with \(\beta\), not only bounded-radius weak limits. No typical staple alignment, temperature expansion or rare-exterior exclusion is used.

## Conditional pattern bound with every seam term present

Select k distinct spatial links of one time slice and use their forward temporal plaquettes; the time period is nonaliasing, so each mark involves only its own selected spatial link from that slice. Let \(\mathcal H\) be the sigma-field of the remaining links (or a subfield of it), allowing in particular the entire opposite-side history not using these links. For each selected i specify an \(\mathcal H\)-measurable interval \(I_i\) of width at most h in these thermal coordinates. Let \(B_i=1_{\{x_i\in I_i\}}\), \(p=\min(1,C'h)\). The graph linking selected links sharing any active plaquette has maximum degree at most 18 (six plaquettes, three other links per face). Color it with D≤19 colors. Given the complement of one color, its full active-link law is a product; that comes from the exact Wilson density and does not delete shared-staple interactions between colors. For one color with k_j links its conditional moment of \(\exp(v\sum B_i)\) is at most \((1-p+p e^v)^{k_j}\) for \(v\ge0\), uniformly in the entire complement. Tower and conditional Hölder with D factors give
\[
 \mathbb E[e^{u\sum B_i}\mid\mathcal H]
 \le (1-p+p e^{Du})^{k/D},\qquad u\ge0 .
\]
Hence for \(p<\alpha\le1\),
\[
 \mathbb P\{\textstyle\sum_i B_i\ge\alpha k\mid\mathcal H\}
 \le \exp[-(k/D)\,D_{\rm KL}(\alpha\|p)].
\]
Here \(D_{\rm KL}\) is binary relative entropy, with continuous endpoint convention. When the selected links share no plaquette one can take D=1 and use the stronger product bound for the event that all marks match. This controls narrow alignments even if the opposite side dictates their locations and even with the entire magnetic seam active. It does not estimate the correlation of broad coherent sectors, nor make the retained exterior independent. The time-slice restriction and exterior measurability are essential; intervals defined using any selected links are outside the claim.

## The continuous falsification control

Keep the compact two-pulse scalar kernel \(K_\beta\) at fixed \(\beta\ge1\). In the earlier imposed complementary-pattern control, replace the point masses by two probability densities \(g_0,g_1\) bounded and supported on disjoint intervals in \([0,1]\); choose them smooth if desired. Conditional on one of the two equally likely complementary words of even length k, draw coordinates independently from the specified densities. These are non-Wilson side laws. They retain all previous exponential ceilings since each coordinate lies in \([0,1]\), and conditional one-coordinate densities are uniformly bounded. Under the full product tilt the same holds, even given the other side and all other coordinates: the conditional density is a mixture of the two one-coordinate densities reweighted by \(K_\beta(x,y)\), whose positive minimum and upper bound on the fixed compact set preserve a common ceiling. Iterated conditioning therefore gives simultaneous small-box ceilings there too.

Put \(B_{ij}=\iint K_\beta(x,y) g_i(x)g_j(y)\,dx\,dy\). It is a Gram matrix of averaged compact features. The two feature vectors cannot be proportional since their constant entries agree and their fundamental-character averages differ on the ordered disjoint supports. Thus \(r=B_{01}/\sqrt{B_{00}B_{11}}\in(0,1)\). The labels remain recoverable from the disjoint supports and their tilted two-state correlation is exactly \((1-r^k)/(1+r^k)\), tending to one. The independent density noise did not destroy the coarse common bit. This is not a candidate actual Wilson law or a counterexample to the mass gap. It rules out a uniform growing-interface gap using the joint moment bounds and conditional density ceilings alone. The constructive next target is an internally interacting Wilson estimate for a coarse neutral response, with the source and exterior retained, rather than another refinement of narrow box bounds.

Separate internal review checked the Haar slicing, every staple orientation, conditional coloring and continuous countercontrol. [Numerical diagnostics](verify-wilson-full-seam-conditional-pattern.mjs): 90,720 scalar fiber cases (77,760 with \(b\ge1\)), and 1,085 Chernoff checks including perfectly shared color layers. Checks corroborate the proof; they are not validation of stress-trace decay or peer review. The physical inverse moment remains open.
