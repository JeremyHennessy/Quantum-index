# The retained even Wilson torque has an exact second-order pair flux

December 15, 2026 UTC · Track A C/D1 · Base 960155959e4e6cbcee90374cec1569d1df96301e. Actual Gauss-reduced compact SU(2) Wilson hot dynamics on the existing nonaliasing cubic tori, in the same ordered time-refinement and hot limit. This is a deterministic identity on the regular Gauss phase space and an explicit fixed-cutoff calculation, not a spectral upper for the full physical source.

**Advance.** The nonresonant angularly averaged second-order drift of the regular even magnetic torque vanishes for a flat spatial profile. For a nonflat profile its main term is an exact pair-gradient flux. The resonance-excision terms survive, with an explicit local formula; therefore this is not cancellation of the genuine uncut Gibbs signal. The result isolates the complete order-two angular mean of this corrected torque, rather than assuming that every same-face torque is constant or refining an odd static bound.

## 1. Exact drift with the true interaction

Use the bracket convention in the [nonresonant adiabatic estimate](2026-12-14-wilson-hot-neutral-adiabatic.md): \(L_0=\{K,\cdot\}\), \(L_z=L_0+z\{P,\cdot\}\), \(P=\sum_p F_p\). Independent free link-angle rotations are canonical and preserve the Gauss surface. Work with gauge-invariant smooth functions on the positive-length regular set, and let \(\Pi\) be their angle average. Each \(F_p\) has weights supported on **every** edge of \(p\), each entry equal to \(+1\) or \(-1\); vanished coefficients cause no problem. Brackets add weights by canonical equivariance, \(L_0\) commutes with the rotations, and \(\Pi L_0=0\). In particular \(\Pi\{A,N\}=\{\Pi A,N\}\) for invariant \(N\). Brackets between observables supported on disjoint edge sets vanish: compute the ambient product cotangent bracket of their gauge-invariant extensions, then restrict to the regular zero-Gauss reduced space.

Use the existing smooth local action cutoffs \(\theta_p\) and \(Z_p=\theta_p\sum_m F_{p,m}/(i\lambda_m)\). Set \(Z=\sum_p Z_p\), \(R=P-L_0 Z=\sum_p(1-\theta_p)F_p\), \(N_p=\Pi\{F_p,Z_p\}\), \(N_b=\sum_p b_p N_p\), and \(N=N_{\boldsymbol 1}\). The cutoff derivatives are part of every bracket; none are dropped. For distinct faces the angular average of \(\{F_q,Z_p\}\) vanishes, since the character sum cannot be zero unless the entire edge support agrees. Thus \(\Pi\{P,Z\}=N\), exactly. For the first corrected torque \(M_b=N_b-z\{Z,N_b\}\), the actual interacting derivative is
\[
 L_z M_b=z\{R,N_b\}-z^2\{P,\{Z,N_b\}\}.
\]
No trajectory, action, or measure has been replaced.

For \(A=\{P,\{Z,N_b\}\}\), \(B=\{Z,\{P,N_b\}\}\), Jacobi gives \(\Pi(A-B)=\{N,N_b\}\). Apply \(L_0\) to \(\{Z,\{Z,N_b\}\}\), use \(L_0N_b=0\), and average to get
\[
 \Pi(A+B)=\Pi(\{R,\{Z,N_b\}\}+\{Z,\{R,N_b\}\}).
\]
Exactly, with unordered pairs put in any fixed order,
\[
 \Pi L_z M_b=-\frac{z^2}{2}
 \left(\sum_{p<q}(b_q-b_p)\{N_p,N_q\}
      +\sum_q\Pi(\{R_q,\{Z_q,N_b\}\}+\{Z_q,\{R_q,N_b\}\})\right).
\]
Here \(\Pi\{R,N_b\}=0\); in the second sum unequal outer and inner faces vanish by the same character rule. Only overlapping edges can contribute to the pair flux, or between \(q\) and \(N_p\) in the defect term. This is a stronger conclusion than a single-face bound on \(\Pi V_qN_p\): the order-two flat-profile cancellation requires the actual magnetic force summed over **all** neighbors and both Poisson orders. Ordinary Lie averaging itself is classical; see [Deprit's perturbation paper](https://ntrs.nasa.gov/citations/19700040220). No priority claim is made.

## 2. What actually cancels

On any open action region where all cutoffs entering an active local summand equal one, \(R_q\) and all its derivatives vanish there. The angular mean of the order-two corrected drift is then purely the pair flux and is identically zero for the flat profile. At fixed cutoffs the smooth local coefficients of that flux are bounded; the pair coefficient connects only edge-sharing faces, so for a coefficient field obtained by fixed local averaging of a site profile it costs at most \(C_\theta\|\nabla_{\rm lat} b_{\rm site}\|_1\) pointwise (bounded face-pair incidence and a fixed-length site path). This is deliberately not a spatial square-norm bound. The cancellation is about the drift, not \(M_b\) or its equality to zero. Individual \(N_p\) can be nonstatic, consistently with the prior actual Gauss-chart counterexample.

On a smaller regular local action region where every nonzero *combined* Fourier weight of \(\{P,\{Z,N_b\}\}\) has frequency bounded away from zero, the nonzero angular part can be removed at this order as well: solve \(L_0 W=(1-\Pi)A\) by its finite Fourier sum there. The corrected \(M_b+z^2 W\) has derivative \(-z^2\Pi A+z^3\{P,W\}\) wherever the relevant \(R_q\) vanish on a neighborhood. The bound is local and depends on this neighborhood and its denominators. This last step is not valid across combined resonances or as a bound on the true global spectral projector. No assertion is made about the probability that an entire volume is in the uncut region.

## 3. Verification and decision

The [exact arithmetic fixture](verify-wilson-hot-even-torque-pair-flux-2026-12-15.mjs) checks 64 cutoff/profile combinations in a two-angle canonical model with a noncommuting slow pair. It independently checks both Poisson orders, a nonzero pair flux for unequal weights, and exact cancellation at equal weights on the uncut model. The proof above, rather than the fixture, gives the assertion for the actual compact Wilson bracket. Internal algebra check only.

This does not pay the first-order oscillatory defect \(z\{R,N_b\}\), or the displayed second-order defect concentrated at removed local actions. In particular microscopic probability alone cannot bound the projected full-volume sum, and no normal-form inversion through zero is licensed. Maxwell and log-soft positive spectra are compatible; the statement gives no information about hidden singlets, correlated exterior means, original source normalization, or relative errors in small Wilson observables. The next decisive test is to retain the true near-resonance defect and bound it in the original signed source projection, not divide it by small denominators or reinterpret the flat cancellation as a mass gap. The inverse-\(5/2\) moment is open.
