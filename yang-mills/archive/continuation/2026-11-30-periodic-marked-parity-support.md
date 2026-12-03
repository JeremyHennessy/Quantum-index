# Exact marked parity support in the periodic Wilson law

**2026-11-30. Both copies periodic at the same parameters. No correlation-rate estimate.**

The [open-time whole-endpoint swap](2026-11-30-positive-replica-parity-cut.md) left two limitations: its stationary vacuum is not the finite-period trace of interest, and its odd bridge can be unrelated to the chosen observable. Both limitations of the *representation* can be removed. The remaining estimate is on marked, signed support rather than unmarked connectivity.

## Positive auxiliary law, no endpoint vacuum

Take two independent copies of the actual periodic Wilson law before gauge fixing. On each link retain its unordered pair of group elements and use the ordering bit \(s_e\). Under pair disintegration of product Haar, prior ordering is uniform. For each plaquette the sum of the logarithms of the two face weights is an even function of the four ordering bits on that plaquette: complementing all four merely swaps the terms. Expand in the parity basis. Besides the constant, only six degree-two and one degree-four monomial can occur. For Wilson weights these are the actual multilinear quaternion contractions of the means and differences. The argument also applies to pointwise positive finite-character face cutoffs without assuming their logarithm is linear in the plaquette trace.

Use the positive sign-constraint expansion of each even monomial as before. The labels are exact auxiliary randomness; under the prior ordering they are not independent. Given pairs and open labels, the conditional bit law on the periodic torus, with **no** vacuum factors, is uniform over solutions \(M x=b\) over \(\mathbb F_2\) (inconsistent systems have zero mass). Here \(s_e=(-1)^{x_e}\). Therefore for the character \(\eta_V(s)=\prod_{e\in V}s_e\),
\[
 \mathbb E[\eta_V\mid\text{pairs, labels}]=
 \begin{cases}
 (-1)^{y\cdot b},& V=M^\top y,\\
 0,& V\notin\operatorname{row}(M).
 \end{cases}
\]
The sign is well-defined by consistency. This follows by translating the uniform affine solution set by its homogeneous kernel. It is valid for arbitrary frustration and arbitrary topology, including both periodic time arcs.

## Exact marked survival and normalization

For real local bounded \(f,g\), let \(F=f(U)-f(U')\), \(G=g(U)-g(U')\), and expand in the ordering bits as \(F=\sum_{S\text{ odd}}\widehat F_S\eta_S\), \(G=\sum_{T\text{ odd}}\widehat G_T\eta_T\). The coefficients depend on the fixed pairs, supported only on the respective local mark's links. For overlapping supports use symmetric difference. Independence and the affine projection give
\[
 2\operatorname{Cov}_{\rm per}(f,g)=
 \mathbb E_{\rm aux}\left[
 \sum_{S,T}\widehat F_S\widehat G_T\,
 \mathbf1_{\{S\triangle T\in\operatorname{row}(M)\}}\,
 (-1)^{y(S,T)\cdot b}
 \right].
\]
Here the expectation uses the normalized **actual** two-copy law with labels attached, not a quadratic reference, an annealed quotient with an uncontrolled denominator, or an independent percolation measure. This formula is also valid for spatial differences and any signed real linear combination of these local marks, keeping all coefficients. In particular for the raw Wilson signed trace differences, the already-known common scalar normalization can cancel in separated ratios; the positive destination calibration does not itself bound the resulting numerator.

For a single bare plaquette half-trace the only mark differences are four singleton and four tripleton terms. Each coefficient is twice the real part of the actual ordered product with a link half-difference at the selected sites and a mean at all other sites (conjugating for reversed links). In particular the magnitude carries \(\prod_{e\in S}\|d_e\|\prod_{e\notin S}\|\bar u_e\|\). Treating an arbitrary odd source on an entire time slice as equivalent to this supported polynomial discards precisely that information.

Each label-component must have even intersection with a surviving \(S\triangle T\), since every row is even and is supported in one label-component. For disjoint supports and odd \(S,T\), at least one component touches both marked supports with odd parity in each. This connectivity is necessary but not sufficient: row span and the consistency signs give the exact stricter condition. In particular positive probabilities of unmarked odd spanning events do not provide a lower bound on the covariance.

## A boundary case showing why coefficients matter

Take fixed unordered pairs \(u,-u\) on every link of the marked plaquette. Then \(\bar u_e=0\), so every odd mark coefficient vanishes, even though four-link constraints may still be strong. Indeed the half-trace agrees in the two replicas for every ordering because there are four sign changes. Near this pair geometry the odd coefficients are small while individual auxiliary coupling strengths need not be. This is an algebraic check, not a claim about frequency under the Wilson law; it explains why the actual weighted marked event is a better quantity to bound than generic bridges. For disconnected labels one can obtain an upper bound by absolute coefficient weights times the survival indicator, but retaining signs may be essential if that bound is too large.

Validation: 64 seeded six-bit systems checked with exact rational arithmetic and signed, at times inconsistent, sampled subsets. Direct ordering summation and complete positive label/affine projection summation gave identical partition functions and signed marked numerators. No spatial correlation estimate, continuum passage or mass gap follows. The next substantive test is an upper bound on actual marked transport in this periodic positive law (or a specific counterexample to dropping its signs), not more cutoff tuning.
