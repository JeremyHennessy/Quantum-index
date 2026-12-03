# The actual moving trace midpoint has an unconditional inverse-square bound

**2026-11-30. Actual periodic stress-trace test. A bound surviving the prescribed UV-first limits, but polynomial and not sufficient for a gap.**

The [moving midpoint criterion](2026-11-30-periodic-midpoint-trace-gap-test.md) needs exponential relative smallness at one large-period separation. The same positive transfer representation already gives a quantitative unconditional bound of order inverse period squared for the fixed stress-trace curvature. This separates what follows just from positivity from the physical suppression still needed.

Use the same self-adjoint, reflection-matched trace block and same fixed noncontact baseline \(t_0\). Write \(\ell\) for the free corridor period in physical units and \(D=\ell/2-t_0\). Before taking the forward second difference its symmetric nonnegative midpoint spectral measure \(\mu\) gives
\[
 C(t)=\int\cosh(\omega(\ell/2-t))\,d\mu(\omega),\quad
 H(t)=\int 2(\cosh(\Delta\omega)-1)\cosh(\omega(\ell/2-t))\,d\mu(\omega).
\]
This is the same finite-torus eigenvalue pairing as before, with Bohr frequencies rather than a vacuum spectral measure. Let \(t^*\) be a nearest allowed grid point to the midpoint and \(\epsilon=|\ell/2-t^*|\le a/2\) at sufficiently large period. For \(D>\Delta+\epsilon\), the positive weight yields
\[
 \frac{H(t^*)}{C(t_0)}
 \le \sup_{\omega\ge0}
 \frac{2(\cosh(\Delta\omega)-1)\cosh(\epsilon\omega)}
      {\cosh(D\omega)}
 \le \frac{8e^{-2}\Delta^2}{(D-\Delta-\epsilon)^2}.
\]
The last inequality follows from \(2(\cosh y-1)\le y^2e^y\) for \(y\ge0\), the exponential bounds on cosh, and maximization of \(x^2e^{-b x}\). The estimate is insensitive to the scalar source normalization and keeps both periodic arcs. It neither subtracts a thermal excited trace nor takes a coincident marked norm.

The actual smeared \(C(t_0)\) has a finite ordered limit at this fixed separated test, and \(H(t_0)\) has a strictly positive ordered limit by [the fixed separated calibration](2026-11-30-projective-trace-off-grid-calibration.md). Thus \(C(t_0)/H(t_0)\) is bounded for sufficiently large periods and then sufficiently fine meshes at those periods. The bound above establishes
\[
 \limsup_{N\to\infty}\frac{H_{N,p}(t^*)}{H_{N,p}(t_0)}
      = O(D_p^{-2})
\]
as p tends to infinity along the prescribed refinement. No estimate uniform under a simultaneous, arbitrarily coupled cutoff-volume limit is asserted. The deduction is an actual moving-period result, not only decay of the already-taken continuum limit, but its polynomial rate does not suffice for the gap test.

## Why algebraic filtering cannot turn this into a mass-gap claim

Using the k-th power of the central second-difference operator instead gives the multiplier \([2(\cosh(\Delta\omega)-1)]^k\) for the same unfiltered pair. When all its sample times are admissible and \(D>k\Delta+\epsilon\), the identical positive-measure argument bounds the ratio to \(C(t_0)\) by
\[
 2\left(\frac{2k\Delta}{e(D-k\Delta-\epsilon)}\right)^{2k}.
\]
This is order \(D^{-2k}\) at each fixed k. Choosing k to grow proportionally to D can produce an exponential bound for a **changing filter**, even for a gapless example. For instance the positive periodic kernels \(C_\ell(t)=(1+t)^{-1}+(1+\ell-t)^{-1}\) on the open corridor have symmetric midpoint measure \(2e^{-(1+\ell/2)\omega}\,d\omega\) and converge at fixed t to \((1+t)^{-1}\), with support down to zero. The same growing-k inequality holds for them. A moving filter is not a bound for the fixed stress-trace test.

For the fixed second difference, positivity alone also permits a slow frequency at \(1/D\) with a fixed positive fraction of the **unfiltered baseline** \(C(t_0)\). Such weight gives order \(D^{-2}\) to the moving curvature at the midpoint. A separate fixed-frequency contribution can keep the baseline curvature strictly positive. The slow part could disappear from every fixed-delay curvature in the limit yet still saturate the polynomial moving bound. This example concerns what these transfer inequalities allow, not the occurrence of such a band in the actual Wilson measure.

Direct arithmetic verified the finite multiplier bound at 72 combinations of frequency, order and corridor depth. The remaining target is to improve the inverse-square ratio for the same fixed test to an exponential in \(D_p\), or instead prove the required low-frequency exclusion directly using Wilson structure. Higher differences alone do not provide either. No mass gap follows.
