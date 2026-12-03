# Finite-degree even Wilson words have a stronger exact Haar moment mixture

**2026-11-30. At most degree 2k in each selected link. Stronger coupling dependence, but still conditional on a useful surgery criterion.**

The [all-even heatbath](2026-11-30-even-link-area-haar-refresh.md) has a sharp pointwise Haar weight that can be exponentially small in β. A Wilson word term of bounded multiplicity need not compare arbitrary functions of the selected link. In its finite even polynomial space an exact Haar *moment* component can be much larger.

## One-link polynomial domination

Let \(\nu_z\) be the actual S³ Wilson heatbath with tilt \(e^{z t}/Z_1(z)\) along an arbitrary axis, with \(t\) the corresponding coordinate. Let \(\mathcal V_k\) be the restrictions to S³ of even real polynomials of coordinate degree at most \(2k\). For F∈\(\mathcal V_k\) with \(F\ge0\) on S³, average the transverse S² at fixed t. Terms odd in transverse coordinates vanish, and the remainder is an even polynomial in t of degree at most 2k, or a polynomial \(P(u)\) of degree at most k in \(u=1-t^2\). It is nonnegative on [0,1]. These azimuthal averages suffice for both Haar and \(\nu_z\) integrals. The Haar law of u has density \((2/\pi)u^{1/2}(1-u)^{-1/2}\).

Put \(r=(1+z)^{-1}\). The normalizing factor satisfies \(Z_1(z)\le3 e^z(1+z)^{-3/2}\). For z≤1 this follows from \(Z_1\le e^z\); for z≥1 the radial integral at \(v=1-t\) is bounded by \((2/\pi)e^z\int_0^\infty e^{-zv}\sqrt{2v}\,dv\). On \(0\le u\le r\), \(z(1-\sqrt{1-u})\le1\), so the even density is at least \(r^{-3/2}/(6e)\). Therefore \(\nu_z(F)\) is at least \((2/\pi)(6e)^{-1}\int_0^1 P(rv)v^{1/2}dv\).

The standard Markov polynomial derivative bound on [0,1] gives \(\|Q'\|_\infty\le2 k^2\|Q\|_\infty\) for \(Q(v)=P(rv)\). Over an interval of length at least \(1/[4(k+1)^2]\) about a point attaining the maximum, Q is at least half its maximum. Even at the worst location next to zero, the \(v^{1/2}\)-weighted integral over that interval gives
\[
 \int_0^1 Q(v)v^{1/2}dv\ge \|Q\|_\infty/[24(k+1)^3].
\]
Chebyshev extrapolation from [0,r] to [0,1] bounds \(\|P\|_{\infty,[0,1]}\le(4/r)^k\|Q\|_\infty\). This is the extremal comparison with \(|T_k(2/r-1)|\): a polynomial exceeding that at an exterior position would give a difference alternating at the k+1 extremal Chebyshev points plus an extra exterior zero. The stated estimate also covers constants. Combining these inequalities and \(\mathrm{Haar}(F)\le\|P\|_{\infty,[0,1]}\) yields
\[
 \nu_z(F)\ge\epsilon_k(z)\,\mathrm{Haar}(F),
 \qquad \epsilon_k(z)=\frac{[4(1+z)]^{-k}}{72\pi e\,(k+1)^3}.
\]

## An exact mixture for the relevant moments

The residual linear functional \((\nu_z-\epsilon_k\mathrm{Haar})/(1-\epsilon_k)\) is positive on all nonnegative functions in \(\mathcal V_k\) and has value one at the constant. It is represented on this finite-dimensional space by a probability on S³: the vector of its evaluations on a basis lies in the compact convex hull of the point-evaluation vectors, because a separating functional would be a polynomial whose expected value exceeds its maximum or is below its minimum. Thus on \(\mathcal V_k\) the heatbath is **exactly** a Haar/probability mixture. This is not a decomposition of the true density for arbitrary observables. For applications to independent selected links one can work directly with the positive normalized functionals, applying the product mixture identities conditional on the remaining fields. Both norm bounds and positivity survive each step, and no particular residual probability needs to be chosen for the inequalities.

This dependence on z has the sharp fixed-k power: take \(F=(1-t^2)^k\), for which the largest possible Haar moment weight is at most \(\nu_z(F)/\mathrm{Haar}(F)\sim 2^k(k+1)!z^{-k}\) as z→∞. This follows from the radial variable \(z(1-t)\) tending to the shape-3/2 gamma under the tilt, while \(\mathrm{Haar}[(1-t^2)^k]=(3/2)_k/(2)_k\). Four radial checks through z=1000 reproduce \(z^k\nu_z[(1-t^2)^k]\) tending to \(3,15,105\) for k=1,2,3.

For the actual selected Wilson links use \(z\le6\beta\). At logarithmically running β this means even degree \(2k\) with \(k=o(\log(1/a)/\log\log(1/a))\) has a uniform lower Haar moment label probability \(a^{o(1)}\) in the logarithmic sense. A chain-length pool of order \(a^{-1}\) eligible, conflict-independent links already has a diverging guaranteed mean label count. More generally \(k\le c\log(1/a)/\log\log(1/a)\) permits such a count when \(c<1\) (use the conservative lower floor above). This differs from the unrestricted-even pointwise minorant, which by itself required wider sets.

The [exact surgery condition](2026-11-30-doubled-link-haar-surgery.md) is still necessary: enough labels help only if they eliminate or turn the relevant term into a common, controlled residual. The full reference sum has no proved bound on how many eligible links have this degree, or how its neutral configurations reconnect. The signed calibrated denominator remains separate. This result improves a local integration tool without upgrading the physical trace decay bound.
