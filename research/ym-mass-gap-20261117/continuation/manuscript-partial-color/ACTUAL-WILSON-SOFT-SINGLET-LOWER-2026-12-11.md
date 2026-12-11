# The low partial-color power is sharp in the actual Wilson Gibbs law and vacuum

December 11, 2026 UTC · Track B additive theorem and priority check · base 56dc14756e1b8b2b4ef1683be95c9ee0700fdae4 · frozen manuscript unchanged.

**Result.** The previous lower witness was a Haar vector, not a physical state of the interacting transfer. For the actual isotropic compact SU(2) Wilson transfer, the midpoint **partial singlet** Gibbs overlap at m marked stars is at least \(\prod_i I_{\beta d_i}\), where \(d_i\) is the number of active incident links and \(I_t=\int e^{-t(1-\frac12\operatorname{Re}\operatorname{Tr}h)}\,dh\) in probability Haar. The same lower bound holds for the actual interacting midpoint vacuum, with no large-period or spatial-size loss in the constant. On the already qualified separated pages and fixed cutoffs, this matches the \(\beta^{-3m/2}\) thermal power and \(\beta^{-3m/4}\) low-band projection-norm power of the upper bound. It proves sharpness in coupling for those regimes, not a matching \(J\)-dependence or suppression of the retained neutral sector.

## 1. Genuine compact Wilson trace with partial group rotations

On the standard finite nonaliasing spatial cubic slice let \(K\) be the product spatial-link convolution with the normalized temporal Wilson weight \(k_\beta(U)\propto \exp(\beta\operatorname{Re}\operatorname{Tr}U/2)\), \(D=M^2\) the positive multiplication by the entire spatial Wilson weight, and \(G\) the full vertex Gauss projector. \(K,D\) commute with \(G\). Wilson coefficients are positive, and the finite product convolution with analytic central weight is trace class. The positive site transfer \(MKM\) and midpoint transfer \(K^{1/2}D K^{1/2}\) have the same nonzero physical spectrum by polar products; write \(A=K^{1/2}D K^{1/2}/\Lambda\) on the gauge-invariant space, with \(\Lambda\) the original top eigenvalue. This is the *same* midpoint as in [frozen Theorem 2](MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion), not an altered half-heat law. We do not need pointwise signs of the square-root kernel.

At each of m **distinct** vertices choose a nonempty proper subset of incident links, of size \(d_i\). The partial gauge rotation on this subset is left multiplication by \(h_i\) at a stored tail and right multiplication by \(h_i^{-1}\) at a stored head. A link selected at both ends may receive both factors. The actions at distinct vertices commute, including in that case. Averaging each over Haar gives \(P_i\), the orthogonal projector to its partial singlets; \(P=\prod_i P_i\). Central convolution commutes with left and right multiplications. The group average commutes with \(G\): full gauge transformations conjugate each \(h_i\) by the gauge at its own vertex, which does not change Haar. A fixed \(h_i\) alone need not preserve the physical subspace, and is not assumed to do so.

Write \(Z_N=\operatorname{Tr}_{\rm phys} A^N\), \(p_N(P)=\operatorname{Tr}_{\rm phys}(P A^N)/Z_N\). On the full link Hilbert space put \(G\) in each physical trace once and cyclically join the \(K^{1/2}\) factors through \(P\) (which commutes with them). The exact numerator before dividing by \(\Lambda^N\) becomes \(\operatorname{Tr}(G(DK)^N P)\). Expanding the multiplication and convolution kernels gives original spatial weights at all N site slices, ordinary temporal Wilson links on the N−1 unchanged seams, and the final temporal kernel with one leg acted on by the partial rotations and the ordinarily averaged full gauge. With the partial rotations absent, the same integral is the exact denominator. Equivalently one may insert \(G\) at another seam. This trace uses the original period and normalization and does not identify site and midpoint projectors without the established kinetic commutation.

## 2. Pointwise inversion averaging before touching the original exterior

For a fixed ordinary path and full gauge integrand, write \(w_e=\frac12\operatorname{Re}\operatorname{Tr}U_e^{\rm temp}\) at each seam plaquette, so \(w_e\in[-1,1]\). Fix conjugacy angles \(\theta_i\) of the \(h_i\)'s. For each independent sign \(\epsilon_i\in\{\pm1\}\), use \(h_i^{\epsilon_i}\). In fundamental SU(2),
\[
 \tfrac12(h_i+h_i^{-1})=\cos\theta_i\,{\bf1}.
\]
For one link the twisted trace \(w_e(\epsilon)\) is linear in each of the at most two involved matrices with the others fixed. The two ends can be noncommuting with the transported link and full gauge; their **independent** sign average is still \(w_e\prod_{i:e\in S_i}\cos\theta_i\). This also holds after conjugating an \(h_i\) by the full gauge. Therefore Jensen for the whole affected action, *not* an independent temporal-plaquette assumption, gives
\[
 \mathbb E_\epsilon \exp\left(\beta\sum_e[w_e(\epsilon)-w_e]\right)
 \ge
 \exp\left(-\beta\sum_i d_i(1-\cos\theta_i)\right).
\tag{1}
\]
In fact \(1-\prod_i \cos\theta_i\le\sum_i(1-\cos\theta_i)\), also for negative cosines, by \(1-xy=(1-x)+x(1-y)\le(1-x)+(1-y)\). Since \(1-\prod_i\cos\theta_i\ge0\), the original \(w_e\le1\) suffices for the lower bound. Unchanged seams cost precisely zero. Each Haar measure is invariant under inversion, so integration of (1) yields
\[
 \boxed{p_N(P)\ \ge\ \prod_i I_{\beta d_i}.} \tag{2}
\]
No alignment, exceptional-field cutoff, independence of sites, \(\log(2+\beta)/N\) restriction, or loss proportional to the slice volume was used. The lower bound also survives adjacent marked vertices with a shared active link. The corresponding known upper bound is invoked only on its own separated compatible pages.

The same reasoning works with such partial-singlet averages inserted at multiple distinct genuine kinetic midpoints: expand \(A^{r}=K^{1/2}D(KD)^{r-1}K^{1/2}/\Lambda^r\) for each positive gap \(r\), join through each commuting-with-\(K\) projector, and use independent inversion signs for each mark and time. The normalized **trace of the ordered product** has at least the product of the same factors. This is not a claim of jointly measurable projective outcomes in time. Equation (1) is pointwise in the original path; it also preserves the lower factor in the resulting integral against any unchanged nonnegative path weight. An observation whose own definition changes at a twisted seam, or a signed complete stress insertion, cannot be substituted into that implication without separate work.

## 3. Actual Gibbs and vacuum sharpness

By the exact Haar density,
\[
 I_t=(2/\pi)\int_0^\pi \sin^2\theta\,e^{-t(1-\cos\theta)}d\theta
 \sim \sqrt{2/\pi}\ t^{-3/2}.
\]
Set \(u=2\sin(\theta/2)\), so \(\sin^2\theta\,d\theta=u^2\sqrt{1-u^2/4}\,du\), and apply dominated convergence after multiplying \(u\) by \(\sqrt t\). Directly restrict \(\theta\le t^{-1/2}\) to get \(I_t\ge8e^{-1/2}t^{-3/2}/(3\pi^3)\) for \(t\ge1\). Thus (2) gives \((c\beta^{-3/2})^m\) uniformly in the finite original period and volume, since \(1\le d_i\le6\).

The compact site transfer has a strictly positive continuous kernel, unique positive top eigenvector, and that ground state is gauge invariant by uniqueness. Polar equivalence transports simplicity to the midpoint. At each fixed finite spatial regulator and coupling, take the original integer period \(N\to\infty\); trace-class convergence of \(A^N/Z_N\) to the ground projector gives
\[
 \|P\psi_{\rm mid}\|^2\ge\prod_i I_{\beta d_i}.
\]
This orders the limits and does not assert a uniform vacuum gap or a simultaneous thermodynamic limit. For inclusive cutoffs \(J_i\ge0\), their actual product \(P_{\le J}\ge P\) by factorwise inclusion and commuting different-star actions. For fixed cutoffs the [rank-sensitive estimate](RANK-SENSITIVE-WILSON-MIDPOINT-2026-12-11.md) gives the matching upper exponent, with its own constants and placement conditions. In particular \(\|P_{\le J}\Pi_u\|\ge\|P\psi_{\rm mid}\|\) whenever the band includes the vacuum, and \(\|P_{\le J} A^\ell\|_{S_{N/\ell}}/Z_N^{\ell/N}\ge\sqrt{p_N(P)}\) for \(0<\ell\le N/2\) by Hölder on \(\operatorname{Tr}((A^\ell P_{\le J}A^\ell)A^{N-2\ell})\). The half-step defect has lower thermal norm \(p_N(P)\) by the same trace pairing or by squaring the \(\ell=1/2\) assertion. These are results about the **actual interacting Gibbs law and vacuum**, not the earlier Haar-only reproducing witness. No lower bound is claimed for each excited vector, for \(J_i\)-growth, or for signed stress overlap. The result holds even when some low physical excitations are present, so cannot certify gap formation; massless and hidden-state controls remain applicable.

## 4. Direct priority distinctions

* [Lüscher’s physical transfer construction](https://bib-pubdb1.desy.de/record/396349) and [Draper–Gupta §§3.1–3.3, (38)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS1) establish the relevant finite transfer and seam/projector framework. The adapted projector can be represented by summing the appropriate site labels. Those statements by themselves give no volume-uniform lower product of the \(I_{\beta d_i}\) at the genuine kinetic midpoint. In this proof the \(\beta\)-power comes from the pointwise inversion average of the literal compact Wilson action, not a basis relabeling or anisotropic numerical extrapolation.
* [Tomboulis–Yaffe boundary twists in the later generalized treatment, §II](https://arxiv.org/pdf/0808.3442) concern coclosed central sheets, flux sectors and Wilson-loop inequalities. The present local continuous partial twists are not a coclosed center flux; one cannot identify these orthogonal projectors or their conclusions. No area law follows from (2).
* The new sharpness applies the established transfer and convexity to a precisely specified compact insertion. It is a **nontrivial quantitative extension of the project’s upper estimate**, not a claim of priority for Haar averaging or Jensen. The closest checked precedents do not provide the same matched result; scope-specific priority and a separate proof referee remain open. Readiness stays B.

[Executable checks](verify-actual-wilson-soft-singlet-lower.mjs) independently evaluate the inversion average for 240 noncommuting quaternion configurations, including 540 shared-link incidences, and nine Haar-integral scales supporting the asymptotic. They are finite checks of the exact local arithmetic, not a simulation of the thermodynamic or continuum theory.
