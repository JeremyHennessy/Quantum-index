# True-vacuum temporal alignment and the averaged latent covariance

**2026-12-01. Ordinary isotropic Wilson transfer on finite spatial tori, with bounds uniform in the spatial volume.**

The [Gaussian latent factorization](2026-12-01-gaussian-latent-physical-transfer.md) makes the missing collective coefficient explicit. Although its weighted Poincaré inequality is still unknown, the actual stationary temporal law pays a volume-uniform alignment estimate. This does not assume a flat background, compare the vacuum density with global Haar, or interchange a periodic temporal limit with spatial refinement.

## A transfer ratio with matching volume entropy

Use the normalized Wilson transfer with kinetic factors \(\exp[-\beta(1-X_e\cdot Y_e)]\), and with half of the nonnegative spatial action at each end. Let \(E\) count spatial edges and \(\Lambda_\beta\) its top eigenvalue on the full spatial link space. The top is physical by positivity and gauge invariance. The temporal product convolution has norm \(b(\beta)^E\), where
\[
 b(\beta)=\int_{\mathrm{SU}(2)}e^{-\beta(1-\operatorname{Re}u)}\,du
          \asymp \beta^{-3/2}.
\]
The norm of the spatial multiplier is at most one, giving the upper bound \(\Lambda_\beta\le (C\beta^{-3/2})^E\). For the lower bound test the full operator with the normalized indicator of all its links lying in the angular Haar ball of radius \(\beta^{-1/2}\). The measure of the product set is at least \((c\beta^{-3/2})^E\). For two points in it each temporal link difference and each spatial plaquette angle is \(O(\beta^{-1/2})\), so the entire action in the kernel is at most \(C E/\beta\). Consequently
\[
 (c'\beta^{-3/2})^E\le \Lambda_\beta\le(C\beta^{-3/2})^E .
\]
This test need not be gauge invariant because the full top already is. The entropy power is the same on both sides independently of the box.

Write \(S(X,Y)\) for the sum of the kinetic defects plus the two half spatial actions. Keep the true normalized positive top vector \(\psi_\beta\) at coupling \(\beta\). Rayleigh's inequality tested at \(\beta/2\), relative to the true adjacent-slice stationary expectation, gives
\[
 \mathbb E_{\mathrm{vac},\beta}e^{(\beta/2)S(X,Y)}
     =\frac{\langle\psi_\beta,T_{\beta/2}\psi_\beta\rangle}{\Lambda_\beta}
     \le \frac{\Lambda_{\beta/2}}{\Lambda_\beta}\le e^{C' E}.
\]
Thus \(\mathbb E S\le C''E/\beta\). On a spatial cubic torus simultaneous translations and axis permutations make all temporal link defects have the same expectation, and their sum is part of \(S\). In particular, uniformly in the size and link,
\[
 \mathbb E_{\mathrm{vac}}(1-X_e\cdot Y_e)=O(\beta^{-1}).
\]
The same reasoning gives the usual average spatial plaquette estimate. This is an extensive exponential-moment bound, not a single-plaquette exponential tail. Six midpoint quadratures independently check the one-link integral scaling; its two-sided estimates follow analytically from the Haar angle density.

## Latent alignment and what symmetry actually diagonalizes

In the exact auxiliary law, conditional on \(X,Y\), \(g_e=\sqrt\beta(X_e+Y_e)+\zeta_e\) with independent standard four-dimensional Gaussian \(\zeta_e\). Thus
\[
 \mathbb E\!\left\|g_e/(2\sqrt\beta)-X_e\right\|^2
   =\tfrac12\mathbb E(1-X_e\cdot Y_e)+1/\beta=O(\beta^{-1}),
\]
and by symmetry likewise with \(Y_e\). In particular the scaled latent radius tends to one at each link in mean square, with a uniform rate. This does not assert simultaneous closeness of all latent variables in a growing box.

Conversely, given \(g\) the two slices are conditionally independent draws from \(\xi_g\). For its full link-coordinate covariance \(C(g)\), each diagonal block thus obeys
\[
 \mathbb E_\mu\operatorname{tr} C_{ee}(g)
   =\tfrac12\mathbb E\|X_e-Y_e\|^2
   =O(\beta^{-1}).
\]
Simultaneous gauge changes rotate its averaged blocks as quaternion tensors. A center transformation at an endpoint belonging to only one of two distinct nonparallel links kills their averaged off-diagonal block (take torus side at least three). At a single link independent endpoint rotations make its averaged real four-dimensional block scalar. Hence on the cubic torus \(\mathbb E_\mu C(g)=c_\beta I\) with \(0\le c_\beta\le C/\beta\). This is an exact symmetry statement about the **averaged** matrix, not an entrywise sign or pointwise norm bound on \(C(g)\). Equivalently deterministic linear directions have a uniform expected conditional scale, despite the earlier nonconvexity at \(g=0\).

The relevant weighted gradient is adaptive to \(g\), and the latent angular variables can carry collective fluctuations. An averaged matrix estimate does not pay the weighted Poincaré criterion or rule out a low-energy subspace. The actual collective or stress-specific separated estimate remains open. No claim of a continuum mass gap or spectral support exclusion follows.
