# The ordinary retained Wilson force is nearly static in the hot resonance band, but not invariant

December 14, 2026 UTC · Track A C/D1 · exact base 6c6efcf70e1d842267d7733d365b168c630cfd35. Compact SU(2) on filled cubic periodic spatial tori, \(4\mid L\), \(L\ge16\). Original period; time refinement and then the hot electric comparison at each fixed graph. All probability norms below use the **actual** reduced interacting Gibbs law \(\pi_z\), \(z=Bg>0\). A fixed local nonresonance mask is applied to the indicated piece, not to the underlying Wilson law. These estimates are not calibrated continuum stress decay.

**Advance.** Isolate the same-face neutral correction that survived the previous sign split even far from resonance. After one further actual-force corrector it has drift \(O(z^{5/4})\) in thermal norm and differs from its uncorrected value by \(O(z^{3/4})\). On the interacting \(|u|\asymp\sqrt z\) band the contribution left after an explicit derivative is \(O(z^{7/4})\) for the nonresonant retained source on one face, rather than the naive \(O(z)\). The neutral correction is nevertheless **not conserved**: a regular nonresonant chart has a nonzero exact magnetic derivative. Both facts can hold; the small spectral tail can carry the second moment.

## 1. Exact conditional expansion at a fixed ordinary face

Use \(K=\sum I_e^2,\ F_p=\tfrac12\operatorname{tr}U_p,\ L_z=L_0+zV,\ V_q=\{F_q,\cdot\},\ V=\sum_q V_q\) as in the [actual hot Gauss clock](2026-12-14-wilson-hot-gauss-dynamics.md). Write \(P_z\) for expectation conditional on all adjoint fields and all momenta, and \(\mathcal E_{I,z}\) for the actual skew-generator frequency projector. Here \(P_z\) is the conditional mean called \(Q_z\) in the [sign-innovation split](2026-12-14-wilson-hot-sign-innovation.md); it is not a spectral projector.

Fix a real, action-only, smooth cutoff \(\theta_p\) compact in the four lengths, vanishing near zero lengths and near every vanishing frequency \(2 k\cdot I\) with \(k\in\{\pm1\}^4\) or \(k\in\{-2,0,2\}^4\setminus\{0\}\). Choose it equal to one on a smaller ordinary chart, e.g. lengths near \((1,2,4,8)\). Denote its constants by \(C_\theta\), which are independent of volume, not uniform as the excluded frequency width shrinks. Put
\[
 Z_p=\theta_p\sum_m F_{p,m}/(i\lambda_m),\qquad
 M_p=\theta_p F_p=L_0 Z_p .
\]
Both are smooth zero-extended local observables, with character \(\eta_p\) under center flips. The exact cohomology identity for this piece of the actual magnetic mark is \(M_p=L_z Z_p-zVZ_p\).

In the exact conditional sign law of the preceding split, \(E_z[\eta_p\mid \mathscr R]=z\alpha_p+O(z^3)\), uniformly in retained fields and volume. Indeed integrate any edge of \(p\) using its \(\tanh\) field. The first-order term from \(p\) is \(z\alpha_p\); all other touching faces have a conditional two-character moment \(O(z^2)\) as shown previously, and the Taylor remainder of the bounded field is \(O(z^3)\). Thus \(P_z Z_p=z F_pZ_p+O_\theta(z^3)\) pointwise. The same-face term \(V_pZ_p\) is already retained and every other nonzero term of \(VZ_p\) has the different-face character \(\eta_p\eta_q\). Therefore \(P_z VZ_p=V_p Z_p+O_\theta(z^2)\), with bounded overlap count. Define the exact retained part as the bounded spectral expression
\[
 R_p(I)=L_z\mathcal E_{I,z}P_z Z_p-z\mathcal E_{I,z}P_z VZ_p .
\]
This avoids differentiating a conditional field or claiming \(P_z\) invariant under the dynamics.

Let \(\Pi\) denote the auxiliary average over all independent Hamiltonian link-angle rotations (only the local face is needed here). The nonzero weights of \(V_p Z_p\) are sums of two single-plaquette weights and hence lie in the doubled list in \(\theta_p\); Poisson brackets add weights because these rotations are canonical. Each resulting nonzero weight is safely invertible where its coefficient is supported, including where derivatives of the mask occur. Set
\[
 N_p=\Pi V_pZ_p,\qquad L_0 W_p= V_p Z_p-N_p
\]
by dividing the nonzero modes by their free frequencies. \(W_p\) and \(N_p\) are smooth local, bounded with bounded local derivatives, including the zero extension; \(L_0N_p=0\). For a band \(|u|\le\ell\), the exact decomposition and conditional expansions give
\[
 R_p(I)= z L_z\mathcal E_{I,z}(F_p Z_p-W_p)
 -z\mathcal E_{I,z}N_p+z^2\mathcal E_{I,z} V W_p
 + O_{L^2(\pi_z),\theta}\!\left(z^3(1+\ell)\right).
 \tag{1}
\]
In particular the \(O(z\ell)\) derivative is explicit. No time averaging of the full retained field has been substituted for the physical spectral projector.

## 2. Pay the interacting drift of the neutral correction

\(L_z N_p=zB\), with \(B=\sum_{q\sim p}B_q\), \(B_q=V_qN_p\); the sum includes \(p\) and all actual edge-sharing neighbors. No other links enter the momentum derivative. \(N_p\) is invariant under *all* link-angle rotations, so \(B_q\) has only the sixteen weights of \(F_q\). Its unexpanded form is smooth bounded in the joint local coordinates, with bounded derivatives; the forces themselves are bounded. For each \(B_q\), apply the real finite-time primitive \(\Gamma_{q,T}=-\int_0^T(1-t/T) B_q\circ\Phi_0^t\,dt\) and average \(A_{q,T}\) with equal weights. Summing the finitely many terms gives
\[
 B=L_z\Gamma_T+A_T-zV\Gamma_T,\qquad
 \|A_T\|_2\le C_\theta T^{-1/2},\quad
 \|\Gamma_T\|_2\le C_\theta\sqrt T,\quad
 \|V\Gamma_T\|_2\le C_\theta T^{3/2}.                          \tag{2}
\]
Here are the relevant details for this **new** source, not an assumption of the original trace's formula. Its bounded coefficients and the volume-uniform [actual one-face resonance probability](2026-12-14-wilson-hot-two-cycle-resonance.md) bound the two time multipliers in square norm. For the force derivative, the derivative of the integral multiplier is bounded by \(\min(T^2/6,4/|\lambda|^2)\). For the Fourier coefficient derivative use its orbit-integral representation: since the unexpanded \(B_q\) is smooth with uniformly bounded derivatives, differentiating the angle maps costs at most \(C_\theta(1+I_e^{-1})\) on the four links of \(q\), and boundedly away from them. The harmonic direction singularity is charged using the actual one-cycle \(P(I_e\le b)\le Cb\); on the union \(I_e<1/T\) differentiate the original unsplit time integral, with \(O_\theta(T^2)\) pointwise and \(O(1/T)\) probability. Duhamel differentiation of the compact link exponential is bounded by \(C t\) even through zero momentum. The other terms and the differentiated multiplier are summed on dyadic \(|\lambda|\) annuli, giving the \(T^{3/2}\) norm with no assumptions on the response of the exterior. All time primitives lie in the generator domain by their chain identities and finite thermal moments as before.

With \(T=z^{-1/2}\) (take small \(z\le1\)), the exact corrected mark \(\widetilde N_p=N_p-z\Gamma_T\) obeys
\[
 \|\widetilde N_p-N_p\|_2\le C_\theta z^{3/4},\qquad
 L_z\widetilde N_p=zA_T-z^2 V\Gamma_T,\qquad
 \|L_z\widetilde N_p\|_2\le C_\theta z^{5/4}.                   \tag{3}
\]
For any \(a>0\), spectral calculus then gives
\[
 \|\mathcal E_{|u|\ge a,z}N_p\|_2
 \le C_\theta\left(z^{3/4}+z^{5/4}/a\right).
 \tag{4}
\]
In particular \(\|\mathcal E_{I,z}N_p\|_2\le C_{\theta,c} z^{3/4}\) on \(c\sqrt z\le|u|\le C\sqrt z\). Equations (1) and (4) prove that the retained expression is the explicit \(O_\theta(z^{3/2})\) derivative plus a norm error \(O_{\theta,c,C}(z^{7/4})\) on this genuine interacting band. For this regular part of the local **magnetic** rest source there is a further prefactor \(2z\) in the exact signed-rest identity, with conserved energy separated only away from zero. No such inference is claimed for every component of the nonconstant signed profile or for the removed resonance neighborhoods. Spatial cross-cell sums of \(N_p\) are not bounded here.

## 3. The neutral correction is not an exact static offset

Use the real Gauss-compatible collar with target links at identity except for a rotation of one target link and two remote noncommuting holonomies, as constructed in the [retained sign-force example](2026-12-14-wilson-hot-sign-innovation.md). Take the four target stored momenta in the same axis with magnitudes \((1,2,4,8)\), furnished by four perpendicular return cycles. Rotate the first target edge by angle \(\phi\) in that axis; adjoining links stay at identity. This does not change Gauss because the rotated link fixes its own momentum, and the distant holonomies retain regularity. All target single and doubled nonzero frequencies are separated from zero (dyadic distinct subset sums). The cutoff is constant one locally near this length vector.

With target orientation \(n=(1,1,-1,-1)\), \(\lambda=2n\cdot I=-18\). On the commuting chart \(Z_p=\sin\phi/\lambda\), \(\Pi V_pZ_p=4/\lambda^2\): one can average \(8\sin^2\phi/\lambda^2\) over the four free angles. The exact same expression holds at the nearby commuting configurations used to evaluate the tangent magnetic derivative; every non-diagonal projector term has zero first transverse derivative there, and the actual adjoining magnetic forces are along the common axis. For the actual \(V\), the target gives \(V_p\lambda=-8\sin\phi\). The three other faces containing the rotated link share just that edge with the target and each gives \(-2\sin\phi\); reversing its orientation changes both signs and not the answer. Every remaining term has zero force on the target, because the other local plaquettes have zero circle angle. Therefore
\[
 VN_p=112\,\sin\phi/\lambda^3
\]
along this test curve, nonzero at \(\phi=\pi/2\). This is on the complete interacting force, not an isolated plaquette model. By continuity there is a full regular open Gauss chart on which it stays nonzero; at fixed torus that chart has positive original Gibbs probability, uniformly as small \(z\downarrow0\) on a compact subchart. Thus \(\int u^2\,d\mu_{N_p,z}=z^2\|VN_p\|^2_{2,\pi_z}\ge c_{L,\theta} z^2\), proving that not all of the spectral weight lies in the invariant component. Equation (4) still permits almost all of the weight in a very low band or the precise stationary atom, with a small outer tail supplying the entire positive second moment. This is **not** a lower bound on ultrasoft positive weight at any specified frequency.

## 4. Decision and next physical test

The original center-even force remains a genuine dynamical object but its regular portion is effectively static on the specific hot resonance scale at leading order. This rescues a scoped nonresonant correction step without asserting that near resonances are all that matters physically. The cutoff is fixed and local; its constants may blow up when relaxed, the uncharged retained cross-cell covariance is still indispensable, and the frequency in original units has an additional hot factor. Ordinary Maxwell, logarithmically soft spectra, hidden neutral states and nonzero thermal lines of gapped comparators remain consistent with this result. Do not infer a positive threshold, a fixed-coupling ultrasoft upper, the inverse-\(5/2\) moment, or vanishing of the exact zero atom. The next mechanism should bound the **spatial sum** of the corrected continuous-field neutral marks or their true iterated dynamics, with explicit treatment of the cross-cell covariance and cutoff cost. A local derivative of the original signed field is not a replacement for that proof.

[Fixture](verify-wilson-hot-neutral-adiabatic-2026-12-14.mjs): 80 doubled-frequency tests, exact shared-edge degree/face counts on a periodic cube, five direct force derivative comparisons, and six independent exponent balances. Internal checks only, with no claim of external peer review or priority.
