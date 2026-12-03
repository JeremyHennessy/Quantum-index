# The actual straight-blocked Wilson links become jointly Haar, conditionally on the retained exterior

This is a concrete multiscale test on the **original four-dimensional isotropic SU(2) Wilson law**. It strengthens the earlier [exposed perimeter word bound](2026-11-30-exterior-wilson-perimeter-filter-for-seam-words.md) from a bound on selected trace means to a joint conditional law for a particular straight blocking map. It is not the nonlinear symmetry-averaged blocking map of the research program, and is not evidence of a physical mass gap.

Take a periodic fine lattice with all sides divisible by integer \(b\ge3\), and coarse side lengths at least two, with ordinary Wilson coefficient \(\beta>0\). Each positive coarse edge is the ordered product of b fine links on its straight path between adjacent b-grid vertices. Select the \(b-2\) interior links of each path (omit the first and last); condition on **all** other fine links, including those omitted endpoints. The paths have disjoint links and no fine plaquette contains two selected links:
- parallel selected links at transverse plaquette distance one cannot both be on b-grid transverse coordinates;
- perpendicular selected links on a face would share a vertex, but every vertex on a selected i-link is interior in its i-coordinate, while a coarse path in direction j different from i requires its i-coordinate to be a b-grid coordinate.

This holds also across periodic seams. Exact enumeration tested 281,184 faces over four fine/coarse configurations, including b=3.

## Uniform conditional harmonic bound

Given the exterior, selected links are independent, each having the actual Wilson heat-bath \(e^{\lambda n\cdot U}\) relative to Haar, with \(0\le\lambda\le6\beta\). Its spin-j/2 Fourier transform has operator norm \(r_j(\lambda)=I_{j+1}(\lambda)/I_1(\lambda)\), with the continuous value at zero; a fixed staple direction only multiplies a unitary representation matrix. Use the [one-link bounds](2026-12-01-true-wilson-isolated-angular-cycle.md) \(r_j(\lambda)\le r_1(\lambda)^j\) and \(r_1(\lambda)\le\lambda/(1+\lambda)\). Fixed factors in a straight product, including its end links, are unitary and cost nothing in Fourier norm. Thus for any complete coarse edge the conditional Fourier coefficient norm is at most \(q^j\), where
\[
q=\exp[-(b-2)/(1+6\beta)].
\]
Peter–Weyl inversion is absolutely convergent under this bound: a dimension-\((j+1)\) block contributes at most \((j+1)^2 q^j\) to the density error. Therefore the coarse link's density differs from 1 in supremum norm by at most \(M(q)=(1+q)/(1-q)^3-1\). This is uniform in the exterior, not a typical field estimate.

Different coarse products use disjoint independent selected coordinates and are independent **conditional on the same fixed exterior**. For any retained finite set of \(N_b\) such coarse links, their joint conditional total variation distance from independent coarse Haar is at most
\[
\min\{1,\tfrac12 N_b M(q)\}.
\]
This also compares the joint distribution of the retained exterior and the coarse field to the product of its true exterior marginal with independent coarse Haar. The estimate holds in the stationary vacuum for finitely many retained paths by the genuine conditional local Wilson laws or passage from even time tori. No statement about reconstruction from the coarse field is needed.

## Consequence on growing scales

In a fixed physical window \(N_b\) is at most polynomial in \(a^{-1}\). At logarithmic tuning \(\beta=O(\log(1/a))\), one may take aligned b-adic scales with \(b\) at least a sufficiently large multiple of \((1+6\beta)\log(1/a)\) to pay any fixed polynomial observation norm at a specified error target. Taking \(b/\big((1+6\beta)\log(1/a)\big)\to\infty\) yields superpolynomial closeness, even while \(ab\to0\) for a polylogarithmic b; a fixed physical block also satisfies it. A sequence of further aligned straight blockings cannot restore the information by deterministic postprocessing: independent Haar at the first retained scale maps to independent Haar at each coarser straight scale because their edge sets are disjoint. If retaining all nested sets jointly, use the consistent push-forward of that Haar reference, **not** newly independent draws across scales.

This comparison says bare straight transporters can lose all their nontrivial bounded information to genuine microscopic perimeter noise long before the physical scale. It does not say renormalized Wilson loops, averaged path constructions, or differently normalized stress packets lose their physical information. In particular an exponentially increasing perimeter normalization can exhaust the bound, and no identification of the pinned source with these straight products is assumed. For plan B this is a **failure test for naive straight blocking**, not a successful physical scale recurrence. The next suitable test is a local averaged-path map whose intended coarse curvature remains visible without requiring illegal cancellation of this perimeter estimate.
