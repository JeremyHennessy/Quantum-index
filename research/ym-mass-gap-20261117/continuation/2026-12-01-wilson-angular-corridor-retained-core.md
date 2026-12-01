# Exact angular reduction of long degree-two corridors inside a retained Wilson observation

**2026-12-01. Ordinary actual Gaussian-augmented adjacent Wilson slices. A conditional comparison with a precise graph restriction.**

The [isolated-cycle theorem](2026-12-01-true-wilson-isolated-angular-cycle.md) did not allow any retained outside angles. Long chains can in fact be erased while observing arbitrary other angles **at their endpoints** and on the remaining graph. The restriction is that their interiors have degree two in the observation graph, after harmless leaf removal. This distinction is what leaves fully dense angular separators untreated.

## Integrate the chain at fixed endpoint frames

Condition on the complete true adjacent-pair orbit and the radii of every observed link, as in the preceding note. The positive angular likelihood is the normalized product of central link tilts averaged over common vertex gauges. Each tilt has spin-\(j\) character coefficient \((j+1)r_j(\lambda_e)\). Take an oriented corridor \(P\) of distinct links whose internal vertices are unobserved elsewhere, with endpoint gauge frames \(h_s,h_t\) held fixed. Reorient links when necessary. Integrating the internal gauge frames gives the single effective end factor
\[
 L_P(h_s,h_t)=
 1+\sum_{j\ge1}(j+1)\Big(\prod_{e\in P}r_j(\lambda_e)\Big)
      \chi_j\!\left(W_P(n)^{-1}h_s W_P(Z)h_t^{-1}\right).
\]
One can establish the formula by absorbing the ordered \(n\) and \(Z\) transports into each internal gauge choice along the path, and then applying the convolution rule at each vertex. Equivalently each orthogonality integral removes one \(j+1\), leaving one endpoint character. The end formula still holds if the endpoints coincide and the path closes through a marked articulation vertex; the shared endpoint gauge remains unintegrated. Unattached tree branches can be integrated by their leaves with factor one.

This factor is positive because it is an integral of positive factors, not because every character value is positive. The standard ratio bound gives, uniformly in the **fixed** endpoint gauges,
\[
 |L_P-1|\le\delta_P=M(e^{-\sum_{e\in P}(1+\lambda_e)^{-1}}),\qquad
 M(q)=(1+q)/(1-q)^3-1 .
\]
There are no denominators from the other observed loops. On the true cap \(R_e\le K\sqrt\beta\), this is at most \(M(e^{-|P|/(1+2K\beta)})\).

## Conditional likelihood ratio with an arbitrary retained core

Take a collection of corridors with disjoint edges and distinct internal vertices, each having only its endpoint attachments after the leaf removal. The endpoint vertices may coincide or be joined by additional paths in the retained graph. Condition on all radii and compare observing all the angles with observing only those on the complement of the corridors (and any attached trees integrated out for convenience). After interior integration each corridor contributes \(L_P\), while the residual graph is a shared positive integrand. The likelihood that would result from omitting the corridor angles is exactly the residual graph integral: averaging any omitted angular link against its Haar reference gives factor one at fixed gauges. Therefore at all fixed physical-orbit inputs, the full and reduced likelihoods obey
\[
 \prod_P(1-\delta_P)\le
   \frac{\mathcal L_{\rm full}}{\mathcal L_{\rm retained}}
 \le \prod_P(1+\delta_P),
\]
whenever every \(\delta_P<1\), with the full likelihood expressed relative to Haar on omitted angles. No independence of orbit invariants or dominance by the trivial representation of the residual core is assumed. The retained likelihood is positive. Hence for \(D=\sum_P\delta_P\le1/4\), Bayes' formula bounds the change in any bounded physical posterior by \(C D\|f\|_\infty\) on the observed cap. The unconditional squared bound adds \(C\|f\|_\infty^2 M_0 e^{-(K-2)^2\beta/4}\), where \(M_0\) counts the distinct capped corridor links, by the actual Gaussian tail. This applies even when the retained core is itself a dense observed graph, **provided it does not attach to an interior of a deleted corridor**.

If removing the corridors leaves a forest, this makes the conditional angular observation nearly Haar in total, not merely individually weak on each long simple loop. For example on a theta graph, retain one branch and suppress the other two if each is long; the remaining direction data have no physical angular information. In contrast if two branches are short, removing only the long one leaves their short cycle and its likelihood intact. This explains why judging only by the length of one chosen cycle would overstate the estimate. For a polynomial number of corridors of lengths proportional to \(a^{-1}\), their summed cap errors can be made smaller than any specified mesh power at the logarithmic tuning by choosing a fixed large cap. This statement is about the effect of adding those angular observations, not removing their radii or erasing the physical cycle degrees of the full transfer.

The full spatial observation on a cubic lattice has degree six and need not contain any such attached long corridor. Observing branches all along a path invalidates its endpoint integration; one cannot get the full weighted collective inequality by repeatedly deleting arbitrary long paths. The new result establishes an exact restricted comparison beyond isolated cycles, not exponential decay of the Wilson stress or a continuum mass gap.
