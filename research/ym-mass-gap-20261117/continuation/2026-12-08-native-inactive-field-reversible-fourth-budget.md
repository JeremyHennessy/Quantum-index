# Inactive-field moments pay adaptive reversible motion of the full native cut trace

December 8 UTC · Track A B/C/D1. The [original-law reversible squared budget](2026-12-08-native-reversible-cut-square-budget.md) was stated in a uniform velocity norm. That is too strong for nonflat thermal cutoff fields and for flows whose occasional large moves depend on the exterior. Here a **fourth moment of the actual squared velocity budget** suffices, including its exceptional fields. We show one dense adaptive compact move using actual inactive Wilson plaquettes and no maximum-over-ancestry assumption. This is a source-weighted bound at a fixed physical cut, not an identification of the complete native stochastic blocking.

## 1. The exact geometry and statement

Use the original positive periodic Wilson transfer. Keep the actual complete, physically normalized signed native packet F and the [short physical pad and two site reflections](2026-12-08-native-antipodal-guard-forward-bohr-bound.md) of the antipodal norm: theta is about time 0; the opposite cut is time N/2; pi separates the F thetaF cluster near 0 from the opposite endpoint and its two nearest slabs. All support, not just the source center, lies within the declared sides. Let K be the unmarked half kernel on the complete cuts, h=N_F/K, mu=K² dx/Z the original cut marginal. The same (M_4=E[F theta F pi F pi theta F]) is bounded on the previously qualified ordered tails by the original-period four-source repacking. Put (B_0≥max(1,M_4^{1/4})) and (M=||F||_infty) at the finite page. No global coincident moment of F is invoked.

Operate only at the **far** cut N/2. Let I be its inactive spatial link data. Active-link rotations are (U_e↦exp(t(I) A_e(I))U_e) for finite measurable velocities and step parameter fixed on I, with gauge equivariance when acting on physical cut observables. All variables used for the coefficients lie at that far cut. In particular I does not depend on an active link, the near cut or the native source interior. For each oriented proposed step write
```
b(I)=beta sum_e |A_e(I)|²,  v(I)=|t(I)| sqrt(b(I)),  u(I)=v(I)² .
```
On every fiber the two proposals are inverses and preserve reference Haar. Use the same symmetric-sign, original-law reversible acceptance rule (a_{±}=min(1,R_{±t}²)) with (R_s=K(phi_s x)/K(x)) and let (mathcal M) denote the corrected Markov operator. No uniform bound on (b,t) or (v) is assumed. For (p≥2+2 log_+(M/B_0)) the result is
```
||(M_t−I)h||_(2,mu) ≤ C B_0 p ||u||_(4,mu).
```
Here M_t denotes that corrected Markov operator; the fourth moment is of the **squared** rotation budget. Each step may use a different frozen inactive set. For any finite declared sequence at this same original geometry and law, detailed balance/contraction gives the bound with (sum_j ||u_j||_4) on the right, without requiring commuting maps. Each fixed kernel may be state-adaptive as stated, but no arbitrary history-dependent selection of kernels is included.

## 2. Conditional score and source-weighted localization

In the unmarked half use its actual log weight W_s with the cut moved and the rest fixed. Write (S=W'_0) and (W'') for its second derivative along the unit-time direction (A_e). The true blank endpoint gives global incidence estimate (|W_s''|≤C b(I)) along that fiber, with no flatness assumption. Both S and (W'') depend on the far cut, one adjacent blank slab, and the far inactive directions. The other half has their genuine theta copies. Conditional cut densities along a fiber still satisfy
```
E_mu[R_s² | I]=1 .
```
This follows by changing variables in the exact conditional Haar integral, and remains true for any finite (s=s(I)). With the actual joint one-half law at fixed I the [raw score proof](2026-12-08-native-reversible-cut-square-budget.md#1-actual-balanced-cut-and-the-raw-one-half-score) therefore gives
```
E[exp(z S/sqrt(b)) | I] ≤ exp(C z²).
```
Use zero derivatives if b=0. In particular the first and second normalized endpoint insertions (Phi_1=S/sqrt(b)), (Phi_2=(S²+W''_0)/b) have uniform conditional fourth (and any fixed finite) moments. No independence between different fibers, their velocities or the active Wilson links is used.

For a nonnegative weight w(I) with (E_mu w²<∞), the conditional half factorization and **the other** reflection give
```
E_mu[w |h|²] = E[w F theta F] ≤ M4^(1/2) (E_mu w²)^(1/2).
```
Indeed (w) is theta invariant and is supported in the pi-positive half, while (F theta F) lies in the other. Reflection Cauchy gives a factor ((E[w pi w])^{1/2}), at most ((E w²)^{1/2}) by ordinary Cauchy and actual reflection invariance. This is not a change of the state used in the conditional mean.

Let (Q_j=(X^j N_F)/K) be the genuine endpoint derivative of the signed numerator, with j=1,2. As F is separated from the active endpoint, the derivative is on the unmarked weight and (Q_j/b^{j/2}=E[F Phi_j|cuts]). Reflect the two halves to obtain
```
E_mu[w |Q_j/b^(j/2)|²] = E[(F theta F) w Phi_j theta Phi_j]
 ≤ C M4^(1/2) (E_mu w²)^(1/2).
```
The real mark (w Phi_j thetaPhi_j) is wholly in the pi-positive side, even though (Phi_j) need not be measurable on the cut itself. Use pi reflection Cauchy and bound the resulting (L^2) norm of that mark by ((E[w² |Phi_j|^4])^{1/2}). The conditional fourth bound is sufficient since (w) is I-measurable. This is the step that would fail for velocities depending on both cuts or on the near normalized source. Neither independent replicated exterior data nor a coincident source fourth moment enters.

## 3. Use the actual inactive-field weight, not dyadic maxima

Let G be the good invariant set (0<p v(I)^2≤1), and (w=1_G v^4). If (c=E w>0) work temporarily with the probability (dmu_w=w,dmu/c). If not, the whole good contribution is zero. Because (w) is frozen, the exact cut unitary (U_s=R_s P_s), (P_s h=h∘phi_s), also acts unitarily in this weighted norm. In particular the localized true source budget for (h,Q_1/sqrt b,Q_2/b) in (L²(mu_w)) is
```
B_w = C B_0 (E w²)^(1/4) / sqrt(c) ≥ B_0 .
```
The definition (p≥2+2 log_+(M/B_0)) is still enough for interpolation. On the good set apply the finite-ratio proof **after division by the invariant actual step**, not after replacing that step by its maximum. For all relevant (L^q(mu_w)) norms with q a fixed multiple of p, conditional Taylor and the raw normalized score give
```
||(R_±−1)/v||_q + ||(R_±^(-1)−1)/v||_q ≤ C sqrt(q),
||(R_+ + R_− −2)/v²||_q + ||(R_+^(-1)+R_−^(-1)−2)/v²||_q ≤ C q .
```
The exponentials (exp(C q v^2)) from the earlier proof are uniformly bounded here; take conditional moments first and then integrate the frozen weight. The inverse estimates again use Jensen for the lower log ratio and the exact scalar inverse identity. They do not divide by a source amplitude or forget a large exterior state.

Writing (d_±=(U_{±t}-I)h), integrate the unitary derivatives over the declared normalized parameter (0≤ρ≤1). In (L²(mu_w)) this gives (||d_±/v||≤C B_w) and (||[(U_t+U_{-t})/2-I]h/v²||≤C B_w); (t(I)) commutes with each translation. The first divided difference also has weighted (L^4) norm ≤C M: use the same exact reverse-ratio change of variables as before and (||Q_1/sqrt b||_8≤C M) from conditional Jensen with the standardized score. Multiplication by v, sign(t) or w is invariant under the flow. Interpolate with the (L²) estimate to get (||d_±/v||_{2p/(p-1)}≤C B_w); similarly (||h||_{2p/(p-1)}≤C B_w). These are the weighted versions of the ordinary source estimates, with no (log(1/v)) factor.

Expand the ordinary divided difference using (P_pm h=U_pm h+(R_pm^{-1}-1)(h+d_pm)). In the symmetric average divided by (v²), the symmetric inverse-ratio difference multiplies h and each individual first ratio divided by v multiplies (d_pm/v). Hölder gives the (C B_w p) squared budget. For the acceptance correction, (|1-a_pm|/v≤2|1-R_pm|/v) and the ordinary first divided difference has (L²) norm O((B_w sqrt p)) and (L^4) norm O(M). The latter uses (|(R_pm^{-1}-1)U_pm h|≤M|R_pm-1|). Interpolation gives its (L^{2p/(p-1)}) norm O((B_w sqrt p)), so the rejection term divided by (v²) again costs (C B_w p).

Return to the original norm; the good result is bounded by (C B_0 p (E 1_G v^8)^{1/4}). On ({p v²>1}) use the Markov contraction restricted to this invariant set; its error is at most (2||1_{{p v²>1}}h||_2≤2 B_0 P(p v²>1)^{1/4}). The last term is at most (2B_0 p(E[1_{{p v²>1}}v^8])^{1/4}); use exact equality (zero error) at v=0. Combining proves the endpoint fourth-moment bound with no epsilon or dyadic-count loss. It concerns the actual untruncated reversible move, not just an assertion that it can be replaced by its value on a good event.

## 4. A dense actual bare-Wilson example

On the far spatial cut activate the positive direction-1 links at every site x. Choose their adaptive velocities
```
A_e = a² sqrt(beta) Im P_23(x),          e=(x,x+e_1),
```
where the ordinary compact plaquette (P_{23}) uses only inactive direction-2 and direction-3 links and is based at x. All velocities are frozen under the move, and transform by left-end adjoint covariance, so the motion is a true equivariant conditional Haar translation. On the compatible actual bare Wilson pages, the [uniform marked plaquette-energy bound](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md#arbitrary-distinct-faces-and-fractional-weights) and (|Im P|²≤2(1-operatorname{Re}P)) give (||beta |Im P|²||_4≤C). Without any independence, Minkowski yields on a fixed physical cut of (O(a^{-3})) sites
```
||b||_4 ≤ beta a^4 sum_x || beta |Im P_23(x)|² ||_4
        ≤ C beta a .
```
The naive uniform budget can be (O(a beta²)). For bounded time parameter, polynomial M, the same finite four-source envelope and logarithmic running, the controlled normalized change is (O(a beta log(1/a))) even though rare velocities can exceed the natural (a²) scale. This provides an actual dense nonflat source-compatible cut operation with a proved stochastic error budget, not a near-flat condition imposed on every link.

## Scope and next obstacle

These reversible kernels preserve a **fixed** original cut marginal and control changes in its unreplaced signed normalized source. The fourth-moment bound and its product version do not show that actual consecutive stochastic refinement maps are these kernels or that budgets over changing pages add in one law. The surviving same-field neutral mode is not removed. In particular Maxwell, logarithmically soft spectra, hidden states and coherent fields can be stable under such moves; no physical propagation estimate, first inverse-5/2 trace moment or gap follows. Next require a verified representation of a specific actual nonlinear cut discrepancy by these frozen adaptive motions, or a separate source-weighted operator bound when the changes depend on the active field itself.

[Finite checks](verify-native-inactive-field-reversible-fourth-budget.mjs): 233,472 exact signed periodic path cases, 171 exact cut identities, 57 separate reflection comparisons, 750 frozen-fiber ratio equalities, 8,900 accepted flux equalities, 117,000 adaptive plaquette-support cases, and 108 each exact weighted normalization and rare-event clipping checks. The finite models are arithmetic controls, not Wilson sampling or an independent referee. No baseline, source, production, or frozen paper changes.
