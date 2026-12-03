# A momentum-resolved test for thermal low-Bohr contamination

The [pinned two-channel density pencil](2026-12-01-pinned-density-two-channel-pencil.md) uses **periodic** time correlations. Its positive measure is over Bohr differences, not vacuum energies. This note separates one low-frequency thermal obstacle at a nonzero spatial momentum. The transfer and bound are exact at finite regulators, but their physically useful scaling needs a momentum-energy floor and a trace check not currently supplied by the Wilson analysis.

Fix one spatial cutoff and spatial torus; let the transfer energies \(E_i\ge0\) be normalized to zero vacuum energy, with simultaneous translation momenta \(p_i\) in the reciprocal lattice modulo its Brillouin zone. Let \(\varepsilon(p)\) be the bottom of the energy spectrum in sector p. Take a reflection-matched window insertion of the two raw stress directions, Fourier projected to spatial momentum \(q\ne0\). The real cosine version combines \(+q\) and \(-q\); it suffices to use the worse bound of those two, or translation-inversion symmetry. The same insertion operators must be used on periods P and \(P_0\), with both time arcs disjoint and the same translation and normalization conventions. Use transfer distances outside the fixed slabs; any fixed slab offsets can instead be absorbed in the insertion operators. The squared matrix-element contributions to a cross-source covariance are positive-semidefinite outer products of the two amplitudes for a pair of states. A central time curvature gives the common nonnegative factor \(2(\cosh(\Delta(E_i-E_j))-1)\). Nonzero q removes the mean. No spectrum condition is assumed on the bare lattice.

Define the **two-sector floor**
\[
m(q)=\inf_p\{\varepsilon(p)+\varepsilon(p+q)\}.
\]
The exact translation selection rule of the insertion says \(p_j-p_i=q\). Thus every such pair has \(E_i+E_j\ge m(q)\), and those with \(|E_j-E_i|\le\Omega\) have **both** energies at least \(\frac12[m(q)-\Omega]_+\).

Let \(H_{P,\Omega}(t;q)\) retain only these low-Bohr pairs in the positive curvature matrix, and write \(Z_P=\operatorname{Tr}e^{-P H_{\rm tr}}\) for the vacuum-normalized transfer trace (use the same physical Hilbert space in both periods). At a fixed admissible lag t in both periods \(P\ge P_0\), the Lehmann weight ratio between corresponding state pairs, other than the trace denominators, is \(e^{-(P-P_0)E_i}\) from \(e^{-(P-t)E_i-tE_j}\). Therefore in matrix order
\[
H_{P,\Omega}(t;q)
 \ \le\ \frac{Z_{P_0}}{Z_P}\,
   e^{-\frac12(P-P_0)[m(q)-\Omega]_+}\ H_{P_0}(t;q).
\]
At the midpoint for each period, comparing the two midpoints instead gives the **all-frequency** bound
\[
H_P(P/2;q)
 \ \le\ \frac{Z_{P_0}}{Z_P}\,
   e^{-\frac12(P-P_0)m(q)} H_{P_0}(P_0/2;q).
\]
Indeed the midpoint trace weight is \(e^{-P(E_i+E_j)/2}\). Both statements hold for all mixtures of the two directions simultaneously. Finite sums prove the inequalities and passage to the traces uses positivity or normal convergence at strictly separated lags. Five hundred explicit energy/momentum pair checks confirmed the fixed-lag Boltzmann factor bound; the argument itself is termwise.

## What the criterion does and does not certify

If one could show a uniform lattice cone floor \(\varepsilon(p)\ge v\,|p|_{\rm BZ}\) (or only \(m(q)\ge v|q|_{\rm BZ}\) on the measured band), the group triangle inequality gives that floor for the two-sector sum. Then a fixed nonzero physical q tests suppression of thermal low-Bohr aliases with \(\Omega<v|q|\), provided the trace ratio and baseline do not lose the displayed exponent, and that the matched normalization is separately controlled. The continuum spectral condition on an actual vacuum is not a uniform finite-lattice cone bound. A trace penalty on a growing spatial torus can also be extensive; it cannot be discarded just by normalizing the vacuum energy.

Even if both inputs were obtained, this suppression is compatible with **massless** physics: at a fixed nonzero momentum the energy can be bounded below kinematically. The fixed compact stress packet used to see arbitrarily low energy has spatial weight at arbitrarily small nonzero momentum; restricting it to a fixed band bounded away from zero is a different probe. To obtain a physical mass threshold from this approach, one still needs control down to small momenta after removing thermal aliases, or an independent interaction-induced floor. Matching one nonzero-momentum band or its pencil is not a mass-gap claim, and does not address stress-invisible states.

**Next test.** Check whether the actual pinned transfer supplies a noncircular spatial-momentum cone or uniform relative trace bound at fixed physical spatial volume. If only a continuum spectrum condition is available, do not smuggle it into the finite-period estimate. Consider a direct vacuum-channel estimate rather than pretending to close the unknown low-Bohr rows by projecting to high spatial momentum.
