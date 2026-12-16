# Direct textured Wilson pressure pays a moving-pattern response on average

December 16 UTC · Track A D1 · base 888b64540d147ea626a838d0f45587af7443b76e. Ordered temporal limit in the actual finite spatial compact SU(2) Gauss law. No homogeneous timelike or continuum claim.

**Result.** Modulate the actual electric and magnetic Wilson coefficients oppositely by a bounded real spatial packet. Keeping the original period B, the positive signed response in these genuine modulated ensembles obeys
\[
 \int_{-u_0}^{u_0}du\int_{(0,\infty)}\omega^{-1}\mu_{u,f}(d\omega)
 \le C_{M,u_0}(1+u_0)[1+B^{-1}\log(2+b/B)].
\]
This holds uniformly in spatial volume, the texture and its wavevector, including any bounded cosine packet. At \(B\gtrsim\log(2+b)\) it gives an O(η) modulation-averaged commutator shell bound uniformly at weak coupling, **without comparing to rest**. It is not pointwise at the homogeneous action. A translation-even extensive control below disproves that inference under the pressure hypotheses.

## 1. Actual Wilson family and energy density under modulation

Let \(K_e=-\Delta_e/2\), \(h_p=1-\chi_1(U_p)/2\), and let \(f_e,f_p\) be the two-endpoint and four-corner averages of signed \(f_x\) with \(|f_x|\le M\). For \(b\ge1\),
\[
 H(u)=\sum_e b^{-1}e^{-u f_e}K_e+\sum_p b e^{u f_p}h_p,\qquad A_u=H'(u).
\]
These positive link and face coefficients are the real anisotropic Wilson Hamiltonian with the physical Gauss space unchanged, in the [Kogut–Susskind convention](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395). \(A_0/\sqrt V\) is exactly the full signed packet (up to its sign convention). For \(u\ne0\) translation need not be a symmetry of the new Hamiltonian; it is the response to the actual texture, not a claim about a momentum eigenoperator there. Positivity of every term gives \(-M H\le A_u\le M H\) and \(0\le H''\le M^2H\).

Bound the ground energy using an upstairs product of unit smooth link bumps supported within geodesic radius \(c/\sqrt b\) of identity. Haar Jacobian and metric on the fixed normal chart are uniformly comparable to Euclidean ones, so each bump costs \(O(b)\) in \(K_e\). The bi-invariant distance and the exact ordered product imply that each plaquette is at most \(4c/\sqrt b\) from unity, including inverse factors; \(h_p=O(1/b)\) there. The trial energy is therefore \(O_{M,u_0}(V)\), without any Gauss projection of this test wavefunction. The upstairs heat kernel is positivity improving on the connected compact manifold (ellipticity with a bounded real potential). Its unique ground can be chosen strictly positive, and every gauge action commutes with H and preserves positivity. Thus the upstairs ground is physical and the Rayleigh upper bounds the *physical* ground energy as well.

For \(t>0\), min–max and \(H(u)\ge c b^{-1}\sum_e K_e\) bound the true Gauss \(Z_u(t)\) above by the full product trace. Its per-link factor \(\sum_{j\ge0}(j+1)^2 e^{-ct j(j+2)/(2b)}\le C[1+(b/t)^{3/2}]\) follows by the usual Gaussian series/integral comparison. Thus \(V^{-1}\log Z_u(t)\le C\log(2+b/t)\). Also \(Z_u(B)\ge e^{-B E_0(u)}\). Convexity in t, with the sign of the energy derivative kept, yields
\[
 V^{-1}\langle H(u)\rangle_{u,B}
 \le 2 E_0(u)/V+2\log Z_u(B/2)/(BV)
 \le C[1+B^{-1}\log(2+b/B)].
\]
This requires neither local homogeneous moment statements in the inhomogeneous model nor global vacuum dominance. B/2 is used only in an upper bound on energy; the response keeps period B on both legs.

## 2. Original-period susceptibility and the direct positive average

At fixed finite graph the analytic common-domain family has Duhamel trace derivatives; the signed electric derivatives have total-kinetic graph bounds by their joint spectral representation, and finite-box bounded potentials plus positive-time heat absorb polynomial domain weights. For the true \(\mathcal F=-\log Z/(BV)\), the [Kubo identity](https://doi.org/10.1143/JPSJ.12.570) with the original period is
\[
 \mathcal F''(u)=V^{-1}\langle H''(u)\rangle_{u,B}
 -2\int_{(0,\infty)}\omega^{-1}\mu_{u,f}(d\omega)
 -(B/V)\operatorname{Var}_{u,B}\left(\sum_E\Pi_E A_u\Pi_E\right).
\]
Here \(\mu_{u,f}\) uses all true \(E_j>E_i\), weights \((p_i-p_j)| (A_u)_{ji}|^2/V\), \(p_i=e^{-B E_i}/Z_u(B)\). The coefficient two is the pair of opposite thermal orders; exact degeneracies enter the whole block rather than coordinate diagonals. Integrate, drop only the nonnegative variance and bound the actual endpoints by \(|\mathcal F'|\le M\langle H\rangle/V\). The interior contact is bounded by \(M^2\langle H\rangle/V\). This proves the displayed inverse-first and, by multiplying by \(2\eta\), the shell upper. No small momentum, finite-volume operator norm of the total source, or rest-mode surrogate enters this estimate.

## 3. A translation-even falsification of pointwise transfer

On an even periodic lattice take independent two-level cells, \(D=2I+\sigma_z\), \(P=2I-\sigma_z+\delta\sigma_x\), \(0<\delta\le1/4\), and \(f_x=(-1)^{x_1}\). The same modulation \(e^{-uf_x}D+e^{uf_x}P\) has pressure exactly even by one-step translation and analytic on every finite volume. At \(u=0\) each cell has gap \(2\delta\) (traceless part \(\delta\sigma_x\)) and source transition magnitude 2 (perpendicular part \(-2 f_x\sigma_z\)). Distinct local flips occur in different product-basis matrix entries. The normalized checkerboard response therefore has total exact line mass \(4\tanh(B\delta)\), including all spectator energies and the true partition. At \(B=1/\delta\), the prescribed \(u=0\) inverse-first response diverges like \(1/\delta\), whereas the same pressure average is uniformly bounded by the contact and first derivative, both bounded per site. Therefore evenness, finite-volume analyticity, positive coefficients and the integral bound do not suffice for homogeneous pointwise control. This is a comparator, not a pointwise lower bound for SU(2).

## Scope

This is an actual all-wavevector estimate on a family of **different spatially modulated Wilson laws**, not moving spectral control in one original homogeneous law. It advances the deformation route only by paying its averaged susceptibility with a volume-uniform energy construction. No physical normalization, exterior covariance, timelike decay or inverse-5/2 moment is paid. Maxwell, log-soft and hidden-state controls are compatible, and rare events/coherent curvature were not conditioned away. Next: produce a Wilson-specific pointwise bound or change mechanism; an integral over progressively narrower deformation intervals with no new input does not prove one. The [fixture](verify-wilson-textured-pressure-2026-12-16.mjs) verifies the precise contact, thermal-pair and staggered symmetry arithmetic independently of the interacting energy proof.
