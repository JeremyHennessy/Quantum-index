# An isotropic Wilson extreme-angle obstruction with conditional counting

Research note, 2026-11-30. This addresses the actual isotropic four-dimensional SU(2) Wilson measure at large beta, unlike the fixed-spacing transfer expansions. It is an obstruction to uniformly small plaquette charts, not a continuum existence or gap argument. The mechanism is from Bhattacharjee, Bhattacharya, Lockwood and Romanov, [Proposition 12.60 in the cited version](https://hexagonmath.org/pdf/2610.00341v5). Their proof obtains a coarse e^(-3 beta) lower bound for a restricted cutoff range. Here we keep the exact one-link comparison tail and use a conditional count bound; no claim of literature priority.

Use action beta times the sum of half-traces, each plaquette once. Write theta_p in [0, pi] for the conjugacy angle so that half-trace = cos theta_p. Fix a set of test plaquettes of the same orientation anchored at a 3-sublattice in a four-dimensional torus of side L (discard the unfilled remainder to avoid wrap collisions). The same arrangement works strictly inside a box with arbitrary exterior. Designate the same corresponding edge on each plaquette. None of the test plaquettes contains another test edge, and no elementary plaquette contains two designated edges. The number of tests is M = floor(L/3)^4 on the torus, or of order b^4 in an interior box with side b.

## Conditional lower bound and counts

With all other links fixed, a designated link is a unit quaternion with density proportional to exp(k h·u), 0 <= k <= 6 beta. Right or left multiplication and inversion map the tested plaquette to the same kind of density with a potentially different center h. For any concentration k the probability of a good cap about identity is largest when h is identity: write the increasing radial density as a positive superposition of indicators of concentric spherical caps about h; their intersections with the good cap cannot exceed the smaller cap's volume, attained when centered together. In that aligned case the good probability increases in k, since its k derivative is a covariance of two nondecreasing functions of cos theta. Therefore the exact comparison probability for a bad angle theta_p > rho is
     
    p_beta(rho) =
      integral_rho^pi exp[-k*(1-cos theta)] sin²(theta) dtheta
      / integral_0^pi exp[-k*(1-cos theta)] sin²(theta) dtheta,
      k = 6 beta.
     
Condition on all links other than the designated ones. The remaining conditional law factors, because no action term contains two of these links. The bad indicators are independent given this conditioning and each has probability at least p_beta. By elementary uniform coupling their sum stochastically dominates Binomial(M,p_beta), including after removing the conditioning. This is uniform in a frozen exterior; it says nothing about independence of general plaquettes. In particular the all-good probability is at most exp(-M p_beta); when M p_beta grows, the probability of fewer than M p_beta/2 bad witnesses is at most exp(-M p_beta/8).

## Lower estimate on the extreme angle at logarithmic coupling

Fix a cutoff 0<rho<pi. For x = 1-cos theta the radial measure is sqrt(x(2-x)) dx on [0,2]. At a fixed positive lower limit x_rho, dominated convergence after x=x_rho+y/k gives the numerator asymptotic e^(-k x_rho) sin(rho)/k. At zero, x=y/k gives the denominator asymptotic sqrt(pi/2) k^(-3/2). Thus
     
    p_beta(rho) ~ sqrt(2/pi) sin(rho) sqrt(6 beta)
                   exp[-6 beta(1-cos rho)].
     
If beta = B log L + O(1), B>0, and 6 B(1-cos rho) <= 4, the number of bad test plaquettes diverges in probability. Equality is included: M p_beta then grows at least as a constant times sqrt(log L). For the one-loop coefficient B = 11/(3 pi²) in the convention used in the cited note, this includes the angle arccos(1 - 4/(6 B)) = 2.4889365 radians (142.606 degrees). This is a *lower* bound on the extremes under that specified coupling sequence, not the limiting maximum or an upper-tail estimate, and does not apply at the equality angle to arbitrary subleading changes in beta. For a chosen subbox with b = L^alpha and fixed alpha>0, replace 4 by 4 alpha in the same calculation. If beta=B log L + o(log L), the strict inequalities still work; at equality use the exact criterion 4 log b + (log beta)/2 - 6 beta(1-cos rho) -> +infinity.

Numerical cross-check: scaled direct one-dimensional quadrature at k=6000 gave exact-tail/asymptotic ratios 1.001074, 1.000132, 0.999979 and 0.999703 at angles 0.4, 1.2, 2 and 2.4889365 respectively. The proof does not use these numerical ratios.

Implication for the next work: small bad *density* and a vanishing all-good probability can coexist. A multiscale cutoff estimate must carry exceptional local regions in the actual measure; it cannot discard all configurations containing one bad plaquette at the logarithmic coupling. The result does not estimate the effect of a defect on a coarse observable and does not give a uniform conditional upper bound for a particular exterior.
