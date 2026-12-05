# A quadratic gap budget for a compact Wilson strip with many magnetic time sheets

December 5, 2026 UTC. Track A C/D1. The [exact two-sheet strip](2026-12-05-wilson-two-sheet-magnetic-neutral-strip.md) assumed exactly two active time slices. The same genuine Wilson spatial strip now admits any finite number of magnetic time sheets, including a diverging number at fixed physical time. The surviving neutral covariance has a summable per-gap error quadratic in the link-kernel discrepancy, without an extra factor for the number of sheets. The result requires separated sheets and the two private horizontal paths per spatial cell; it does not bound the filled-time theory.

## Exact cell and uniform accumulated bound

Use the same open time cylinder, invariant boundary functions \(1\), unactivated stationary temporal link chains, and \(q\) consecutive active interior spatial squares. Activate spatial Wilson weights at any common times \(t_0<\cdots<t_s\), with arbitrary finite nonnegative couplings depending on the sheet and cell. At any fixed cell, condition on the two complete neighboring vertical paths. The two remaining horizontal paths \(B,D\) are private to this cell. For every time and all conditioned vertical values the one-sheet measure
\[
 d\mu_i(B,D)=f_{\theta_i}(A_iBC_iD)\,dB\,dD
\]
has individual Haar marginals and total mass one; orientations can be put in this form by harmless Haar inversion. The measure is not a product. Between sheets use the normalized compact convolution density \(q_{g_i}\) of one temporal link over the gap \(g_i=t_i-t_{i-1}\). Write \(u_i=\|q_{g_i}-1\|_\infty\) and assume \(\max_i u_i\le1/32\). For each private path, the true transition density is \(1+e\) with \(|e|\le u_i\) and Haar mean zero in either slot.

After normalizing each past segment, let \(P_i\) be its outgoing law at sheet \(i\), and put \(\delta_i=\|dP_i/d\mu_i-1\|_\infty\), with \(\delta_0=0\). The incoming density \(R_i\), before the new spatial price, results from integrating the two transitions against \(P_{i-1}\). Against \(\mu_{i-1}\) each single transition error vanishes because its required marginal is Haar; their product costs at most \(u_i^2\). The constant integrated against \(P_{i-1}-\mu_{i-1}\) vanishes exactly. Hence
\[
 \|R_i-1\|_\infty\le\eta_i
  =u_i^2+(2u_i+u_i^2)\delta_{i-1}.
\]
The factor charged to the cell partition is \(z_i=\int R_i\,d\mu_i\); the normalized law costs \(\delta_i\le2\eta_i/(1-\eta_i)\). In the stated regime, induction gives \(\delta_i\le4u_i^2+\delta_{i-1}/2\) and \(\delta_i\le8(\max u)^2\). The refined first recursion is essential: summing it pays \(\sum_i\delta_i\le8\sum_i u_i^2\), even when individual gaps are very unequal. Therefore \(\sum_i|\log z_i|\le8\sum_i u_i^2\) (rounded constant). The exact cell weight obtained by integrating both horizontal paths is
\[
 K(\text{left path},\text{right path})=\prod_{i=1}^{s} z_i,\qquad
 e^{-8S}\le K\le e^{8S},\quad S=\sum_{i=1}^s u_i^2.
\]
This all-exterior estimate does not approximate the magnetic prices, truncate the labels, discard the normalized exterior, or suppress atypical fields by an unweighted probability claim.

## Carry the covariance across the full open row

Conditional independence of the private horizontal path pairs, given the complete vertical paths, yields the exact chain of \(q\) cell weights against the independent reference law of those vertical paths. Normalizing any transition row against its positive future partition and then comparing two rows costs at most \(e^{16S}-1\) in total variation, hence at most \(32S\) when \(S\le1/64\). The bound is uniform over the future and does not compare the full chain partition with a product. Take the literal paired outer traces at \(t_0,t_s\) from the preceding report. They still have zero conditional mixed covariance and exterior means \(r_*^3W(V_0),r_*^3W(V_q)\), where \(r_*=\kappa_1(\beta)^{t_s-t_0}\). The outer private paths see no activated faces. The iterative oscillation bound and the variance-versus-range estimate give
\[
 |\operatorname{Cov}(F,G)|\le r_*^6(32S)^q .
\]
Couplings may vary by spatial cell and sheet without changing the bound. This bounds the actually surviving exterior term, with a declared gauge-invariant observable. It does not identify that observable with the full normalized stress trace or compare a modified period to the original periodic stress measurement.

## The third-sheet cross term and the precise remaining barrier

For three sheets, integrate the first and last private pairs separately against their respective one-sheet measures. This leaves at the middle sheet factors \(1+h_1\) and \(1+h_2\) with \(\|h_i\|_\infty\le u_i^2\); the linear transition errors vanish exactly at each free endpoint. The exact weight is thus
\[
 K=K_{01}+K_{12}-1+\int h_1 h_2\,d\mu_1,\qquad
 |K-K_{01}-K_{12}+1|\le u_1^2u_2^2 .
\]
Here \(K_{ij}\) is the true two-sheet weight (with its own endpoint strengths), not a character approximation. If the second gap increases without bound while the first is fixed, the cell's weight tends to \(K_{01}\), which need not be one: take strictly positive first two pulse strengths and the vertical increments equal to the identity in their exact character formula. Thus a bound on the **cell weight alone** in terms of only the total start-to-end clock would be false. Source-specific temporal suppression may still be stronger; it is not ruled out by this countertest.

On \(\beta=O(\log(1/a))\) pages, the [Bessel-order Turán bound](https://arxiv.org/abs/1202.4853) and the normalized character expansion give \(u_i\le\sum_{j\ge1}(j+1)^2\kappa_1(\beta)^{jg_i}\). The standard [large-argument Bessel expansion](https://dlmf.nist.gov/10.40.E1) gives \(1-\kappa_1(\beta)\asymp1/\beta\) for large \(\beta\). With gaps of order \((1+\beta)\log(1/a)\) and sufficiently large fixed constant, every \(u_i\) can be paid by an arbitrary chosen power of \(a\), even for \(s=O(a^{-1})\). At fixed positive physical spans in both directions, the number of activated sheets and spatial cells can both grow, while the sheet spacing in physical time tends to zero. **Nevertheless the fraction of physical Wilson time slices activated tends to zero** at the chosen spacing. The result gives no approximation of fully active time and no periodic replacement. When adjacent slices are active the first layer's \(q_1-1\) is not small; in a wider slab the private pairs are no longer available. The next mechanism must handle those specific losses, or move to the full stress-source transfer rather than further optimizing sparse sheet separation. No inverse-moment or mass-gap claim.

Separate internal adversarial review checked the exact normalization and cancellation, cumulative recursion, spatial projection and limits. [Fixture](verify-wilson-many-sheet-neutral-strip.mjs): 2,400 sequential normalization checks and 30 three-sheet checks using a finite quaternion-group comparator. The proof above uses compact SU(2); the fixture is an algebraic diagnostic, not continuum or SU(2) sampling.
