# Exponential depth bound on visibility of the open Wilson spectral excess

Research only, fixed spatial spacing and weak v=g/t. Retain the notation of the [boundary-window result](2026-11-29-boundary-plaquette-outlier-count.md): Y=(E−E_q(t))/g², I=[17/840,41/840], fixed energy window J around 6, and the exact centered higher-spin source a(c). Let B₀ consist of the faces of degree smaller than 12 in the full open plaquette graph. If the array c is supported at graph distance at least R≥1 from B₀, then for each fixed R and fixed j≥2, uniformly over open cubes, nonzero arrays and t≥t₀, the limsup as g→0 of
     
    ||1_I(Y) a(c)||² / ||1_J(E) a(c)||²
     
is at most sech²((R−1) arcosh(7/6)). Here t₀ can be chosen independent of R; the convergence error at nonzero g can depend on R. At depth four the bound is 729/5929≈0.123. This quantifies visibility to sources, not the spatial localization of the exact transfer eigenvectors.

## Finite propagation and the polynomial witness

Put C=B₀ complement, and use the compression Q_C of Q=D+Adj to C, not a recomputed graph degree. By the unsigned incidence formula, Q_C=H_C*H_C+8I and 8I≤Q_C≤24I. Thus the compressed X_C=(Q_C−16I)/8 has spectrum in [−1,1]. For X_Q=(Q−16I)/8 and r<R, any polynomial of degree r acts on c identically to the corresponding polynomial of X_C extended by zero: a path of at most r graph steps cannot visit B₀. In particular ||T_r(X_Q)c||≤||c|| by the standard [Chebyshev formula](https://dlmf.nist.gov/18.5.E1).

The exact finite-t comparison matrix is M_t=−(A_diag I+B Q)/(2t). Its inverse affine change of variables x_t(y)=(−2ty−A_diag−16B)/(8B) obeys x_t(M_t)=X_Q. For large t, B>0, so x_t decreases with y. At the lower endpoint y=17/840 its limit is −6/5, hence x_t(y)≤−7/6 on all of I once t exceeds a single fixed threshold. The same formula shows that the coefficients of x_t stay bounded above that threshold. On I the nonnegative polynomial T_r(x_t(y))² is at least cosh²(r arcosh(7/6)). Apply the [actual transfer moment estimate](2026-11-29-quadratic-plaquette-window.md) to this polynomial on J; its coefficients are bounded for each fixed r uniformly in t, so linearity gives the same uniform o(1). The leading moment is [A(j,t)/t^(j−1)]²||T_r(X_Q)c||² in the normalized measure. The zeroth moment on J has leading value [A(j,t)/t^(j−1)]²||c||², positive and uniformly bounded below for large t. The claimed ratio follows by division and setting r=R−1. At the limiting effective-matrix level the same argument gives sech²((R−1) arcosh(6/5)) directly, without a g remainder.

## Volume-averaged probe visibility

The fraction also vanishes on averaging over single-face sources in the joint large-cube, small-g limit, uniformly for t≥t₀. For each fixed R, the faces within distance less than R of B₀ lie in a coordinate boundary strip of width O(R+1), so their fraction is O((R+1)/n) for n vertices per side. The diagonal total J mass for each source is comparable to |g|^(2j−2) by the uniform zeroth moment. On the strip use I⊂J, and off the strip use the depth bound. The ratio of the sums of the I and J masses over all faces has joint limsup at most sech²((R−1) arcosh(7/6)), independently of R. Sending R to infinity proves the claim. There is no implied order-n² upper count for exact transfer states, nor a bound with uniform errors for R increasing with g at prescribed speed.

An exact rational fixture on an 11³ vertex cube checked that full and interior-compressed Chebyshev action agrees through degree 3 and first separates at degree 4 for a central face at distance 4. It also checked the exact depth-four bound. Spectral isolation and the continuum problem remain open.
