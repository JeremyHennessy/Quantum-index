# Planar Wilson tube: the iterated weak-coupling gap falls as inverse width

**2026-12-01. Exact fixed-cross-section asymptotic of the actual Wilson transfer. The order of limits is essential.**

The [unit plaquette transfer](2026-12-01-exact-wilson-plaquette-tube-transfer.md) contracts uniformly in the coupling. This calculation takes the weak-coupling limit for each fixed simply connected planar \(w\times w\) plaquette cross section and then examines the resulting width dependence. The tube has four-dimensional ambient embedding if desired but only the faces of this planar section times time are in its action.

## Coordinates and a fixed-width operator limit

The planar spatial section has a common tree of all vertical edges and the bottom horizontal row. Tree gauge leaves horizontal links \(H_{i,j}\) with \(j\ge1\), the links at \(j=0\) being identity. Its plaquette coordinates are the independent group variables \(W_{i,j}=H_{i,j}H_{i,j+1}^{-1}\). This triangular change of variables preserves product Haar and leaves global conjugation at the root. The spatial weight is exactly \(\exp[-\beta\sum_p(1-\operatorname{Re}W_p)]\).

Let \(E,V,m\) denote the section edge, vertex and face counts, \(m=E-V+1\). The gauge-compressed ordinary temporal kernel before this change of variables is, up to constants, the spatial half-weight on each side times
\[
 \int\prod_{e=(x,y)}
    \exp[-\beta(1-\operatorname{Re}\{U_e(g_x V_e g_y^{-1})^{-1}\})]\prod_x dg_x .
\]
Here the argument \(V_e\) is the second section's link, not the vertex count. Integrating the tree factors alone bounds this integral uniformly by \(C_{\rm section}\beta^{-3(V-1)/2}\), because the tree arguments are just the \(g_xg_y^{-1}\) and can serve as independent Haar coordinates conditional on the root. The remaining factors are bounded by one.

Use logarithms of the \(m\) independent \(W_p\)'s scaled by \(\sqrt\beta\), obtaining vectors \(F_p\in\mathbb R^3\) inside balls of radius \(\pi\sqrt\beta\). The two half-weights uniformly dominate the rescaled kernel by Gaussian tails in the two arrays \(F,F'\), after multiplying by \(\beta^{3E/2}\) before the unitary change of variables (the Haar factors provide \(\beta^{-3m/2}\) in the transformed kernel). Other scalar constants are irrelevant to eigenvalue ratios. This follows from \(1-\cos r\ge2r^2/\pi^2\) for \(r\le\pi\), and the log-coordinate Haar Jacobians are bounded. Extend by zero outside the growing product of balls.

For fixed \(F,F'\), the tree terms localize all vertex gauges near one common root rotation \(g\). In a chart put \(g_x=\exp(v_x/\sqrt\beta)g\) with \(v_{\rm root}=0\). The finite-tree Gaussian lower bound in a fixed neighborhood of this diagonal controls these rescaled coordinates; its complement has a positive tree-action gap. Expanding the remaining temporal factors gives the squared norm of \(A-\operatorname{Ad}_g A'-\nabla v\), divided by two, where \(A,A'\) are the linear tree-gauged edge arrays with curls \(F,F'\). Let \(d\) be the full spatial face-edge incidence matrix. Integrating \(v\) is orthogonal Gaussian projection off gradients. The cycle space is exactly the range of \(d^*\) by the simply connected rectangular geometry and Euler dimension count; the squared projected norm is \(\langle F-\operatorname{Ad}_g F', (dd^*)^{-1}(F-\operatorname{Ad}_g F')\rangle\). The remaining root integration is the global color rotation average. The uniform Gaussian kernel majorant gives Hilbert–Schmidt convergence at each fixed width. Thus this is an operator limit, not merely a fixed-vector or partition estimate.

## Spectrum on color singlets

Put \(D=dd^*=4I-\mathrm{Adj}\) on the face grid, because adjacent oriented faces share one link with opposite signs. For each eigenvalue \(\kappa>0\) of \(D\), the corresponding three color oscillator kernels are products of
\[
 \exp[-(q^2+q'^2)/4-(q-q')^2/(2\kappa)].
\]
The elementary Gaussian kernel ratio from the unit-width calculation is \(r_\kappa=\exp[-\operatorname{arcosh}(1+\kappa/2)]\). Global color averaging is the orthogonal projection onto SO(3) singlets and commutes with these isotropic oscillators. No first-degree polynomial excitation is a singlet. The squared-length oscillator polynomial in the lowest \(\kappa\) mode is a nonzero degree-two singlet; all other nonconstant singlets have no larger transfer eigenvalue ratio because every degree contributes a factor at most \(r_{\kappa_{\min}}\). With norm convergence and min-max,
\[
 \lim_{\beta\to\infty}-\log\frac{\lambda_1(T_{\beta,w})}{\lambda_0(T_{\beta,w})}
 =2\operatorname{arcosh}(1+\kappa_{\min}/2),\quad
 \kappa_{\min}=4-4\cos\!\frac{\pi}{w+1}.
\]
For \(w=1\) the normalized ratio is \(17-12\sqrt2\), agreeing with the independently diagonalized class-angle calculation. For large \(w\) the limiting gap in lattice units is \(2\pi\sqrt2/(w+1)+O(w^{-3})\). Numerical substitution and the discrete sine ground-vector equation were checked at \(w=1,2,4,8,32,64\), with maximum residual below \(1.3\times10^{-15}\).

**Consequence.** The earlier unit-tube contraction cannot be uniform in \(w\) for all sufficiently large couplings, in this already exact interacting family. The two-variable estimate needed when \(w\) grows with \(\beta\) or as \(1/a\) is not supplied by the fixed-width saddle and its section-dependent constants. Neither this inverse-width limit nor the unit-tube contraction decides the four-dimensional mass gap. To get beyond this benchmark, one needs an interacting estimate uniform in a growing transverse section or a different physical-scale argument.
