# Joint Wilson plaquette energy on open-sided cylinders at the original periods

December 5, 2026 UTC · Track A C/D1 · base f5fadfaa03364e84794dd3c8f904790c5dca943f.

The [closed seam side-law comparison](2026-12-05-wilson-closed-seam-actual-side-law.md) used individual plaquette moments, suggesting an improvement by subdividing the filling disk. This batch proves the joint moment for the actual standalone side law, without supposing the subdivisions independent. It also identifies what this positive-energy step does not buy for the signed problem. The [earlier joint bare result](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) uses a fully periodic chessboard and qualified compatible periods; the argument here uses original separate transfer periods, no chessboard tiles or evenness assumption, and keeps a free transverse boundary.

## Exact multi-step transfer comparison

Work on a finite nonaliasing SU(2) Wilson cylinder, open in the interface normal and periodic in the other directions, with at least two slices along each selected periodic transfer axis; exclude self-identified elementary faces. Write \(h_p=1-\operatorname{Re}U_p\). Assign a finite set of distinct marked faces to any chosen periodic axis they contain. First fix one such axis with period N. The normalized expectation of the exponential mark \(\exp(\sum_p t_p\beta h_p)\), \(0\le t_p<1\), weakens the indicated kinetic kernel on each original step independently, to \((1-t_p)\beta\), without weakening other faces.

Use the exact Wilson transfer construction (classically [Lüscher](https://bib-pubdb1.desy.de/record/396349) and [Osterwalder–Seiler](https://www.sciencedirect.com/science/article/abs/pii/0003491678900398)). Let D be the spatial half-action multiplication, P the site Gauss projection on the original slice graph, and \(K_l\) the product of central link convolutions at step l. Site-connector integration gives P; centrality of each link convolution keeps it equivariant under the independent left and right endpoint actions, regardless of the weakening on other links. D is gauge invariant. The undeformed transfer is \(T=DPKD\) and the modified \(T_l=DPK_lD\). Their positive forms are ordered by
\[
 0\le T_l\le C_l T,\qquad C_l=\prod_{p\ \mathrm{marked\ on}\ l}(1-t_p)^{-3/2}.
\]
This uses the [unnormalized SU(2) coefficient bound](2026-12-05-wilson-repeated-temporal-mark-multipliers.md), from the positive [Bessel integral](https://dlmf.nist.gov/10.32.E2), in each distinct kinetic factor and then projection and congruence. Both operators are compact with finite Schatten norms at every step in this finite geometry. Positivity of the compact kernel yields the actual marked path integral \(\operatorname{Tr}(T_1\cdots T_N)\), while form order and minmax give \(\|T_l\|_{\mathcal S_N}\le C_l\|T\|_{\mathcal S_N}\). Thus Schatten Hölder, **not** multiplication of positive-form inequalities for the noncommuting factors, gives
\[
 \mathbb E_\beta \exp(\sum_p t_p\beta h_p)
   \le \prod_l C_l .
\]
The trace normalization is the original \(\operatorname{Tr}T^N\), including the full prescribed time period. This does not invoke positivity of a signed source or compare eigenvalues of an unqualified modified period.

For marks assigned among d available periodic axes, ordinary Hölder on the d factors in the original Gibbs law (not on conditional laws) and the preceding single-axis result give
\[
 \mathbb E_\beta e^{\sum_p t_p\beta h_p}
 \le \prod_p(1-dt_p)^{-3/(2d)},\qquad 0\le dt_p<1.
\]
A single direction suffices for parallel filling plaquettes. Repeated charges on one face must be combined first. Neither bound depends on the side volumes or the number and pattern of marked faces. It preserves the spatial open boundary, not a claim for arbitrary fixed boundary configurations or for the coupled seam.

## Joint disk tails and the remaining obstruction

For shellable nonaliasing disks \(D_i\) of area \(A_i\), let \(a_i=\sqrt\beta\,\log W_{\partial D_i}\) with the principal angle convention. The exact transported face product, triangle inequality and Cauchy–Schwarz give
\[
 |a_i|^2/A_i \le c_*\sum_{p\in D_i}\beta h_p,\qquad c_*=\pi^2/2 .
\]
For nonnegative weights \(w_i\) put \(s_p=c_*\sum_{i:p\in D_i}w_i\). Whenever \(d s_p<1\), the actual joint moment of \(\sum_i w_i |a_i|^2/A_i\) is bounded by \(\prod_p(1-ds_p)^{-3/(2d)}\). With multiplicity at most r and \(w_i=t/r\) for uniformly small fixed t, the simultaneous event \(|a_i|\ge u_i\) for all i has upper bound
\[
 \min\!\left(1,\exp\!\left\{\frac{C\sum_i A_i-t\sum_i u_i^2/A_i}{r}\right\}\right).
\]
This handles correlated subdivisions and overlap without replacing actual Wilson weights. But the area cost persists: for equal areas the bound requires thresholds of order area, not its square root. Indeed the underlying deterministic inequality before the Gibbs average attains coherent area scaling on a Cartan input with constant small equally oriented flux up to its no-wrap range; positive local-energy control does not force averaging of the orientations. This is a control of raw positive energy, not source-weighted cancellation. A Gaussian comparator also has joint raw-energy tails, and neither this transfer argument nor the resulting disk bounds exclude gapless neutral transmission.

Independent internal review checked the Gauss projection, the original-period trace, and the fractional overlap bound. The [fixture](verify-wilson-open-side-joint-energy-moment.mjs) checks 1,260 exact cyclic positive-convolution proxy trace products, with 7,997 noncommuting factor pairs; those checks are not the Wilson proof. The application to the seam does not remove physical-scale stress amplification. Pivot from absolute area-moment estimates to a mechanism that explicitly addresses the signed connected response, rather than trying smaller positive subdivisions again.
