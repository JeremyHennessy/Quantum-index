# All physical grades in a strong-coupling Wilson near-cone upper bound

2026-12-12 UTC · Track A D1 · exact base c087c4bbf3d35b5d452b6f24adfd9ddd46342d0f · genuine interacting compact regulator; not the continuum stress.

**Result.** On the actual isotropic compact SU(2) Wilson transfer, the complete matched local coupling mark has a volume-averaged positive timelike collar upper bound including **every initial and final state**, not just a few color lines. In a specified strong-coupling family the bound pays a linear collar cost, plus explicit mesh/interaction width and high-grade remainder. The new counting cost is one spatial volume factor per *connected Gauss component*, not per link. No bound in the weak-coupling continuum limit is claimed.

## Scope and statement

Use a periodic cubic spatial torus, even side \(L\ge6\), \(V=L^3\), spacing and time step one, and fixed original integer period \(N\ge4\). Let \(0<\beta\le1\) be the same coupling for both faces and temporal links, and impose \(N\beta V\le K_0\). Fix \(0<q_0<q_1<\pi\); constants may depend on this annulus and \(K_0\). Use the complete one-strip derivative \(B_f\) of the [original Wilson timelike-line analysis](2026-12-11-wilson-timelike-thermal-color-line.md): spatial half-action and temporal link changes together, with link and face midpoint coefficients of a Fourier mode; take \(f(x)=V^{-1/2}e^{iq\cdot x}\). The complex mark is the linear combination of its actual real and imaginary variations, with its conjugate in the positive pair measure. The choice \(V^{-1/2}\) is the declared structure-factor convention, not an unsupported stress renormalization. Denote the positive original forward measure at transfer momentum \(q\) by \(\mu_q\) (unchanged period and partition). Sum transfer momenta with weight \(1/V\) per grid point.

Choose the largest integer \(G\) with \(\log((G+1)!)\le\tfrac12\log(2/\beta)\). Take \(\beta\) small enough that \(G\ge4\) and the margin \(\tfrac12\log(2/\beta)-C\beta V\) is larger than a fixed upper collar frequency. Write \(x=C_*V^{1/4}(\beta/2)^{N-1}\); use \(4x\le1/2\). Then for \(0<\delta\le1\)
\[
 \frac1V\sum_{q:\ q_0\le |q|\le q_1}
 \mu_q\{0<\omega^2-|q|^2\le\delta,\ \omega>0\}
 \ \le\ \frac{C\beta^4}{V}
   \left[x^4(\delta+\beta V+L^{-1})+x^{G+1}\right].
\]
Constants are independent of \(L,\delta,\beta,N\) under the stated budgets. The upper also covers every dyadic subinterval of that collar. The finite \(\beta V\) spectral shift and \(1/L\) mesh term cannot be discarded. The leading coefficient \(\beta^4 x^4/V\) is \(O_N(\beta^{4N})\), not an extensive source prefactor. The \(x^{G+1}\) term bounds the whole unclassified positive pair remainder; no cutoff is applied in the actual readout.

## 1. Rank bound from actual Gauss geometry

Use the full physical Gauss space and unaltered transfer [as in Lüscher](https://bib-pubdb1.desy.de/record/396349). The Haar kinetic label \(n_e\ge0\) has actual one-link eigenvalue \(r_{n_e}=I_{n_e+1}(\beta)/I_1(\beta)\), with \(r_0=1\); write \(g=\sum_e n_e\). For a nonzero physical tensor component the support of links with \(n_e>0\) has no vertex of degree one: a lone nontrivial carrier cannot be invariant. Every connected component therefore contains a cycle, and the nonaliasing cubic graph has no cycles shorter than four. So a grade-\(g\) support has at most \(\lfloor g/4\rfloor\) connected components. The vacuum kinetic grade 0 is one-dimensional; the next possible grade is at least 4. Winding sectors are not projected out.

A connected \(k\)-edge support rooted at one vertex is encoded by a deterministic Euler tour of its doubled edges (length \(2k\), each step has at most six choices). Thus at most \(6^{2k}\) such supports need counting. Counting ordered rooting, component sizes and positive placements of total grade over those edges only overcounts. The root choices contribute \(V^{\lfloor g/4\rfloor}\) at most; the component-size and label compositions contribute no more than \(C^g\). Finally \(\prod_e(n_e+1)^2\le4^g\) bounds even the full unprojected dimension for that label, and physical Gauss invariance cannot increase it. Hence the exact physical grade multiplicity across all momenta is bounded by \(C_*^g V^{g/4}\) after choosing a universal \(C_*\). No spin-label cutoff or large-volume asymptotic is used.

## 2. Relate actual eigenvalues to locations before summing

Use \(T=MKM\) and \(S=K^{1/2}M^2K^{1/2}\), with \(M=e^{\beta V_{\rm sp}/2}\), \(\|V_{\rm sp}\|\le3V\). The original source normalization is preserved; any common kinetic count factor and vacuum scaling cancel. Translation invariance and
\[
 e^{-3\beta V}K\le S\le e^{3\beta V}K
\]
allow matching actual eigenvalues to the **ordered** kinetic list separately in each momentum fiber, including multiplicities. The two positive transfers have the same nonzero eigenvalues. Thus “assigned grade” refers to a sorted comparison label, not to a physical eigenvector whose color is frozen. If \(\lambda_i\) is the actual eigenvalue of \(T\), \(\alpha_i=\lambda_i/\lambda_{\rm vac}\), then \(\alpha_i\le e^{6\beta V}(\beta/2)^g\) after increasing the harmless constant in the exponent; \(\lambda_{\rm vac}\in[e^{-3\beta V},e^{3\beta V}]\). For this one-link bound the coefficient series may even be taken with \(r_n\le(\beta/2)^n/(n+1)!\).

The [modified Bessel series](https://dlmf.nist.gov/10.25.E2) gives, uniformly in \(n\),
\[
 \log r_n=n\log(\beta/2)-\log((n+1)!)+e_n,\quad
 |e_n|+\big|\beta\partial_\beta e_n\big|\le C\beta^2,\quad e_0=0.
\]
For example the series after the leading power has coefficients bounded by those of \(e^{\beta^2/4}\); its logarithmic derivative is \(O(\beta^2)\); divide by the same series for \(I_1\). Summing over active links bounds the full error by \(C\beta^2 V\), even for unbounded grade. Therefore a physical difference of energies whose kinetic assignments are \((g_i,c_i)\), \((g_j,c_j)\), \(c=\prod_e(n_e+1)!\), is within \(C\beta V\) of the exact number \((g_j-g_i)\log(2/\beta)+\log(c_j/c_i)\). If the two grades differ, take \(g\) the smaller. Since \(1\le c\le(g+1)!\) at grade \(g\) (merge parts using \((a+1)!(b+1)!\le(a+b+1)!\)), the absolute difference for \(g\le G\) exceeds the chosen bounded frequency window. Hence an allowed transition with initial grade at most \(G\) has equal grades, with limiting frequency center from positive factorial ratios. Grade zero contributes no positive difference. At a fixed \(g\), the multiset of positive labels is a partition of \(g\), so there are at most \(2^{g-1}\) possibilities for \(c\), hence at most \(4^g\) possible centers. This cost is independent of the number of momenta or eigenvectors.

For one such center \(\tau\), the collar requires \(||q|-\tau|\le C(\delta+\beta V)\), since \(\omega+|q|\ge2q_0\). Each grid point of spacing \(2\pi/L\) lies in a disjoint unit cell of that mesh; its cell is at most \(\sqrt3\pi/L\) farther in radius. On the fixed annulus the normalized grid count satisfying the restriction is at most \(C(\delta+\beta V+L^{-1})\), by elementary volume of the thickened spherical shell. This is an absolute spatial phase-space estimate on the actual momentum average, not an assumption that finite-regulator frequencies have a density. In particular it remains compatible with isolated true compact Wilson timelike lines.

## 3. Charge the entire matched source at the original period

Use \(v_i\) (site states) and \(u_i=K^{1/2}Mv_i/\sqrt{\lambda_i}\) (kinetic-midpoint states), and the exact relative matrix element from the earlier actual source proof:
\[
 X_{ji}(q)=\langle u_j,D_f u_i\rangle+
   \beta\cosh((E_j-E_i)/2)\langle v_j,V_f v_i\rangle ,
 \qquad X_{ji}=(B_f)_{ji}/\sqrt{\lambda_i\lambda_j}.
\]
Here \(D_f=\sum_e f(c_e)\,\beta\partial_\beta\log r_{n_e}\) on the kinetic label basis, and \(V_f\) is the spatial Fourier face multiplier. The uniform series gives \(|D_f|\le Cg/\sqrt V\). Since the first nonzero physical grade is 4, \(\|D_f K^{1/2}\|\le C\beta^2/\sqrt V\) by maximizing \(g(\beta/2)^{g/2}\). The spatial mark has norm at most \(3\sqrt V\). Orthonormality of both physical bases, restricted only to a bounded \(\omega\)-window on which the cosh factor is bounded, gives
\[
 \sum_{j:\omega\ {\rm bounded}}|X_{ji}(q)|^2
 \le C\!\left(\frac{\beta^4}{V\lambda_i}+\beta^2 V\right),
\]
uniformly in \(q\). The true forward weight is \(\alpha_i^N(\alpha_j/\alpha_i)|X_{ji}|^2/\operatorname{Tr}(T/\lambda_{\rm vac})^N\). The ratio is at most one at positive frequency, the denominator is at least one, and \(\lambda_i\) is comparable to \(\alpha_i\). For assigned grade \(g\ge4\), the magnetic term is no bigger than a constant times the kinetic upper budget, since \(\beta^2 V^2=O(1)\) and \(\alpha_i=O(\beta^4)\). Thus the all-final-state sum for this initial eigenstate is at most \(C\beta^4 V^{-1}(\beta/2)^{(N-1)g}\), where \(e^{C N\beta V}\) is uniformly bounded. This keeps the original partition, backward-vs-forward orientation and all signed derivative terms; the triangle is used only for a legitimate upper bound on the complete source.

Combine this with §1. If the initial grade is at most \(G\), average over the union of its at most \(4^g\) radial grid shells; the absolute bound applies to the summed initial vectors uniformly in \(q\). For \(g>G\) use the full allowed spectrum, without any shell localization. Sum the convergent series \(\sum_{g=4}^G(4x)^g\le Cx^4\) and \(\sum_{g>G}x^g\le Cx^{G+1}\). This proves the stated bound including all common thermal energies. Before adding the higher-grade remainder the estimate is an interacting quantitative version of the almost-flat kinetic color-band mechanism, not a finite-cluster extrapolation. A bound that counted vacuum motion incorrectly would include grade 0; it is specifically excluded here by the first band margin and exact positive-frequency restriction.

## 4. What is and is not paid

The same original Wilson law can put a finite-regulator atom at a specific near-cone frequency; discrete mesh and real spectral drift were charged rather than declared zero. The linked positive massive quartic model gives a true smooth collar even at fixed temperature, while Maxwell also passes linear annular counting. Logarithmically soft mass and hidden normalized low states are still countercontrols beyond this regime. This result is not uniform in \(L\) at fixed \(\beta>0\), cannot be used as \(\beta\to\infty\), does not identify the bare local variation with the complete normalised stress, and supplies neither vacuum threshold nor null exclusion. In particular the additive remainder gives no inverse-half-power shell sum at a fixed regulator. The proof identifies precisely where a different mechanism is needed for the intended limit: a **source-weighted interacting replacement for global \(\beta V\) drift**, with a local thermal weight budget rather than low kinetic grade dominance. Do not iterate finite-grade optimization as a route to weak coupling.

[Exact/elementary internal fixture](verify-strong-coupling-wilson-collar.mjs): 216 discrete collar-volume checks, 36 root-cycle geometry checks, 124 normalized Bessel coefficient controls, 210 factorial checks, and 36 high/low grade budget controls. The comparison is analytic; the fixture is not a calculation of the full SU(2) Wilson spectrum or an independent external review.
