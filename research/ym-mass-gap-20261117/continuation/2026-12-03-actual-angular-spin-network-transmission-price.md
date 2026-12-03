# Exact conditional angular transmission price for definite-spin networks on an actual Wilson cut

December 3, 2026. On the original SU(2) Wilson Gaussian kinetic cut, each occupied angular edge contributes a quantitative transmission loss for a bounded test with **one fixed Peter–Weyl type per edge**. The estimate applies across a dense physical slice and inside qualifying untouched signed-source traces. It prices angular noise for these tests, not the regression of the complete stress trace on the total retained angular field.

## One-link operator and uniform multipliers

In the notation of [dense radial compression](2026-12-03-actual-dense-positive-radial-compression.md), let b=sqrt(beta), beta>=1. The *actual* Gaussian latent conditional on unaveraged endpoint links u,v is z=b(u+v)+xi with xi standard in R^4, independently over edges of a kinetic step. A relative temporal gauge transformation, when used, is included in v. Put w=z/|z| and c=(u+v)/|u+v| when the denominator is nonzero. At fixed radius r, c* w has central density proportional to exp(t Re g), t=b |u+v| r. The value of c at zero is immaterial: then all nontrivial multipliers vanish. The Haar radial separation in this argument is not an assumption of endpoint-tilted independence of angles and radii.

By the SU(2) character formula chi_n(theta)=sin((n+1)theta)/sin(theta), integrating the class density against chi_n/(n+1) gives exactly I_(n+1)(t)/I_1(t); use sin(theta)sin((n+1)theta) = [cos(n theta)-cos((n+2)theta)]/2 and the [modified Bessel recurrence and integral](https://dlmf.nist.gov/10.29). Schur's lemma makes this the scalar on every coefficient of V_n. At t=0 read the continuous limits. Hence for matrix rho_n,
```
E[rho_n(w) | u,v] = k_n(u,v) rho_n(c),
k_n(u,v) = E_r[I_(n+1)(t)/I_1(t) | u,v].
```

We prove a uniform bound rather than using only low t or small-angle asymptotics. Under the law proportional to exp(t x)(1-x²)^(nu-1/2) dx on (-1,1), the expectation of x equals I_(nu+1)(t)/I_nu(t), by differentiating the [integral representation](https://dlmf.nist.gov/10.32.E2). Integration by parts gives (2nu+1)E x=t E(1-x²) <= 2t(1-E x). Thus each consecutive ratio is nonnegative and bounded by (1+(nu+1/2)/t)^(-1). On r<=8b we have t<=16 beta. Writing the product from nu=1 to n and using log(1+y)>=y/(1+y) proves
```
I_(n+1)(t)/I_1(t) <= exp[-n(n+2)/(2(16 beta+n+1/2))]
                  <= exp[-x],  x=min(n(n+2)/beta,beta)/36 .
```
For n<=beta the denominator is at most 36 beta; for n>=beta the displayed exponent is increasing in n and its value at beta is >=beta/36. The complement requires |xi|>6b and has probability p<=(1+18 beta)exp(-18 beta)<=exp(-beta). Since x<=beta/36, p<=1/(1+exp(x/2)); algebra now gives (1-p)exp(-x)+p<=exp(-x/2). In particular for every endpoint configuration and n>=1,
```
0 <= k_n(u,v) <= exp[-min(n(n+2)/beta,beta)/72].
```
The n=0 multiplier is exactly one. No asymptotic Bessel formula or angular endpoint regularity is used.

## Spin-network probes and original-period signed transfer

Let f(w) be any bounded function in the tensor product of the homogeneous Peter–Weyl coefficient spaces for specified labels (n_e) on a set of distinct cut edges, trivial elsewhere. No coefficient count enters: conditional independence and the scalar on each link give the exact identity
```
E[f(w) | U,V,g] = f(c) prod_e k_(n_e)(u_e,v_e^g).
```
This includes gauge-invariant spin networks with arbitrary intertwiner tensors for that fixed label vector. It does not include a mixture of different label vectors with a bound in terms of only the norm of the combined f. The tree case checks gauge covariance: there is no nonconstant separately gauge-invariant function supported on a forest of cut links, since the site actions are transitive on the forest configurations.

Decorate a genuine blank kinetic step by f in its Gaussian integral. For a physical invariant probe the resulting transfer is denoted T_f. Taking pointwise absolute values in the true kinetic integral, then applying the original magnetic weights and Gauss average, gives
```
|T_f(U,V)| <= T(U,V) ||f||_infty exp[-(1/72) sum_e min(n_e(n_e+2)/beta,beta)].
```
There is no requirement that T_f itself be PSD. On a compatible even original period N, the alternating kernel trace for ||T_f||_(S_N)^N pays exactly this factor times the original ||T||_(S_N); real positivity of T and its symmetry suffice for all absolute-value factors. For multiple disjoint genuine steps, keep every marked step as S_N and use the exactly budgeted untouched blank powers and signed windows in the complementary allocation. Hölder preserves the original thermal normalization; the bound multiplies the declared prices. This is not a bound on an operator with changed or independently normalized Wilson law. No marked step is inside the complete support or reserved padding for any original signed window.

Thus the dense angular transmission of one bounded homogeneous test with m nontrivial occupied links is suppressed by exp(-c m/beta). A test with m occupied links of n comparable to sqrt(beta) or larger instead costs exp(-c' m) with c' depending only on that comparison. At logarithmic running this can suppress raw macroscopic Wilson loops in the angular auxiliary cut, including in qualifying physically normalized signed windows. It is the raw bounded test that is controlled: renormalizing a test by its own tiny norm can cancel such a loss.

## Strategy decision and falsification

This advances a precise interacting transfer comparison on the retained angular cut beyond radial deletion. It does **not** bound both exterior-conditioned means of the native trace. A compact network with finitely many low labels pays only O(1/beta) in the exponent; an uncontrolled coherent linear combination of types has no uniform supremum or L²(Wilson) bound from these pointwise tests. Even dense label vectors can contribute after source-weighted normalization, since an expansion may accumulate many terms. The normalization and bare perimeter controls therefore prevent promoting this into decay of physical source overlap. Neither the missing inverse moment nor a spectral threshold has been obtained. Next: find an interacting bound on the native source's decomposition or on its coherent, low-occupation remainder without a bare expansion norm.

[38,500 Bessel-series checks and 12,000 tail-margin checks](verify-angular-spin-network-price.mjs) supplement the exact inequalities. Independent internal referee checked the conditional law, ratio product, multiplication and distinction from arbitrary L² contraction. Central convolution and Bessel identities are standard; priority of this precise auxiliary comparison is unverified.
