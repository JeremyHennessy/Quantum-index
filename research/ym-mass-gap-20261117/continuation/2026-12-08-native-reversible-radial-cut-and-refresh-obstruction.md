# Reversible radial cut stability, and a fixed-budget obstruction to full refresh

December 8 UTC · Track A B/C/D1. The [earlier radial estimate](2026-12-02-actual-radial-cut-uncompensated-deformation.md) controls ordinary motion at first order, with a beta-free budget. It does not give a reversible centered square. We now prove a **beta-free squared budget for an actual action-changing, active-coordinate-dependent compact flow**, retaining the entire signed native source under the original Wilson cut law. We also prove that the resulting small-step regime cannot reproduce even the true cut refresh's spatial-action displacement second moment. The second result is an original-law obstruction to a proposed transition representation, not a bound on the unknown stress overlap with that action.

## 1. Actual compact geometry, half-Jacobian and directional moments

Use the actual original periodic positive SU(2) Wilson transfer. Take antipodal site cuts, the full normalized signed packet F near time 0, its theta reflection, and the other reflection pi separating both supports from the far endpoint and its two adjacent blank layers, as in the [repacked native-source bound](2026-12-08-native-antipodal-guard-forward-bohr-bound.md). Let K be the unmarked half kernel, N_F its full marked kernel, h=N_F/K, and (d\mu=K^2 dx/Z) the original complete cut law. Write (M_4=E[F\theta F\pi F\pi\theta F]) with its existing ordered bound, (B_*≥max(1,M_4^{1/4})), and (M=||F||_infty) at the finite regulator.

On the far spatial cut pick active edges with no two in a spatial face. For each edge let S_e be its original **spatial** staple direction from frozen inactive data (set a zero-staple motion to zero). Write the active quaternion (U_e S_e^{-1}=x+v). The real flow dilates (v/(1+x)) by (exp(t A_e)), with gauge-invariant (A_e) depending only on inactive data, deterministic (|A_e|≤b_e), (V=\sum b_e^2), (b_*=\max b_e). Put the flow to zero when all velocities vanish. For nonzero velocity the move depends on the **active** quaternion itself and, away from the poles, changes the scalar (x=\operatorname{Re}(U_e S_e^{-1})) and the selected spatial action. The exact flow at all real t has
```
d_e = cosh(t A_e)−x sinh(t A_e),
x_t=(x cosh(t A_e)−sinh(t A_e))/d_e,  v_t=v/d_e,
j_e(t)=d_e^(-3),  J_t=product_e j_e(t).
```
These are the [older compact radial chart and Haar Jacobian](2026-12-02-actual-radial-cut-uncompensated-deformation.md#imaginary-shift-and-exact-jacobian); no change of Haar reference is presumed. Define
```
P_t h=h o phi_t,   R_t=J_t^(1/2) K(phi_t x)/K(x),   U_t h=R_t P_t h .
```
The exact unitary property is (E_\mu R_t^2=1) and the inverse cocycle (R_t(x)R_{-t}(\phi_t x)=1).

Let (L_t=W_t+\tfrac12\log J_t) with W_t the real log half Wilson weight at fixed remaining half data. The derivative is local to the far-cut endpoint. Write (S=L'_0) and
```
Z0 = sum_e b_e² [1 + beta (H_e + sum_(normal p in this half incident to e) h_p)] ,
```
with (H_e) the original sum of incident spatial face prices. On (|t| b_*≤c), we have (|L_t''|≤C Z0). To see the beta-free aggregate structure, (x'=-A_e(1-x²)), (v'=A_e x v); hence spatial terms in the second derivative cost (C b_e² H_e) before multiplying by beta. Normal faces involve a single cut variable, and their second derivatives contain the chord factors (|v|≤C\sqrt{H_e}) and (|\operatorname{Im}(S_e V_p)|≤C\sqrt{H_e+h_p}), with (V_p) the rest of the face word in a suitable orientation. The shifted chord factors differ by at most a fixed factor in the stated time range. The second log-Jacobian derivative costs (C\sum b_e²). Thus the bound is on the actual rough fields, not a globally flat comparison. The [actual fractional weighted action moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md#arbitrary-distinct-faces-and-fractional-weights) gives (E e^{u Z0}≤e^{C u V}) for (u≥0,,u b_*²≤c), by bounded incidence of the deterministic weights.

For the original cut plus its one unmarked half, (E[e^{L_t-L_0}|cut]=R_t) and (E R_t≤1). Taylor at real 2u gives
```
exp(u S) ≤ exp[(L_(2u)−L_0)/2 + C u² Z0],
E exp(u S) ≤ exp(C u² V),   |u| b_*≤c.
```
The last line uses Cauchy–Schwarz with the exact unshifted likelihood normalization and the original local-action moment. In particular for r≥1,
```
||S||_r ≤ C(sqrt(r V)+r b_*),     ||Z0||_r ≤ C(V+r b_*²).
```
These are finite-scale moment bounds, not source-conditioned Wick assumptions. Positive/negative likelihood moments follow by comparison of (L_t-L_0) to (tS±Ct²Z0), and Jensen on the half integral (for the inverse use (log R_t≥tE[S|cut]-Ct²E[Z0|cut])). As in the [Haar-flow centered proof](2026-12-08-native-reversible-cut-square-budget.md#2-finite-likelihood-bounds-in-native-units), use (|e^x-1|≤|x|e^{|x|}) and cancellation of the (±tS) terms. With (p≥2+2\log_+(M/B_*)) and (ho_p=|t|(\sqrt{p V}+p b_*)≤c_0), the ratios (R_{±t}^{±1}) have bounded (L^{Cp}) norms for any fixed required constant C with c0 chosen sufficiently small. Their single differences cost (C\rho_p), and the two-sign symmetric differences cost (C\rho_p²), in the needed (L^{2p}) norms. For the inverse-centered estimate use (R^{-1}-1=-(R-1)+(R-1)^2/R). The logarithmic loss here comes from interpolation against the source envelope, not from a maximum over thermal radii.

## 2. Signed numerator derivatives and the uncompensated reversible square

The exact first and second derivatives of the compensated numerator divided by K at t=0 are (Q_1=E[FS|cut]), (Q_2=E[F(S²+L''_0)|cut]). The actual native stencil is untouched. The pair of reflected far-cut endpoint derivative marks is wholly in the pi half opposite (F\theta F). Reflection Cauchy as in the [inactive-field bound](2026-12-08-native-inactive-field-reversible-fourth-budget.md#2-conditional-score-and-source-weighted-localization) gives
```
||Q_1||_2 ≤ C B_* sqrt(V),     ||Q_2||_2 ≤ C B_* V.
```
Explicitly use (M_4^{1/4}||S||_4) and (M_4^{1/4}||S²+L''_0||_4); no coincident normalized fourth norm and no standard-tangent Jacobian assumption. Also (||Q_1||_8≤ C M\sqrt V) by conditional Jensen, since (b_*≤\sqrt V). Exact unitary differentiation and integration yield (||d_t||_2≤CB_*|t|\sqrt V) for (d_t=(U_t-I)h), and a centered U_t square (CB_*t²V). The fourth norm of (d_t) is (CM|t|\sqrt V): use (|U_s Q_1|_4^4=E[R_{-s}^{-2}|Q_1|^4]) by the **actual** Jacobian change of variables and then the inverse likelihood moment. Thus for (r=p/(p-1)), interpolation gives (||d_t||_{2r}≤CB_* |t|\sqrt V) and (||h||_{2r}≤ CB_*).

Since (P_t h=U_t h+(R_t^{-1}-1)(h+d_t)), the centered ordinary pullback on the untouched h now costs at most (CB_*\rho_p²): the symmetric inverse difference multiplies h, and a one-sign difference multiplies d_t. The ordinary first difference costs (CB_*\rho_p) in L² and (CM\rho_p) in L⁴, so it costs (CB_*\rho_p) in (L^{2r}) by the same interpolation. These rates apply to the original unmodified cut measure.

Accept the symmetric ± proposals with (a_t=\min(1,R_t^2)), the Hastings correction **including** (J_t). Indeed in Haar coordinates the forward accepted flux density is (min(K(x)^2,J_t(x)K(\phi_t x)^2)/Z); the inverse flux pulled back by (phi_t) is the same. The corrector differs from the ordinary average by the product of (1-a_t), of (L^{2p}) size (C\rho_p), with the ordinary first difference. Denoting this actual invariant Markov operator by (M_t), and optionally making it lazy (P_t^{\rm lazy}=(I+M_t)/2), we obtain
```
||(M_t−I)h||_(2,mu) ≤ C B_* t² (p V + p² b_*²).
```
The same bound holds for its lazy form. Any declared sequence on this same cut and law telescopes under Markov contractions at the sum of these squared costs. The physical beta multiplier is absent: for a fixed physical cut, (O(a^{-3})) active links and (b_e=O(a²)) give (O(B_* a\log(1/a))) for bounded t and the actual polynomial envelope M. This extends the previous reversible cut square to a genuinely active-coordinate-dependent, non-Haar-preserving family that **changes** the spatial Wilson action.

## 3. An exact second-moment obstruction to replacing actual refresh

Let (f=\beta S_B), the scaled sum of original pure far-site spatial plaquette prices. Let Q denote the **true** complete-cut refresh: sample the strict-left field given cut, then resample the cut conditional on that strict-left field in the original Wilson law. For an extensive packing of far-cut links, the [actual radial-variance lower bound](2026-12-02-actual-angular-flows-miss-radial-resampling.md) gives
```
E_Q[(f(B')−f(B))²] = 2<f,(I−Q)f>_mu ≥ c n_a,
```
where the number of admissible packed edges (n_a\asymp a^{-3}) on this fixed physical box. This lower bound follows by conditioning all remaining links in the actual law, using the Wilson single-link variance and typically nonzero spatial staple length. It does not assume an actual lower bound on the stress-source overlap.

For the radial proposal, exact action calculation on the selected faces yields
```
||f o phi_t−f||_(2,mu) ≤ C |t| sum_e b_e .
```
Indeed the spatial contribution's derivative at e is bounded by (C\beta b_e H_e) along the relevant real scaled times, and the original moment of each (eta H_e) is bounded in L². The bound survives rejection and laziness in the stationary pair's ordinary squared difference (their other move is the identity). For successive noncommuting lazy corrected kernels this gives a **sum of squared** path-displacement estimate rather than a triangle inequality in the number of steps. Here is the elementary argument.

For any predeclared self-adjoint contractions (0≤P_j≤I) put (D_j=I-P_j), (f_0=f), (f_j=P_j f_{j-1}), and (d=\operatorname{Re}\langle f,f-f_m\rangle≥0). Cauchy–Schwarz across the exact telescoping sum yields
```
d² ≤ [sum_j <f,D_j f>] [sum_j <f_(j−1),D_j f_(j−1)>].
```
The second bracket is at most (||f||²-||f_m||²≤2d), since (D_j≤I-P_j²). Thus (d≤2\sum_j\langle f,D_j f\rangle). Lazy reversible proposals have this positivity, and their stationary endpoint squared difference is (2d) (apply the same result in the order corresponding to the path). Consequently
```
E_radial_path[(f(B_m)−f(B_0))²] ≤ C sum_j t_j² (sum_e b_(j,e))² .
```
In particular, dense steps with (b_{j,e}=O(a²)) on (O(a^{-3})) edges and bounded (t_j) have total (O(m a^{-2})). If (m=o(a^{-1})) this is (o(a^{-3})), missing the true Q second moment by a fixed-order fraction. The subrange in which the full normalized source square budget vanishes ((m a\log(1/a)→0) for a common polynomial envelope) is therefore **not** an admissible transition approximation of the true refresh even in this one action statistic. This includes arbitrary declared noncommuting sequences of these lazy radial sweeps; it does not include history-biased selection or certify total variation separation.

## Decision and verification

We now cover actual radial as well as inactive Haar motions, but paying each small radial move does **not** pay an actual refresh by composing them at a vanishing source budget. Do not infer mixing or a physical threshold from that mechanism. The next decisive task is a source-specific estimate for the surviving physical-scale component of the actual refresh, or a legitimately different coupling that pays its larger displacement. Separating the trace from the action witness remains essential. The bound is compatible with Maxwell, coherent curvature, hidden states and soft neutral spectra; no inverse-five-halves control, common gap or manuscript change follows.

[Checks](verify-native-reversible-radial-cut-and-refresh-obstruction.mjs) give 3,078 exact radial inverse/Jacobian cocycles, 3,078 non-Haar reversible flux checks, 2,700 genuine active changes, 600 exact lazy chain inequalities (341 tested on noncommuting pairs), and 6,200 numerical real thermal Taylor comparisons. They test finite algebra and a compact scalar surrogate only; separate mathematical referee pending. Supporting local energy and full Q variance estimates are explicitly inherited from the linked Wilson results.
