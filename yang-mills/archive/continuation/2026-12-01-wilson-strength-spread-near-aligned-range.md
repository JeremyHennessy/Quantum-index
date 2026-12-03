# Exact Wilson strength–spread split and its sharp near-aligned range

**2026-12-01. Finite-cell contact-subtracted squared-defect observable, not the pinned stress.**

The [exact heat-bath response](2026-12-01-contact-subtraction-staple-alignment.md) separates constant, linear and quadratic terms in each projection. Summing all six incident faces yields a useful distinction between the scalar entering the integrated one-link action and the additional information required to preserve the original source.

Let \(q_i\), \(1\le i\le6\), be its unit staples, \(S=\sum q_i,\ \sigma=|S|,\ n=S/\sigma\) where nonzero. Write \(\delta=6-\sigma,\ c_i=n\cdot q_i,\ d_i=1-c_i,\ V=\sum_i(c_i-\sigma/6)^2\), and \(A=5/4-2r_1+3r_2/4\), with \(r_j=I_{j+1}(\beta\sigma)/I_1(\beta\sigma)\). Then \(\sum d_i=\delta\) and \(\sum d_i^2=\delta^2/6+V\), so
\[
 \mathbb E\!\left[\sum_i(1-U\cdot q_i)^2\mid\mathrm{ext}\right]
 =6A+2(r_1-r_2)\delta+r_2\delta^2/6+r_2V.
\]
The first three terms depend only on \(\sigma\). The actual marginal interaction from integrating out the link is also a strength-only function \(2I_1(\beta\sigma)/(\beta\sigma)\); the **source** is not. Indeed with fixed \(\sigma\in[4,6)\), take either six equal longitudinal components \(\sigma/6\) and cancel the transverse components in pairs, or four staples exactly along \(n\) and one transverse opposite pair with longitudinal components \((\sigma-4)/2\). Then \(V=0\) and \(V=\delta^2/3\), respectively. These are realizable exterior link assignments on a large torus: the six length-three staple paths around the chosen link have disjoint links and meet only at their endpoints. This is a pointwise comparison, not a typicality statement. At \(\sigma=0\) the total source is \(15/2\) by Haar. For \(\sigma>0\) one can compute \(V=(\|G\mathbf1\|^2-\sigma^4/6)/\sigma^2\) from the staple Gram matrix \(G\); \(r_2V\) extends continuously at zero.

## Sharp limiting range close to full alignment

When \(\delta\downarrow0\), each \(c_i>0\). Write the transverse part as \(w_i\in\mathbb R^3\); it has \(\sum w_i=0\), and \(d_i=|w_i|^2/2\,[1+O(\delta)]\) uniformly. For centered six-vector arrays with total squared norm one, the largest possible \(\sum |w_i|^4\) is \(7/10\). To see this, write their positive Gram matrix as a convex combination of rank-one trace-one Gram matrices annihilating \(\mathbf1\). The objective is convex in the diagonals, so scalar arrays suffice. A constrained maximum of \(\sum x_i^4\) on the centered scalar sphere has entries among the roots of one cubic \(4x^3-2\lambda x-\mu\). If three distinct values occur, the outer two cannot repeat: varying two equal coordinates oppositely is tangent to both constraints and gives strictly positive restricted second variation (the cubic derivative is positive at its outer roots). They each occur once, so the zero sum of the three roots and the zero sum of all six entries force the middle value to be zero. This gives fourth sum \(1/2\). If two values occur, the zero-sum and normalization constraints determine them for each multiplicity \(k=1,\ldots,5\), giving values \(7/10,1/4,1/6,1/4,7/10\). One value is impossible. This establishes the maximum.

It follows that
\[
 0\le V/\delta^2\le 8/15+O(\delta),\qquad
 \lim_{\delta\downarrow0}\sup_{\sum q_i=(6-\delta)n}V/\delta^2=8/15.
\]
The sharp family uses collinear transverse parts proportional to \((5,-1,-1,-1,-1,-1)\), with each longitudinal part the positive square root. Equal near-aligned opposite pairs attain the zero end. Thus even arbitrarily close to full alignment, the variation at fixed strength is of the same quadratic order as the spread term itself. Finite multiplicity enumeration and a direct small-angle family check confirmed the limiting coefficient.

## Keeping exact weights in separated packets

The true-law estimate \(\delta\le\sum_i(1-U\cdot q_i)\) gives fixed \(L^p\) size \(O(\beta^{-1})\); the spread is therefore \(O(\beta^{-2})\) in fixed \(L^p\) on the [stated dyadic Wilson family](2026-11-30-partition-ratio-and-mask-saturation.md). For a physical comparison packet expanded as a plaquette sum \(\sum_p w_p(1-h_p)^2\), distribute each face four times as one quarter its weight around its incident links. With a separated opposite packet, condition each individual incidence sum on that link's exterior; the opposing packet is measurable there. This equality needs no independence across the sum of adjacent links. For each link take \(\bar w=\sum_i w_i/6\); the conditional mean is \(\bar w\) times the displayed equal-weight formula plus the exact correction
\[
 \sum_i(w_i-\bar w)\,[\,2(r_1-r_2)d_i+r_2d_i^2\,].
\]
The common \(A\) cancels only in this correction. It is not legitimate to discard either spread or unequal weights before verifying the physically scaled separated covariance. The same operation can be applied to each marked term in a fixed central curvature. This result supplies a source-preservation check, not a long-distance estimate or a substitute for the pinned stress.
