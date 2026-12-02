# The actual quadratic noise response splits into orthogonal link pairs

2026-12-02 UTC. A fixed finite-regulator identity for the pinned compact SU(2) predictor at its flat input. It makes the next depth-uniform problem explicit, and produces a coherent mixed-layer obstruction to using only the first-order curvature of each layer.

## The finite geometry has an analytic germ

Start with bare links equal to 1, introduce a tangent log variable \(Y_a\in\mathbb R^3\) for each independently sampled positive directed link at each noise level, and insert \(\exp(Y_a)\) on the left as in the [actual kernel](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L36-L78). Work at one finite depth and compatible unwrapped support. At the identity, the frame cost for the [actual complete ordered-pair score](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L99-L185) has its unique minimum at the identity: zero cost forces all frames equal, and the center is anchored. Its Hessian in logarithmic variables is a positive multiple of \(\sum_{x,y}|h_x-h_y|^2\) with \(h_0=0\), hence positive definite on the noncenter variables. The analytic implicit-function theorem gives a unique local stationary branch, and compactness plus uniqueness at the identity force nearby global minimizers into that branch. The bond predictor normalizes a quaternion mean near 1, hence is analytic there. Since cuts are strict at the flat field, these are the actual tag-independent branches on a neighborhood at fixed geometry. Iteration and the principal plaquette log are thus analytic near zero, with no assertion about a uniform neighborhood radius or third derivative.

Let \(Q_p(Y)\) be the homogeneous degree-two coefficient of the imaginary plaquette log, so \(\log U_p(tY)=t\,L_p(Y)+t^2Q_p(Y)+O_Y(t^3)\). The analytic maps commute with common global SU(2) conjugation, which acts on every input variable and output log by the adjoint SO(3) rotation. The only SO(3)-equivariant bilinear map \(\mathbb R^3\times\mathbb R^3\to\mathbb R^3\) is a multiple of the cross product: the associated invariant three-tensor has nonzero entries only when all indices differ by the coordinate half-turns, and oriented quarter-turns fix the permutation signs. In particular a repeated variable cannot contribute a pure quadratic term. Therefore there are real, geometry-dependent coefficients \(c_{p,ab}\) such that
\[
 Q_p(Y)=\sum_{a<b}c_{p,ab}\,Y_a\times Y_b .
\]
The order simply fixes the coefficient signs. This expansion is for the gauge-covariant based log; its squared norm and the variance under the central laws are independent of a constant choice of color frame.

## Exact weighted variance, including non-Gaussian noise

Now evaluate the quadratic polynomial at independent actual principal logs from the central SU(2) noises, with \(E Y_a=0\) and \(E Y_aY_a^\mathsf T=v_a I_3\). Their parameters may differ by stage. Two distinct unordered link pairs are orthogonal in \(L^2\): some index occurs only once and conditioning on the others makes its centered linear factor average to zero. For each pair, independence and isotropy give
\[
 E|Y_a\times Y_b|^2
 = E|Y_a|^2|Y_b|^2-E(Y_a\cdot Y_b)^2=6v_av_b .
\]
The exact identity is
\[
 E|Q_p(Y)|^2=6\sum_{a<b} c_{p,ab}^2v_av_b .
\]
It also gives \(E[Q_p\cdot Q_{p'}]=6\sum_{a<b}c_{p,ab}c_{p',ab}v_av_b\), using the same link index list. In particular distinct unordered *stage pairs* (including the same-stage pairs as separate groups) are orthogonal. No fourth moments of a single log enter this identity and no Gaussian approximation is imposed. It does not imply a summable bound on its coefficients.

## A mixed layer can be nonzero even when both inherited curls are zero

For a coherent test take direction-constant link variables on the complete dependency boxes, or on an entire compatible periodic volume. The exact predictions stay translation invariant on those boxes: the two endpoint patch inputs are translates of each other, so their frames agree in translated coordinates. To first order a predicted link tangent is the length \(L_i\) times its input link tangent; the frame difference is zero. Adding the noise on the left adds its own first tangent. With \(D_i=\prod_{j=m}^{i-1}L_j\), the final forward tangent in direction \(\rho\) is therefore \(X_m^\rho=\sum_iD_iY_i^\rho\).

The oriented output plaquette is the group commutator of the two direction-constant link elements. At order two its log is exactly \([X_m^\mu,X_m^\nu]\), regardless of the quadratic coefficients of the individual links. Pick two different noise layers \(i,l\). At layer \(i\) set only the \(\mu\)-direction noise to a constant \(A\); at layer \(l\) set only the \(\nu\)-direction noise to \(B\). With either layer alone the input is flat; uniqueness and conjugation covariance keep all predicted links in its common one-parameter subgroup, so the homogeneous output remains flat. Together the mixed quadratic term is exactly
\[
 D_iD_l[A,B]=2D_iD_l A\times B.
\]
This result does not require any nonzero probability of the specified exactly coherent inputs. It shows that no pathwise mixed quadratic upper can depend only on the individual layer curls (or their separated linear plaquette readings) and vanish when both curls do. The obstruction is a non-Abelian interaction of individually flat directions.

As a coefficient consistency check, let \(n_i,n_l\) be the numbers of relevant input links in the two selected directions and layers, ordering indices by layer. The signed sum of the corresponding \(c_{p,ab}\) equals \(2D_iD_l\) for the positive plaquette orientation and layer order \(i<l\). Consequently their squared coefficient sum is at least \(4D_i^2D_l^2/(n_in_l)\). This shows that the natural weighted norm is not identically zero, but supplies no lower probability at physical scales and is not an upper bound.

The next required nonlinear estimate is an upper on the actual weighted pair kernel (or the relevant paired source norm), respecting this coherent sector, followed separately by a uniform compact remainder and the nonflat bare prior. The [summable inherited linear tail](2026-12-02-flat-inherited-noise-uniform-tail.md) is not a substitute. No quadratic statement here establishes a positive normalized physical packet, an interacting trace rate, signed cover ratios, or a mass gap.

Internal independent review checked the analytic germ, noise identity, and coherent witness. The [integer variance fixture](2026-12-02-quadratic-pair-orthogonality-fixture.mjs) passed 37 Gram and variance assertions on 1,296 configurations of four independent non-Gaussian variables with isotropic covariance.
