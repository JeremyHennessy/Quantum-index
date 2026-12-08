# A reversible squared-budget motion for the complete native conditional trace

December 8 UTC · Track A C/D1. The [earlier ordinary cut-motion estimate](2026-12-03-actual-native-uncompensated-cut-motion.md) is first order and loses a full logarithm in the source envelope. Existing centered squares concern either [a compensated unitary](2026-12-03-actual-native-unsmoothed-cut-deformation-bound.md) or a different [smoothed source setting](2026-12-02-actual-centered-cut-square-budget.md). We prove a sharper first-order bound and a squared budget for **ordinary, unweighted pullback of the untouched native conditional mean**. A standard reversible acceptance correction then gives a squared, summable stability bound for arbitrary declared sequences of cut motions under the original Wilson marginal itself. This does not replace the retained neutral trace by a mixed-sheet quantity, but neither does it yet prove ambient decay.

## 1. Actual balanced cut and the raw one-half score

Use the actual finite periodic compact Wilson page with two equal antipodal site cuts and genuine [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349). Let K(x)>0 be the unmarked half kernel on the full cut data x, N_F the marked half kernel with the **entire real signed normalized native packet F** strictly in its interior, h=N_F/K and dmu=K² dx/Z the original cut law in Haar coordinates. Keep the genuine blank step and physical clearances of the earlier unsmoothed derivative estimate. Write M=||F||_infty at this regulator, so |h|≤M exactly. No uniform raw coincident norm is being assumed.

Take one allowed Haar-preserving flow phi_t whose active velocities are fixed on their inactive fibers, as in the [unsmoothed result](2026-12-03-actual-native-unsmoothed-cut-deformation-bound.md). Choose equivariant flows for invariant cut observables. Let V be the supremum of their squared-link budget and b=beta V. Gauge-invariant source F has no active cut-link arguments here. The zero flow case is immediate. Write W_t(x,y) for the real log of the original half Wilson weight with its cut rotated and all its other coordinates y held fixed; S=(d/dt)W_t|_0. Bounded face incidence gives the same global |W_t''|≤C b on every real flow line, including rough fields. All conditional expectations below use the original unmarked half law at fixed x. Define
```
R_t(x)=K(phi_t x)/K(x)=E[ exp(W_t−W_0) | x ],
ell(x)=E[S | x]=X log K.
```
Let `tilde mu` mean the actual one-half joint law obtained by sampling the cut from mu and that unmarked half conditional. Since the cut is balanced,
```
E_mu R_t² = 1,  E_mu R_t ≤ 1.
```
This is an exact Haar change of variables in the original partition function. It is not an independence assertion about the exterior. Taylor's lower bound now gives, for every real u,
```
E_tilde_mu exp(u S) ≤ exp(C b u²) E_mu R_u ≤ exp(C b u²).
```
Thus the **raw half score** is centered and sub-Gaussian at scale sqrt(b), uniformly in volume or period in this geometry. Conditional Jensen gives the same bound for ell. This is stronger than applying the fixed-size real-shift exponential tail to the marginal score; the shift can be chosen at each moment without paying a volume normalization.

## 2. Finite likelihood bounds in native units

Write v=|t| sqrt(b). From W_t−W_0=t S+O(v²), conditional Jensen and the raw score bound, for any r≥1 and v≤1,
```
||R_t||_r + ||R_t^(-1)||_r ≤ C exp(C r v²),
||R_t−1||_r + ||R_t^(-1)−1||_r ≤ C v sqrt(r) exp(C r v²),
||R_t+R_−t−2||_r ≤ C v² r exp(C r v²).
```
Indeed for the inverse, log R_t≥t ell−Cv² by Jensen in the actual unmarked half law, and ell retains the same sub-Gaussian moment estimate. For positive powers use conditional Jensen on exp of the raw weight difference. A single increment is bounded in the raw half by C(|t S|+v²) exp(|t S|+Cv²); for the symmetric increment use the paired linear terms and obtain C(t² S²+v²) exp(|t S|+Cv²). Cauchy–Schwarz of the moments of S and its exponential, before applying the conditional L^r contraction, gives the asserted scales. Multiply R_t−1 by R_t^(-1) and use Hölder for the inverse difference. Finally the exact scalar identity
```
R_t^(-1)−1 = −(R_t−1) + (R_t−1)²/R_t
```
supplies the same quadratic estimate for R_t^(-1)+R_−t^(-1)−2. Neither a pointwise approximation to K nor a small coincident absolute trace replaces the exact ratios.

## 3. Pay the uncompensated centered cut response

Let U_t h=R_t h∘phi_t denote the exact Haar-conjugated unitary, P_t h=h∘phi_t the ordinary pullback and d_t=(U_t−I)h. The earlier unsmoothed theorem gives
```
||d_t||_(2,mu) ≤ C v S_F ,
||[ (U_t+U_−t)/2−I ]h||_(2,mu) ≤ C v² S_F ,
```
where S_F is the separated full-source budget. Use B_*≥max(||h||_2,S_F)>0, or take B_*≥1 to avoid dividing by a small anchor, and p≥2+2 log_+(M/B_*). We assume p v²≤1. Let r=p/(p−1). Hölder and interpolation give ||h||_(2r,mu)≤C B_*. The following additional estimate is what avoids an extra log(1/|t|) in the ordinary centered bound.

The exact unitary generator applied to h is Q=(X N_F)/K=E[F S|x]. Its L^8(mu) norm is ≤C M sqrt(b) by the raw half score, not by a coincident normalized moment. For every s between 0 and t, a change of variables gives
```
||U_s Q||_(4,mu)^4 = E_mu[ R_−s^(-2) |Q|^4 ].
```
Cauchy–Schwarz and the negative likelihood moments yield ||U_s Q||_4≤C M sqrt(b) uniformly when v≤1. Integrate the genuine group derivative d_t=integral_0^t U_s Q ds. Thus ||d_t||_4≤C v M. Interpolating between L² and L⁴ with fraction 2/p and the declared p gives ||d_t||_(2r,mu)≤C v B_*. All steps are on finite compact pages: F is bounded, and the exact cut derivatives act on the strictly blank endpoint factors. No differentiation of the native interior stencil is needed.

Now
```
(P_t−I)h=d_t+(R_t^(-1)−1)(h+d_t).
```
For the symmetric average, the last term splits into the symmetric inverse-ratio difference times h and two first-order ratio times d_t terms. The prior compensated square, the bounds of section 2 in L^(2p), and the just-proved L^(2r) budgets give
```
|| (P_t−I)h ||_(2,mu) ≤ C B_* v sqrt(p),
|| [ (P_t+P_−t)/2−I ]h ||_(2,mu) ≤ C B_* p v².
```
In the first bound the product terms are paid using v sqrt(p)≤1. The weighted derivative score also satisfies ||ell h||_2≤C B_* sqrt(b p) by the same interpolation. For an actual small magnitude of h this is a fixed-anchor estimate if the normalized budget permits choosing B_* proportional to that anchor; it is not a uniform relative comparison to a decaying cross-covariance.

## 4. A true Markov contraction and repeated ordinary motions

Ordinary pullbacks themselves need not be bounded uniformly on the original weighted space. Use a symmetric proposed sign and the [classical Hastings](https://doi.org/10.1093/biomet/57.1.97) acceptance correction
```
a_s(x)=min(1,R_s(x)^2);
M_t h = h + [(a_t(P_t−I)h)+(a_−t(P_−t−I)h)]/2.
```
The accepted forward flux is pointwise min(K(x)²,K(phi_s x)²)/Z in Haar coordinates, identical to the reversed flux after the Haar change of variables. The holding probability supplies row sum one. Hence M_t preserves the true unmodified mu and is an L²(mu) contraction by conditional Jensen. No estimate of its mixing or of physical transfer energies is being used.

The acceptance difference has ||1−a_s||_(2p)≤2||R_s−1||_(2p)≤C v sqrt(p). The ordinary first difference has L^4 bound ≤C M v: combine the d_s estimate with `|(R_s^(-1)−1) U_s h|≤M|1−R_s|`. Interpolate this with the ordinary L² bound to get ||(P_s−I)h||_(2r)≤C B_* v sqrt(p). Thus rejecting the proposals costs at most C B_* p v² in the centered estimate. We obtain
```
|| (M_t−I)h ||_(2,mu) ≤ C B_* p beta t² V .
```
For any finite sequence of fixed allowed flows on the **same actual cut and law**, with p common and each p beta t_j² V_j≤1, telescope with Markov contractions on the left, untouched h on the right:
```
|| (M_m ... M_1−I) h ||_(2,mu) ≤ C B_* p beta sum_j t_j² V_j .
```
They need not commute. By centering in the original mu, the estimate also controls the change in pairing with any actual normalized remote partner of paid L² norm. It is not a product of changed Gibbs laws or a proof for history-dependent selection of trial kernels.

## Decision and limitations

For declared size-a² motions of O(a^(-3)) cut links, beta=O(log(1/a)), bounded t, the same separated source budget and a polynomial bare envelope give p=O(log(1/a)). The first ordinary error is O(sqrt(a) log(1/a)); the reversible squared one is O(a log²(1/a)) per motion. This is distinct from a compensated linear comparison: it pays the actual marginal reading and allows summing the squared budget without an unbounded sequence of nonstationary pullbacks. Multiple small gates do not by themselves produce an ambient coupling; the next test is whether any actual correlated nonlinear cut transition at fixed physical output can be realized by these invariant motions at a paid total budget. The method has not altered the field laws used in the physical problem and does not discard the surviving scalar component.

No mass generation follows. Maxwell, Ward-compatible gapless examples, hidden states and neutral scalar transmission can all be stable under small equilibrium moves. A Gaussian tail-supported h normalized in L² already gives weighted score size sqrt(log M), so the logarithmic cost cannot in general be removed from the bare envelope and ordinary score concentration alone. There is no normalized inverse-five-halves bound or physical gap, and no extension to arbitrary cut fields, large rotations, or across-changing pages without another comparison.

[Verification](verify-native-reversible-cut-square-budget.mjs) includes 72,877 exact reversible-edge checks and the same number of exact Jensen checks, plus 1,125 numerical identity/score/scale/contraction checks from a smooth sign-changing finite surrogate. The surrogate verifies normalization and the arithmetic of the comparison, not interacting continuum convergence. The Wilson proof uses the inherited original-page blank-endpoint estimates; independent mathematical referee review pending.
