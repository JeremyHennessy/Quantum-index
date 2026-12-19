# Reversing the actual Wilson bridge bounds its forward marked shell

December 19 UTC · Track A C/D1 · original even period \(N=2L\), \(L\ge3\), any finite lattice/coupling. A pointwise shell upper estimate for the intact native signed two-step insertion, from the squared antisymmetric endpoint-conditional score of one half-period. No KMS division, pressure average, weak-field approximation, or cutoff on common thermal energies. The score still requires an interacting upper estimate.

## 1. Exact measure and paired source

Use the positive gauge-projected Wilson transfer \(T\) in the physical slice space, at the original time step \(h\). In the compact configuration representation its positive integral kernel comes from integrating the temporal links with the original weights; any gauge projection can be taken in this kernel. We use the [original symmetric signed two-step insertion](2026-12-19-wilson-signed-slice-contact.md), denoted \(J\), exactly as constructed by multiplying the conditional two-step bridge weight by the original signed mark. This is the native Wilson mark, not an independently proved continuum stress matching. \(J(x,y)\) is real and symmetric by time reversal. One can alternatively include the prescribed fixed physical source factor on both sides of the comparison. No separately positive fragment replaces the full signed mark. Positivity of the transfer uses the standard [Osterwalder–Seiler setting](https://doi.org/10.1016/0003-4916(78)90039-8).

Under the actual period \(2L\), the pair of opposite slice endpoints has probability density
\[
 \frac{T^L(x,y)^2}{Z_{2L}},\qquad Z_{2L}=\operatorname{tr}(T^{2L}),
\]
relative to the two product Haar measures. The half-bridge conditional law given \(x,y\) is the exact interacting Wilson bridge. Put one original mark at the first interior midpoint and its time reverse at the last interior midpoint. Write \(\Delta_L\) for their difference and
\[
 {\cal B}_L=\mathbb E_{\text{opposite endpoints}}\big[|\mathbb E[\Delta_L\mid x,y]|^2\big].
\]
We retain the conditional **mean** and square it, not the conditional variance. There is no independent replacement for either endpoint. Its numerator kernel is exactly \(D_L=JT^{L-2}-T^{L-2}J\), antisymmetric; thus \({\cal B}_L=\|D_L\|_{\mathrm{HS}}^2/Z_{2L}\). Quotient factors cancel through the original endpoint law, so this identity does not require pointwise lower bounds on any loop or bridge. Jensen gives the usable fallback \({\cal B}_L\le\mathbb E|\Delta_L|^2\le 4\,\operatorname{Var}(F_0)\); the latter bound deliberately does not suggest infrared decay. All statements hold when the two marks share a step. There is no independence assumption.

## 2. A forward shell bound without sacrificing warm common energies

Set \(r_a=e^{-hE_a}\), \(w_a=r_a^{2L}/Z_{2L}\), and \(M_{ab}=J_{ab}/(r_a r_b)\) on the positive physical eigenvalues. For \(\omega=E_b-E_a>0\), put the positive **forward** weight \(w_a|M_{ab}|^2\) into \(\mu^+_{2L}(d\omega)\); neither common state is removed. Zero-eigenvalue states of a gauge projection on the full slice space are not physical states, and the gauge-projected marked kernel lies in the same physical space. On the physical space the finite-coupling transfer is injective. Diagonals and complete equal-energy blocks cancel in \(D_L\) exactly. Since \(D_{ab}= (r_b^{L-2}-r_a^{L-2})J_{ab}\), its squared Hilbert–Schmidt expression gives
\[
 {\cal B}_L = 2\int_{(0,\infty)}
       e^{-2h\omega}(1-e^{-(L-2)h\omega})^2\,\mu^+_{2L}(d\omega).
\]
The two factors are essential: the original two-step mark accounts for the \(e^{-2h\omega}\), and placing it at the two ends rather than close to the middle gives a bounded, nonvanishing forward weight in the cold order. For a soft shell \([\eta,2\eta]\), in particular,
\[
 \boxed{\ \mu^+_{2L}([\eta,2\eta])
 \le\frac{e^{4h\eta}}{2(1-e^{-(L-2)h\eta})^2}\,{\cal B}_L\ }.
\]
There is no volume factor in the comparison, and the original \(1/\sqrt V\) normalization is used for both marked variables. If \(h\eta\le1/2\) and \((L-2)h\eta\ge1\), the coefficient is at most \(e^2/[2(1-e^{-1})^2]\). For a genuinely fixed shorter period the displayed small-\(\eta\) loss cannot be omitted. Choosing a different period for each shell does **not** prove summability for the same measure. The new estimate permits checking the right hand side using actual same-period Wilson endpoint scores without estimating thermal Boltzmann differences. It is a bound directly on forward mass, not an assertion that a dissipative estimate implies one.

## 3. What the bound pays and what it cannot pay

At fixed finite volume the cold limit of the quadratic score is exactly \(2\sum_{b>0}e^{-2h(E_b-E_0)} |M_{0b}|^2\). Indeed \(T/r_0\) to the power \(L-2\) converges in operator norm to the top projection, and the rescaled \(J\) is Hilbert–Schmidt, so the rescaled commutator converges in Hilbert–Schmidt norm; \(Z_{2L}/r_0^{2L}\to1\). The vacuum is simple by the positive compact kernel at finite volume. This limit is an entire softened forward variance, **not** a pure low-shell diagnostic. Bounding the unfiltered score by a number independent of \(\eta\) is insufficient for the inverse fifth; a successful continuation would need a source-preserving low-energy filter or a sharper multiscale debit for the portion of the score carrying the requested band.

The same transfer identity applies to a positive free comparator: any Maxwell or logarithmically softened positive-frequency shell remains present whenever the displayed weight is bounded below on that shell. Coherent or hidden neutral information that survives endpoint exchange is not removed; the exact equal-energy cancellation excludes only \(\omega=0\). Rare relative amplification is not dismissed by dividing by small likelihoods outside the pair law. No dilute-vacuum/global heat-trace premise is used. This is not a decay bound or a mass gap. The next step is to test an actual Wilson endpoint comparison for the low-shell antisymmetric response, retaining its \(L^2\) mass and the correlated exterior, not to substitute a small one-time conditional variance or a bound on the total unfiltered score.

[Independent exact finite bridge fixture](verify-wilson-reversed-bridge-forward-debit-2026-12-19.mjs): 3,024 integer assertions from periodic two-state path enumeration, separately comparing endpoint gluing, antisymmetry, and the spectral numerator. The fixture does not estimate the compact Wilson score.
