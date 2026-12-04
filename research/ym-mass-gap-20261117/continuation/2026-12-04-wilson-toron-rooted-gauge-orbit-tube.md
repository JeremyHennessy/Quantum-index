# A gauge-invariant rooted toron tube has a mesh-independent suppression prefactor

December 4, 2026 UTC · Track A / C–D1 · reviewed base `5c4d4fed073844838257e21c46515c6b1fce7610`. The [fixed-coordinate toron event](2026-12-04-wilson-near-flat-toron-negative-direction.md) did not bound a gauge-invariant tube. Here a seam-compatible orientation family and exact rooted gauge disintegration give such a bound for a **specified rooted-tree tube**, without a growing net of color directions. It does not apply to an arbitrary gauge-minimized link metric or to typical near-flat fields.

## Cut off the negative direction without losing its sign

On the same unit physical torus, \(B=2\pi\), shift the charged theta mode to the middle of the chart:
\[
 \psi_c(x,y)=\sum_n e^{-B(x+n-1/2)^2}\, e^{2iB(n-1/2)y}.
\]
It still satisfies \((D_1-iD_2)\psi_c=0\) and the same \(x\) transition; its \(y\) phases are periodic. Use the variation \((\chi(x)\psi_c,-i\chi(x)\psi_c,0,0)\). Its linear plane-curvature is \(-i\chi'\psi_c\), and its bracket is \(-2\chi^2|\psi_c|^2 I\). In the action convention \(\frac12\int|F|^2\), the **second derivative** is \(\int_0^1w(\chi'^2-4B\chi^2)\,dx\), with \(w(x)=\sum_n e^{-2B(x+n-1/2)^2}\) after integrating \(y\). For the Dirichlet trial \(\chi=\sin(\pi x)\), the only Fourier coefficients needed are \(w_0=1/2,\ w_{\pm1}=-(1/2)e^{-\pi/4}\). Thus the Hessian is
\[
 \tfrac14\{\pi^2(1-e^{-\pi/4})-4B(1+e^{-\pi/4})\}<0 .
\]
The coefficient of \(t^2\) in the action is half of this Hessian. Approximate the trial in \(H^1_0(0,1)\) by a fixed smooth compactly supported \(\chi\) retaining strict negativity. Now the variation vanishes on a collar of the \(x\) seam, so its fixed global color conjugates are legitimate chart directions even when the conjugating element is non-Cartan. Continuity and a smaller compactly contained neighborhood give a fixed open \(\Gamma\subset SU(2)\) with positive Haar measure and fixed \(t_0,\kappa>0\), for which the actual lattice Hessian is \(\le-\kappa\) throughout \(|t|\le t_0\) in a raw-link tube of radius \(\eta a^2\) about the specified toron for all sufficiently small mesh \(a\). Here use the seam-safe \(C^2\) plaquette expansion of the prior report uniformly over the compact conjugation parameters. Its link-perturbation bound is \(C a^{-2}\) times the maximum link error, since every second derivative has two rotation powers \(O(a)\) and the page has \(O(a^{-4})\) plaquettes. Reduce the fixed \(\eta>0\) to absorb that error.

## An unchanged reduced Wilson measure and the orbit result

Root the maximal tree at the origin by taking paths in coordinate order \(2,1,3,4\), without wraps (the prefixes of these paths are again chosen paths). The toron is the identity on the tree: direction 2 runs at \(x_1=0\), direction 1 avoids the seam, and directions 3 and 4 have trivial connection. In rooted tree coordinates the untouched Wilson density is integrated against product Haar on off-tree links \(W\), with tree links represented by identity. To see the reference-measure assertion, condition on all original tree links; the restoring gauge is then deterministic and each off-tree Haar link is carried by fixed left/right multiplication. Gauge invariance makes integrating out the tree links contribute just their normalized Haar mass. Under arbitrary original gauge changes the reduced links change by common conjugation at the root.

For fixed \(q,t\), rotate every link on the left by \(\exp(t a\,\operatorname{Ad}_q a_j(x))\), where \(a_j\) denotes the fixed cutoff direction. Its rotated tree links are deterministic since the input tree links were identity. Apply their deterministic rooted gauge restoration. On each off-tree link the composite is still fixed left/right multiplication, so it is a bijection preserving the reduced product Haar. The restored configuration has precisely the action of the un-restored rotation. Let \(E_q\) be the event of Hessian \(\le-\kappa\) along that whole interval before restoration. The exact two-sign change of variables from the fixed-chart argument now holds on the reduced law as well:
\[
 \mathbb P_\beta(E_q)\le 2e^{-\beta\kappa t_0^2/2}.
\]

Define the **rooted-tree conjugation tube**
\[
 \mathcal T_a=\left\{W:\min_{h\in SU(2)}
          \max_{e\ {\rm off\ tree}}\|W_e-hU_e^0h^{-1}\|
               \le\eta a^2\right\}.
\]
Compactness ensures the minimum, and common root conjugation leaves this event invariant; it lifts to a gauge-invariant event of the original law. For any \(W\) in the tube choose such an \(h\). Every \(q\in h\Gamma\) satisfies the Hessian bound by conjugating the action back by \(h^{-1}\). Fubini therefore gives
\[
 \mathbb P_\beta(\mathcal T_a)
 \le\min\{1,\,2\,{\rm Haar}(\Gamma)^{-1}e^{-\beta\kappa t_0^2/2}\}.
\]
There is no mesh-dependent color grid in the prefactor. The width and event still depend on the specified growing tree, not on a local gauge-invariant tube defined solely by plaquettes. No claim of conditionally uniform exterior suppression or control of the full normalized trace is made.

Separate internal review checked the Hessian normalization, seam cutoff, exact reduced-law transformation and Haar averaging. [Fixture](verify-wilson-toron-rooted-gauge-orbit-tube.mjs) passed 4,096 exact reduced-move bijectivity checks and 12,288 exact cycle-trace checks on a noncommuting quaternion model; scalar quadrature gives the cutoff trial Hessian \(-7.805510190375405\) versus the Fourier expression \(-7.805510190375452\). The analytic proof, not these controls, sets the mesh-uniform conclusion. Scheduled receipt and prior fixed-chart result are unchanged. No external review or D1 closure.
