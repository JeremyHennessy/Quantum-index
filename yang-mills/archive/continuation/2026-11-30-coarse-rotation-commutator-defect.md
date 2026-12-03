# Commutator-controlled defect in the nonlinear coarse score

Research only, actual one-step SU(2) nonlinear cutoff with any frozen exterior. The [exact common-centralizer score](2026-11-30-cutoff-coarse-score-centralizer.md) required exact commutation. Here arbitrary exterior gets a weak error bound without assuming differentiability at cutoff ties. No statement proves the error small for general Wilson exteriors.

In the private-link coordinates of [the cutoff construction](https://hexagonmath.org/pdf/2610.00341v5), set g'=Qg and ell_a'=Q ell_a, Q=exp(t X). Then the second relative family k_a=g^(-1)ell_a w_a is unchanged. The first family differs by
     
    h'_a - h_a = g^(-1)(Q^(-1) u_a Q-u_a)ell_a.
     
Its Frobenius norm is at most |t| |[u_a,X]| by integration along conjugation, using unitary invariance. The logarithm on its active ball can be extended smoothly as in the transition-volume note, so the map (h,k) -> exp(chi N) is globally Lipschitz in product distance. Here chi is the Lipschitz cutoff of the maximum distance, N is the average of the bounded extended logs, and exp has bounded derivative on the compact relevant range. Consequently the true shifted output differs from Q C by at most
     
    K |t| sum_a |[u_a,X]|.
     
One can use Frobenius or group geodesic distance at the cost of a fixed constant. This bound is global across cutoff branches, including ties; it is not from differentiating the maximum.

For a finite array of groups let V be the simultaneous original-link left-translation flow, D its intended coarse left-translation derivative, mu the Wilson law conditioned on the frozen exterior, and T=sqrt(beta) E_mu[V A | C]. Let L_i(f) bound the directional Lipschitz constant of a real smooth coarse test f in its i-th variable for unit-speed motion. Replacing the shifted coordinates one at a time and applying full-Haar integration by parts to f(C) gives
     
    | E_mu[D f(C)] + sqrt(beta) E_mu[f(C) T] |
       <= K sum_i L_i(f) sum_a |[u_ia,X_i]|.
     
For example, the identity with the actual fine derivative follows by the change of variables formula for the bounded Lipschitz composite f(C); along the flow it has bounded difference quotients, and the density derivative can be taken separately. The displayed defect estimate then follows by comparing the two difference quotients before taking the limit. No distributional derivative of a cutoff seam is needed. The projected T retains the same subGaussian bound from conditional Jensen and the unconditioned-at-fixed-exterior Wilson score identity. Only when the error vanishes is T established as the corresponding normalized coarse score. Right rotations have the symmetric estimate using the w_a family.

The defect naturally asks for bounds on commutators of transported path holonomies, weighted by the coarse test, rather than control of a global link chart. Near-commuting controls make the error small; for unrestricted exteriors, iterated blocking, or infrared test families, an appropriate quantitative bound is still missing. A numerical check of 120 finite noncommuting coordinate fixtures found output displacement errors as large as 0.07677 radians when applying the exact equivariance formula outside its centralizer hypothesis; the explicit error term is necessary.
