# Spatial localization of the true neutral Wilson bank mark

This removes the exterior slice variables from the previous [local bridge approximation](2026-12-01-certified-chart-color-mixing.md). The result is a spatially local, bank-only approximation to the exact two-bank magnetic mark (and the corresponding three-bank electric mark), in the **true stationary law**. It does not show any mixing of the banks in time.

Let f be a real bounded smooth single-slice mark with link support S, \(\|f\|_\infty=M\), \(\|df\|_\infty=L_f\). Let D contain S and B be the shell of exterior links in plaquettes touching D. Use the two adjacent banks and \(h_e=(g_{-,e}+g_{+,e})/\sqrt\beta\), \(n_e=h_e/|h_e|\). Let \(r=1/256\). Define a reference **using only the bank coordinates on \(D\cup B\)**:

1. Require \(\big||h_e|-4\big|\le r/2\) on D, defined directions on \(D\cup B\), and incident plaquette chords \(\le1/32\) in the all-center configuration n.
2. With those checks passing, freeze the shell exterior to n and integrate f against the true local Wilson potential on D restricted to the product of radius-r geodesic balls centered at n, using the known field h. Otherwise assign a fixed bounded value, e.g. zero.

Call the resulting bank-only function \(M_D^0(f)\). This is gauge invariant for gauge-invariant f, because the certificates, spherical balls and Wilson integrals transform covariantly. Aligning to n is a local choice of reference fields, not a gauge fixing. No exterior value outside B is needed.

## Test an actual exterior against this reference

At fixed banks and actual exterior \(X_{D^c}\), use the same chart on D. The good exterior event requires the bank-only check and all fixed \(X_e\), \(e\in B\), within geodesic distance \(r/2\) of their centers. A sufficient condition is the true sample event
\(|h_e-4X_e|\le r/2\) on \(D\cup B\) and incident actual plaquette chords \(\le1/64\). Indeed \(|n_e-X_e|\le r/4\) gives angular distance less than \(r/2\) (the bound holds strictly at this r), and replacing the four plaquette factors with centers changes chord by at most r. The same event places the sampled active slice inside the chart. Thus the probability of a failed exterior check or, when it passes, a discarded active sample is at most \(C|D\cup B|e^{-c\beta}\), by the true link and plaquette tails. This statement is averaged over banks and the real exterior. It says nothing about conditional probability at every fixed observation.

For a passing exterior, move each link of B along its shortest geodesic from X to n. Each speed is at most \(r/2\). Throughout the path, the chart active links remain within r of their centers and the interpolated exterior links within \(r/2\). Every incident plaquette chord is consequently at most \(1/32+4r<1/16\); the pin bound on active links also continues to hold. The [regular spherical covariance estimate](2026-12-01-bridge-chart-thermal-covariance.md) therefore applies uniformly along the interpolation.

Let \(\partial_{\rm in}D\) be the active links sharing an incident plaquette with B, and \(d=d_D(S,\partial_{\rm in}D)\) the shared-plaquette distance. Differentiation of the exact chart mean along the path gives the covariance of f with minus the derivative of the local potential. This latter observable has active gradient only on \(\partial_{\rm in}D\); its norm is at most \(C\beta r \sqrt{|B|}\). Indeed each relevant mixed plaquette derivative has norm at most \(\beta\) per active–exterior pair, each link has bounded degree, and the number of such active links is at most a constant times \(|B|\). The \(\beta^{-1}\) in the chart covariance cancels the \(\beta\) in this derivative. The chart mean changes by at most
\[
C L_f\sqrt{|B|}(2/3)^d
\]
with r absorbed into C. For a full torus D with empty shell the mean change is exactly zero. This bound is deterministic conditional on passing the checks; no use of stationary tails along the interpolated nonphysical exterior is made.

Starting from the untruncated conditional mean, its error from restricting on a passed chart is bounded by \(2M\) times its actual conditional discarded probability. Taking averaged squared norm, and also paying for failed checks, costs at most \(CM\sqrt{|D\cup B|e^{-c\beta}}\) in \(L^2\). Taking conditional expectation over the real exterior given the full banks is an \(L^2\) contraction, while \(M_D^0(f)\) is already bank measurable. Therefore the **true** two-bank mark obeys
\[
\left\|\mathbb E[f(X_j)\mid G_{j-1},G_j]-M_D^0(f)\right\|_{L^2}
\le C L_f\sqrt{|B|}(2/3)^d+CM\sqrt{|D\cup B|e^{-c\beta}}.
\]
With a patch of graph radius proportional to \(\beta\) around a fixed support, \(|D\cup B|=O(\beta^3)\) uniformly in regulator volume, or use the whole slice if the patch exceeds it. For bounded or polynomial-in-\(\beta\) source norms the right side vanishes exponentially in \(\beta\) up to such factors. At logarithmic tuning the physical patch radius shrinks to zero. The unspecified exponent does not pay arbitrary inverse powers of the spacing.

The same construction on the two independent adjacent slice bridges conditioned on their **three** neighboring banks approximates a bounded local electric mark. Apply the product chart argument or replace the two slice integrals in succession, using the uniform bound and gradient norm in each group of coordinates. The actual conditional discarded probabilities for both slices are bounded by a union of the two true-law estimates. The resulting localized bridge electric mark need not have the \(O(\beta)\) contact noise of the globally unbiased one-bank radial estimator. Neither construction is a renormalized stress identification.

## Consequence and next question

For separated times the original action covariance is exactly the full-bank mark covariance, so bounded-norm local approximations may be used with an explicit \(L^2\) error by Cauchy–Schwarz. What remains is a **temporal** statistical estimate for the two small bank neighborhoods under the original joint law. Small spatial footprint of each mark does not imply that its time histories are independent or exponentially decorrelated. Test whether the localized response can be propagated through a source-weighted finite bank kernel without discarding its neutral transverse part or assuming the desired physical gap.
