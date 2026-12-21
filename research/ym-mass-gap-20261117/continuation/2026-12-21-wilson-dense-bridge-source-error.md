# Original-frequency stability of dense Wilson bridge source elimination

December 21 UTC · Track A B/C/D1. The [dense exact Bessel reduction](2026-12-10-wilson-dense-anisotropy-score.md) previously paid a remote response with **one** affine bare source leg. Here a different placement, inside a transfer bridge, allows both legs of the **complete original signed native midpoint source** to be replaced in a labeled original-frequency band without an inverse-small-eigenvalue error. An explicit Chebyshev truncation pays a summable weighted **source-representation error** on dyadic shells, with arbitrary bridge depth at a fixed physical duration. It does not pay the response carried by the retained coupled Wilson law.

## 1. Dense conditional elimination on an untouched transfer bridge

Use the original compact SU(2) Wilson transfer (T), including its gauge projection and, when used, even-center projection; the latter has a positive lifted center-seam path representation. Fix (h>0), spatial volume (V), thermal period (N), and integer (lge0) with (k=2l+1) and (Nge2k). The boundary-to-boundary (k)-step bridge uses the original raw fine path density (including any needed seams); do not replace its action. Let (D) be the literal complete signed anisotropy derivative of one original step, with the real temporal score and both magnetic half-slice scores, as in the [native midpoint construction](2026-12-20-wilson-anisotropic-native-scalar-shell.md). A scalar part proportional to (T) is allowed and irrelevant to positive frequencies. In the middle step only, insert the path score (Y) of (D). The exact resulting bridge operator is (B=T^l D T^l).

Use the parity-matching mask of the dense Bessel reduction on the raw interior links, excluding all boundary links and the necessary geometric seam collars. On an even buffered grid every interior plaquette away from excluded collars is hit exactly once; no plaquette is hit twice. Twists and seam gauge values may be left conditioned. For anisotropic weights the exact local staple vector is (A_e=sum_i b_i v_i) with real original couplings (b_i), (v_i) signed unit quaternions, and (|b_i|leeta), (etage1). Condition on **all** retained variables, including boundary data. Different selected links are independent at that conditioning only. For any selected link hit by (Y) its contribution to the retained score is, up to a constant, a directional derivative of
[
L_e(t)=log z(|A_e+tC_e|),qquad
z(x)=2I_1(x)/x .
]
The signed dressed direction (C_e) is the sum of the original directional plaquette coefficients times their staples, not the sum of their absolute values. Unhit parts of (Y) remain exact. The original slot link-normalization constant remains exact. Conditional expectation inside the fine integral gives exactly the same (B), not merely equal expectations in one ensemble. All selected interior variables can be eliminated at once even for arbitrarily many intermediate steps; only stars touching the central mark (at most (C V)) need to be differentiated. After elimination the exact effective retained measure is kept, including all Bessel factors and unhit interactions. There is no repeated decimation of the retained action.

## 2. A stable physical band comparison after two distinct bridges

Replace the conditional score alone by a real approximation, with error (arepsilon) on the retained path. Use the reflection average of each directed approximation and its reflected mask, so the resulting error operator (E) is self-adjoint. The exact path identity is the same for either mask. The original unmarked bridge and partition (Z_N=operatorname{Tr}T^N) are unchanged. Let (E_N) denote expectation in that actual period. Insert the two approximations into distinct consecutive (k)-step blocks, valid also at (N=2k). Their signed error pairing is exactly
[
0le Z_N^{-1}operatorname{Tr}(T^{N-2k}E^2)
   = E_N(arepsilon_1arepsilon_2)
   le max_i E_N|arepsilon_i|^2 .
]
For a reflection average the fine densities can use the same raw paths, applying conditional integration separately to each term, or augment by independent choices of masks before integrating; either gives the same pairing. Positivity comes from the original transfer, not from a claim that any approximate effective action is reflection positive. The last inequality is Cauchy–Schwarz with no independence assumption between the two bridges. In particular, a bound (|arepsilon|_inftyle d) pays the whole trace with (d^2).

For a positive transition, (lambda_a>lambda_b>0), let (r=lambda_b/lambda_a=e^{-homega}). Recover its fine marked element from the approximate bridge by dividing by ((lambda_alambda_b)^l) **entrywise only**, not as a bounded inverse on the whole Hilbert space. Use the original midpoint factor ((1+r)/(2rlambda_asqrt V)) and original weight (lambda_a^N/Z_N). The forward squared amplitude error, including the original physical multiplier (G_h), is exactly
[
rac{|G_h|^2}{V Z_N},
 lambda_a^{N-2k}|E_{ab}|^2rac{(1+r)^2}{4 r^{k+1}} .
]
Thus for a band (Isubset(0,eta]), with the same eigenbasis, period and common energy weights throughout,
[
left|sqrt{
u_{D,N}(I)}-sqrt{
u_{mathrm{bridge},N}(I)}ight|
le rac{|G_h|}{sqrt V},e^{(k+1)heta/2}sqrt{E_N(arepsilon_1arepsilon_2)}.
]
Here the two-slot expression can be replaced by its nonnegative upper bound above. Detailed-balance dissipative weight multiplies both measures and the error by the same number in ([0,1]); the displayed upper bound applies unchanged. The mixed error is already paid by the amplitude norm triangle inequality. No bound on the minimum transfer eigenvalue or on the total thermal heat trace is used. At fixed bridge duration (kh), the exponential involves **transition frequency**, not the absolute energy of occupied states. If (T) is described on a larger space with null states, the formula is only for positive eigenvalue pairs as specified and the trace inequality still follows from positivity. No estimate for a new physical transfer is implied.

## 3. Pay the error to fixed physical scale and on dyadic shells

Take (|A_e|/etale6), (|C_e|/etale C) for the ordinary uncalibrated scalar, and choose fixed (R_0>6) allowing a uniform neighborhood of (t=0). Apply the exact-kept/short-tail hybrid of the [retained Bessel action](2026-12-10-wilson-retained-bessel-hybrid.md) in the coordinate (2|A_e+tC_e|^2/(eta R_0)^2-1). This uses the [Bessel product and zero asymptotics](https://dlmf.nist.gov/10.21#iii). Retain the first (lceiletaceil) factors exactly, and use (M) Chebyshev terms for the tail. The already established (C^1) uniform error (Ceta(M+1)^3 q_*^M) controls the directional derivative by the bounded polynomial derivative in (t); no denominator (|A_e|) occurs even at complete staple cancellation. In this application the approximation **only supplies the mark**, so it incurs no full-volume likelihood error. Summing just its touched stars gives
[
 dle C Veta (M+1)^3 q_*^M .
]
For general coefficients carry the extra factor (sup_e |C_e|/eta) instead of absorbing it. The normalized amplitude cost is therefore at most (C |G_h|etasqrt V (M+1)^3 q_*^M e^{(k+1)heta/2}). In particular for fixed physical (kh) and (eta), logarithmic (eta) and polynomial (|G_h|,sqrt V) under refinement, (M=O(log(1/a))) can pay any fixed power of mesh (a) with a sufficiently large constant. This is an error on the complete native mark at both legs, not an estimate with one normalized leg and a bare weak test. It holds without typical-field or conditioning-away assumptions.

More precisely, choose (k_j) with (N_jge2k_j) and ((k_j+1)heta_j) bounded on (eta_j=2^{-j}); a single fixed physical bridge duration suffices. Absorb the polynomial in (M) into an exponential with a smaller fixed rate. Then (M_j=O(1+j+log(1+|G_h|etasqrt V))), with a constant depending on the rate and a chosen (epsilon>0), gives amplitude error at most (Ceta_j^{5/2+epsilon}). The weighted squared errors sum, since (eta_j^{-5}eta_j^{5+2epsilon}=eta_j^{2epsilon}). The direct-sum norm triangle inequality on the dyadic shells pays both signed cross terms, including for the dissipative measures. This is a finite, explicit **transport debit**, uniform over the prescribed cutoffs, not a claim that any fixed-order truncation has a finite inverse fifth, nor that the original inverse fifth is finite. For shellwise changing period or bridge, the comparison is to the exact original band at each of the stated periods; it does not exchange cold, refinement and infinite-volume limits.

## 4. Falsification and next decisive test

A gapless Maxwell source can survive such an exact conditional rewrite; the original-frequency identity cannot delete it. Neither broad coherent curvature nor hidden low energies are suppressed: their conditional predictor and their original trace still enter the retained interaction. Signed cancellation is respected at the level of the original assembled source, not inferred from separately small discarded-link fluctuations. Rare-field relative amplification cannot enter through an approximation to the measure because no such approximation was made. The result makes bridge-score truncation a paid component of a possible multiscale proof, but is not a genuine long-distance inequality for the retained source. The next test is whether the **doubly retained score covariance under the unchanged effective Wilson law** beats the critical Maxwell shell with this now-summable bridge error. Do not optimize the cutoff order further without that gain.

The [integer fixture](verify-wilson-dense-bridge-source-error-2026-12-21.mjs) checks 46,880 exact integer bridge exponent cancellations, original common-energy normalization, and two-block signed trace identities and bounds. It does not evaluate Wilson path integrals or constitute external review.
