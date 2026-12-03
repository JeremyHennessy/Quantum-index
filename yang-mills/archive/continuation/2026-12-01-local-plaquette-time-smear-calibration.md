# Time-smear calibration for a local plaquette-square packet

**December 1, obligations B/C/D.** Exact transverse continuum Maxwell negative control for the new local-curvature direction; exact finite-regulator criterion for using a similarly smeared actual Wilson packet. Neither part asserts that Wilson satisfies the physical normalization bounds, or that a continuum mass gap exists.

## The local square is a different packet

Let f be real smooth compactly supported in R³ with integral nonzero. Take the spatial smear of the **local** free Maxwell Wick square, S_f=∫f(x):F₁₂(x)²:dx, not the square of an already spatially smeared field in [the last comparator](2026-12-01-fixed-delay-packet-negative-controls.md). Interpret its positive-time Euclidean two-point function before claiming a sharp-time Hilbert vector. With fhat(k)=∫e^(−ik·x)f(x)dx and m(k)=(k₁²+k₂²)/(2|k|), the transverse propagator and Wick pairing give

    C(t)=2∫ e^(−t(|k|+|p|)) m(k)m(p)|fhat(k+p)|² d³k d³p/(2π)^6.

The nonnegative kernel distinguishes a genuine covariance from a coincident subtraction; paper background for four-dimensional free vector correlations: [Osborn–Petkou](https://arxiv.org/abs/hep-th/9307010).

For t→∞ scale both k and p by 1/t. Homogeneity, the bounded Fourier transform, and radial domination give t⁸ C(t)→2|fhat(0)|²/π⁴. At short time use K=k+p and u=tk, so only the relative momentum grows while f controls K. Dominated convergence follows for 0<t≤1 from m(u)m(tK−u) exp(−|u|−|tK−u|) ≤ const·|u|(|u|+|K|)e^(−|u|) and the Schwartz decay of fhat. The result is

    lim_(t↓0) t⁵ C(t)
      = 2 ||f||₂² ∫ m(u)² e^(−2|u|) d³u/(2π)^3
      = ||f||₂²/(10π²).

Here ∫(1−n₃²)² dΩ=32π/15 and ∫r⁴e^(−2r)dr=3/4. In particular the positive-separation correlation is well defined, even though the sharp-time local-square packet is not a vacuum vector of finite norm. Spatial support fixed in physical units is not a substitute for temporal smearing.

## Sharp endpoint criterion and why it cannot mimic a mass

Take real integrable g supported in [0,T], of fixed sign and comparable to s^α near s=0, with α>−1. The squared reflected norm of the positive-time smear is ∫ ds dr g(s)g(r) C(s+r). All possible divergence is in the corner s,r≈0. Changing to ρ=s+r and v=s/ρ yields a positive angular beta integral and radial power ρ^(2α−4). Thus it is finite **exactly when α>3/2**; equality diverges logarithmically. At finite positive clearance from the plane no endpoint condition is needed besides integrability.

Write G(E)=∫g(s)e^(−sE)ds. The shifted smeared correlator C_g(t) inserts the multiplicative factor |G(|k|+|p|)|² in the same positive integral. If h is the first nonzero unweighted time-moment order, G(E) has its first nonzero Taylor coefficient at E^h. Dominated convergence with the bound |G(E)|≤const·E^h for E≥0 gives a positive coefficient of t^(−8−2h). Compact support and uniqueness of the Laplace transform guarantee such a finite h for a nonzero g. Consequently the normalized vacuum-vector retention sqrt(C_g(2t+2Δ)/C_g(2t)) tends to one at any fixed Δ>0. Vanishing time moments can make the signal look smaller by changing a power; they do not open a gap. This safeguards the positive test against confusing a filter with an interacting rate.

## Exact Wilson source-norm test at finite regulator

As a proposed actual local scalar channel, take S_a to be the spatial a³-weighted sum of the centered elementary 12-plaquette energies times a specified cutoff-dependent scalar normalization. Use the vacuum-normalized positive ordinary Wilson transfer P_a and denote its stationary connected correlator with integer delay n by C_a(na)=⟨S_aΩ,P_a^n S_aΩ⟩. Define the forward packet ψ_a=aΣ_(j≥1) g(ja)P_a^j S_aΩ with g chosen continuous, nonnegative, supported in [0,T] and behaving like s² near zero. This is an exact physical Hilbert-space packet; there is no coincident term:
    
    ||ψ_a||²=a²Σ_(j,l≥1)g(ja)g(la) C_a((j+l)a).

Two concrete inputs suffice to qualify its norm without assuming decay or a mass:
1. A uniform C_a(na)≤K(na)^−5 for 2a≤na≤2T (or for small na with monotonicity above it, enlarging K). Then the contribution with (j+l)a≤η is O(η^(2α−3)) for α>3/2; use Σ_(j=1)^(m−1) j^α(m−j)^α≤const m^(2α+1). The rest is bounded since g is bounded and compactly supported. This requires no upper bound for C_a(0).
2. One uniform strictly positive separated anchor C_a(2a floor(T/a))≥c>0 in the same normalization and volume/cutoff order. Monotonicity from positive transfer gives ||ψ_a||²≥c·(aΣg(ja))², bounded below at small a. A fixed margin in the anchor time can also be used.

If positive-time values separately converge to a continuous C on compact intervals away from zero, the resulting norm converges by Riemann sums, using monotonicity to upgrade mesh convergence away from zero and the uniform small-corner bound. These are sufficient input conditions, not facts about the actual isotropic Wilson regulator. A positive normalized anchor would validate a source; it would still not bound its fixed physical delay contraction or other channels. In particular Maxwell passes the norm and anchor calibration despite gapless retention.

[Fixture](2026-12-01-local-plaquette-time-smear-fixtures.mjs) checks angular/radial constants, endpoint sums and an explicit first-moment filter; separate internal review checked the sharp Maxwell claims. **Next:** find or falsify a cutoff-stable separated anchor for the actual Wilson plaquette packet and control its short-time norm in the same normalization. Do not claim production of a gap from a normalized packet alone.
