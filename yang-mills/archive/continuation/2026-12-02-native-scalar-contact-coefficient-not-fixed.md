# The first native scalar contact coefficient is not determined by the pinned build contracts

**2026-12-02 | Research-only SU(2) source audit.** Parent ffd747163b1c22163d67ed67261d61171484905c. This is a variation of witnesses admitted by a mathematical contract. No actual section, fixed price or underlying construction was changed.

The [scalar on-shell audit](2026-12-02-native-source-local-wilson-contact-audit.md) isolates \(2C-D\) at the first higher homogeneous Hessian. That coefficient is not fixed even by the **full exposed** pinned section-build predicates, which require native slot presentation and the existence of credit prices as well as soundness.

## Correction using the actual slots

Fix one elementary plane \(ij\). Take the native slot curvatures \(\kappa_0,\kappa_{e_i}\) at adjacent offsets \(0,e_i\) and transport both to a common anchor on finite walks. Average \(\|\kappa_0-\kappa_{e_i}\|^2\) over signed permutations of the anchored configuration, giving \(R_{\rm slot}\). The pinned [entry certificate for a transported slot](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Work/G06/Formula.lean#L136-L158) uses actual loop \(T U_p T^{-1}\); signed images are again finite moved elementary slots, with inverses and reanchoring walks as in [G06 averaging](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Work/G06.lean). The curvature map is odd under inverse. Thus this is a real gauge-invariant finite cylinder, a polynomial in a finite union of actual elementary transported slots with monomials of degree two.

On smooth radial transports both slot vectors begin with the same \(a^2F_{ij}(0)\), so the squared difference is \(O(a^6)\) and projects to zero through degree four. At flat, derivatives of transporting factors multiply zero curvature, so the linearization is the ordinary lattice curl. At zero total momentum the exact quadratic symbol is therefore a positive common norm/orbit factor times the sum over planes of
\[
  (\lambda_i+\lambda_j) F_{ij}(z) F_{ij}(z^{-1}),\qquad \lambda_i=2-z_i-z_i^{-1}.
\]
The previous lattice null pair \(z=(-1,3+2\sqrt2,1,1),v=e_2\) gives \(4^2+(-4)^2=32\) times that factor. The degree-four homogeneous null test at \(k=(1,i,0,0),v=e_2\) likewise gives a nonzero multiple of \(1^4+i^4=2\).

## Verification of the exposed contract

The pinned [Bid.Learns.builds](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Bid/Source.lean#L41-L87) requires a sound section with pop for each degree and existence of a price for each pair of credit budgets. In pop, the supported monomial degree restriction lows is a **lower bound**, not a slot count cap or a fixed list. Its G07 implication supplies fresh credit to any sound section with pop.

Choose a real signed-invariant linear functional \(\ell\) on grade \((4,2)\) with \(\ell(E)=1\), where \(E\) is the curvature-square scalar, and extend by zero to all other grades. Existence follows by finite-group averaging a real functional; the [pinned grade covariance](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Labels/Reference.lean#L94-L110) preserves that grade. Enlarge the old stencil to a finite signed-stable cube containing all paths. At engineering degree four add \(t\ell(c)R_{\rm slot}\) to the evaluation on coefficient vector \(c\) for any real \(t\), leaving all other degrees unchanged.

* **Sound:** the enlarged stencil is anchored and stable. Gauge, real and signed covariance hold; \(\ell\) vanishes on the unit; the correction projects to zero through order four.
* **Pop:** each affected original basis element has required minimum slot degree two. Concatenate original and new slot lists. Renaming into the combined polynomial ring and adding preserves the lower degree bound. The unaffected basis elements keep their original presentations.
* **Credit:** invoke the pinned [G07 implication](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Work/G07.lean) fresh. It does not preserve the old selected prices or any downstream application-specific compatibility.

It follows that the first higher contact coefficient varies by arbitrary real multiples of a nonzero number among witnesses admitted by these build predicates. A choice with coefficient zero would address only the first homogeneous symbol, not all lattice momenta or all correlation functions. The **actual** pinned witness is already chosen. We did not switch it or prove equivalence of any replacement in the normalized interacting limit. Determining its coefficient needs the concrete selected polynomial or an independent identity beyond these interfaces. No physical-distance upper or mass-gap claim follows.

Independent internal review checked the actual slot, support/grade enlargement, lower-degree threshold, fresh credit existential and the exact null test. This is an interface argument, not a Lean edit or a certification of an alternative hierarchy.
