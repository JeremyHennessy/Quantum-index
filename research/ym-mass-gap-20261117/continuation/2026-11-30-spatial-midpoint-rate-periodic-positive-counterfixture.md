# Periodic positivity and hypercubic symmetry do not give a faster power

**2026-11-30. Local finite-component Gaussian comparator on the same torus shape. Not a Wilson surrogate.**

The [fixed spatial difference](2026-11-30-spatial-trace-difference-removes-plateau.md) improves the actual ordered trace midpoint from O(P^-2) to o(P^-2), preserving the positive trace mass threshold. Could ordinary reflection positivity in *every* coordinate, common period, local lattice action, and hypercubic symmetry upgrade this to a definite power gain when the fixed-separation continuum limit is already controlled? This fixture isolates why not.

For period P and m>0 let \(f_{m,P}(t)\) be the stationary one-circle covariance
\[
 f_{m,P}(t)=\frac{e^{-mt}+e^{-m(P-t)}}{1+e^{-mP}},\quad 0\le t\le P,
\]
periodically continued. It has \(f(0)=1\). It is positive definite by its strictly positive Fourier coefficients, proportional to \((m^2+(2\pi n/P)^2)^{-1}\). It is reflection positive: the reflected kernel for 0≤s,t≤P/2, evaluated at s+t, is the sum of two positive rank-one kernels. This is the elementary periodic Gaussian covariance of [Klein–Landau](https://msp.org/pjm/1981/94-2/pjm-v94-n2-p12-s.pdf).

On the four-torus, let one independent Gaussian component per coordinate have covariance
\[
 G_i(x)= f_{\alpha/P,P}(x_i)\prod_{j\ne i} f_{m,P}(x_j),
 \qquad i=0,1,2,3,
\]
where \(m,\alpha>0\) are fixed. Each product is positive definite, and is reflection positive for **each** coordinate: in the reflected direction use the two rank-one kernels, and in the transverse directions use positive definiteness of their stationary product. Gaussian reflection positivity for polynomial or Weyl observables follows from the reflected covariance criterion. The sum field with covariance \(\epsilon_P\sum_i G_i\), where \(\epsilon_P\downarrow0\), is hypercubic symmetric including coordinate permutations. Reflections fix the Gaussian measure with the appropriate relabeling. The covariance itself is reflection positive under every coordinate reflection.

These are local finite-range lattice components if desired. Sample each coordinate at grid step a dividing P. The inverse of each one-circle sampled covariance is a positive constant times \(2\cosh(ma)I-S-S^*\), where S is one-site translation; replace m by \(\alpha/P\) in the slow coordinate. This follows by applying the difference operator to the two exponentials and checking the nonzero delta at the origin. The inverse of a product covariance on the product grid is the tensor product of the four inverses, with stencil at most one lattice step in each coordinate. Four independent such components permute under lattice rotations; their underlying Gaussian action is local, even though their scalar sum need not have a single-component local inverse. No property of an SU(2) Wilson action is claimed for this auxiliary field.

## Same spatial difference and same time curvature

Take a fixed positive smooth product smear, with its time factor compact and even about the packet center, and apply a fixed nonzero spatial difference along coordinate 1. For the component with slow coordinate 0, the spatial factor of the reflected correlation is a positive constant \(A_P\) tending to \(A>0\). It is the variance of the fixed spatial packet difference for the product of the fast spatial covariances. Strict positivity in the limit follows from the positive Fourier density of the product \(\prod_{j=1}^3e^{-m|x_j|}\) and the nonzero spatial difference test. For unit-integral time smear h, after convolution by the two disjoint temporal packets, the midpoint factor is
\[
 \frac{1}{\cosh(\alpha/2)}
 \left(\int h(v)e^{\alpha v/P}\,dv\right)^2 .
\]
The fixed curvature at step Δ multiplies it by \(2(\cosh(\alpha\Delta/P)-1)\). The other three terms have fast temporal decay at the midpoint, are nonnegative for this product smear, and their spatial factors remain bounded. Hence the added contribution obeys
\[
 H_{\mathrm{add}}(P/2)\ \sim\
 \frac{A\,\alpha^2\Delta^2}{\cosh(\alpha/2)}
 \frac{\epsilon_P}{P^2}.
\]
This calculation is for the same fixed deltas and the same separation-counting convention up to constant packet collar offsets. It holds on even circle grids or after nearest-midpoint rounding as a convergent mesh representative. At every fixed separated continuum coordinate the auxiliary Gaussian contribution, including to any fixed smeared moment, tends to zero as P→∞; after mesh refinement its covariance is bounded by \(4\epsilon_P\). An independent auxiliary field may therefore be added to a family with a gapped continuum packet and nonzero baseline without changing that continuum packet, any continuum Ward identities it obeys, or the positive fixed baseline limit. Its positive midpoint curvature adds, not cancels.

Choose \(\epsilon_P=1/\log(2+P)\). This is little-o of P^-2 for the curvature, compatible with the actual qualitative improvement, but decays more slowly than \(P^{-2-\delta}\) for every fixed δ>0, even though the added sector vanishes entirely in the ordered continuum limit. Absolute rotations, locality of some action, all-coordinate periodic positivity, and fixed-separation continuum laws cannot establish a stronger power by themselves. The example does **not** show that any such mode actually occurs in the Wilson theory. The actual required input is about Wilson-specific dependence of the separated law on the period, or genuine suppression of its inverse-period Bohr weight. In particular a continuum stress Ward identity, without a comparison estimate for the same period-sized Wilson measurement, does not control this rate.
