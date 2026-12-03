# A continuous non-Abelian Wilson Hessian instability at arbitrarily small plaquette angles

**Scope:** exact finite-torus obstruction to a pointwise uniform Bakry–Émery lower bound for the actual center-quotient density with its product Haar metric. It probes the strictly local term left by the [quotient Hessian reduction](./2026-12-01-actual-quotient-effective-hessian.md). It neither disproves an averaged estimate nor addresses physical gap existence.

Give each SO(3) link the bi-invariant metric locally inherited from the unit quaternion sphere. On the isotropic torus take translation-constant SU(2) lifts U₁=exp(ε i), U₂=exp(ε j), all other forward links identity. Vary along a product geodesic by replacing the first two links everywhere by exp((ε+t)i) and exp((ε−t)j). The 12 plaquette trace becomes, identically at every site,

    r(t)=1−2 sin²(ε+t)sin²(ε−t)
        =1−2(sin² ε−sin² t)².

All other plaquette traces equal one. For sufficiently small ε and t all lifts have positive traces, so their sign fiber is unfrustrated (and has trivial reference flux in this chart). At t=0 every plaquette has vanishing first variation, but r″(0)=8 sin² ε>0. The physical curvature angle for the 12 holonomy is 2 arcsin(sin² ε), which is O(ε²).

## Exact continuous-density second derivative

Let K be the log-density after summing the center link signs. Along this geodesic the sign covariance term in its Hessian vanishes identically at t=0, because all first variations are zero. Therefore

    K″(0) = 8 β sin² ε Σ_{p of direction 12} E[T_p | Q].

For an unfrustrated fiber at nonnegative couplings J_p=βr_p, expand each sign weight as cosh J_p (1+(dσ)_p tanh J_p) and average over independent fair link signs. The surviving products indexed by incident-even plaquette subsets have nonnegative coefficients. For each p, differentiation of log partition in J_p is at least tanh J_p: the derivative of the remaining log of a polynomial with nonnegative coefficients in tanh J is nonnegative. This proves the pointwise lower bound E[T_p|Q]≥tanh(βr_p), without any smooth-phase mixing theorem.

The tangent has squared product norm 2V with V the number of lattice sites. It is orthogonal to the ordinary local site gauge orbit at this point: along each active link direction the right gradient generator commutes with the base link, so its pairing with a gauge tangent reduces to a sum of site differences, vanishing by periodicity. The effect is not a gauge-vertical test. In particular the normalized log-density Hessian in this tangent is at least 4β sin² ε tanh(βr(0)).

The product metric Ricci tensor is 2g, so the Bakry–Émery tensor for density exp K, in this unit direction, is at most

    2−4β sin² ε tanh[β(1−2 sin⁴ ε)].

This is negative for fixed arbitrarily small ε at large β. More sharply, ε=c/√β with any c>1/√2 makes its limsup 2−4c²<0 while every plaquette angle is O(1/β). This occurs in an arbitrarily small curvature chart at the physically relevant growing beta, not just at a disallowed rough plaquette. For any fixed admissible ε,β with a strict inequality the obstruction persists on an open neighborhood by smoothness. No probability lower bound over the growing regulator is asserted. The product-metric conclusion does not address a different adapted metric or integrating out this direction at another scale.

In the free Abelian quadratic comparator this commutator term is absent: constant potentials have zero discrete curl along the entire geodesic, rather than the strictly signed second variation above. This is a concrete place where local compact noncommutativity survives after controlling sign mixing. It gives the wrong sign for a uniform convexity shortcut, not the sign of the long-distance interacting correlation. Next test whether this instability has a *source-weighted* effect at low physical momentum, or whether a block integration with a concrete gauge-covariant norm can remove it on the actual measure. A pointwise Hessian proof in an unweighted smooth-plaquette chart is ruled out.

Independently checked 289 noncommuting quaternion products against the exact commutator scalar, maximum error 3.34×10⁻¹⁶. The Hessian derivative and sign expectation bound are analytic.