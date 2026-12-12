# The full signed Wilson commutator beyond the coarse physical cone

December 12, 2026 UTC · Track A D1/C · exact base 1b32d4f716ff86d3c255e91ee8579d45197f2b92 · research only.

**Result.** In the actual time-refined SU(2) Wilson theory, the complete signed local Hamiltonian-cell commutator is exponentially small in the *balanced Gibbs Hilbert norm* outside the already established tilted rotor cone, with explicit weak-coupling constants. Along qualified spatial refinements, this proves vanishing at fixed physical separations outside the **coarse** cone, even after polynomial source normalization and spatial smearing. The norm bound controls the commutator itself in the thermal space, not just its thermal expectation. The speed is still the older coarse bound \(3.642\,\ell\sqrt{\gamma/\kappa}\), not the physical relativistic light speed, and the connected covariance and near-light-cone signal remain open.

## 1. Keep the exact time-refined signed cell and balanced norm

Use \(b=\sqrt{\kappa\gamma}\ge2,\ r=\sqrt b,\ t_*=\sqrt{\kappa/\gamma},\ v=\ell/t_*\) uniformly bounded above, original \(B\ge4t_*\), and the dyadic spatial tori with \(\log b/L\) bounded from the [instantaneous magnetic endpoint proof](2026-12-12-wilson-magnetic-endpoint-bridge.md). Take the time-continuum limit first. The physical Hamiltonian is the full Gauss-invariant restriction of the compact rotor, not a truncated evolution. Let F, G be two fixed supported local real signed cell stencils in the terms \(\ell C_e/(2\kappa)\) and \(\ell\gamma h_p\), with bounded coefficient sums and supports within a fixed number of links of their assigned centers. Their true same-period left and right weighted \(S_4\) norms are uniform by the [electric guard](2026-12-12-wilson-adaptive-electric-guard.md) and the magnetic endpoint. Write \(\rho_B=e^{-BH}/Z\) and \(\|A\|_{\mathrm{bal}}=\|\rho_B^{1/4}A\rho_B^{1/4}\|_2\). These products are defined by their weighted ideal closures, retaining the original imaginary-period Gibbs state and all common energies.

For the probe only, cap the ordinary electric labels at \(R=\lceil r U\rceil,\ U\ge1\). Leave the magnetic multiplier unchanged and evolve the capped source with the **full** \(H\). Uniform weighted norms of the difference \(F-F_R\) and \(G-G_R\) are at most \(C e^{-U/32}\) by the weak-coupling electric guard. Left and right weighting costs are invariant under actual real-time translation. Thus Schatten Hölder, applied to both commutator orderings and to each cap replacement, gives
\[
 \big\|[F,\alpha_t(G)]-[F_R,\alpha_t(G_R)]\big\|_{\mathrm{bal}}
 \le C e^{-U/32}.
 \tag{1}
\]
Here and below no high common thermal state is omitted, and the electric and magnetic signs are kept.

## 2. Explicitly price the capped rotor propagation at weak coupling

Use the exact [tilted rotor Volterra comparison at q=3](2026-12-12-wilson-tilted-link-cone.md#1-tilt-the-exact-local-force-graph-before-taking-absolute-spatial-suprema). For two source centers at torus distance d, put \(\Delta=d-3.642 v |t|\). Shifting to the finite link supports changes the exponent \(3d/\ell\) only by a bounded constant. In its two stages the scalar conversion factor \(\kappa\Omega=\sqrt{3S(3)}\,\sqrt{\kappa\gamma}\) is a fixed numerical multiple of b; that factor is retained explicitly rather than hidden in a spacing-dependent constant. For a right probe \(G_R\), the initial \(x\)-block cost is \(C[(1+R)^2/b+b]\), and the initial angular derivative cost is \(Cb\): the electric cap commutes with link rotations, while a derivative of a magnetic plaquette costs \(C\ell\gamma\le Cb\). Consequently the propagated x-block at a left link is at most \(C[(1+R)^2/b+b+1]e^{-3\Delta/\ell}\), and the corresponding angular derivative block is at most b times that cost.

For a left electric cap, the original character kernel costs \(C\ell(1+R)^4/\kappa\le C(1+R)^4/b\) and one angular derivative block, as in the [rotor cap argument](2026-12-12-wilson-rotor-second-order-cone.md#3-solve-the-actual-bounded-comparison-and-recover-the-electric-observable). The left magnetic multiplication costs \(Cb\) times the x-block. With \(R=\lceil\sqrt b U\rceil\) these estimates and the original torus folding give
\[
 \big\|[F_R,\alpha_t(G_R)]\big\|_{\mathrm{op}}
 \le C b^3(1+U)^6 e^{-3\Delta/\ell}.
 \tag{2}
\]
All constants are uniform in b and B in the declared class, and in spatial volume. The bounded-operator-to-balanced inequality \(\|A\|_{\mathrm{bal}}\le\|A\|_{\mathrm{op}}\) follows directly from \(\|\rho_B^{1/4}\|_4=1\); in particular it does not insert a dimension or trace factor.

For \(\Delta>0\) choose \(U=1+\Delta/\ell\) in (1)–(2) and absorb the sixth power in part of the exponential. In the remaining region use the direct uncut Gibbs \(S_4\) product bound. With numerical \(c>0\) and uniform C this proves
\[
 \big\|[F,\alpha_t(G)]\big\|_{\mathrm{bal}}
 \le C\min\left\{1,\ b^3 e^{-c(d-3.642v|t|)_+/\ell}\right\}.
 \tag{3}
\]
The right-hand side bounds the complete signed original commutator in a source norm, not only the scalar retarded response. It can be tested against any balanced-norm normalized witness by Cauchy–Schwarz, without assuming that witness is supported in an electric band. We do not assert an operator-norm bound for the unbounded uncut observables.

## 3. A fixed physical separation consequence and the surviving problem

Let two compact physical support sets and a compact set of real-time separations satisfy \(d_{\rm tor}-3.642v_{\max}|t|\ge\varepsilon>0\) uniformly along the refinements. Suppose \(\log b=o(1/\ell)\), which includes the usual logarithmic weak-coupling scale. Then (3) tends to zero faster than any \(\ell^N\) on this region. For spatial smears whose coefficient L1 sums grow only polynomially in \(1/\ell\), multiply (3) by the two coefficient L1 sums and keep uniform \(\varepsilon\); the result still tends to zero. In particular ordinary compact smooth spatial cell smearing with factors \(\ell^{-4}\) inside an \(\ell^3\) Riemann sum has such polynomial growth. Centering by any scalar leaves the commutator unchanged. This gives a fixed physical-region locality test of genuine interacting Hamiltonian cells and their polynomially normalized commutators, whether or not their full correlations converge. It establishes neither continuum existence nor an identification of a new local source with the frozen physical trace.

The already proved unsigned axial floor for the tilted graph remains; no retuning is used to reach the relativistic null cone. Neither commuting observables nor a bounded retarded response implies small connected equilibrium covariance outside their cone. The argument retains spectral temperature weights rather than estimating their low positive differences. Transverse Maxwell, logarithmically softened gapless examples and hidden neutral propagation are compatible with (3); no inverse-5/2 moment or common physical threshold follows. The remaining decisive task is the source-specific signed response near or inside the physical cone, or a directly controlled exterior-mean covariance. Do not report the coarse commutator locality as a normalized stress or mass-gap proof.

[Reproducible scale and margin checks](verify-wilson-refined-outer-cone.mjs): 720 cap scale cases, 45 exponential margin cases and 500 two-factor contractions. These are supporting algebra, not numerical gauge field simulations or an external referee.
