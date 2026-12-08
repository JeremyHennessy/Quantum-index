# Actual Wilson guard-coupling scores: marked-pivot response versus retained exterior

December 8 UTC · C/D1. The [guarded corridor law](2026-12-08-wilson-macroscopic-corridor-singlet-replacement.md) washes the marked words, but the genuine Wilson plaquette score reads individual marked links and cannot be treated as a function of those words. Here derivatives of the *original conditional law* show that linear and mixed quadratic plaquette responses of a complete guarded packet are still exponentially small at fixed physical length. The corresponding unconditioned score insertion leaves an exact exterior term that is not screened. This pays two conditional responses using actual Wilson interactions, rather than claiming the unchanged native stress decays.

## 1. Fixed exterior and actual Wilson plaquette changes

Work in the [adjacent-sheet marked geometry](2026-12-08-native-adjacent-sheet-rewiring-obstruction.md) with m paths, k_j≥k_0≥3 independent pivots on each, at most one marked link incident to each plaquette, and complete guards in the open quarter with their staple halos. Write H for all unmarked links. Perturb the original Wilson weights at parameter zero by exp(tS+uT), with the real S,T fixed finite linear combinations of original guard plaquette energies. Multipliers may include the physical coefficients of the selected guard marks and are not redefined. This is a derivative at zero, not a modified physical transfer or another thermal period. S=S_0(H)+Σ_e s_e, T=T_0(H)+Σ_e t_e; s_e,t_e at fixed H are constants plus linear functionals on a unit quaternion. Constants may be included in S_0,T_0. Let A=Σ_e ||s_e||_∞, B=Σ_e ||t_e||_∞ over the active linear terms, or any deterministic upper bounds uniform in H. The standard staple decomposition gives the sum of absolute incident face weights as such an upper bound. Conditional independence remains exact at every finite tilt because no tilted plaquette shares two marked links.

For a single marked link probability density p_e with nominal Wilson staple norm ≤6 beta, differentiating its normalization gives signed measures
```
D_e^S = (s_e-mean(s_e)) p_e,
D_e^(S,T) = [(s_e-mean(s_e))(t_e-mean(t_e))-Cov(s_e,t_e)] p_e.
```
All derivatives have mass zero; total variation norms are ≤2 ||s_e||∞ and ≤8 ||s_e||∞ ||t_e||∞ respectively. This derivative formula works also for zero staple, changes of staple *direction*, and inverse-oriented links (push the derivative through inversion). In particular it does not require differentiating a unit staple direction or Bessel ratio at zero. The mixed derivative for distinct pivots uses the product of their two first derivatives.

## 2. Clean pivots commute past signed insertions

Use normalized Haar densities and finite measure convolution. At the nominal parameter every clean pivot is one central density times a deterministic translation, and a clean inverse has the same form. Keep the nominal translations fixed, take out all deterministic word factors (including interspersed unmarked links) by conjugating the intervening factors, and use centrality to move all remaining clean densities together across every signed factor. This is exact for a signed measure, not commutativity of two color insertions. Taking a Fourier bound only on the clean block, the [earlier corridor theorem](2026-12-08-wilson-macroscopic-corridor-singlet-replacement.md) gives its distance from Haar in sup norm at most
```
delta(l) = Σ_(n≥1) (n+1)^2 exp[-c n l/(1+6 beta)]
```
with l clean pivots, relying on the [Bessel recurrence](https://dlmf.nist.gov/10.29) and [integral identity](https://dlmf.nist.gov/10.32.E2). If a word contains a differentiated factor, its total mass is zero, so the Haar component of the clean block annihilates that whole term. The resulting sup bound is delta(l) times the product of the signed total variations. No variance estimate on conditional exterior fields is used.

Let epsilon_R = delta(k_0−R)(1+delta(k_0−R))^(m−1) for R=1,2. Differentiate the m-word joint density in product normalized Haar. A term of order R has at most R dirty pivots even if both derivatives hit the same link; choose one dirty word for its zero-mass gain, and bound the rest by 1+delta(k_0−R) multiplied by any signed total variations appropriate to those words. Summing yields
```
||partial_t p_H||∞ ≤ 2 A epsilon_1,
||partial_t partial_u p_H||∞ ≤ 8 A B epsilon_2 .
```
If a direction hits no active pivot, its conditional derivative is zero. These bounds are uniform in arbitrary rough or exceptional H. At fixed physical length k_0≳a^(-1), beta=O(log(1/a)), and polynomial m,A,B, the bounds are superpolynomial.

For a fixed real packet Q(H,G_1,…,G_m), with normalized-Haar absolute integral D_Q(H), conditional differentiation gives
```
|Cov_W(Q,S|H)| ≤ 2 A epsilon_1 D_Q(H),
|Cum_W(Q,S,T|H)| ≤ 8 A B epsilon_2 D_Q(H).
```
The mixed response is the third conditional joint cumulant, namely the conditional expectation of the product of the three centered variables. A packet whose factors or source normalization changes with t or u has extra explicit derivative terms not included. D_Q includes the exact signed packet; for the [parallel bundle](2026-12-08-wilson-parallel-neutral-bundles.md) it is bounded by the established product of edge L² norms. These are estimates for actual specified multi-plaquette scores with access to marked links, not merely a smooth multiplier of the endpoint word.

## 3. Native same-period score insertion keeps the exterior term

For the actual undisturbed native mark F in the separate first quarter and S centered by its true original mean, evaluate the guard insertion within the original half kernel. Let qbar=E_W[Q|H], c(H)=∫Q dg under independent Haar words, and S_out=E_W[S|H]−E_WS. The exact conditional scalar entering the kernel is
```
E_W[Q(S−E_WS)|H] = Cov_W(Q,S|H)+qbar S_out.
```
In particular H_(F(S−E_WS))=H_(F S_out) without a Q factor. No mixed-response identity bounds the actual operator on the right. With epsilon_0=(1+delta(k_0))^m−1, the guard's error from c(H) S_out is bounded pointwise by
```
[2 A epsilon_1 + 2 ||S||∞ epsilon_0] D_Q(H).
```
The exterior guard term remains local to its original guard including its staple halo (plus the subtracting constant); this is not independence of H at separated guards. The entire difference is a permitted real guard scalar. With the same original [positive window norm and repacked complete-source four-point factor](2026-12-08-native-antipodal-guard-forward-bohr-bound.md),
```
sqrt(W_f(H_(FQ(S−E_WS))−H_(Fc(H)S_out)))
 ≤ ||f||∞^(1/2) exp(ah Omega/2) M4^(1/4)
    [2 A epsilon_1 + 2 ||S||∞ epsilon_0] ||D_Q||_4.
```
No physical energy cutoff or new period appears. When c is a deterministic nonzero constant (for example the even, short fundamental bundle), the comparison operator is **exactly c times the original bare guard-score insertion**. When c is only polynomially small, dividing this comparison error by |c| still gives superpolynomial smallness with polynomial norm budgets. It cannot by itself bound the resulting original guard response. If c(H) varies, one must keep the full signed correlated exterior mean; replacing it by its average would be circular. Nothing here imputes an unconditioned second-score bound from the conditional third cumulant, or sets contact terms of the complete source to zero.

## Verification and research decision

[Exact verifier](verify-wilson-guard-pivot-mixed-response.mjs): 36 signed noncommuting shifted/inverted finite-group cases, 111,456 direct tuple enumerations, 744 sup-norm word inequalities, and exact first and mixed second derivative agreement from two independent constructions. The finite S3 control checks the combinatorial signed-measure step only; the analytic SU(2) bound uses the earlier actual Wilson all-degree law. Separate referee pending. This removes the need to assume additional uniform endpoint smoothness for the two conditional scores. However, the replicated exterior-mean response, typical coherent overlap with the unchanged native trace, first physical inverse moment and mass gap remain open. The result is compatible with Maxwell, gapless logarithmic spectra and hidden states; compartmentalization in a guard does not prove long-distance clustering. Pivot from more auxiliary corridor variations to a Wilson-specific estimate for the retained score itself (e.g. a noncontact scalar comparison with the unchanged other source).
