# A positive capped noise surrogate can preserve final-layer source moments exactly

2026-12-02 UTC. This repairs the raw final-layer perimeter-ratio failure for a specific family of observables; it is a comparison law, not a claim about replacing earlier steps of the nonlinear construction.

Let \(\mu_\lambda\) be the actual SU(2) noise price law \(x=1-\Re W=\mathrm{chord}(W)^2/2\), and fix \(0<x_0<2\). Write \(p=\mu_\lambda(x>x_0)\), exponentially small with the [known prefactor](2026-12-02-deepest-noise-clipping-count-physical-obstruction.md). Fix an integer K independent of the mesh. Choose K+1 small disjoint fixed intervals \(I_i\) about distinct positive points \(y_i\) on the scale \(y=\lambda x\). Each interval has mass bounded below for large \(\lambda\), because the scaled price law converges to the Gamma law of shape \(3/2\) and unit rate. The interval locations then all lie below \(\lambda x_0\). Let \(\nu_i\) be the restriction of \(\mu_\lambda\) to \(\lambda x\in I_i\), normalized to mass one.

The matrix \(M_{ki}=E_{\nu_i}[(\lambda x)^k]\) for \(0\le k\le K\) is a small entrywise perturbation of the Vandermonde matrix \(y_i^k\), uniformly in \(\lambda\), by choosing the fixed intervals sufficiently small. Thus its inverse is uniformly bounded. Solve
\[
 Md=\big(E_{\mu_\lambda}[(\lambda x)^k;\ x>x_0]\big)_{k=0}^K.
\]
Since \(x\le2\), \(\max_i|d_i|\le C_K(1+\lambda)^K p\), tending to zero. The law
\[
 \widetilde\mu_\lambda =
    \mu_\lambda|_{[0,x_0]}+\sum_i d_i\nu_i
\]
has mass one by the k=0 equation. It is nonnegative: the additive term on each disjoint interval multiplies precisely its original conditional probability by \(d_i\), whose absolute value is eventually smaller than the original interval mass. Outside these intervals the original cap restriction is unchanged. It matches every price moment through K exactly, with total variation difference at most \(C_K(1+\lambda)^K p\). This modest signed **redistribution of existing positive mass** is different from naively placing every tail sample at the identity. A samplewise rare-count coupling is not the claim.

Restore uniform conjugacy-class angular measure at each price to get a positive central law on SU(2). The normalized character of the irreducible representation of highest weight \(\ell\) is \(U_\ell(1-x)/(\ell+1)\), a degree-\(\ell\) polynomial. Therefore the scalar matrix means through \(\ell\le K\) match exactly. Conditional on the same predicted field, all moments of an observable polynomial in the noise entries of degree at most K **per edge** are identical under independent original or surrogate final-layer noises. Indeed a tensor product of at most K fundamental representations, including duals for inverse traversals, has only highest weights \(\ell\le K\); its matrix expectation is determined by those matched scalar means. Integrate each independent edge in turn. This does not require independence of observables with overlapping edges, only the stated per-edge degree bound for their product.

In particular for \(K\ge2\) the conditional mean and variance of the fundamental trace on any simple distinct-link loop are exactly preserved, even for \(n\asymp a^{-1}\). The [relative failure of clipping to identity](2026-12-02-physical-perimeter-clipping-relative-obstruction.md) is thereby absent for these matched observables at the **final** noise layer. Their underlying perimeter attenuation and large variance after deattenuation are unchanged. The same observation can be used for a fixed finite set of bounded-degree local polynomial sections at one output, with even running outer coefficients, provided the product's per-edge degree stays bounded. It does not apply to the normalized stopped singleton's masks, regular terms and signed forced gas by merely reading its section term.

There is no uniform polynomial-degree approximation to the entire actual earlier compact predictor, tag cutoff, or forced ratio in this result. Controlled such approximations with error weighted by the trace source would be needed before transporting this replacement through arbitrary depth. The surrogate still modifies the actual noise law and is not permitted to be substituted into the construction without such a comparison. It makes no claim of improving Wilson decay or excluding a massless or neutral channel. Independent internal review checked positivity, moment matching, and the relative final-layer conclusion.

The [positive capped quadrature fixture](2026-12-02-positive-capped-moment-matching-fixture.mjs) verified 54 truncated-and-restored moment identities through K=3, with maximum scaled residual below 5.1×10⁻¹⁵. This checks the construction algebra, not nonlinear propagation.
