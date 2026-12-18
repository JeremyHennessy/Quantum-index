# A nonlinear Cartan rotor wave through arbitrarily rough common Wilson planes

December 18 UTC · Track A/A1/A3 · Actual **classical** continuous-time Hamiltonian flow of the compact finite spatial Wilson Hamiltonian, on its Gauss surface. This is a dynamical falsification of a uniform fieldwise restoring mechanism due merely to the presence of rough common curvature. It is not a statement about a quantum eigenstate or the distribution of vacuum fields.

## Full compact dynamics on an invariant family

Use a periodic X-by-Y-by-L box with sides at least three, V=XYL, and write the Hamiltonian as H=aΣ_e |P_e|²+κΣ_p(1−Re U_p), with the unit-quaternion link metric and the same a,κ as the continuous-time research convention. Fix a common Cartan generator J of unit length. In the following, all link coordinates are angles in exp(J θ) and all momenta coefficients of J. There are no smallness assumptions on the planar angles or their momenta. Take
```
θ_x(x,y,z)=A_x(x,y)+u_z,   P_x(x,y,z)=B_x(x,y)+p_z,
θ_y(x,y,z)=A_y(x,y),       P_y(x,y,z)=B_y(x,y),
θ_z(x,y,z)=0,              P_z(x,y,z)=0,
Σ_z p_z=0.
```
Here B is any divergence-free periodic planar momentum. Because all adjoint link transports preserve J, the full nonlinear lattice Gauss law reduces on this set to discrete divergence; the z-dependent x-momentum is independent of x and adds zero divergence. All four links of every plaquette share the Cartan group. The derivative of its real trace in any perpendicular Lie direction is zero. The kinetic velocity is 2aP and the free right-trivialized momentum bracket has no self-torque. Thus the full vector field stays Cartan.

The xy plaquette angles are exactly curl A and independent of u; the xz angles are exactly u_z−u_(z+1); the yz angles vanish. At each vertical link the two xz contributions cancel because their sine is independent of x. At each x link their net force is a one-dimensional difference depending only on z. The y-link force is precisely the planar one. The additional x forces sum to zero over z, preserving Σ p=0. These establish full flow invariance in the original system, not just stationarity of an action restricted before variation. The planar motion is the original two-dimensional compact Cartan system and can be arbitrarily rough and time dependent; it evolves independently of the chain. The original potential and kinetic energies both split exactly. In particular the kinetic mixed term is 2a(Σ_xy B_x)(Σ_z p_z)=0. The gauge field difference is not pure gauge whenever the xz plaquette traces change.

Set τ=√(2aκ)t and D u_z=u_(z+1)−u_z. The extra dynamics is the exact periodic rotor chain u''=−D* sin(Du) in τ, where star is the Euclidean adjoint. Its energy is E=||u'||²/2+Σ(1−cos(Du)); the wave contribution to the original signed rest mark (magnetic minus electric, divided by √V) is precisely κXY/√V times S=Σ(1−cos(Du))−||u'||²/2. Comparing two actual trajectories with the same planar initial data, one with and one without u, leaves this wave contribution exactly. No plaquette data are independently resampled and no quadratic action replaces the dynamics.

## Small but fixed link-angle amplitude through one full macroscopic wave period

Take the fundamental initial wave u_z(0)=A cos(2πz/L), u'(0)=0, with the real-angle lift continuous from that initial data. Write ω=2sin(π/L), ū_z(τ)=A cos(2πz/L)cos(ωτ) and E_lin=A²ω²L/4 (the exact quadratic initial energy). For absolute sufficiently small |A| independent of L, E≤E_lin≤C A²/L<1. Continuity and energy conservation prevent any difference from reaching π/2. On that interval of angles, 1−cos d≥c d², so uniformly ||Du||₂≤C√E_lin and ||Du||∞²≤C E_lin. Consequently the forcing f=D*(Du−sin Du) of the error relative to the linear wave satisfies ||f||₂≤C E_lin^(3/2), using ||D*||≤2 and the cubic sine remainder. Linear wave energy with zero error data gives
```
||D(u−ū)||₂ + ||u'−ū'||₂ ≤ C τ E_lin^(3/2).
```
For τ≤2π/ω, dividing by √E_lin yields at most C E_lin/ω≤C A², since Lω≤2π. The cosine energy differs from its quadratic by at most C E_lin²; differences between the two quadratic energies of u and ū cost at most C A² E_lin by the displayed norm estimate. Therefore throughout that full period,
```
S(τ) = E_lin cos(2ωτ) + O(A² E_lin)
```
with a uniform constant in the box and independent of the rough planar background. This is a finite-amplitude controlled approximation, **not** an exact monochromatic trajectory. For all sufficiently small nonzero A it in particular yields opposite signs at τ=0 and τ=π/(2ω), at the original mark's exact normalization κXY/√V. The turnover time is proportional to L in the a=(2κ)^−1 clock. The difference persists in the available signed scalar, not only an auxiliary electric label. Like transverse Maxwell, this invariant system has an acoustic mode, but the nonlinear bound holds through the complete time interval in the actual compact classical equations.

## What is falsified, and what is not

Arbitrarily rough common **reducible** curvature cannot give a uniform fieldwise positive restoring scale for the complete signed response. This also closes a loophole in the earlier static zero-mismatch construction: the configured shared sector can support real two-sided motion over increasingly long lattice time, rather than solely a stationary signal. It does not say that unreduced background fields behave this way or that the effect has adequate vacuum source overlap.

Indeed the gauge saturation of this family is Haar-null: every yz plaquette has holonomy 1, a gauge-invariant condition, and for one ordinary plaquette conditioning on three distinct links fixes the fourth at a single point of SU(2). The compact Wilson quantum ground law on a finite box is absolutely continuous with respect to Haar; there is no nonzero physical L² subspace consisting of wavefunctions supported on these phase-space configurations. Quantum wave packets approaching the family and their transverse nonabelian coupling are **not** controlled by this proof. With ℓ the spatial mesh, the frequency in the a=(2κ)^−1 convention is order 1/(Lℓ) in physical time, not zero at fixed physical box size. No inference about the order of thermodynamic and continuum limits, the original positive measure, inverse fifth, or mass gap follows. To advance, use the actual interacting vacuum measure or spectrum and a source-weighted estimate for transverse nonabelian departures; do not add more smooth or Cartan trajectories as surrogate evidence.

[Fixture](verify-wilson-rough-cartan-rotor-wave-2026-12-18.mjs) checks 11,967 exact incidences, Gauss identities, formal sine force cancellations and energy-split arithmetic, plus non-authoritative small-amplitude numerical oscillator checks. [Prior-work comparison](manuscript-partial-color/PAPER-I-CARTAN-ROTOR-PRIORITY-2026-12-18.md).
