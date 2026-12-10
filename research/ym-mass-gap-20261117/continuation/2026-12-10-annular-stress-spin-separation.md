# Sharp spin separation at the Wilson program's fixed positive energy annulus

December 10 UTC · Track A D1/C · base 861e918fa14732228ef5696976d1c06bb8d29472.

**Result.** On the positive-energy near-light-cone annulus, other components of the *conserved, reconstructed* stress tensor improve a trace test by one power of invariant squared mass, but that gain requires a signed mixed reading. Among all bounded spin-two-free probes, the exact best positive variance has order \(s^2\) in Ward units, and the exact best signed matrix readout has order \(s\). Thus the new joint annulus permits a substantially better source measurement, but no bounded rearrangement of full tensor components by itself pays the missing half-power of the Ward budget. The quantitative conditioning distinguishes which interacting regularity estimate is needed.

## 1. Actual continuum stress normalization and a boosted frame

Use the assessed Lorentz-covariant conserved tensor (one phase or its positive mixture) of the [full stress Ward report](2026-12-04-full-stress-ward-inverse-three-budget.md), with its positive shell matrix on \(s>0\). The usual spin-zero/spin-two decomposition is classical, see [Karateev, v3 §3.1, Eq. (3.49)](https://arxiv.org/pdf/2012.08538v3#page=22). Keep the former rest measures \(\rho_0,\rho_2\), where the actual scalar trace measure is \(\sigma=3\rho_0\). Write
\[
 \nu_i(ds)=s^{-2}\rho_i(ds),\quad i=0,2 ,
\]
finite on \(0<s\le1\) by the already proved Ward budget. The physical covariance matrix (besides common positive shell and fixed source factors) is \(B_0(p)\nu_0(ds)+B_2(p)\nu_2(ds)\), with \(B_i=s^2\) times the boosted rest spin projector. No density in \(s\) is assumed.

Fix a nonzero spatial annulus \(q=|\mathbf p|\in[q_0,q_1]\) and rotate its direction to the third axis. Put \(p^a=(\omega,0,0,q),\ \omega^2=q^2+s\). The Minkowski-unit spacelike rest-frame longitudinal basis vector after the boost is \((q,0,0,\omega)/\sqrt s\), with Euclidean squared length \(\ell=(\omega^2+q^2)/s\); the two transverse vectors retain Euclidean length one. All probe costs below are measured with the Euclidean Frobenius metric of coefficients of the fixed laboratory tensor, not the indefinite spacetime metric.

In the orthonormal Euclidean diagonal sector spanned by the normalized sum of the two transverse rank-one tensors and the longitudinal rank-one tensor, the scaled spin-zero vector and the traceless helicity-zero vector are
\[
 u_0=\frac{s}{\sqrt3}(\sqrt2,\ell),\qquad
 u_2=\frac{s}{\sqrt6}(\sqrt2,-2\ell).
\]
Thus \(B_0=u_0u_0^\ast\). In that sector \(B_2=u_2u_2^\ast\), with the other four mutually orthogonal eigenvalues \(s^2\ell,s^2\ell,s^2,s^2\) in the remaining traceless channels. To obtain these, boost the normalized rest tensors \((e_i e_j+e_j e_i)/\sqrt2\) and the transverse diagonal difference. Exactly one normalized longitudinal leg multiplies the squared norm by \(\ell\). The tensor symmetry and whole five-dimensional spin-two space are retained. Rotating the annulus direction back is Euclidean isometric.

## 2. Two optimal bounded readouts, with different orders

A bounded positive probe is a positive semidefinite coefficient matrix \(L\) on the laboratory tensor coefficient space, \(\|L\|_{\rm HS}\le1\). If it vanishes on all spin-two weights, \(\operatorname{tr}(LB_2)=0\), its support lies in \(\ker B_2\): this follows by positivity of \(B_2^{1/2}LB_2^{1/2}\). The best coefficient on \(\nu_0\) is attained by the rank-one projection onto the part of \(u_0\) perpendicular to \(u_2\), and is
\[
 \max_{L\ge0,\;\operatorname{tr} LB_2=0,\;\|L\|_{\rm HS}\le1}
     \operatorname{tr}(LB_0)
   =\|P_{\ker B_2}u_0\|^2
   =\frac{3s^2\ell^2}{1+2\ell^2}.
\]
For the equality use the determinant of the two displayed vectors or ordinary two-dimensional projection. The other four spin-two channels are already orthogonal to \(u_0\). This proves sharp \(s^2\) suppression even for arbitrary mixtures of positive spin-two-free variances.

If a bounded real self-adjoint **signed** matrix \(L\) is allowed, the exact optimum is the Hilbert–Schmidt distance of \(B_0\) from the line \(\mathbb R B_2\), by orthogonal projection. Put \(U=\ell^2\). Direct norms of the six displayed channels give
\[
 \begin{split}
 9s^{-4}\|B_0\|_{\rm HS}^2&=(U+2)^2,\\
 9s^{-4}\|B_2\|_{\rm HS}^2&=4U^2+22U+19,\\
 9s^{-4}\langle B_0,B_2\rangle_{\rm HS}&=2(U-1)^2 .
 \end{split}
\]
Consequently, writing \(D\) for the signed optimum,
\[
 D^2=s^4\frac{6U^3+11U^2+20U+8}{4U^2+22U+19},\qquad
 \lim_{s\downarrow0}D/s=\sqrt6\,q^2 .
\]
This limit is uniform on the fixed annulus and gives impossibility of an \(O(1)\) spin-two-free readout in Ward units with a uniformly bounded signed coefficient matrix. The signed test can depend on momentum and \(s\); the upper bound still holds pointwise, so choosing a different bounded test on each tube is no bypass. Conversely the displayed distance is attained and supplies the exact conditioning for linear cancellation in the continuum test.

A particularly simple, **local** signed readout already attains the order \(s\): the real mixed covariance of \(T^{00}\) and \(-\Theta\), \(\Theta=\eta_{ab}T^{ab}\). In the conventions of the prior Ward report,
\[
 W^{00,-\Theta}= (q^2/s)\rho_0=s q^2\nu_0 = (q^2/(3s))\,\sigma,\qquad
 W^{\Theta,\Theta}=3s^2\nu_0 .
\]
The mixed readout is exactly free of spin two and is nonnegative in this vacuum orientation. It is a signed difference of positive tests of the two smeared tensor combinations, not a nonnegative configuration insertion or a claim about finite-temperature Lorentz covariance. The possible exact null stress tensor is proportional to \(p^ap^bp^cp^d\) and therefore killed by this trace endpoint, consistently with the existing result; the hidden null-state question is unchanged.

## 3. The precise tube estimate this makes worth pursuing

On a compact positive momentum annulus use the same smearing in both endpoints, with the fixed positive Fourier–Laplace factor specified in the [joint spectral recovery](2026-12-10-native-joint-momentum-cone.md). If the \(T^{00}\) mark is independently qualified with compatible normalized fixed-test convergence, joint recovery of the real mixed covariance follows by polarization of the two fixed combinations. The previous result qualifies the native scalar and **does not assert** that an arbitrary bare plaquette occurrence is the renormalized \(T^{00}\). At finite period, the polarized signed difference also needs its actual error paid; the continuum sign and the Ward identity are not assumed for raw thermal transitions.

For this continuum mixed annulus measure \(\tau\), the desired \(\int s^{-5/2}\,\sigma(ds)\) near zero is comparable to \(\int s^{-3/2}\,\tau(ds)\), since the fixed positive annular factor \(q^2\) is bounded and invertible on this support. Importantly, the proposed new *estimate*, not the comparison formula alone, is an upper bound \(\tau([\delta/2,\delta])=O(\delta^{3/2+\epsilon})\) for some \(\epsilon>0\), or another summable bound at the same exponent. Existing finite Ward \(\nu_0\) only implies \(\tau([\delta/2,\delta])=o(\delta)\), with no further power. In contrast the trace variance itself requires tube size \(O(\delta^{5/2+\epsilon})\). The exact probe optima show why a bounded tensor rearrangement cannot do better than the mixed order without new interacting information or stronger source qualification.

## 4. An exact adverse reallocation with identical full energy-density data

Let the common soft Ward measure be \(\nu(ds)=\mathbf1_{(0,1]}s^{-1/2}ds\). Compare assigning \((\nu_0,\nu_2)=(\nu,0)\) to assigning \((0,\nu/2)\), with the same hard positive trace background if desired. Both define positive Lorentz-covariant conserved two-point comparison measures and pay the finite whole-tensor Ward budget. The kernels \(B_i\) are polynomial in \(p\) and \(s\) (the prefactor \(s^2\) removes the projector denominators), so the chosen finite \(s\)-measure gives local generalized-free comparison tensors: conservation holds frequencywise, and each derivative of the mass-shell commutator retains causal support. Neither comparison claims its tensor generates translations or represents an actual Wilson ensemble.

Their \(T^{00}\) diagonal spectral data agree **exactly at every momentum and every soft mass**, since the two coefficients there are \(q^4/3\) and \(2q^4/3\). Yet the first fails the inverse-5/2 trace moment logarithmically, and the second has no soft trace contribution. Their full unfiltered tensor kernels differ by \(B_0-B_2/2\) on the soft measure, of Hilbert–Schmidt norm exactly \(\frac{\sqrt3}{2}s^2\sqrt{1+2\ell^2}=O(s)\) on the annulus. The matching leading longitudinal response is therefore real, not an artifact of missing detector resolution. The separate [translation-generating Ward control](2026-12-03-translation-generating-ward-phase-mixture-falsifier.md) remains the stronger test when charges are part of the premises. Neither control denies a Wilson gap.

**Decision.** At this scale the best use of the full stress is a qualified mixed source and an actual interacting small-mass tube bound, not a smaller numerical spin projector or further scalar Ward identities. A marked original-period mixed estimate with safe padding remains open. No closure of the native stress moment, dense-family gap, or manuscript readiness follows.

[Exact check](verify-annular-stress-spin-separation.mjs) verifies the full boosted Gram and both opima using rational rapidity coordinates, plus independent matrix tests of the adverse reallocation. Passed 80 exact boosted frames, 20,480 full tensor entries per kernel, 320 null checks and 640 conservation tests. Internal only; no separate referee.
