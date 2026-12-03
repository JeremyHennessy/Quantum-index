# What fixed smooth averaging removes from a zero-jet lattice source

**2026-12-01. Exact periodic summation by parts and separated normalization. This treats translation-Laplacian ambiguities, not arbitrary matched link sections.**

The [symmetric clover modification](2026-12-01-jet-null-source-size-obstruction.md) has typical unsmeared size \(\asymp\beta^{-1}\) even though its classical jet is zero. It is also exactly a microscopic translation Laplacian. This special structure allows a sharper test at fixed physical smearing, without identifying the pinned section with any clover.

Fix an integer step \(l\ge1\). Let \(L_l=\frac18\sum_{i=1}^4(\tau_{le_i}+\tau_{-le_i}-2)\) on lattice translations. For a bounded real local cylinder \(Q\), set \(Z_m=L_l^m Q\); the previous counterexample is \(m=1,l=5\). Write a fixed smooth real packet as \(S_a(f,Q)=a^4\sum_x f(ax)Q_x\) on the periodic lattice, using the periodized compact smear when required. Exact translation reindexing gives
\[
 S_a(f,Z_m)=S_a(L_{la}^m f,Q),
\]
where the same stencil now acts on the smooth sampled test at physical distances \(la\). For fixed \(f,l,m\) there is a uniform bound
\[
 a^4\sum_x |(L_{la}^m f)(ax)|\le C_{f,l,m}a^{2m}.
\]
Indeed each central translate difference is the double integral of a second directional derivative over a segment of length \(la\) in both variables, and the product expansion of \(m\) operators preserves compact support up to \(mla\). Thus \(\|S_a(f,Z_m)\|_\infty=O(a^{2m})\). If the single-site \(Q\) is the clover of the preceding note, its actual dyadic Wilson \(L^2\) bound \(O(\beta^{-1})\) also gives \(\|S_a(f,Z_m)\|_2=O(a^{2m}/\beta)\) by Minkowski, with no assumption of spatial mixing. These are genuine gains from smooth averaging. They do not by themselves pay the \(a^{-4}\) running source factor for the observed \(m=1\) ambiguity.

## Where a quantitative replacement is justified

For either nonconstant coefficient direction of the [actual density pencil](2026-12-01-pinned-density-two-channel-pencil.md), the running multiplier is bounded by \(a^{-4-o(1)}\) at fixed physical period along the pinned history: use the terminal column bounds on the active direction and the same threshold estimate as the [scalar projective test](2026-11-30-pinned-scalar-terminal-projective-test.md). The lower absolute bound on the terminal eigenvalue of the traceless direction follows from the reverse column estimate applied to that eigenvector, just as for the scalar quotient. Keep the actual running map fixed; evaluate a proposed change to its raw cylinder, not a different source history.

It follows that a raw modification from \(L_l^m Q\) with \(m\ge3\) becomes a vanishing normalized sup-norm error \(\eta_a=O(a^{2m-4-o(1)})\) in every such fixed smooth packet. Its reflected translate and an additional fixed spatial difference obey the same bound. Constants cancel or may be subtracted; \(L_l^m Q\) has zero finite mean by translation invariance. There is no need to assume a bounded **coincident** variance of the normalized stress source to conclude equality of separated two-point limits. For matched reflection-even underlying cylinders and smears, let \(B_a\) denote the normalized original packet and \(E_a\) the normalized error. At a separated lag the periodic transfer gives a positive quadratic form for the two packet species. Its \(E_a\) diagonal is at most \(\eta_a^2\) by ordinary expectation and zero mean. Cauchy–Schwarz in the positive form yields
\[
 |C_{B_a+E_a}(t)-C_{B_a}(t)|
 \le 2\eta_a\sqrt{C_{B_a}(t)}+\eta_a^2.
\]
In particular fixed-lag convergence of the original covariance suffices. On a fixed-period interval of disjoint lags ending at the midpoint, the same estimate is uniform if the earliest separated covariance is bounded, because the positive periodic Bohr mixture is decreasing up to the midpoint. A fixed central time difference is covered by applying the estimate at each of its three separated locations. For a normalized ratio one still needs a genuinely positive limiting calibration at that period. None of these comparisons interchanges the outer period limit.

The direct smearing of \(Z_1\) supplies only an \(a^2\) gain. If a running-normalized clover itself had a uniform separated covariance bound for the differentiated family of smooth tests, the exact discrete derivative transfer could then make this particular \(Z_1\) harmless; that uniform clover bound is not furnished by jet matching or by the microscopic moment estimate. More general differences between sound sections have not been shown to lie in the class of high translation differences. So the obstruction has a limited resolution, with the actual two-section long-distance bound still open.

Checks: 15 integer-valued periodic-adjoint fixtures covering five stencil powers and three periods matched exactly. No assertion of a mass gap, numerical section coefficients, or an unverified replacement of the actual density.
