# Sharp positive common-energy filtering on the original Wilson transfer

Track A C/D1. Exact finite physical Wilson regulator. Base `670a61eef93497d492027e1ade7dfe7329104a38`.

**Result.** A signed combination of native two-mark traces, all on the same Wilson transfer and at the same marked separation, gives a positive, explicit, minimax filter of the *initial physical energy*, not the energy difference. Its excited-common-energy debit above a prescribed threshold is exponentially smaller in the degree than the corresponding single extra heat trace for a small threshold. The coefficient norm, source-weighted near-vacuum debit and volume cost are explicit. This is a finite-regulator estimate and precision test, not a solution of any Wilson low-energy bound.

## Original native finite-stage identity

On the physical Gauss space let the strictly positive original Wilson transfer and complete self-adjoint signed native mark be calibrated by the same ground eigenvalue: \(T\mapsto T/\lambda_0\), \(P\mapsto P/\lambda_0\). The Wilson transfer positivity is as in [Lüscher](https://bib-pubdb1.desy.de/record/396349); no positivity of the signed mark is assumed. Write \(H=-\log(T)/a\), \(\tau_i=e^{-aE_i}\), \(B=Na\), \(t=ja\), \(1\le j<N\). For integer stride \(d/a>0\), read the unnormalized native traces
\[
Q_l=\operatorname{Tr}(T^{N+l d/a-j-1} P T^{j-1}P),\qquad l\ge0.
\]
Vary **only the blank return arc**; do not change the action, normalization of the mark, or its separation. Assume the original separated readout \(Q_0\) finite, as in the native comparison. In the eigenbasis,
\[
Q_l/Z_B=\sum_{i,k}Z_B^{-1}e^{-(B-t)E_i-t E_k}|M_{ki}|^2 x_i^l,
\quad M_{ki}=P_{ki}/\sqrt{\tau_k\tau_i},\quad x_i=e^{-d E_i},\quad
Z_B=\operatorname{Tr}T^N.
\]
This is an entrywise identity; no inverse heat operator is applied. It follows by multiplying the literal transfer powers. Multiplying each measured normalized correlation by its **known** compatible partition ratio \(Z_{B+ld}/Z_B\) is necessary if measurements start normalized. The same estimate holds after suppressing exactly stationary pairs or in a declared transfer-frequency window if those projected matrix elements are actually available; ordinary unprojected two-mark traces do not by themselves supply a joint frequency projection. With multiplicity, replace the ground line by the entire initial zero-energy band; no uniqueness claim is needed for the inequality.

## Sharp bounded-degree positive filter

Fix \(\Delta>0\), \(r=e^{-d\Delta}<1\), \(z_0=2/r-1\). For the usual Chebyshev polynomials \(C_n\) of the first kind put
\[
 f_n(x)=\frac{C_n(2x/r-1)^2}{C_n(z_0)^2}=\sum_{l=0}^{2n} b_l x^l.
\]
Then \(f_n(1)=1\), \(0\le f_n\le 1\) on \([0,1]\), and on \([0,r]\) it is at most \(\epsilon_n= C_n(z_0)^{-2}\). This is **sharp** among real polynomials of degree at most \(2n\) with \(f(1)=1\) and \(f\ge0\) on \([0,r]\): with \(m=\sup_{[0,r]} f>0\), transform \(2f/m-1\) to \([-1,1]\). It has absolute norm at most 1, so at the exterior point \(z_0\) its value is at most \(C_{2n}(z_0)\) by the alternation argument (subtract a smaller multiple of the competitor from \(C_{2n}\); sign changes between successive extrema plus the exterior zero would give more roots than its degree). Hence \(m\ge 2/(1+C_{2n}(z_0))=\epsilon_n\), attained above. Monotonicity on \([r,1]\) follows from \(C_n(\cosh u)=\cosh(nu)\).

Let \(V_B\) be the initial vacuum contribution to \(Q_0/Z_B\), \(L_B\) its contribution from \(0<E_i<\Delta\), and \(U_B\) from \(E_i\ge\Delta\). For the exact original signed mark,
\[
 0\le \sum_{l=0}^{2n} b_l Q_l/Z_B - V_B
 \le L_B+\epsilon_n U_B.
\]
This is a usable bound on the high-common-energy contribution with no truncation or replacement of the signed mark. The raw moment of a single longer positive return arc at index \(2n\) instead multiplies the high-common-energy tail by at most \(r^{2n}\); for small \(d\Delta\), \(\log\epsilon_n\le\log4-4n\operatorname{asinh}\sqrt{e^{d\Delta}-1}\), versus \(-2nd\Delta\) for that monomial.

## The price of purification

All roots of \(f_n\) lie in \((0,r)\), with double multiplicity, so the coefficients alternate and
\[
 \sum_l|b_l|=f_n(-1)
 =\frac{C_n(1+2/r)^2}{C_n(2/r-1)^2}.
\]
Absolute errors at most \(e\) in the **partition-adjusted** inputs cost at most this factor times \(e\), sharp against unrestricted signed input errors. At a small \(d\Delta\) the logarithmic precision cost per degree tends, in the large-degree exponential rate, to \(2\operatorname{arcosh}3\), while the attenuation exponent per degree is only of order \(\sqrt{d\Delta}\). Holding \(d\) fixed across temporal meshes avoids an artificial time-step-frequency identification but still lengthens the outer period by \(2nd\). Thus the result cannot be substituted into a fixed-period theorem with the extra length silently omitted.

Critically the absolute vacuum observable (under a unique vacuum) is \(Z_B V_B\), not \(V_B\). A decoupled two-level spectator of gap \(\delta>0\) per site leaves the physical vacuum source correlation unchanged and multiplies its coefficient \(V_B\) by \((1+e^{-B\delta})^{-V}\). The loss and required absolute precision appear even in a fully gapped tensor extension. In a gapless comparator \(L_B\) need not be small. Neither this estimate nor additional filters can pay \(L_B\), justify a source-local replacement for \(Z_B\), or prove the physical gap. The [finite-temperature indistinguishability construction](2026-12-16-finite-temperature-vacuum-identifiability.md) is consistent: it has uncontrolled low-common weight or finite information ambiguity. Pivot toward a *local* Wilson comparison controlling the surviving initial excitation near the mark, not larger global filters.

[Verification](verify-wilson-native-common-energy-filter-2026-12-16.mjs): 120 exact integer polynomial coefficient/double-angle checks and 480 literal finite signed native trace comparisons, including repeated leading eigenvalues. Internal check; no external novelty or physical-gap claim.
