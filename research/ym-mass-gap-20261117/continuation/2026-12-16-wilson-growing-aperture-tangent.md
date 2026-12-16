# What transverse refinement does to the full signed source in the Wilson tangent law

2026-12-16 UTC · Track A / C · ordered weak-first comparator, not a four-dimensional estimate.

**Result.** Growing an open square aperture from \(1\times1\) to \(N\times N\) produces arbitrarily slow modes that the *complete signed step mark* detects. In the stationary tangent law on the resulting three-dimensional tube, the signed connected covariance per spatial plaquette satisfies
\[
 \lim_{k\to\infty}k^8\lim_{N\to\infty}C_N(k)=945/(1024\pi),
\]
where \(C_N(k)=N^{-2}\operatorname{Cov}(M_0,M_{k+1})\). There is also a positive finite-aperture scaling limit at \(k\asymp N\). This disproves extending a fixed-width exponential to growing transverse extent using only tangent confinement. It does not disprove interacting physical mass generation.

## 1. Start from the actual finite compact action before taking limits

For fixed aperture and fixed finite number of slices, choose temporal gauge on the open vertical chains and a spanning tree in the first spatial slice. This is a maximal tree on the full graph. The finite complex is simply connected, and the original nonnegative action has a unique zero in tree gauge. Its Hessian is positive definite on the remaining chords since vanishing linear curl means a gradient (and the tree gauge removes it). Compactness gives a positive action cost away from this chart. Ordinary Laplace scaling, with polynomial moment convergence for the scaled deficits, therefore gives the exact tangent law at that fixed aperture and length. This invokes no uniform error in either size. The general transfer construction is classical; see [Osterwalder–Seiler](https://www.sciencedirect.com/science/article/pii/0003491678900398).

In the tangent variables change horizontal links to the initial slice links plus their independent successive time differences \(h_j\). The Jacobian is constant; the temporal plaquette action is half the squared norm of all these differences. If \(W_j\) is the vector of spatial plaquette curls of the slice, then \(W_{j+1}-W_j=C h_j\) with the oriented face-edge incidence matrix \(C\). The initial tree-reduced spatial curl is an invertible linear coordinate map: there are \(N^2\) chords and zero curl implies a gradient. Thus after integrating unused directions the tangent law consists of Gaussian innovations with covariance \(CC^\top\) times the spatial Gaussian factor on every slice. Adjacent equally oriented faces share one edge with opposite signs, so \(CC^\top=4I-A\), with \(A\) the nearest-neighbor adjacency of the open face grid. Its sine eigenvalues are \(d_{ij}=4-2\cos(\pi i/(N+1))-2\cos(\pi j/(N+1))\), \(1\le i,j\le N\). Each of the three color coordinates has this law.

The marked sum is all temporal deficits minus half of each endpoint's spatial deficits. Given the curl path, residual temporal increments are independent between steps and their expected marked contribution is a constant plus \(\tfrac12(W_{j+1}-W_j)^\top(CC^\top)^{-1}(W_{j+1}-W_j)\), summed over color. This follows by orthogonally decomposing standard Gaussian edge differences into the range of \(C^\top\) and its kernel, not by assuming neighboring plaquette increments are independent. Taking both temporal ends to infinity at **fixed \(N\) after the tangent limit** now gives the stationary Gaussian law with an independent three-vector per aperture mode. For each \(d\), use the autoregression \(r_d=e^{-2\operatorname{asinh}(\sqrt d/2)}\) and stationary scalar variance \(v_d=(1+4/d)^{-1/2}\); these solve the geometric inverse of the tridiagonal Gaussian precision \(1+2/d,-1/d\). The conditional signed mean at a single endpoint has quadratic coefficient \(-\tfrac14(1-r_d)^2\), so the fixed two-step covariance of disjoint marks at lag \(k+1\) is exactly
\[
 C_N(k)=N^{-2}\sum_{i,j=1}^N c(d_{ij})e^{-k E(d_{ij})},\qquad
 c(d)=\frac{3d^3r_d^2}{8(d+4)},\quad E(d)=-2\log r_d.
\]
Here \(c=6v_d^2(1-r_d)^4/16\) by Wick and \((1-r_d)^2=dr_d\). This is the mark itself, not a generic auxiliary spectral comparison. Each weight is positive, though the low modes are suppressed polynomially. The exact smallest exponent behaves as \(2\sqrt2\pi/(N+1)\). In particular no strictly positive uniform exponential exponent can survive even with prefactors depending on aperture: take \(k\to\infty\) at the aperture whose positive first line is slower.

## 2. Two genuinely growing-aperture limits

For \(k=\lfloor t(N+1)\rfloor\), fixed \(t>0\),
\[
 (N+1)^8 C_N(k)\longrightarrow
 \frac{3\pi^6}{32}\sum_{i,j\ge1}(i^2+j^2)^3
                   e^{-2\pi t\sqrt{i^2+j^2}}.
\]
Indeed \(d_{ij}\asymp(i^2+j^2)/(N+1)^2\) uniformly on the grid, \(E(d)\asymp\sqrt d\), and \(c(d)\le C d^3\). The summable majorant is a polynomial in \(\sqrt{i^2+j^2}\) times its negative exponential, uniformly for \(t\) in a compact positive interval. The positive limit prices exactly how the first visible lines survive at time comparable to aperture, even though their unscaled weight vanishes.

Alternatively, let \(N\to\infty\) first: the average converges to the Riemann integral on \([0,\pi]^2\) with density \(dp\,dq/\pi^2\), \(d=4-2\cos p-2\cos q\). As \(k\to\infty\), \(d\) is quadratic and \(c(d)\sim(3/32)d^3\), \(E(d)\sim2\sqrt d\). The dilation by \(k\) and a polynomial times exponential majorant give the octic law; the polar integral is \((3/(64\pi))\int_0^\infty r^7 e^{-2r}dr=945/(1024\pi)\). The positive measure in this **tangent decay exponent** has cumulative mass asymptotic \(3\eta^8/(131072\pi)\) below \(\eta\), by the same quadrant dilation on \(E\le\eta\). This is compatible with a finite inverse moment and no positive threshold. Do not identify this exponent with the spectral variable in the bulk physically normalized stress trace.

[Independent fixture](verify-wilson-growing-aperture-tangent-2026-12-16.mjs) reconstructs face incidence from oriented edge labels and checks 140 exact-mode identities numerically, three aperture-scaling ratios and the continuum wave-number quadrature. These quadratures sanity-check the proof, not the source of the asymptotics.

**Decision.** The finite compact starting law and ordered Gaussian comparator falsify inferring a width-uniform rate from any list of fixed-width exponential results. The tangent dynamics share the Maxwell obstruction. No simultaneous bound in beta, aperture and time, no lateral ambient law, no four-dimensional stress normalizer and no mass-gap proof. Pivot to an interaction-sensitive source-weight estimate or the actual physical thermal window; further width-by-width certificates do not address this obstruction.
