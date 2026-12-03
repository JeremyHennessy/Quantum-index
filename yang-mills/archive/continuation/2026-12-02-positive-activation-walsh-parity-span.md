# Actual positive replica factors retain a parity-span constraint stronger than connectivity

2026-12-02 UTC. This is an exact refinement of the actual normalized two-history positive switching identity. It removes false connections algebraically, but no useful probability bound for the surviving parity spans is proved.

Work in the [positive native factor graph](2026-12-02-positive-posterior-without-hard-tag-factors.md) for the actual conditional posterior (or its whole-history normalized version with the stop not fixed). Fix the two reference values of every retained variable as in [positive replica activation](2026-12-02-positive-posterior-activation-and-raw-gauge-obstruction.md); the reference orientation signs σ are uniform **before** the actual density reweighting. Each paired local factor W_a(σ)=f_a(X^σ)f_a(X^-σ) is strictly positive and invariant under flipping all its support signs. Its log has the exact finite Walsh expansion
$$
 \log W_a(\sigma)=c_a+\sum_{A\subset\mathrm{supp}(a),\ |A|\ \mathrm{even},\ A\ne\varnothing}
 J_{a,A}\,\sigma_A,qquad \sigma_A=\prod_{j\in A}\sigma_j.
$$
Only even subsets occur by the full-flip symmetry. Instead of splitting off the minimum of the entire factor, split each even interaction separately as
$$
 e^{J\sigma_A}=e^{-|J|}
   +(e^{|J|}-e^{-|J|}),1_{\{\sigma_A=\operatorname{sgn}J\}}.
$$
Discard zero terms. All weights in this expansion are nonnegative regardless of the sign of J. Conditional on reference pairs and actual orientation, a parity interaction can activate only when satisfied, with probability 1−exp(−2|J|) in that case, independently at each listed factor-subset. These interactions have only their own supports, not the entire original factor, and recover the exact original paired law when summed. They do not remove the common-output normalization.

Fix the active rows **and** the reference pairs. Since inactive weights are constants and active amplitudes are constants times their parity constraints, the conditional orientation is uniform on a nonempty affine solution space over F₂. If a row records its subset by an indicator vector, a test character σ_S has conditional mean zero unless S is in the span of the active rows; in the span its sign is determined by the active parity values. This follows by a nullspace translation if S is not in the row span. Each signed two-copy source difference F(X^σ)−F(X^-σ) has Walsh characters on its support with odd parity only. Thus a product of a left character S and a right character T survives the exact averaging only if S△T is in the active row span. This does not require independence of source supports or factors. In particular an active four-variable row connects all its variables geometrically, yet it does not let a product of two separate singleton characters survive. Connectivity is a sufficient pruning check but not the exact condition.

For bare Wilson plaquettes the paired log already is a multilinear **degree-four** quaternion expression; after the two-copy odd cancellation, only pair and quartet subsets remain, with |J_A|≤Cβ times the product of the corresponding link half-discrepancies. There is no infinite logarithm expansion for that factor. For native positive transition mixtures logarithms may have many even terms. This representation alone gives no useful small bound on their sum, on the probability of an actual row span crossing physical distance, or on signed source weights of the surviving characters. It must not be combined with a claim that the raw link differences are small before gauge alignment. Neither it nor the just-verified fallback comparison closes the fixed-distance Ward excess, stopped covariance, neutral propagation, Maxwell or hidden-state controls.

Independent internal check; 11,520 exact finite parity projection calculations passed (843 geometrically joined pairs with their two-variable character **not** in the active row span). Algebraic fixtures only, no statistical claim about actual Wilson samples, priority claim or formal certification.
