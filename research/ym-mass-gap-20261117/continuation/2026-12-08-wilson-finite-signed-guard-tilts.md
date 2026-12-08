# Finite signed Wilson guard tilts keep the actual exterior likelihood

December 8 UTC · Track A C/D1. The [marked-pivot response](2026-12-08-wilson-guard-pivot-mixed-response.md) handled real first and mixed derivatives at zero. Here nonzero **signed inhomogeneous** guard tilts pass through the original-period normalized scalar test, with quantitative cost in the *total* scaled tilt and without positivity or independence of the retained exterior. The new finite-tilt estimate also makes the obstruction precise: for a constant Haar reference, the exterior response is exactly the original unconditioned tilted source, not a screened perturbation. No physical decay of that native source follows.

## Exact local change and original thermal moment

Use the admitted marked corridor with m disjoint words and at least k complete pivots per word. No plaquette touches two marked pivots; all pivots and their full incident-face support lie strictly in the actual guard quarter of the [original-period positive forward test](2026-12-08-native-antipodal-guard-forward-bohr-bound.md). H denotes the remaining links. On a compatible isotropic finite Wilson page at coupling β≥1 and period N with log(2+β)/N bounded, write X_p=β(1−Re U_p). Use original expectation E and a deterministic real profile λ with finite support of actual guard plaquettes:
```
S=Σ λ_p (X_p−E X_p),   L=Σ |λ_p|,   Z_S=E e^S.
```
Take max|λ_p|≤δ0/8 for the prior [original distinct-plaquette moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times), reducing the fixed δ0 if needed. This is a per-face condition, not a uniform bound on L. That moment gives E X_p≤C_B by Jensen, and E exp(8Σ |λ_p|X_p)≤exp(C_B L). Repeated faces, if any, must first be combined into one coefficient. Therefore
```
Z_S≥1,    ||e^S/Z_S||_8 ≤ exp(C_B' L),
||L_S||_8 ≤ exp(C_B' L),    L_S=E[e^S|H]/Z_S.
```
The second norm inequality is conditional Jensen in the original ambient measure. No ratio of small event probabilities, absolute cutoff source bound, independence of distant scores, or uniform inhomogeneous perturbed-law moment is used. L_S is the **exact** exterior Radon–Nikodym derivative including unmarked guard contributions.

## True tilted pivots still give a uniform conditional wash

For each fixed H normalize its own tilted conditional law. Perturbing a real linear combination of actual face energies adds just a real staple vector for each marked link. Conditional independence is unchanged, and the new concentration is bounded by B_β=6β(1+max|λ_p|), including arbitrary exterior alignments and sign. Shape and direction may change and concentration can vanish; the translated-central density convention covers that case. Conditional word multiplication, including inverse orientations, acts by conjugating and translating central factors just as in the [all-degree wash](2026-12-08-wilson-macroscopic-corridor-singlet-replacement.md). In particular their joint density relative to independent Haar satisfies the uniform supremum error
```
ε=(1+δ(k))^m−1,   δ(k)=Σ_(n≥1)(n+1)^2 exp[−c n k/(1+B_β)].
```
For a fixed real guard readout Q(H,words), set c(H)=∫Q dg and D_Q(H)=∫|Q|dg, using independent normalized Haar words. Let q_S(H)=E[Q e^S|H]/E[e^S|H]. Then |q_S−c|≤ε D_Q, uniformly in H. The complete guard correction projected under the original conditional law is *exactly*
```
E[(Q−c)e^S/Z_S | H]=L_S (q_S−c).
```
Thus after integration of the marked pivots in the original half kernel,
```
||L_S (q_S−c)||_4 ≤ ε exp(C_B' L) ||D_Q||_8 .
```
Every factor stays in the original guard locality, including the normalization constant and all tilting faces. In particular if pivot conditioning would pull a staple outside the declared half, this application is not justified.

## Actual normalized physical comparison and its limit

Let H_F be the original half kernel for the complete signed physically normalized source F, and H_(F W) the same kernel with a local guard W inserted. There is no tilted transfer, altered spectral measure, or change of period. For a bounded nonnegative test f supported on 0<ω≤Ω, use the original W_f and h padding convention of the antipodal guard bound. Its four-guard factor is bounded by ||W||_4 by ordinary Hölder and original reflection invariance, not by reflection positivity of a perturbed law. The pivot-projected W is as above, since no marked pivot belongs to the original source or a fixed cut endpoint. Consequently
```
sqrt(W_f(H_(FQ e^S/Z_S) − H_(Fc e^S/Z_S)))
 ≤ ||f||∞^(1/2) exp(ahΩ/2) M4^(1/4) ε exp(C_B' L) ||D_Q||_8 .
```
Here M4 is the same repacked original four-source norm with fixed separated physical pads. This is an absolute source-normalized comparison for all common thermal energies. It does not allow an unbounded singular window. The other operator really contains c(H)L_S. In particular for deterministic c, H_(Fc e^S/Z_S)=c H_(F e^S/Z_S): the entire untouched finite response remains, not just its derivative or its covariance with an artificially frozen exterior. Replacing L_S by one would be circular unless one separately pays the actual original-law response.

At fixed physical corridor length k≳a⁻¹, β=O(log(1/a)) and polynomial m and ||D_Q||_8, the error is superpolynomial for L=o(k/(1+β)), or for a sufficiently small fixed fraction of k/(1+β) given the constants. This includes growing totals of signed tilting strengths, but not fixed-amplitude tilting throughout a four-dimensional physical volume. The condition is a sufficient quantitative window, not a bound on the retained exterior term. It does not remove Maxwell-like or logarithmically soft propagation, hidden states, coherence or the first inverse-5/2 moment. No further guarded-wash variant is warranted unless it directly controls the unchanged source.

[Exact arithmetic control](verify-wilson-finite-signed-guard-tilts.mjs): two noncommuting shifted/inverted quaternion words, two signed tilt directions, 31,104 pair terms, 995,328 full tuple enumerations, and agreement for all 81 exact exterior identities. Omitting the exterior tilt changed the normalized original source in 72 comparisons. The fixture corroborates the algebra and explicitly falsifies dropping that marginal factor; it is not a compact SU(2) dataset or a physical spectral bound. Separate internal referee pending.
