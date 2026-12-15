# Many separated Wilson stress probes retain a joint strictly positive hot band

December 15, 2026 UTC · Track A C/D1 · Base 991d4a8727c2c602624dfa5312935af35e87350e. Actual compact SU(2) Wilson Gauss law on filled periodic cubic tori with 4|L, original period and the same ordered hot reduction. All classical estimates use the unchanged interacting law. No independent exterior, approximate physical source or continuum claim.

**Result.** Fix one nonzero real profile supported in a finite box. Translate it to an R-separated set of centers on the torus (whole footprints separated, with fixed box width absorbed into R). Let O_c be the original signed or original kinetic source with profile the linear combination with coefficients c_j. For sufficiently small δ and 0<z≤c_fδ² there are constants independent of L and the number of centers such that, for R≥C_(f,N) δ^(-1/N) with any fixed integer N>4 (enlarged to absorb footprint diameter),
   
    ||1_(δ/2,3δ)(A_z) O_c°||²_πz ≥ c_f z² ∑_j |c_j|².

In particular for each fixed eligible z and δ proportional to √z, an extensive family of separated local profiles retains a strictly positive-frequency lower. It is weaker by one factor δ than the single-support squared lower; it does not bound coherent dense smooth packets or exclude a stationary part outside the strict band. The mechanism is a mixed conditional pairing and an actual propagation estimate, not summation of diagonal variances.

## 1. A bounded test family against the actual spectral band

For each translated mark O_j, let D_j=z^(-1)L_z O_j. Its face sum has coefficients bounded by the polynomial envelope in local momenta proved in the [native signed derivative calculation](2026-12-14-wilson-hot-signed-retained-stress.md). Its characters are exactly the fundamental face signs before evolution. Let Q_z condition on all adjoint links and horizontal momenta, and put d_j=(1−Q_z)D_j. The [unchanged sign law](2026-12-14-wilson-hot-sign-innovation.md) has Dobrushin influence at most 12z and gives ||Q_zD_j||≤C_f z, by conditioning one sign in each face. Conditional sign variance, bounded overlap of footprints and local Gaussian moments give
\[
 \left\|\sum_j c_jd_j\right\|_2\le C_f\|c\|_{\ell^2}.
\]
This statement controls only the chosen **testing** family. It does not assert that Q_z commutes with the clock or that the measured response is a sign fluctuation.

Choose a real nonnegative C∞ multiplier m≤1 supported in (1/2,3) and equal to one on [1,2], and use \(M=m(A_z/δ)\) of the actual original dynamics. Form the pairing matrix \(K_{ij}=\langle d_i,MD_j\rangle_{\pi_z}\). The [volume-uniform local annulus](2026-12-15-wilson-hot-local-orbit-annulus.md) gives \(\Re\langle D_j,MD_j\rangle\ge a_f δ\); its broad Poisson estimate at iδ gives ||MD_j||≤C_f√δ, since M is supported in |u|≤3δ. Hence \(\Re K_{jj}\ge a_fδ−C_f z√δ \ge a_fδ/2\). No diagonal lower is used as a substitute for the off-diagonal estimates below.

## 2. Full sign perturbation propagates with a controlled cone

At fixed retained U,p in the exact sign law, compare the two **full** interacting trajectories with one initial edge sign flipped at l. In each trajectory write U_e(t)=s_e V_e(t) using its held initial sign. The V,p initial data are identical; only magnetic force coefficients of faces incident at l change. As in the [volume-uniform penumbra proof](2026-12-15-wilson-hot-positive-penumbra.md), compact bi-invariance bounds the V-distance by the integral of the momentum difference; magnetic Lipschitz and bounded degree control that difference by z times the integral of neighboring V differences plus the supported driving term. Weight distance exponentially from the finite driving star and iterate the double integral. At a face near j the link differences cost \(Czt^2 e^{C\sqrt z |t|-c\,d(j,l)}\); the momentum difference costs \(Cz|t|e^{C\sqrt z |t|-c\,d(j,l)}\) (differentiate the series of iterated integrals, or insert the link comparison in the first-order momentum equation). The absolute local momentum itself is bounded by its initial magnitude plus Cz|t| because the original force is bounded. Thus for the actual evolved D_j, which is smooth and linear in local momenta with compact smooth coefficients, the one-sign oscillation is at most
\[
 C_f(1+\sum_{e\in B_j}|p_e(0)|+z|t|)
       \min\{1,e^{C\sqrt z |t|-c\,d(j,l)}\}.
\]
Absorb polynomial factors zt² and z|t| into the exponential in √z|t|. The direct center sign of D_j changes only when l belongs to its footprint; the same estimate after adjustment of C covers that case. The bound applies to the unprojected interacting evolution in both time directions. On D_i at time zero the oscillation is bounded by a fixed multiple of its local polynomial envelope and vanishes off its footprint.

## 3. Test away all cross contamination at sparse separation

By conditional centering, \(\langle d_i,e^{tL_z}D_j\rangle=E_{\pi_z}\operatorname{Cov}_s(D_i,D_j\circ\Phi_z^t\mid\mathscr R)\). Apply [Föllmer's covariance bound](https://doi.org/10.1016/0022-1236(82)90053-2) in that actual finite sign law. The influence resolvent has a volume-uniform exponentially weighted row bound at fixed small z: each step is finite range and its weighted row sum can be made <1. Convolving with the above capped influence therefore bounds the covariance in absolute value by
\[
 C_f(1+z|t|)\min\{1,e^{C\sqrt z|t|-c\,d(i,j)}\},
\]
possibly with smaller c. For the cap use the unweighted row bound, for the exponential use the weighted row bound, then take the minimum. Averaging the two local envelopes costs only uniform Gaussian moments at the two initial footprints by Cauchy–Schwarz; they need not be independent. This technique does not throw away the center-even remainder of MD: that contribution is orthogonal to the auxiliary d_i if it is exactly retained, and any actual center regeneration enters the dynamical influence estimate.

The Fourier representation of M integrates this covariance against δ times the Schwartz transform of m at δt. Split time at c d(i,j)/(2C√z); the shorter piece has an exponential distance gain and the longer piece is bounded by the absolute Schwartz tail. With z≤c_fδ², after changing variables to δt the linear envelope is at most C(1+|δt|) and \(\delta/\sqrt z\) is bounded below. Thus uniformly for any fixed N,
\[
 |K_{ij}|\le C_{f,N}(1+d(i,j))^{-N}\quad(i\ne j).
\]
No integration of an uncapped exponential against a merely Schwartz transform occurs. On an R-separated arrangement the number of centers in a radius kR is O((1+k)³) by packing, uniformly on the torus. Row and column sums off the diagonal are therefore at most C_(f,N) R^(-N). Choose R to cost at most a_fδ/4 in both sums. For any c, even if K is not Hermitian, Schur gives \(\Re c^* K c\ge a_fδ\|c\|²/4\). By the uniform test norm, \(\|M\sum c_jD_j\|\ge c_fδ\|c\|\). Use the exact measure identity \(u² μ_{O_c,z}=z² μ_{D_c,z}\) and the upper endpoint 3δ to obtain the stated lower. This rejects some formerly admissible scenarios where many positive single-probe diagonals all arose from one common coherent direction.

## Scope and negative controls

The small diagonal cost δ cannot be beaten with this Schur argument for overlapping blocks or general growing smooth profiles; the required gap between centers is quantified. The result also says nothing about the **upper** on the retained center-even covariance, zero-atom weight, or arbitrary frequencies below √z at fixed z. The genuine quantum hot transfer is only at each fixed spatial graph via the existing open-band comparison; no convergence uniform in the number of probes is claimed. No contradiction arises with massless Maxwell, logarithmically softened spectra, hidden states, coherent neutral transmission or gapped systems with finite-temperature scattering. Next: either improve the δ-loss with true frequency-adapted test Gram control, or deliberately pivot from lower bounds to an upper on the retained low-frequency sector; weak-hot positive lower bounds do not pay the physical inverse moment.

[Finite controls](verify-wilson-hot-sparse-actual-annulus-2026-12-15.mjs): 22,573 packing checks, 29 nonsymmetric Schur checks, 29 rank-one adverse fixtures and 239 time-split tail budgets. They test the reductions rather than numerical Wilson spectra or external review.
