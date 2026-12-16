# Exact finite-temperature indistinguishability of different vacuum line weights

Track A C/D1. Finite-dimensional local neutral comparator, not a Wilson bound. Base `2b27e336969ae18cc598b49caabec8bdbc7455b9`.

**Result.** Any finitely many positive original thermal periods, even with any finite temperature-derivative budget at each, can give exactly the same full Euclidean and real-time two-point functions for two norm-bounded self-adjoint local sources on the *same* Hamiltonian, with the same known partition functions and equal local Hilbert–Schmidt norms. Their nonstatic vacuum weights can nonetheless differ, with one vacuum weight zero and one strictly positive at the same prescribed positive physical frequency. The equality also holds for two literal native marks at all admissible separations on the same transfer. It is a finite-information no-go, not an obstruction to the actual infinite-temperature-series inversion, zero-temperature limit or a Wilson-specific estimate.

## Exact construction

Fix the desired physical transfer frequency \(\omega>0\), a common energy step \(D>\omega\), and distinct \(B_j>0\). To match derivatives from order zero through \(m_j-1\), use \(z_j=e^{-D B_j}\), \(L=1+\sum_j m_j\) and the polynomial
\[
P(x)=(x-1)\prod_j(x-z_j)^{m_j}=\sum_{i=0}^L p_i x^i.
\]
All roots are positive, so its coefficients strictly alternate and \(S=\sum_i|p_i|=2\prod_j(1+z_j)^{m_j}\). Put \(w_i^+=2(p_i)_+/S\), \(w_i^-=2(-p_i)_+/S\). Each set of weights is a probability vector because \(P(1)=0\).

On a direct sum of two-level pairs \(\{|i,-\rangle,|i,+\rangle\}\) put energies \(iD,iD+\omega\). This is the same known Hamiltonian in both experiments and has a unique vacuum. Define \(A_\pm\) as the direct sum of real off-diagonal Pauli \(X\) blocks with amplitudes \(\sqrt{w_i^\pm}\). Thus \(\|A_\pm\|\le1\), \(\operatorname{Tr}A_\pm^2=2\), and their one-point thermal means and complete stationary spectral blocks vanish. They can be obtained as derivatives of the corresponding bounded linear local perturbations \(H+u A_\pm\). This does not identify them with the canonical stress of this model or with the native Wilson action.

The forward line at \(\omega\) is \(Z(B)^{-1}\sum_i w_i^\pm e^{-BiD}\); the reverse line is that times \(e^{-B\omega}\). In particular all distinct pairs have the same transfer frequency, but different **common initial energies**. The difference of the two Euclidean autocorrelations at \(0\le t\le B\) is exactly
\[
 \frac{2P(e^{-BD})}{S Z(B)}\big(e^{-t\omega}+e^{-(B-t)\omega}\big).
\]
The formula follows by direct trace of each two-level block; standard positive spectral weights and detailed balance give the same result. It matches every requested derivative, also at fixed fraction \(t/B\) where that parameterization is desired, by the order of the root and analyticity of the common prefactor. Real-time phases or commutator pairing only replace the common factor, so cannot distinguish the data. Exact static subtraction has no effect. The two marks \(M_\pm=(T A_\pm+A_\pm T)/2\) on the **same** \(T=e^{-aH}\) multiply each normalized transition by \(\cosh(a\omega/2)\) in the [literal native two-mark pairing](2026-12-16-wilson-signed-two-time-soft-shell.md); any fixed permitted same-period two-mark test, including plateau subtraction, therefore agrees whenever the period is an admissible multiple of \(a\). Period derivatives here concern ordinary continuous-time Gibbs correlators; discrete step counts are not differentiated.

At zero temperature only \(i=0\) enters, so the vacuum line differs by exactly
\[
 \delta_{\rm vac}=\frac{2|P(0)|}{S}=
 \prod_j\left(\frac{z_j}{1+z_j}\right)^{m_j}>0.
\]
Exactly one of the two sources has zero weight there. This ambiguity is sharp on the declared set of \(L+1\) common energies under the declared probability normalization: any difference polynomial of degree at most \(L\) obeying the same equalities (including equal total weight) is a scalar multiple of \(P\). The total-variation bound \(\|w^+-w^-\|_1\le2\) gives the stated maximum, attained by the disjoint supports above. Thus even a nonlinear vacuum estimator from these data must have worst-case point error at least \(\delta_{\rm vac}/2\) on this simple class. This is not a claim of a universal upper bound on ambiguity outside the chosen energies.

Replicate the independent cell on a periodic lattice and use the local source Fourier sum with \(V^{-1/2}\) normalization. The same-site terms survive and the off-site terms vanish by zero one-point functions and product factorization. Spectator partition functions cancel. Hence the indistinguishability survives every volume and momentum, while retaining a definite vacuum physical line at the prescribed \(\omega\) for one source. The construction has a positive Hamiltonian gap \(\omega\) at each fixed parameter; taking \(\omega\downarrow0\) is not a bound at a known uniform gap. For a strictly fixed independent gapped control and thermal arbitrarily soft lines, retain the earlier [timelike two-to-two comparison](2026-12-16-timelike-two-pair-thermal-soft-floor.md). These controls answer different questions.

## Consequence for the proof strategy

Finite extra temperatures, matched thermal derivatives, exact partition normalization, time correlations and exact removal of contact and degenerate pieces cannot by themselves certify the vacuum stress signal. The data in the counterexample are much stronger than a finite list of shell statistics, yet a hidden vacuum line remains. The next mechanism must use information that distinguishes common energies in the **actual** Wilson dynamics (or quantitative globally justified cooling with the correct limiting order), not improve finite-period fits. Additional Wilson constraints may well exclude this comparator; no Wilson lower bound, strengthened Ward estimate, inverse-5/2 moment, continuum result or common gap is claimed. Standard detailed balance is reviewed in the [Munich thermodynamics/Lehmann lecture notes](https://www2.physik.uni-muenchen.de/lehre/vorlesungen/sose21/tensor_networks_21/skript/17-NRG-III-ThermodynamicsLehmann.pdf#page=3); the negative result uses explicit finite trace identities, not a novelty claim.

[Exact fixture](verify-temperature-vacuum-identifiability-2026-12-16.mjs): 155 rational root patterns, 1,087 exact vanishing-derivative checks (with the first omitted order nonzero), and 1,860 independent direct two-level trace comparisons with rational time-factor surrogates. The analytic proof, not the fixture, covers real periods and energies.
