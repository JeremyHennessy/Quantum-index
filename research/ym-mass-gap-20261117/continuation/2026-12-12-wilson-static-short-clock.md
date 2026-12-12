# The actual Wilson static covariance cannot be removed by a short clock change

December 12, 2026 UTC · Track A C/D1 · exact base ae0d49e4bf05586de543fb7ed5fe7d93da506313 · research only.

**Result.** For the original Wilson Hamiltonian Gibbs law, the complete connected **zero Euclidean-time harmonic** at separated supports is exactly invariant under adding local real-time derivatives whose commutator supports stay disjoint. It is also asymptotically invariant under both sources' unit-mass, signed real-time reweightings whenever their combined relative support lies strictly before the previously proved coarse propagation time. The error is faster than any power along the qualified spatial refinement, even with polynomial normalization or coefficient gains. Thus a short support-preserving clock change cannot repair an uncontrolled static sector, even when it changes the nonzero harmonics. The statement is an obstruction on this class of changes, not an upper bound for the original static covariance.

## 1. The exact static identity on the physical trace

Use the same actual Gauss Wilson Hamiltonian, signed local cells and original Gibbs period B as in the [nonzero Matsubara estimate](2026-12-12-wilson-nonzero-matsubara-screen.md). For two supported physical observables F,G let
\[
 \mathcal D_B(F,G)=\frac1B\int_0^B
   \{\operatorname{Tr}(\rho_B e^{\tau H} F e^{-\tau H}G)
        -\langle F\rangle_B\langle G\rangle_B\}\,d\tau .
\]
The zero Euclidean harmonic differs from the energy-degenerate plateau. For \(O(t)=e^{itH}Oe^{-itH}\) the exact thermal boundary identity is
\[
 \frac{d}{dt}\mathcal D_B(O(t),G)
   = -\frac i B \operatorname{Tr}(\rho_B[O(t),G]).
 \tag{1}
\]
Indeed \(\partial_t\) on O is \(i[H,O]\), while \(\partial_\tau\) on its Euclidean translate is \([H,O]\). The Euclidean boundary at B gives the reversed order \(\operatorname{Tr}\rho_B G O(t)\), and at zero the original order. The mean term is stationary. This form of the [thermal response relation](https://doi.org/10.1143/JPSJ.12.570) includes the exact boundary sign and original clock.

For the local unbounded physical cells, spectral cutoffs of H first justify the identity with no domain ambiguity. Then the two original thermal second moments dominate \(\sum_{ij}(\rho_i+\rho_j)|O_{ij}G_{ji}|\), and the Euclidean coefficients before time integration are bounded by \(\rho_i+\rho_j\) as in the preceding theorem. One can pass the integrated identity by absolute domination, without estimating the derivatives termwise by \(|E_i-E_j|\). To identify the derivative observable itself use its finite same-period thermal norms and the [mixed derivative algebra](2026-12-12-wilson-mixed-cell-derivatives.md) at the fixed regulator. This leaves the actual common high energies in the trace.

Thus if \(A,G\) commute because their raw gauge-invariant supports are disjoint,
\[
 \mathcal D_B(i[H,A],G)=0 .
\]
For a simultaneous modification \(F\mapsto F+i[H,A]\), \(G\mapsto G+i[H,D]\) the static coefficient is unchanged whenever \([A,G]=[F,D]=[A,i[H,D]]=0\). Disjoint supports with an additional interaction collar suffice for local observables in the proved algebra. This is an exact finite-spacing statement; it holds for arbitrary linear coefficients and needs neither a parity argument nor a smaller period.

## 2. Quantify the invariance for genuine short real-time clocks

Take F,G as the complete local signed cells of the [refined outer-cone result](2026-12-12-wilson-refined-outer-cone.md), with center distance d and coarse speed upper \(\bar c\). Let \(\mu,\nu\) be any finite, possibly signed real measures of total mass one. Form \(F_\mu=\int F(t)\mu(dt)\), \(G_\nu=\int G(s)\nu(ds)\), defined by original weighted-norm closure. Assume \(|t-s|\le T\) on the joint product support, with \(d-\bar c T\ge\varepsilon>0\). The static covariance is invariant by simultaneous real-time translation in the unchanged Gibbs law, so \(\mathcal D_B(F(t),G(s))=\mathcal D_B(F(t-s),G)\). Integrating (1) over this exact relative shift gives
\[
 \left|\mathcal D_B(F_\mu,G_\nu)-\mathcal D_B(F,G)\right|
 \le \frac{C T\,\|\mu\|_{\rm TV}\|\nu\|_{\rm TV}}{B}
       b^3 \exp[-c(d-\bar c T)/\ell] .
 \tag{2}
\]
The finite-period trace of the commutator is bounded by its balanced Gibbs norm times \(\|\rho_B^{1/2}\|_2=1\). The two mass-one conditions ensure that the untreated static coefficient is included *exactly once*. A zero-mass time filter behaves differently and cannot preserve the original static source. Neither causal contact subtraction nor an exchange for zero Bohr mass is used.

Along bounded physical B away from zero and the same qualified spatial refinements, fixed \(\varepsilon>0\), \(\log b=o(1/\ell)\), polynomial \(T\|\mu\|_{\rm TV}\|\nu\|_{\rm TV}\) and polynomial coefficient L1 norms for local spatial smears, (2) is smaller than every power of \(\ell\). For spatial smears use the minimum distance across the support sets. The conclusion concerns the **difference** in the static covariance, so this statement does not assume either normalized covariance has been constructed as a limit. Unlike the nonzero harmonic estimate, it explicitly permits polynomial physical normalizations in the difference. It does not prove the original static covariance itself is finite or small after those normalizations.

## 3. Falsification and remaining target

This is not invariance under arbitrarily long real-time filters or under changing the ensemble. In the two-site nearest-neighbor exchange \(H=J(X\otimes X+Y\otimes Y)/2\) with \(F=Z\otimes1,G=1\otimes Z\), the single-excitation block has energies \(\pm J\), and if \(p_-,p_+\) are their true thermal probabilities then the exact static shifted covariance is \(2/Z_{\!H}-(p_--p_+)\cos(2Jt)/(BJ)\). Its derivative matches (1) and is generally nonzero. The local source can therefore change its static correlation once interaction response has had time to reach the other support. This finite control is not a Wilson spectral example or a locality-speed lower bound.

A massless transverse Maxwell comparison still passes these identities, and neither coherent exterior means nor hidden light states are suppressed. The 15:00 finite-period bound pays all nonzero time harmonics; this result shows why short, normalization-preserving clock preprocessing cannot also make the **original** zero harmonic decay. Target the actual time-averaged connected spatial response or a controlled nonlocal/cooling mechanism that carries its normalization, not another short reweighting. The inverse-5/2 moment, physical source identification and common threshold remain open.

[Reproducible checks](verify-wilson-static-short-clock.mjs): 75 exact two-site derivative cases, 225 signed-smear telescopes and 45 positive separation/margin checks. No numerical continuum or novelty claim.
