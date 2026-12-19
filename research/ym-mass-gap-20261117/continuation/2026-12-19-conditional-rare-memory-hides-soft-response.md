# A true conditional Markov quotient can hide the entire soft source even when the mark is retained

December 19 UTC · Track A C/D1 · exact negative control for the [Wilson-weighted quotient](2026-12-19-wilson-weighted-center-memory.md) and its [Bianchi action improvement](2026-12-19-wilson-center-bianchi-memory.md). It is not a compact Wilson construction or a claim about the actual Wilson spectrum. Unlike the earlier [orthogonal angle counterexample](manuscript-partial-color/PAPER-I-RETAINED-LOW-BAND-SOURCE-LEAKAGE-2026-12-18.md), the projection is a literal positive conditional expectation, the bare source is exactly retained, the reduced Markov operator is fixed, and it is the **original** source that has the invisible infrared line.

## 1. Fix the entire projected transition, vary the original slow energy

Use three sites R,A,B of equilibrium probabilities (p,1/2−p,1/2), with 0<p≤1/16. The observable retained partition Q is {R,A}|{B}; let Π be its actual weighted conditional expectation. A distinct hidden partition is {R}|{A,B}, with conditional projection E_H. Write E_0 for expectation over all sites. For 0<ε≤1/4 set

    u=1−ε,   α=p/(1−p),   b=1/3,
    r=(b−αu)/(1−α),      P=r I+(u−r)E_H+(1−u)E_0.

Then 0<r≤b<u. This convex mixture is a stochastic operator with strictly positive entries, reversible under the same probability and positive definite on its weighted space. Its eigenvalues are exactly 1,u,r. The shared ground state is the constant. There is no absorbing sector or violation of native transfer positivity.

Use the exact retained sign F=+1 on R,A and −1 on B; it has zero mean and norm one, and the discarded component (1−Π)F is identically zero. The normalized hidden centered indicator g=(1_R−p)/sqrt(p(1−p)) has squared overlap α with F. The remaining squared overlap 1−α is in the fast line at r. This gives the complete reduced two-state kernel R_eff=ΠPΠ: it fixes constants, and its only other eigenvalue is αu+(1−α)r=b exactly. This kernel's matrix on the two equally weighted retained states is independent of p and ε. In contrast P is not lumpable: escape to B can distinguish R and A; compare [Kemeny–Snell, Theorem 6.3.2](https://math.pku.edu.cn/teachers/yaoy/Fall2011/Kemeny-Snell_Chapter6.3-4.pdf#page=2). The exact omitted second-step term has F-form α(1−α)(u−r)^2, not zero. The conditional disagreement probability sampling two lifts with a common Q is 2p(1−2p).

## 2. Exact two-step source and arbitrarily small error at *all* native times

Use the bounded signed diagonal mark F and the genuine symmetric two-step insertion J=P F P (F denotes multiplication there). Its kernel obeys |J(x,y)|≤P²(x,y) entrywise. Acting on the vacuum gives the centered source s=P F, and Πs=R_eff F exactly. Thus for n≥0 the full and reduced source covariance at the same native clock are C_(n+2) and b^(n+2), with

    C_j=⟨F,P^j F⟩=α u^j+(1−α) r^j.

For every integer j≥1 convexity gives C_j≥b^j; since r≤b and u≤1, C_j−b^j≤α. Equality also holds at j=0 for the lower bound. This normalized additive budget is uniform in time and stronger than an O(n p) argument. The reduced model uses neither a different mark nor different normalization. Equivalently, divide the two-step vacuum transition by its exact endpoint clock and the undamped mark has soft weight α; with the clock left in place the weight is u² α. Both lead to the same obstruction.

The comparison also works uniformly in volume for the complete centered rest sum of this local mark on the spatial product of independent copies: tensorized P and Π preserve the two scalar eigenvalues for the summed one-site modes; the 1/sqrt(V) normalization cancels the V diagonal terms and all independent vacuum cross terms are zero. This is a finite-range positive-transfer control, not interacting SU(2).

## 3. The inverse fifth is not bounded

Take original time step a∈(0,1], p=d^4, ε=a d with d≤1/4. The original low frequency is ω=−log(1−a d)/a≤2d; it is in (0,1]. The true clock-damped inverse fifth therefore contains at least

    u² α ω^−5 ≥ 1/(64 d)

(using u²≥1/2 and α≥d^4). The retained frequency is log(3)/a>1, so its contribution on (0,1] is zero. The conditional disagreement and every additive response error can decay faster than every power of a by choosing d decaying faster than every power, while the original inverse fifth diverges. The upper bound on every original time error and the exact projected gap therefore do not imply a usable bound on the original inverse moment, even for a bounded mark already measurable in the retained variables.

**Implication for Wilson:** the actual rare sign action debit and fixed-time curvature comparison do not exclude hidden rare soft weight by themselves. A targeted next estimate must relate the Wilson cost of center-localized eigenfunctions to their genuine physical energy (for example, a vacuum-relative local conditional escape form), or pay the original signed response directly. A sign event or static Hessian bound without that connection cannot substitute. The Maxwell and logarithmically gapless controls remain distinct. No mass-gap conclusion.

[Exact replay](verify-conditional-rare-memory-hides-soft-response-2026-12-19.mjs): 13940 rational checks of positivity, detailed balance, exact reduced transition, true powers and time/weighted-moment contrast; logarithmic conversion is analytic.
