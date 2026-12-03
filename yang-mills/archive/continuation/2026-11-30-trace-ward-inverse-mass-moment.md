# Stress conservation removes the null trace shell and bounds an inverse mass moment

**2026-11-30. Continuum result for the pinned stress trace, independently of the moving finite-period problem. No new spectral gap.**

The [previous estimate](2026-11-30-trace-phase-plateau-and-midpoint-window.md) used only the available compact-word energy bound. The actual stress tensor has more structure. Its [every-character force record](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Implement.lean#L80-L95) explicitly supplies Lorentz covariance, symmetry, Hermiticity and a Minkowski distributional conservation law for the named tensor, not merely Euclidean contact identities. That record is retained in [the completed phase reconstruction](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Extension.lean#L51-L79). The argument uses standard stress-tensor spectral decomposition (see [Karateev, §3](https://arxiv.org/abs/2012.08538)); it does not claim a novel general Ward identity.

Let Θ be the actual gauge-invariant stress trace, with arbitrary constant centering, and use signature (+---). Work off the origin of momentum, where centering drops out. Let μ be the positive vacuum two-point spectral measure of Θ, and μ_{00,00} the corresponding positive measure of T_{00}. These are entries of the Fourier matrix of the actual Wightman two-point distribution, a positive matrix of locally finite tempered measures. The cross measure τ^{ab}=μ_{T^{ab},Θ} is absolutely continuous with respect to μ on compact sets, by positivity of the two-field matrix. In the Radon–Nikodym density \(B^{ab}=d\tau^{ab}/d\mu\),
\[
 p_a B^{ab}=0,\qquad \eta_{ab}B^{ab}=1,\qquad
 |B^{00}|^2\,d\mu \le d\mu_{00,00}.
\]
The first relation is distributional conservation promoted to a measure identity; the second is the definition of Θ off the origin. The last is the pointwise Schur bound after taking densities against the sum of diagonal measures, using only the absolutely continuous part where needed.

## Null and massive orbits

Here are the measure details behind using little groups. Disintegrate the Lorentz-invariant scalar measure over squared mass \(s=p^2\), away from the origin, with invariant shell measure \(d^3k/(2\sqrt{|k|^2+s})\). The massive rest frame and a fixed nonzero null frame are orbit representatives, not exceptional momenta at which densities must be defined pointwise. On almost every shell the covariant cross-density is obtained from an invariant tensor at its representative. Indeed push it to the Lorentz group by inverse transport, \(\Lambda\mapsto\Lambda^{-1}\cdot B(\Lambda p_*)\). Equivariance makes this an essentially constant function of left Haar measure (left translates agree a.e.; Fubini and left Haar invariance give equality for almost every pair). Right multiplication by each stabilizer element then implies invariance of the constant under that element. In the mass disintegration one can first take a countable family of transformations and obtain full distributional covariance on almost every shell by continuity of translation on locally integrable densities, or equivalently use the transformation identity for almost every group element jointly and Fubini in both variables. Shell measures and scalar invariance here are the ordinary positive Källén–Lehmann disintegration.

On the massive shell \(s>0\), rest-frame conservation annihilates \(B^{0b}\), and rest rotations leave only the spatial isotropic block. Trace normalization fixes
\[
 B^{ab}=\tfrac13(\eta^{ab}-p^ap^b/s),
 \qquad B^{00}=-|\mathbf k|^2/(3s).
\]
This uses the mixed correlation, so no spin-2 component or spin-sector interference has to be estimated.

On the null shell away from zero, choose a null frame \(\ell,n,e_1,e_2\) with \(p=\ell,\ \ell\cdot n=1\). Conservation forces a symmetric invariant tensor into the symmetric square of \(\mathrm{span}(\ell,e_1,e_2)\). Transverse rotations leave only \(\ell\ell\) and \(e_1e_1+e_2e_2\). Null rotations send each \(e_i\) to \(e_i+a_i\ell\); hence invariance forces the transverse coefficient to vanish. The remaining \(\ell\ell\) has zero trace, incompatible with trace normalization of the mixed density. Thus the scalar trace has no massless-shell weight at \(p\ne0\). This says nothing about the mixed vacuum atom at \(p=0\) or massless excitations invisible to this trace.

## A fixed boosted annulus controls small invariant masses

Write \(\sigma(ds)\) for the positive scalar shell-weight measure on \(s>0\). Integrate the Schur bound over \(1\le|\mathbf k|\le2,\ 0<s\le1\), in any fixed momentum units with the same bounds rescaled if needed. The resulting left coefficient of \(\int s^{-2}\sigma(ds)\) is bounded below by a strictly positive constant: \(|\mathbf k|^4\ge1\) and the shell integral over the whole spatial annulus is bounded below uniformly in \(0<s\le1\). The right side is a compact \(T_{00}\) spectral mass and hence finite. It is also bounded uniformly in the character here: choose a single compact smooth Minkowski bump g of integral one with small enough support that \(|\hat g|\ge 1/2\) on the annulus in four-momentum. Apply [the uniform finite-word norm](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Light.lean#L197-L206) to the one-field word \(T_{00}(g)\), using its actual stress label. The same moment is finite for the mixed measure by integration. Therefore
\[
 \int_{(0,1]}s^{-2}\,\sigma(ds)<\infty,\qquad
 \sigma((0,u^2])\le u^4\int_{(0,u^2]}s^{-2}\,\sigma(ds)=o(u^4).
\]
Little-o holds for each fixed phase and for the fixed phase mixture, not asserted uniformly over varying characters. The circular inference “small energy bounded by the small energy already under study” is avoided: the comparison uses high spatial momentum and arbitrarily small invariant mass, at a fixed bounded nonzero boost annulus.

The positive-energy mass of Θ up to E=u is at most a constant times \(u^2\sigma((0,u^2])\), since
\[
 \int_{|\mathbf k|\le u}\frac{d^3k}{2\sqrt{|\mathbf k|^2+s}}
 \le \int_{|\mathbf k|\le u}\frac{d^3k}{2|\mathbf k|}=\pi u^2 .
\]
There is no missing massless shell in this inequality. This gives \(o(u^6)\) before fixed packet smearing, which is bounded near the origin. The high region uses the same finite separated baseline as before. Taking the positive Laplace transform, then the fixed central curvature (two more energy powers), yields for the actual continuum packet
\[
 C_{c,\infty}(t_0+L)-P=o(L^{-6}),\qquad H_\infty(t_0+L)=o(L^{-8}).
\]
The Laplace powers use the Stieltjes bound: for any small \(\epsilon>0\) make the cumulative measure ≤\(\epsilon u^6\) at small u, integrate by parts in the positive Laplace transform, and bound the complementary region by separated-baseline exponential decay. The fixed second difference is bounded by \(\Delta^2E^2 e^{\Delta E}\), and \(E^2e^{-LE/2}\) is O(L^-2). The plateau P remains the variance of the character-dependent one-point value, not a null mass shell.

## Checks and limits

The moving finite-period Bohr frequencies are not the invariant mass spectrum of a Lorentz-covariant vacuum. The annulus argument cannot be applied to them without new input. Nor does this continuum power bound exclude positive invariant masses arbitrarily near zero. As a test of the latter point, a generalized free scalar with shell weights \(s^{-1+\epsilon}ds\) on 0<s<1, ε>0, produces a local conserved symmetric tensor insertion \((\partial_a\partial_b-\eta_{ab}\Box)\phi\). Its trace weights are proportional to \(s^{1+\epsilon}ds\), and scaling the shell integral shows positive energy mass of exact order \(u^{6+2\epsilon}\). It is an abstract tensor test for these two-point constraints, **not** a claim that the insertion generates translations or is the Wilson stress tensor. The boosted coefficient, conservation and trace normalization were also checked at 25 mass/momentum combinations. The next physical step is a bound stronger than Ward-imposed inverse-moment integrability, or an independent estimate against the near-zero finite-period frequency band.
