# Repeated simple seam words lose their singlet part against the fixed trace comparison

**2026-11-30. A bound on another sector of the actual signed Wilson loop sum. Arbitrary overlapping reduced spin networks and the calibrated denominator remain unbounded.**

The [exterior fundamental filter](2026-11-30-exterior-wilson-perimeter-filter-for-seam-words.md) pays many once-traversed links, but repeated words have singlets. A repeat of one whole simple word can be treated exactly, at arbitrary multiplicity. The crucial subtraction is the one already chosen for the *endpoint* [projective comparison](2026-11-30-unequal-seam-projective-trace.md), not a new regulator-dependent filter.

## Exact representation of repeats

Use \(\chi_j\) for the spin j/2 SU(2) character, normalized as \(w_j=\chi_j/(j+1)\). If a reduced inner loop W occurs k times (inverses give the same SU(2) fundamental trace), then
\[
 w_1(W)^k=\sum_{j=0}^k p_{k,j}w_j(W),\qquad
 p_{k,j}=\frac{(j+1)\,m_{k,j}}{2^k}.
\]
Here \(m_{k,j}\) is the multiplicity of spin j/2 in the k-th tensor power of the defining representation. The coefficients are nonnegative, sum to one by dimensions, and are zero unless \(j\equiv k\bmod2\). The recursion \(m_{k+1,j}=m_{k,j-1}+m_{k,j+1}\) on nonnegative j gives these facts directly starting from \(m_{0,0}=1\). For k=2 this says \(w_1^2=(1+3w_2)/4\). For even k the nontrivial summands all have j≥2; for odd k no singlet occurs and j≥1.

Let \(Y=X_S-R_1 X_0\) be fixed using the *starting* disconnected reference ratio \(R_1\). Then \(\mathbb E_IY=0\) on the actual original inner Wilson law. For a pairing whose only nontrivial inner word is this repeated loop, the spin-zero part cancels from its marked average, even if the exterior has a nonvanishing singlet. This does **not** hold for an instantaneous subtraction \(R(\lambda)\) at a deformed intermediate coupling unless its disconnected inner expectation is separately shown to vanish. The fixed endpoint expectation path avoids that issue.

## Inner Wilson damping, including groups of repeats

For any j≥1, the conditional law of one inner gauge link, with all others fixed, is the shifted central S³ tilt. In representation j its one-link mean is exactly \(r_j(z)D^{(j)}(\widehat v)\), with \(z\le6\beta_I\) at the original Wilson coupling and \(r_j=I_{j+1}/I_1\) as in the [cycle calculation](2026-11-30-fresh-seam-unicyclic-full-strength.md). Inverting a link simply takes the adjoint of that mean. If a link occurs once in a representation-j word and is absent from Y and all other words, the integrand is linear in its representation matrix, so integration extracts this factor and leaves unitary matrices. A conflict-independent set of h such links gives the conditional factor at most
\[
 \prod_{\rm selected}r_j(z)
 \le e^{-jh/(1+6\beta_I)} .
\]
The normalized remaining character product is bounded by one. Integrating the other fields costs only \(\mathbb E_I|Y|\), because Y does not use the selected links. Each link conflicts with at most eighteen others via the actual inner action plaquettes, so a loop with \(\ell\) usable distinct links has at least \(\ell/19\) independent choices. A repeated simple loop treated by the representation expansion becomes a **single loop word** in each component, rather than k traversals of a fundamental link. Consequently for one k-fold inner loop,
\[
 |\mathbb E_I[Y\,w_1(W)^k]|
 \le (1-p_{k,0})\,\mathbb E_I|Y|\,
       e^{-j_*\ell/[19(1+6\beta_I)]},
\]
where \(j_*=1\) for odd k and 2 for positive even k. The exterior factor of the same pairing is not changed and is bounded by one.

There is also a clean many-word variant. Group copies of identical inner simple words, allowing arbitrary positive multiplicities \(k_i\), and suppose the **different reduced inner loops are edge-disjoint**. They may meet at vertices, and the exterior words need not be disjoint. Designate some of the inner loops as long, each with at least \(\ell\) usable links away from Y. The part of the convex representation expansion in which all long loops carry spin zero is exactly
\[
 \left(\prod_{i\ {\rm long}} p_{k_i,0}\right)
 \mathbb E_I\!\left[Y\prod_{i\ {\rm remaining}}w_1(W_i)^{k_i}\right].
\]
Every other assignment has at least one long loop with a nonzero spin. Choose its independent usable links, avoiding other word supports by edge-disjointness, and bound its connected marked contribution by \(\mathbb E_I|Y|e^{-\ell/[19(1+6\beta_I)]}\). Summing costs **no number-of-loops multiplicity**, because the coefficients are product probabilities; if all long multiplicities are even the exponent doubles. If there are no remaining short loops, the displayed spin-zero contribution vanishes exactly by the fixed comparison subtraction. Eighty explicit character-mixture checks through k=16 verified the normalized recursion and character identity.

This pays a genuine repeated-lineage sector, including highly repeated long loops and many edge-disjoint long groups. If different inner loops share edges, a local singlet can instead reconnect them into new short words, rather than factor as a constant for a whole loop. That case is not paid. Nor does this absolute bound compare \(\mathbb E_I|Y|\) to the signed separated denominator in the full pairing sum. No physical period rate or mass gap follows yet.
