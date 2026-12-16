# A vacuum-compressed Wilson light cone removes the temperature-dependent radius

December 16 UTC · Track A C/D1 · original ordered compact SU(2) Wilson Hamiltonian, fixed spatial regulator and already established strong-electric gap. Base 981d64827a3aed1708e451610b451e65bdc1f8ce.

**Result.** The complete moving signed Wilson source now satisfies, at every allowed momentum,
\[
 \mu_{S,B,k}([\eta,2\eta])\le
 C(1+B)^4 e^{-d_gB}(1+g/\eta)^3,\qquad d_g=6(1-C_0g)>0 .
\]
The same comparison constants, original thermal period, admitted strong-electric coupling and fixed subgap plateau apply as in the [previous fixed-mode bound](2026-12-16-wilson-full-signed-fixed-momentum-cooling.md). Its separate temperature radius \(B^2\) is absent; in particular the explicit cooling prefactor is \(O(B^4)\), not \(O(B^{10})\), for fixed \(g,\eta\) and growing \(B\). The gain comes from *multiplying* the spatial overlap bound by thermal suppression before summation, not taking the minimum of an unconditional norm tail and a thermal constant.

## 1. Dynamics and localization, without assigning a Lieb–Robinson velocity to an unverified dressed generator

Let \(N=\lceil64(1+B)\rceil\), \(M=1+N^2\), and \(A\) denote the bounded even-filtered, vacuum-centered part of \(S_0^{<N}\), **in the dressed frame**. Use the already established exact unitary \(U\), ground product vector \(\Omega\) and dressed Hamiltonian \(G=U^*(H-E_0)U\). Write \(A(t)=e^{itG}Ae^{-itG}\), and \(\|X\|_B=\|X\rho_{G,B}^{1/2}\|_2\). In the strong-electric regime the existing [endpoint pressure estimate](2026-12-16-wilson-endpoint-cooling-momentum-budget.md) gives \(\rho_{G,B}(Q_{x,r})\le C(1+r)^3\rho_*\), \(\rho_*=e^{-d_gB}\), for the complement of the product vacuum on a ball. The [exact vacuum-compression argument](2026-12-15-wilson-dressed-vacuum-cooling.md) gives \(\|A\|_B\le CM\sqrt{\rho_*}\). Since the Gibbs state is stationary and the transformed ground is invariant, \(A(t)\Omega=0\) and its **global thermal norm equals** \(\|A\|_B\).

For every fixed \(J\), there is a supported approximant to \(A(t)\) on radius \(r\) with operator norm error \(C_J M(1+r)^{-J}\) whenever \(r\ge C_1(1+g|t|)\), all constants independent of \(B,N,V,t\). To see the uniform time assertion, work in the original frame: first truncate the original fixed-filtered mark to radius \(r/8\) with rapid norm error; unitary real-time evolution does not amplify it. Move that approximant to radius \(r/2\) using the original \(O(g)\) bounded Wilson interaction in the onsite picture: the boundary error has a polynomial support factor times an exponential in \(-c(r-vg|t|)\) with the fixed radius fractions incorporated into \(C_1\). Then conjugate by the exact spectral flow and truncate the resulting operator to radius \(r\). The spectral flow estimate has a fixed polynomial in the number of links on the radius-\(r/2\) ball, absorbed by asking for sufficiently many fixed polynomial moments. This is a composition of localization estimates, not an assertion that the unknown full dressed interactions have finite range. See [Bachmann et al.](https://arxiv.org/abs/1102.0842) for the spectral-flow framework and [Nachtergaele–Sims–Young](https://arxiv.org/pdf/1810.02428#page=20) for the bounded-interaction locality with unbounded onsite terms. Use the already qualified gauge-covariant finite-volume Wilson dressing, as in the earlier endpoint estimate; no new continuum or weak-coupling assumption.

## 2. Vacuum partial evaluation propagates the Gibbs smallness through the cone

Let \(\mathcal E_r\) be product-vacuum partial evaluation outside the ball, embedded with the identity outside. This is contractive and fixes supported operators, so \(\|A(t)-\mathcal E_r A(t)\|\le 2C_JM(1+r)^{-J}\) on the admitted radii. The compressed operator and every difference are Hermitian, gauge invariant and vacuum-annihilating on their supports. This uses the **product vacuum**, not a Markov or thermal exterior assumption. Choose \(r_0=\lceil C_1(1+g|t|)\rceil\), \(r_j=2^j r_0\). Write \(A(t)=A_0(t)+\sum_{j\ge1}A_j(t)\), with \(A_0(t)=\mathcal E_{r_0}A(t)\) and \(A_j(t)=(\mathcal E_{r_j}-\mathcal E_{r_{j-1}})A(t)\). At wrapping radii a compression to the entire torus gives the original operator; further differences vanish. Each tail term has
\[
 \|A_j(t)\|_B\le C_JM\sqrt{\rho_*}(1+r_j)^{3/2-J}.
\]
Indeed double vacuum compression bounds \(A_j(t)^*A_j(t)\) by its squared operator norm times \(Q_{0,r_j}\). To bound the **main** term one must not spend the excitation probability of its entire large ball: by stationarity and by summing the thermal norm of its tail,
\[
 \|A_0(t)\|_B\le\|A(t)\|_B+\sum_{j\ge1}\|A_j(t)\|_B\le CM\sqrt{\rho_*}.
\]
Consequently, with a fixed \(J>9/2\), \(\sum_j \|A_j(t)\|_B\le CM\sqrt{\rho_*}\) and \(\sum_j(1+r_j)^3\|A_j(t)\|_B\le CM\sqrt{\rho_*}(1+r_0)^3\). At \(z\) decompose the unevolved \(A_z\) the same way using a fixed initial radius (so its weighted and unweighted sums are both \(CM\sqrt{\rho_*}\)). Disjoint supported summands commute identically upstairs; for overlapping ones Gibbs Cauchy–Schwarz bounds the expected commutator by twice the product of thermal norms. There are at most \(C(1+r_j+s_i)^3\) translations \(z\) for each pair. Use \((1+r_j+s_i)^3\le 4[(1+r_j)^3+(1+s_i)^3]\) and the two moment sums to obtain
\[
 \sum_z|\rho_{G,B}([A(t),A_z])|\le CM^2\rho_*(1+g|t|)^3 .
\]
This is a bound on the original commutator by unitary covariance. There is no splitting of the Gibbs law and no claim of clustering of ordinary thermal covariance.

## 3. Restore the actual unbounded mark

Apply the [positive odd compact-time shell test](2026-12-15-wilson-finite-ball-magnetic-shell.md) on \(|t|\le1/(2\eta)\). The even prefilter for the main term preserves the actual two shell signs, and the zero-frequency subtraction cannot affect the result. The previous fixed-mode single-label estimate is unchanged and gives an error in the positive shell seminorm at most \(C(1+N)^2 e^{-N/4}(1+N+g/\eta)^{3/2}\). The **square** of the residual is bounded by the stated new result: divide by its \(M^2 e^{-d_g B}(1+g/\eta)^3\) scale and use \( (1+N+g/\eta)/(1+g/\eta)\le1+N\), with \((1+N)^3 e^{-N/2+d_gB}\) bounded uniformly. Add amplitudes by the positive shell triangle inequality. The result has no total-volume factor. Forward weight costs the same detailed-balance divisor \(1-e^{-B\eta}\) as before.

**Limitations.** This pays the temperature-dependent spatial radius, not the soft real-time cone. A positive vacuum gap, even with perfectly short spatial correlations in [the compact neutral comparator](2026-12-16-compact-cold-rest-countertest.md), does not bound excited-to-excited frequencies away from zero. Maxwell and log-soft controls are not assumed to have the requisite exact dressing. Nothing here estimates normalized physical weak-coupling sources, coherent neutral Wilson transmission or hidden states, and the inverse-\(5/2\) target remains open.

[Separate verification](verify-wilson-vacuum-compressed-light-cone-2026-12-16.mjs): 22841 finite checks of exact product-vacuum compression and disjoint commutation, thermal tail summability and residual absorption. Verification checks proof components, not the interacting spectral flow numerically or by external referee.
