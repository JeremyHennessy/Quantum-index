# Exact weak-coupling spectral calibration on a spatial Wilson four-edge cycle

**Scope:** one open spatial square and an infinite Euclidean time direction, with the same coupling β on temporal and spatial plaquettes. This is an actual compact isotropic Wilson transfer on a fixed spatial graph. It is not the growing three-dimensional spatial torus. The point is to test a genuinely interacting, gauge-invariant curvature vector at positive time before assuming its normalization or spectrum at growing volume.

## Complete transfer reduction

Let G=SU(2), Haar normalized, and k_β(g)=exp(β Re g)/Z_β the normalized central time-link convolution density. For four spatial links around the square the physical gauge-invariant functions are class functions of their ordered holonomy g (fix three spatial tree links and leave common conjugacy). The product temporal convolution, after gauge projection, acts there by the central fourfold convolution K_β=k_β^{*4}. This follows by inserting each independent link increment and transporting it around the loop; conjugating a central increment and inverting it do not change its conditional law. Equivalently the spin-j/2 character has kinetic eigenvalue [I_(j+1)(β)/I_1(β)]⁴. Spatial action multiplication splits evenly between the two slices. Up to an overall scalar that cancels in vacuum normalization the transfer is

    T_β=M_β K_β M_β,       M_β(g)=exp[−β(1−Re g)/2].

One can analyze this operator on the full holonomy L²(G), then restrict the conjugation-invariant subspace. Its ground vector is positive, unique and central by symmetry.

## Rescaled limit with a controlled operator topology

Use principal exponential coordinates g=exp(x/√β) with |x|<π√β, multiplying by the square root of the scaled Haar Jacobian to map unitarily into Euclidean L² on this ball, and extend the kernel by zero outside it. The normalized single-step convolution density has scale β^(3/2), bounded uniformly after division by this scale, by a spherical Laplace integral; its rescaled law tends to a standard three-dimensional Gaussian. The latter follows by cos expansion and 1−cosθ≥2θ²/π² on the principal ball. The fourfold convolution, at rescaled finite arguments, has local limit with variance four: writing three independent increments in these coordinates, the fourth argument is the product inverse times the target, whose rescaled argument tends to the linear difference. The first three increment densities have dominated Gaussian bounds, and the last normalized density factor is bounded globally. Thus dominated convergence proves the local density limit. The fourfold sup bound also follows directly from convolution of probability kernels.

Both Haar Jacobian factors in the transformed L² kernel have the bounded sinc correction to their scale, and M_β is at most exp(−|x|²/π²). Hence the transformed whole transfer kernel is dominated by C exp[−c(|x|²+|y|²)], independent of β. It converges in Hilbert–Schmidt norm, including after multiplying either side of the kernel by any fixed polynomial in |x| or |y|, to

    T∞(x,y)=(8π)^(-3/2) exp[−(3/8)(|x|²+|y|²)+(1/4)x·y].

The conjugation-invariant space is the radial subspace throughout. These estimates do not grow the spatial graph.

## A nonzero and explicitly calibrated physical source

Direct completing of the square in the Gaussian convolution gives ground vector proportional to exp(−c|x|²), with c=1/(2√2). After the ground-state change of measure the limiting normalized kernel is a Gaussian Ornstein–Uhlenbeck transition with linear conditional mean ρx, ρ=3−2√2. Its invariant single-coordinate variance is 1/(4c). Multivariate Hermite polynomials of total degree m have eigenvalue ρ^m by Gaussian integration (or the generating function). On radial functions the nonconstant levels start with m=2 and then even degrees. The centered source |x|²/2−E|x|²/2 is exactly in the m=2 level. For the true rescaled source β(1−Re g), convergence of the ground vector in L² follows from the isolated simple leading eigenvalue and norm convergence. Its polynomially weighted version follows by applying the weighted kernel convergence to the eigenvector equation; β(1−cos(|x|/√β))≤|x|²/2. Consequently the centered source vectors converge as well, and at every fixed integer delay n their stationary covariance tends to (3/4)ρ^(2n). The zero-delay limiting variance 3/4 follows from the Gaussian variance formula. The limiting lattice-step ratio is ρ²≈0.02943725 and the corresponding log rate is ≈3.52549 per step. This is a true nonzero compact-model benchmark, not just a fitted free comparator.

## Why this does not give the desired physical norm

For this fixed spatial graph, the first nonvacuum radial transfer ratio is eventually bounded away from one by norm convergence. On any trajectory a→0 and β→∞, the same source correlation at fixed positive physical delay n≈t/a therefore tends to **zero**, while the coincident norm is stable and nonzero. The single-square channel is too small; it has neither the transverse interacting modes nor the growing supports needed for a nontrivial four-dimensional physical limit. The benchmark tests source normalization and the spectral test honestly but cannot be extended by assembling independent squares. Next test a growing connected spatial region or a genuinely collective quotient mode for which this finite-graph Gaussian argument is not being mistaken for the full physical model.