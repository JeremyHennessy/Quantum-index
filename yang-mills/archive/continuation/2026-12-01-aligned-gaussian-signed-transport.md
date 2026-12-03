# The aligned two-link Gaussian reference retains polynomial marked transport

**2026-12-01. Fixed finite open box weak-coupling limit and a separate continuum Gaussian benchmark. Not an interacting continuum result.**

[Local gauge alignment](2026-11-30-local-gauge-replica-four-link-suppression.md) pays the four-link ordering terms in a fixed microscopic patch but leaves two-link terms of order one. The leading reference preserves a signed long-distance channel even after the same kinds of spatial and temporal differences. Thus suppressing the four-link labels does not, by itself, uncover a massive model.

## Fixed box Wilson limit, before any spatial scaling

On a fixed open rectangular four-dimensional box with no imposed exterior field, gauge each configuration by the geometric rooted tree. Let \(d\) be the real signed plaquette-link incidence matrix acting on nontree edge coordinates, inserting zero on tree edges. The tree-gauged identity is the unique minimizer of \(S=\sum_p(1-\operatorname{Re}U_p)\): each fundamental tree loop admits a plaquette filling, so a flat configuration has every remaining link equal to identity. Similarly \(d\) is injective, because a real closed cochain on the box is exact and vanishing on the spanning tree forces its potential to be constant.

Use unit-quaternion Lie algebra coordinates \(U_e=\exp(A_e/\sqrt\beta)\) for nontree links. Taylor expansion on fixed compact sets gives
\[
 \beta S=\tfrac12\sum_p|(dA)_p|^2+O_{\rm box}(\beta^{-1/2}\|A\|^3)
\]
locally, and Haar Jacobians tend to constants in these rescaled coordinates. The Hessian is positive definite by injectivity. Outside a sufficiently small unscaled coordinate neighborhood, compactness and uniqueness supply a positive action gap; inside, the action is bounded below by a positive multiple of the squared coordinate norm. Standard dominated Laplace integration then gives convergence of fixed polynomial moments of these tangent coordinates (a bounded choice of unscaled chart extension suffices outside), with covariance \((d^*d)^{-1}\) for each of three independent colors. In particular \(\beta(1-h_p)\to |(dA)_p|^2/2\) in joint fixed-box moments. The constants can depend on the box, and there is no periodic torus flat-holonomy claim. For an earlier use of lattice gauge fixing and Gaussian quadratic forms in a different setting, see [Chatterjee, The leading term of the Yang–Mills free energy](https://arxiv.org/abs/1602.01222).

For two copies on this fixed box put \(M=(A+A')/2,\ D=(A-A')/2\). They are independent, each with half the one-copy covariance. When ordering the unordered pairs of tangent link variables, fix a representative difference \(D_e\) and insert \(s_eD_e\). The joint Gaussian weight is proportional to
\[
 \exp[-\|dM\|^2-\|d(sD)\|^2],
\]
and only degree-two sign interactions remain. In a plaquette they are \(-2\epsilon_e\epsilon_f(D_e\cdot D_f)s_es_f\) for distinct edges, with signed incidence \(\epsilon\). Their sums can be frustrated. The normalized signed energy difference is exactly \(2(dM)_p\cdot(dD)_p\) on the ordered copies, with the overall sign reversed if using \(h_p-h_p'\) rather than the energy. Put \(K=d(d^*d)^{-1}d^*\) for the one-color curvature covariance. Wick's identity and independence give energy covariance \((3/2)K_{pq}^2\), equivalently half the expectation of the product of signed differences. The signed observable therefore carries the ordinary Gaussian curvature channel rather than cancelling it simply because higher labels are absent.

## What that quadratic channel can do at physical separation

Separately, take the translation-invariant continuum free curvature reference with three colors, obtained by differentiating the scalar inverse Laplacian in a diagonal vector-potential gauge. In four dimensions its scalar Green function away from coincidence is \(G(x)=1/(4\pi^2|x|^2)\) (normalize by unit sphere flux). For one color the \(12\)-curvature covariance at \(x=(0,0,b,t)\) is
\[
 K_{12,12}(x)=-(\partial_1^2+\partial_2^2)G(x)
             =\frac{1}{\pi^2(t^2+b^2)^2}.
\]
Use Wick subtraction at coincident points and consider only separated-point covariances; no extension of the displayed distribution across the coincident point is needed here. The color-summed energy \(\tfrac12\sum_{c=1}^3 :F_{12,c}^2:\) then has separated covariance \(C_b(t)=c_0(t^2+b^2)^{-4}\), \(c_0=3/(2\pi^4)\). Its fixed spatial difference by \(b e_3\), \(b\ne0\), at both ends has covariance \(2(C_0-C_b)=8c_0b^2t^{-10}+O(t^{-12})\). Applying a fixed centered time difference of step \(\Delta>0\) to this covariance gives
\[
 H(t)=880c_0 b^2\Delta^2 t^{-12}+O(t^{-14}).
\]
The leading constant is positive. Calibration at a fixed sufficiently large positive separated lag therefore leaves a polynomial tail rather than an exponential one. This is a free reference calculation, not a convergence assertion from the Wilson fixed-box limit to this continuum reference. Nor is this free component identified with the actual renormalized Wilson stress trace, which can have different cancellations.

This identifies a missing input more specifically: an interacting estimate must change or bound the signed two-link curvature channel at physical scales. A microscopic comparison with a quadratic reference and deletion of rare four-bit labels alone cannot do that. The computation does not show that this polynomial channel survives in the interacting Wilson continuum theory. Finite-box checks: modulo 1009, the incidence matrices on boxes of one, two and three steps per side had full nontree column rank \(17,136,513\) respectively (24, 216 and 864 faces). No new rate for the actual Wilson theory.
