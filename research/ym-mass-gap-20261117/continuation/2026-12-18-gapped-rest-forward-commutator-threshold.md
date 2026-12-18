# A gapped homogeneous rest channel can pass the commutator inverse fifth and fail the forward inverse fifth

December 18, 2026 UTC · Track A D1 · exact finite-range comparator, not a Wilson claim.

**Falsification.** In three spatial dimensions a fixed, translation-invariant, cubic and inversion-symmetric Hamiltonian with a uniform, nonzero vacuum gap can have a local scalar **signed split source** whose exact-rest forward thermal weight is critical for the inverse fifth while its exact-rest commutator inverse fifth is finite. All coefficients are fixed with volume. The initial and final energies are hard, the nonzero transitions have exactly zero external momentum, the vacuum source is nontrivial with a positive threshold, and removing every degenerate block does not change the result. Thus success on the calibrated rest commutator in the present Wilson route would still require a quantitatively stronger estimate or separately justified cooling before assigning the same forward exponent.

## 1. A bounded local scalar anisotropy source

Use two spinless fermion orbitals per site on the periodic three-dimensional cubic lattice, and put \(r(k)=\cos k_1+\cos k_2+\cos k_3\), \(J,\delta>0\). With second quantization of the one-particle matrices, define the positive split \(H_f=D_f+M_f\) by
\[
 D(k)=aI+\delta r(k)^2\sigma_x,\qquad
 M(k)=bI+Jr(k)\sigma_z-\delta r(k)^2\sigma_x,
\]
where \(a>9\delta\) and \(b>3J+9\delta\); \(E_c=a+b\). Both operators are positive by the displayed bounds and finite range since \(r\) has nearest-neighbor Fourier support. They are even fermionic operators, hence local on disjoint supports in the ordinary physical even algebra. Their density may be chosen translation/inversion/cubic-symmetric by distributing bonds equally over endpoints. No unbounded bosonic occupation or tuning with volume is needed. The physical Hamiltonian is diagonal in the orbital index with \(E_\pm(k)=E_c\pm Jr(k)\ge E_c-3J>0\) and a unique empty fermion vacuum.

For a nonzero vacuum-source check, tensor an independent spin at each site and use the onsite split \(D_s=a_s I+\zeta X,\ M_s=b_s I+\Delta n-\zeta X\), \(a_s,b_s>\zeta>0,\ \Delta>0,\ n=|1\rangle\langle1|\), \(X=|0\rangle\langle1|+|1\rangle\langle0|\). The actual Hamiltonian satisfies \(H_s=(a_s+b_s)I+\Delta n\); subtract scalar ground shifts as usual. The fixed volume-independent global vacuum gap is at least \(\min(\Delta,E_c-3J)\). The literal signed scalar
\[
 S=V^{-1/2}[(D_f+D_s)-(M_f+M_s)]
\]
is the derivative at zero of \(e^\lambda(D_f+D_s)+e^{-\lambda}(M_f+M_s)\). It has a real vacuum line at \(\Delta\) with weight \(4\zeta^2\). Its fermionic part annihilates the vacuum. At positive Bohr frequency \(S=-2(M_f+M_s)/\sqrt V\) in matrix elements, just as for the lattice rest energy splitting. Diagonal and degeneracy blocks are removed without affecting any strictly positive shell.

## 2. Exact thermodynamic soft weight with the original Gibbs normalization

For \(r(k)\ne0\) the one off-diagonal transition at that momentum goes from the lower to the upper orbital, with
\[
 \omega=2J|r(k)|,\qquad
 |\langle \mathrm{upper}|(D(k)-M(k))|\mathrm{lower}\rangle|^2
 =4\delta^2 r(k)^4=\frac{\delta^2}{4J^4}\omega^4 .
\]
The transition transfers **no spatial momentum**. In Fock space it occurs if the lower orbital is occupied and the upper is empty; it has exactly this squared amplitude times \(1/V\). Different modes or spin flips do not interfere, since they change distinct occupation patterns. Summing every spectator gives exactly \(f_{\mathcal B}(E_c-\omega/2)[1-f_{\mathcal B}(E_c+\omega/2)]\) with \(f_{\mathcal B}(E)=1/(1+e^{\mathcal B E})\). The partition function has not been vacuum-restricted. The commutator multiplies the full forward occupation by \(1-e^{-\mathcal B\omega}\). Both are positive. For the standard finite-temperature spectral convention and the distinction between a vacuum glueball threshold and thermal spectral support, see [Meyer, the bulk channel](https://arxiv.org/abs/1002.3343). The present source is a lattice split calibration, not a relativistic stress trace.

Take thermodynamic limit for each fixed positive shell before the infrared limit. This follows either by coarea or Riemann integration off the zero-volume shell boundaries. On \(r^{-1}(0)\) the gradient is nonzero: if all sines vanish the sum of three cosines is odd and cannot be zero. Compactness and the implicit-function theorem give a smooth coarea density
\[
 g(s)=(2\pi)^{-3}\int_{r=s}|\nabla r|^{-1}\,d\mathcal H^2,\qquad g(0)>0,
\]
bounded above and below near zero; a patch about \((\pi/2,\pi/2,\pi/2)\) already supplies the strict lower bound. Hence, on a sufficiently small positive interval below the spin line,
\[
 \rho^+_{\mathcal B}(\omega)=\frac{\delta^2}{8J^5}\omega^4
 (g(\omega/(2J))+g(-\omega/(2J)))\, f_{\mathcal B}(E_c-\omega/2)[1-f_{\mathcal B}(E_c+\omega/2)],
\qquad
 \rho^c_{\mathcal B}(\omega)=(1-e^{-\mathcal B\omega})\rho^+_{\mathcal B}(\omega).
\]
At every finite fixed \(\mathcal B>0\) the hard occupation factors tend to a strictly positive number. Consequently \(\rho^+\asymp\omega^4\), \(\rho^c\asymp\omega^5\). In the dyadic shell \([\eta,2\eta]\) the forward mass is \(\asymp\eta^5\) and the commutator mass \(\asymp\eta^6\). Integrating against \(\omega^{-5}\) is logarithmically divergent for forward, finite for the commutator; all smaller positive inverse powers for forward are finite. The spin line and high-frequency compact support leave this classification unchanged. This is genuine scattering between hard-degenerate bands, not infrared softness of individual excitations. Varying \(\delta\) does not close the vacuum gap.

## 3. What suffices, and what is explicitly not obtained

The exact conversion costs a power when \(\mathcal B\) is fixed. A shell bound \(O(\eta^{6+\epsilon})\) in the exact commutator at fixed period would be sufficient for the forward inverse fifth; a finite inverse fifth of the commutator alone is not. If \(\mathcal B=\mathcal B_j\) depends on shell and \(\inf_j\mathcal B_j\eta_j>0\), the conversion factor on that window is uniformly bounded, but this neither produces the true rest bound nor justifies the required order of cooling and refinement in Wilson. In this soluble comparator only, the fermionic forward debit even satisfies
\[
 \eta^{-5}\mu^+_{\mathcal B}([\eta,2\eta])\le C\,e^{-\mathcal B(E_c-\eta)}.
\]
For all sufficiently small \(\eta\) it is summable along, for example, \(\mathcal B_j\ge(1+\epsilon)\log(j+1)/(E_c-\eta_j)\). This uses the explicit common absolute energies, not small global excited-state weight: the vacuum probability at fixed period tends to zero with increasing volume. No equivalent Wilson cooling estimate is inferred.

The [two-packet exact-character construction](2026-12-18-wilson-two-packet-exact-momentum.md) controls a measurement error; it cannot remove an actual exact-rest thermal spectral share. The previous [massive timelike quartic comparator](2026-12-16-timelike-two-pair-thermal-soft-floor.md) had diverging inverse moments in both conventions. Here the exponents straddle the precise required threshold, with the original positive-split anisotropy identity, so the two verdicts differ while the vacuum has a gap. Maxwell vacuum criticality, hidden Wilson states, correlated exterior means, source normalization and long-distance neutral propagation are all left intact. The task remains a stronger actual Wilson estimate for the source, or absolute-energy-resolved Wilson control with a justified cooling rate.
