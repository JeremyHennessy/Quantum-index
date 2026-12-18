# Even transverse-spanning collars miss the leading dynamical stress in one Maxwell polarization

December 18, 2026 UTC · Track A/C–D1 · falsification of a specific route from microscopic force control to physical stress. The earlier [cubic conditional bound](2026-12-18-maxwell-relative-cube-exterior-crossover.md) could leave open whether making a collar arbitrarily wide in **two** directions pays the source. A genuinely relative slab spanning the *entire* torus in those directions still misses a full transverse polarization below its inverse thickness, on a full-dimensional soft shell. This is not a claim about a Wilson continuum spectral law.

## 1. The exact variational problem

On a finite spatial three-torus use the free transverse Maxwell reference \(W(A)=\|dA\|^2/2\), with harmonic zero modes removed from the oscillator model (curl marks ignore them). Let the slab consist of layers \(j=0,\ldots,L\) in the normal direction 1, with \(2\le L<N_1-1\) and the other two directions periodic and complete. All changes are arbitrary on its relative one-cochains: tangential boundary edges on layers \(0,L\) are pinned; normal edges internal to the slab are free. Extend variations by zero. This is actual minimization over edges, including normal edges and unrestricted relative gauge variations, not a model with a scalar restriction. Put \(D=\|P dA\|^2/2\), \(P\) the orthogonal projection onto curls of these variations. This is the exact excess above the conditional minimum. We use standard relative cochain adjoints as in [Dodziuk, §4](https://www.maths.ed.ac.uk/~v1ranick/papers/dodziuk.pdf#page=5); the particular slab calculation follows below.

Average over all normal translates with prefactor \(1/(L+1)\), writing \(\mathscr D=(L+1)^{-1}\sum_s D_s\), \(\mathscr E=W-\mathscr D\). A tangential plaquette is counted \(L+1\) times, a normal–tangential one \(L\) times. Hence \(0\le\mathscr D\le W\) globally; \(\mathscr E\) is the normalized retained minima **plus the explicit nonnegative uncovered normal-face share**. That share must not be called a conditional minimum. An alternative orientation-by-orientation normalization would no longer be one excess of the original energy; we do not use it.

## 2. Exact shear calculation for every nonzero momentum

Use midpoint Fourier symbols \(s_j=2\sin(p_j/2)\), \(\nu=s_1^2\), \(\tau=s_2^2+s_3^2\), \(\lambda=\nu+\tau\), and any unit tangential shear polarization \(v\) orthogonal to \((s_2,s_3)\). When \(\tau=0\) either unit tangent suffices. Then \(A_j=e^{ip_1 j}v\) in tangential Fourier coordinates, and \(d^*dA=\lambda A\). In an end-relative variation the tangential shear part is a scalar Dirichlet field \(a_j\) with endpoints zero. Its curl norm is
\[
 \sum_{j=0}^{L-1}|a_{j+1}-a_j|^2+\tau\sum_{j=1}^{L-1}|a_j|^2 .
\]
It is orthogonal in curl energy to every variation in the span of the normal and tangential-longitudinal components: at fixed tangential momentum all mixed terms involve the tangential scalar product with \(v\), which vanishes, or the dot product of a tangential curl with a purely longitudinal field, also zero. This remains true at \(\tau=0\) with the other tangential direction perpendicular to \(v\). The linear functional \(\langle dA,da\rangle=\lambda\langle A,a\rangle\) likewise vanishes on that complementary space. Thus minimizing **all** allowed fluctuations yields exactly the same shear inverse, not merely a restricted lower bound. The same orthogonality shows that the two quadratic marks have no shear/cross-polarization bilinear term at each momentum. Let \(w_j=e^{ip_1j}\), \(1\le j<L\), and \(M=\Delta_D+\tau\) where \(\Delta_D\) has diagonal 2 and off-diagonal \(-1\). The fraction of original energy on this polarization captured by \(\mathscr D\) is
\[
 R_L(p)=\frac{\lambda}{L+1}\langle w,M^{-1}w\rangle .
\]
For a single slab the fraction relative to its affected and pinned original energy would instead be \(\lambda^2\langle w,M^{-1}w\rangle/[L\nu+(L+1)\tau]\). The difference is exactly the orientation count above. The smallest Dirichlet eigenvalue is \(4\sin^2(\pi/(2L))\ge4/L^2\), so
\[
 0\le R_L(p)\le\min(1,\tfrac14 L^2\lambda).
\]
No tangential length enters, and \(p_1\) was arbitrary. Take large tangential and normal extents only after fixing the shell; it is not a claim on the measure-zero \(p_1=0\) plane.

For an exact anisotropy check, set \(p_1=0,\tau>0\), and \(\alpha=2\,\operatorname{arsinh}(\sqrt\tau/2)\). Solving the second-order Dirichlet recurrence gives \(u_j=\tau(M^{-1}\mathbf1)_j=1-\cosh(\alpha(j-L/2))/\cosh(\alpha L/2)\). The finite cosh sum yields
\[
 R_L=1-\frac{1+\coth(\alpha/2)\tanh(\alpha L/2)}{L+1},\qquad
 R_L=\tau L(L-1)/12+O(\tau^2 L^4).
\]
The leading coefficient also follows directly from \(\Delta_D^{-1}\mathbf1=j(L-j)/2\); the resolvent identity gives the stated error at fixed \(\tau L^2\) small. In contrast a normal polarization on this same plane can be canceled on all its internal edges: the norm of its curl on the \(L\) normal–tangential layers is fully captured with no new curl outside, giving averaged fraction \(L/(L+1)\). A scalar thickness estimate claiming suppression of **every** polarization would therefore be false.

## 3. Genuine two-time consequence and its limit

In the Maxwell oscillator model the relative translated quadratic marks are momentum-diagonal, and the shear block just proved is an invariant one-polarization block. Use a real oscillator basis pairing \(p,-p\). On each shear oscillator the complete magnetic rest mark changes occupation by two at \(\omega=2\sqrt\lambda\); the retained mark has exactly \(1-R_L(p)\) times its matrix element, for each initial occupation, not only in vacuum. All norms use the same original rest normalization. The positive spectral measure in this polarization therefore contributes at least a fixed fraction of its full weight whenever \(L\eta\) is small on \(\eta\le\omega\le2\eta\). The [phase-space and thermal control](2026-12-18-wilson-staple-exterior-stress-split.md) is unchanged: a nonzero portion of the full three-dimensional shell has retained weight \(\gtrsim\eta^5\) in vacuum, \(\gtrsim_B\eta^3\) in fixed-period forward response and \(\gtrsim_B\eta^4\) in fixed-period commutator response. Other polarization terms cannot cancel a positive contribution from distinct oscillator transitions. Here the sign reduction at rest still subtracts only the conserved total energy (so the original nonzero-frequency stress equals a fixed multiple of \(W\)). This is a *two-time* obstruction with actual relative minimization and no inference from equal-time variance. It holds for a sequence of slabs with \(L\eta=o(1)\) irrespective of lateral size, and rules out the missing inverse fifth by any proof mechanism which simply discards the remaining exterior at this stage in the suitable massless comparator.

This does not show the actual interacting exterior is unscreened. It rules out dropping it by geometric widening along the lateral directions, even after paying the microscopic joint force tail. A successful proof must instead use the signed interacting dynamics or a controlled cancellation with the original stress. No further thin-collar refinements absent a new interacting mechanism.

[Internal replay](verify-maxwell-relative-slab-shear-2026-12-18.mjs) reports 2,791,104 checks of the complex Dirichlet inverse, bounds and normal-zero closed form on finite slabs; these are floating-point supporting tests, not the proof. Frozen manuscript unchanged; no continuum threshold or mass gap.
