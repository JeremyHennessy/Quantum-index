# Exact conditional bridge exchange preserves the unpaid connected signal

December 21 UTC · Track A C/D1 · a mechanism falsification at the original Wilson period, with a quantitative fixed-spatial-regulator estimate and a physical transverse comparator.

## 1. The exact stitch works, but leaves the connected term intact

Use the finite, periodic, isotropic compact Wilson law. Cut in the time direction along whole spatial slices, retaining the tangential links on the cuts and all fields outside the disjoint open collars. Assign crossing/time-like links to their corresponding collar, and keep a temporal or spatial action mark entirely within one closed collar (a retained boundary-only part is allowed). No elementary Wilson plaquette then involves unretained variables in two different collars; the product Haar law and the full Wilson density show that collar interiors are independent conditional on this retained exterior H. This also follows by composing the positive Wilson kernels obtained by integrating the intervening temporal links, retaining the original number of steps. Do not replace the normalized marked source by an unnormalized link reading.

Given H, independently draw two replicas of the collar interiors from the *same* conditional law. Swapping any complete collar between these replicas preserves their joint law exactly. This is not an assertion about swapping interiors from two independently sampled exteriors. It pays the overlap/admission problem of the unconditional exchange, without any rare-cost comparison.

For signed square-integrable marks F and G localized in distinct collars, put f(H)=E[F|H], g(H)=E[G|H]. Exactly
```
 Cov(F,G) = Cov(f,g).
 E[(F_1 - F_2)(G_1 - G_2)] = 0
```
where F_i,G_i are evaluated in replica i. More generally a kernel exchanging or redrawing the collars while preserving H and the conditional law cannot change f or g. An estimate that only sees the change under such a kernel, even with acceptance one, has no direct control of the original separated correlation. This equality applies to signed combinations of actual Wilson action marks on those separated supports, with the exact multiplicative source normalization; it is not a bound on their complete contact-subtracted spectral measure. A viable interacting mechanism must act on or directly estimate the law of the retained values. The equality alone is a conditional independence identity, not a new mass-generation mechanism.

## 2. Quantitative retained variance at fixed spatial regulator

For the [Wilson/Kogut–Susskind Hamiltonian](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) H_W=-alpha Delta+V on the physical invariant subspace of the compact finite spatial regulator, use its stationary Euclidean loop at the actual period B. The gauge-averaged heat kernel is positive, composes on gauge orbits, and implements the physical trace. Let F=f(U_0) for real smooth gauge-invariant multiplication f, and retain the slices at plus/minus d, with 2d <= B/2. Retaining more outside variables only reduces prediction error. The midpoint estimator (f(U_-d)+f(U_d))/2 yields
```
 E Var(F|retained) <= L(d) = (3/2) C(0)-2 C(d)+(1/2) C(2d)
                         <= d alpha E_B |grad f|^2,
 C(t) = Tr_phys(e^(-(B-t)H_W) f e^(-t H_W) f)/Z.
```
For the second inequality, pair spectral levels. Every positive gap lambda contributes a nonnegative multiple of e^(-lambda t)+e^(-lambda(B-t)); diagonal and degenerate pairs are constant. Each pair's C'' decreases up to B/2, so L''(d)=2[C''(2d)-C''(d)]<=0. Sum the pairwise tangent inequalities with no cutoff on common energies. The derivative at zero is L'(0)=-C'(0)=alpha E_B|grad f|² by the physical Gibbs double commutator, as justified in the [unconditional seam control](2026-12-21-wilson-neutral-seam-overlap.md). The heat trace and smooth form bound justify the finite first form moment. Equivalently the retained variance is at least Var(F) minus this explicit debit. Multiplying the source by a physical normalization multiplies the debit by its square; there is no uniform physical bound here when this form norm grows, and no claim about an electric action mark being a time-slice multiplication operator.

## 3. The physical transverse Maxwell/oscillator check

One real transverse Maxwell mode at nonzero momentum is a periodic oscillator of frequency omega; the same calculation covers a massive Gaussian mode. Its period-B covariance is
```
 c(t) = (e^(-omega t)+e^(-omega(B-t)))/(2 omega(1-e^(-omega B))).
 v = Var(X_0 | outside(-d,d)) = tanh(omega d)/(2 omega).
```
The second line follows either by Dirichlet inversion of -d²/dt²+omega² on the collar or from c(0)-2c(d)^2/[c(0)+c(2d)]. The conditional mean M is independent of the centered Gaussian bridge fluctuation with variance v. For the centered quadratic X_0²-c(0), the retained predictor is M²-(c(0)-v), and the fraction of the full equal-time variance erased by projection is
```
 2r-r²,  r=v/c(0)=tanh(omega d)tanh(omega B/2)<= B d omega²/2.
```
Scaling the quadratic by the magnetic curl factor on that mode does not change this fraction. At fixed B and collar length, soft transverse modes retain asymptotically their entire quadratic variance. At separated cuts the *full* connected quadratic covariance 2c(t)^2 is exactly reproduced by the exterior predictors, by the first identity and Wick's rule. The comparison neither drops other degrees of freedom nor uses a gauge artifact: on a finite Maxwell torus all other independent real modes can be left unchanged. The same exact factorization holds in an extensive product of massive oscillators, so it does not impose a global heat-trace restriction on gapped systems.

The explicit loss is a small **innovation** even in a genuinely gapless comparator; it is not small surviving covariance. In particular neither a logarithmically improved gapless spectrum nor an unseen ordinary neutral mode can be excluded by acceptance or by these local prediction costs. Coherent retained curvature was not filtered or removed; its correlations are precisely what are not estimated. No relative rare-field error or Wilson-loop perimeter substitution enters. Nothing here proves the inverse-5/2 moment, a scalar threshold, or dense physical coverage.

## Reproduction and next step

The companion [fixture](verify-wilson-conditional-stitch-2026-12-21.mjs) checks exact conditional products on closed positive-transfer finite loops (integer arithmetic), the thermal spectral tangent bound and independently evaluates Gaussian endpoint conditioning; 9,549 assertions passed. The fixture is not an independent Wilson simulation or external review.

Together with the vanishing overlap under unconditional exchange, this closes both versions as stand-alone mechanisms. Do not invest another pass in rearranging or improving the acceptance of fixed-exterior stitches. Seek an interacting bound on the original signed connected magnetic response via retained-value dynamics or a direct vacuum-anchored source inequality, benchmarked against the sharp transverse Maxwell shell. Track B and the frozen manuscript are unchanged.
