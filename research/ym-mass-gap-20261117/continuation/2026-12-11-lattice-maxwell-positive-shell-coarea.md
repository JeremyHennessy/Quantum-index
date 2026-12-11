# The exact Maxwell lattice timelike shell has a mesh-uniform continuum-volume bound

December 11, 2026 UTC · Track A D1 falsification and scale-order control · base d958730b801a6b1b44f2b1b6e57f4dfde9b01a24.

**Result.** The positive timelike energy-density tube at nonzero physical momentum has mass comparable to its width \(\delta\), uniformly even at nonzero sufficiently small lattice spacing **after spatial thermodynamic integration** in transverse plaquette Maxwell theory. The estimate uses the exact anisotropic lattice dispersion at arbitrary orientation, and the original-period Bose sums. At finite spatial side L, the same direct proof gives the uniform upper bound \(C(\delta+1/L)\). It does not repair the all-scales finite-volume counterexample or establish an interacting Wilson inequality. It identifies a concrete mechanism, two transverse momentum directions of curvature, for a bound that is stronger than the Ward target yet holds in a gapless theory.

## 1. Keep the exact clock and remove scattering only on the positive side

Use the actual reconstructed transverse Gaussian plaquette theory, the zero-flux oscillator sector, and omit the isolated spatial zero mode as in the [lattice Maxwell front test](2026-12-10-maxwell-multiphoton-front-clock.md). Its dispersion and residue are
\[
 \widehat k_i=2a^{-1}\sin(ak_i/2),\qquad
 \varepsilon_a(k)=2a^{-1}\operatorname{arsinh}(a|\widehat k|/2),\qquad
 u_a(k)^2=\frac{a}{2\sinh(a\varepsilon_a(k))}.
\]
The dispersion agrees with [Bogolubsky et al., Eq. (12)](https://arxiv.org/pdf/hep-lat/9307010#page=6). Use the complete normally ordered transverse electric plus magnetic energy-density source of that test (with its symmetric placement factors), with its physical momentum normalization. Its constructed matrix coefficients contain both physical photon polarizations. Original time period \(B=Na\) stays in all weights, with \(B\ge B_0>0\), and a fixed nonnegative separated-time anchor is allowed, bounded away from zero on the chosen frequency range. No subtraction of a finite-temperature spectrum or redefinition of the source is made.

Fix any direction of \(p\) with \(0<q_0\le q=|p|\le q_1<\infty\). Measure the outgoing positive shell
\[
       I_\delta(p)=[q+\delta/2,q+\delta],\qquad 0<\delta\le\delta_0 .
\]
The invariant-mass condition \(s=\omega^2-q^2\in[\delta/2,\delta]\) has the same upper and lower order by compact annulus equivalence and using the corresponding proportional margin intervals.

On the entire Brillouin torus away from zeros formula differentiation gives
\[
 \partial_i\varepsilon_a(k)=
 \frac{\widehat k_i\cos(ak_i/2)}
      {|\widehat k|\sqrt{1+a^2|\widehat k|^2/4}},
 \qquad \|\nabla\varepsilon_a\|\le1.
\]
The function is continuous at zeros, so the 1-Lipschitz inequality holds along periodic segments across them as well. Thus any one-to-one scattering frequency \(\varepsilon_a(k+p)-\varepsilon_a(k)\le|p|\), irrespective of the common incoming energy or alias of \(k+p\). Pair annihilation is at negative frequency. **Every** contribution on \(I_\delta(p)\) is therefore from pair creation; this conclusion is exact at nonzero a and arbitrary original B. A two-sided band centered at q, or a band centered at \(\varepsilon_a(p)\) instead, does not share this exclusion.

For a created pair with sum momentum p, \(\omega=\varepsilon_a(k)+\varepsilon_a(\ell)\le q_1+\delta_0\) implies both momenta are in a fixed bounded physical ball as \(a\downarrow0\). Indeed on the first Brillouin torus, \(|\widehat k|\ge(2/\pi)|k|\) componentwise in magnitude, and \(|\widehat k|=(2/a)\sinh(a\varepsilon_a(k)/2)\). Hence there is no pair momentum alias on this shell for small a, and \(\ell=p-k\). This argument does not impose a guessed constituent cutoff; positivity and the true clock force it. For each polarization the squared plane-wave coefficient, with Fourier volume factor separated, is bounded by \(C\varepsilon_a(k)\varepsilon_a(\ell)\). This follows from the residue, one time derivative or one plaquette curl per field and bounded placement factors. Including the complete normalized Bose products gives a bounded density
\[
 C\frac{\varepsilon_a(k)}{1-e^{-B\varepsilon_a(k)}}
   \frac{\varepsilon_a(\ell)}{1-e^{-B\varepsilon_a(\ell)}}\le C_{B_0,q_1}.
\]
The apparent factor at a soft endpoint is bounded even there by continuous extension. This is a full original-period oscillator trace with spectator occupations canceled by normalization, not a vacuum estimate.

## 2. A uniform transverse strip bound, with no assumption of isotropic mesh curvature

Write \(n=p/q\), \(k=u n+v\), \(v\in n^\perp\), and
\[
 F_{a,u}(v)=\varepsilon_a(un+v)+\varepsilon_a((q-u)n-v).
\]
Choose fixed bounded u and a transverse disk containing the relevant compact physical momenta. On the resulting larger compact set the dispersion differs from \(|k|\) by \(e_a(k)\) with
\(|D^j e_a(k)|\le C a^2 |k|^{3-j}\) for \(j=0,1,2\), at nonzero k. To check this differentiate the component \(\widehat k_i=k_i+O(a^2|k_i|^3)\) twice, use the smooth length derivatives away from zero, and apply the corresponding arcsinh estimates for the scalar length. The resulting remainder extends C² at zero with vanishing derivative and Hessian. A unit transverse vector w sees the Euclidean Hessian inequality
\[
 \langle w,D^2 |k| w\rangle
 =\frac{|k|^2-(w\cdot k)^2}{|k|^3}
 \ge \frac{u^2}{|k|^3}.
\]
For at least one of the two constituents the longitudinal component is \(|u|\ge q_0/2\) or \(|q-u|\ge q_0/2\); the other's Euclidean length is convex even at its zero. The anisotropic remainder is uniformly small. Thus \(F_{a,u}\) is strongly convex in these **two** transverse coordinates with a fixed modulus c>0 on the whole disk, including at a possible length cusp. Neither direction n nor u approaches a singular constant.

Let \(v_*\) minimize \(F_{a,u}\) on the disk (the minimizer need not be at the collinear origin). On each permitted ray \(v=v_*+re\), its one-sided derivative is at least cr by strong convexity and minimality. Every set \(F_{a,u}\in[b,b+\delta]\) therefore occupies at most \(2\delta/c\) in the coordinate \(r^2\) along that ray. The planar polar element is \(d(r^2)d\theta/2\), so its area is at most \(2\pi\delta/c\). This works for arbitrarily narrow intervals even when the minimum shifts at order a². Integrate bounded u, the bounded thermal factor and the fixed momentum annulus. The full original source's outgoing timelike tube mass is at most \(C\delta\), uniformly for all sufficiently small nonzero a, all p on the annulus and all allowed B. Spatial infinity is used only for the continuum momentum-area integration; no spatial finiteness of the absolute heat trace is assumed.

## 3. The power is sharp in this gapless comparator

For \(q/4\le u\le3q/4\), near \(v=0\), both constituents are bounded away from zero. Direct expansion of the exact clock gives
\[
 F_{a,u}(0)=q-a^2 d(n)[u^3+(q-u)^3]+O(a^4),\qquad
 d(n)=(1+\sum_i n_i^4)/24\ge 1/18.
\]
For every transverse ray \(v=re\) from the collinear origin, uniformly in direction and u, the gradient at r=0 is \(O(a^2)\), the radial Hessian is bounded above and below by positive constants on a fixed small radius, and the crossing values of \(q+\delta/2,q+\delta\) are attained at radii comparable to \(\sqrt{a^2+\delta}\) (choose \(\delta_0\) small). For precision, the Taylor bound there is a negative \(a^2\) depth of size between two fixed multiples of \(a^2\), an \(O(a^2r)\) linear error, and a positive quadratic between fixed multiples of \(r^2\). First shrink the fixed radius so the linear error is a small fraction of depth; then bound the two crossing radii. Their distance from zero is at least \(c'a\); in this region the radial slope is positive and bounded above by \(C r\). Hence the full shell occupies at least \(c''\delta\) in transverse polar area. On this compact co-propagating neighborhood the sum of squared E+B creation amplitudes is bounded below, using the nonzero exact parallel continuum contraction for matching transverse polarizations and uniform convergence of actual placement factors. Bose factors are at least one, and the fixed separated anchor stays positive. Integrate a fixed-sized longitudinal interval to obtain \(c\,\delta\) uniformly. This does not require evaluating a Fourier transform or differentiating an approximate line at its front.

At finite L the periodic momentum grid has mesh \(2\pi/L\). Cover each contributing mode by its disjoint centered grid cube; a cube changes \(F\) by at most \(2\sqrt3\,\pi/L\) by the exact Lipschitz bound. All such cubes are in the preceding widened strip on a fixed compact set. The normalized count gives the upper \(C(\delta+1/L)\), with harmless fixed constants on the p-annulus. The width expansion may reach below q, but it is used only to count the creation modes already selected above q, not to reintroduce physical scattering. This finite-L bound does not exclude narrower isolated atoms. For the exact positive shell functional, its weighted dyadic series \(\sum_j \delta_j^{-1/2}\mu(I_{\delta_j})\) is uniformly finite at infinite spatial volume; for finite L this argument only pays a truncation at e.g. \(\delta_j\gtrsim L^{-1}\). It is not the earlier two-sided, single-center finite-torus diagnostic (which can diverge on selected refining sequences). The order and the distinction between one-sided and two-sided filters matter.

## 4. Consequence for interacting work

This estimates real lattice shell **weight**, not only resolution, but only for the declared free comparator. It succeeds in precisely a massless theory, whose own trace is zero. The missing interacting analogue is a quantitative, source-weighted bound on collective physical transitions, not a componentwise velocity calculation or independent photon picture. No identification of compact Wilson neutral states with these oscillators is used. Log-soft gapless measures, hidden states, coherent curvature, signed source normalization and neutral transmission remain relevant. In particular no transfer of the transverse area bound, fixed-volume all-scales claim, exact Wilson stress estimate, inverse-5/2 moment, null exclusion, or common gap follows. The main research priority remains the actual normalized compact source at fixed physical scales.

[Verification fixture](verify-lattice-maxwell-positive-shell-coarea.mjs) checks exact clock Lipschitz and curvature numerically on non-axis momentum directions, tests that exact scattered frequencies never enter this side, and solves exact lattice creation-shell crossings for multiple mesh/width ratios. Numeric fixtures corroborate the analytic estimates only. Internal only; no external review or originality claim.
