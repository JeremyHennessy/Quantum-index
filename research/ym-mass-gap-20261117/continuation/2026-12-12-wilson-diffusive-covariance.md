# Diffusive one-form crossing for the full compact Wilson covariance

December 12, 2026 UTC · Track A A2/C/D1 · base eb0597daeae1cc7c68cbdb17a4264c019c48fd69 · research only.

**Result.** In the original periodic four-dimensional SU(2) Wilson law, the exact short auxiliary-time contribution to a covariance of separated local sources is uniformly diffusive in their lattice support distance. It needs no positive pointwise curvature, sign of the magnetic cross blocks, auxiliary gap, weak-field cutoff, flatness assumption or control of the Gibbs law by a Gaussian. For the literal physically normalized stress source it is negligible to arbitrary mesh power at fixed positive separation up to an auxiliary time of order \(a^{-2}/\log(1/a)\). The unpaid term is the covariance of the two *original-law evolved complete sources* at that time, not just a harmonic conditional remainder. The auxiliary time and spectrum are not the Wilson physical transfer time and spectrum.

## 1. Actual interacting law and weighted one-form estimate

Let \(M=SU(2)^{E}\) on a finite four-dimensional periodic box with side lengths at least three, using one positive link per factor and the unit-quaternion bi-invariant metric. The probability density relative to product Haar is \(Z^{-1}e^{-\beta S}\), \(\beta>0\), \(S=\sum_p(1-\operatorname{Re}U_p)\). Use the mobility convention
\[
 A_0=\beta^{-1}d_\mu^*d=-\beta^{-1}\Delta+\nabla S\cdot\nabla,
 \quad A_1=\beta^{-1}(d d_\mu^*+d_\mu^*d),\quad P_t=e^{-tA_0}.
\]
Here \(d_\mu^*\) is the form adjoint in the **same original** Gibbs law. All the form spaces are on the entire product, with compact smooth manifold domains and their self-adjoint Friedrichs closures; on a finite box spectral smoothing or a smooth core justifies the differentiations below. \(A_1\) is nonnegative on the entire one-form space because its quadratic form is \(\beta^{-1}(\|d\omega\|^2+\|d_\mu^*\omega\|^2)\). It need not be pointwise nonnegative after its differential part is removed.

Write \(\omega=(\omega_e)_{e\in E}\) for the cotangent factors. The weighted Bochner identity gives
\[
 A_1=\beta^{-1}\nabla_\mu^*\nabla+\beta^{-1}\operatorname{Ric}+\operatorname{Hess}S .
\]
The connection and Ricci terms preserve the link-factor index by the product geometry, even though the weighted rough operator differentiates along all links and contains the full interacting drift. Only off-diagonal blocks \(B_{ef}\) of \(\operatorname{Hess}S\) move that index. Draw a graph on links sharing a plaquette. \(B_{ef}=0\) outside that graph. For a plaquette containing two distinct links, varying the links by unit imaginary quaternion velocities inserts two unit factors into the plaquette product, with the appropriate order and sign for inverses. The resulting bilinear mixed derivative has absolute value at most one, so its off-diagonal block has operator norm at most one. Each link lies in six terms with three other links per term. Consequently
\[
  \sup_e \sum_{f\neq e}\|B_{ef}\|_\infty\le K,\qquad K=18.
\]
No independence or small plaquette action is used. A fixed centrally twisted plaquette sign leaves this estimate unchanged *for its own positive Gibbs law*; this is not a comparison with a normalized signed electric-flux projection.

Let \(X,Y\) be blocks of links with graph separation \(r\), let \(\rho(e)=\min(r,d(e,Y))\), and let \(W\) multiply the \(e\) component by \(e^{\eta\rho(e)}\). \(W\) is bounded and invertible on each box and is constant in configuration. It commutes with the rough and Ricci terms. Since \(B_{fe}=B_{ef}^*\), the symmetric part of \(W A_1 W^{-1}-A_1\) has off-diagonal block
\[
 [\cosh(\eta(\rho(e)-\rho(f)))-1] B_{ef}.
\]
The diagonal blocks vanish. The Schur bound, or pairwise \(2uv\le u^2+v^2\), gives operator norm at most \(K(\cosh\eta-1)\). Thus the original **integrated** nonnegativity, not a fake positive Hessian, gives
\[
 \|W e^{-sA_1}W^{-1}\|\le e^{sK(\cosh\eta-1)},\qquad
 \|\mathbf1_X e^{-sA_1}\mathbf1_Y\|\le e^{-\eta r+sK(\cosh\eta-1)}.  \tag{1}
\]
Indeed differentiate the square of the norm of the weighted solution; the original \(A_1\) is nonnegative on the weighted form as well. \(\mathbf1_X,\mathbf1_Y\) select cotangent factor labels, not subsets of configurations. No positive random-walk representation for the magnetic matrix is used. A weighting-dependent sign could discard this improvement; the symmetric part cancels its first-order conjugation term.

## 2. Crossing of the complete normalized stress source

For smooth local real \(F,G\), the exact identity \(dP_tF=e^{-tA_1}dF\) follows from \(d A_0=A_1 d\) on the smooth core and the heat equation. Write \(\bar F=F-\mu F\), and similarly for \(G\). Reversibility and differentiation give the original-law covariance decomposition
\[
 \operatorname{Cov}_\mu(F,G)
 =\frac{2}{\beta}\int_0^T
      \langle dF,e^{-2tA_1}dG\rangle_\mu\,dt
     +\langle P_T\bar F,P_T\bar G\rangle_\mu .                   \tag{2}
\]
Centering does not change the derivatives. Put \(\eta=\min(1,r/(4KT))\) in (1), and use \(\cosh\eta-1\le \eta^2\) on \([0,1]\). For every \(T>0\) and \(r>0\),
\[
 \left|\operatorname{Cov}_\mu(F,G)-\langle P_T\bar F,P_T\bar G\rangle_\mu\right|
 \le \frac{2T}{\beta}\|dF\|_2\|dG\|_2
       e^{-\min(r/2,r^2/(8KT))}.                               \tag{3}
\]
In particular the remainder is bounded by the product of the individual source autocorrelation square roots, not by an assumed full Gibbs relaxation rate. This is the complete covariance. No exterior is fixed, and neither term of a conditional split was set to zero. It does not bound conditional and exterior-mean pieces individually.

For the [literal calibrated source](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md), \(F_{a,x}=\alpha_{a,p}+a^{-4}b_{a,p}\Psi_x\) with one fixed smooth stencil. Its derivative has norm at most \(C a^{-4}|b_{a,p}|\) by compactness of that finite stencil, with no lower bound or division by \(b\). The same is true for fixed physical smears with uniformly bounded mesh \(L^1\) weight and disjoint supports. At fixed positive periodic physical separation in a fixed box the graph distance satisfies \(r\asymp a^{-1}\); in the smearing case count the *nearest* edges after the fixed stencil padding. Put \(T=r^2/[8KM\log(1/a)]\). For all sufficiently fine meshes \(r/2>M\log(1/a)\), and the right hand side of (3) is bounded by
\[
  C\frac{|b_{a,p}|^2}{\beta\log(1/a)}\, a^{M-10}.
\]
The calibrated envelope \( |b_{a,p}|\le a^{-o(1)} \) suffices. In particular along the proposed logarithmic clock it is \(O(a^m)\) for any prescribed \(m\), by taking a fixed sufficiently large \(M\). This is a genuine mesh-uniform bound on one contribution for the **unchanged interacting** physical source at fixed physical separation, not a uniform upgrade of the earlier \(\beta\)-first harmonic expansion. It is an absolute error bound, not a statement about relative accuracy when the target signal is very small. There is no uncontrolled normalization or exceptional-field discard in (3).

## 3. An exact local contact replacement to target the unpaid term

One does not have to keep an arbitrary contact representative in the late-time term. For a fixed local smooth source \(\Psi_x\), solve on its product Haar stencil
\[
  -\Delta_{\rm stencil}U_x = \Psi_x-\mathbb E_{\rm Haar}\Psi_x
\]
with zero Haar mean. The Laplacian on the finite connected product is invertible on the mean-zero space; elliptic regularity gives the fixed smooth local \(U_x\). Product Haar and the metric are invariant under the corresponding left/right gauge rotations, so if \(\Psi_x\) is invariant then \(U_x\) is invariant. Extending by independence of the other variables does not change the Laplacian. Thus, with \(D_x=\nabla S\cdot dU_x\), the identity in the original interacting law is
\[
 \overline{\Psi_x}=\beta A_0 U_x-\beta\overline{D_x}.
\]
The support of \(D_x\) lies in the one-plaquette neighborhood. For any smooth \(G\) with derivative support disjoint from \(U_x\), \(\langle A_0 U_x,G\rangle_\mu=\beta^{-1}\langle dU_x,dG\rangle_\mu=0\). For two separated marks with disjoint expanded supports, apply both identities in turn:
\[
 \operatorname{Cov}_\mu(\Psi_x,\Psi_y)=\beta^2\operatorname{Cov}_\mu(D_x,D_y).
\]
Exactly the same physical prefactors \(a^{-4}b\) apply to this equality. As a sign/scale check, \(\Psi_x=h_p=1-\operatorname{Re}U_p\) has Haar mean 1 and on the unit-quaternion metric \(-\Delta_{\rm stencil}h_p=12(h_p-1)\); then \(U_x=(h_p-1)/12\). More generally this is a local Poisson contact subtraction, not a projection on the auxiliary low spectrum. Equations (2)–(3) can be applied to either contact representative because only local supports enter. The drift mark vanishes on stationary Wilson configurations; its actual fluctuation law and long-time norm need control. The extra \(\beta\) is not free, and the argument does not erase an ambient coherent mode. In particular it would be circular to assert that \(D_x\) already has a small long-time norm merely because it vanishes at stationary points.

## 4. Falsification and next decisive estimate

For the one-color free four-dimensional transverse Maxwell comparator, use the real Gaussian on the nonzero coexact link modes with stiffness \(\lambda(k)=4\sum_i\sin^2(k_i/2)\), and its exact stationary Ornstein–Uhlenbeck diffusion with drift \(\lambda(k)\). Let \(W\) be its thermally rescaled curl and \(F=\tfrac12|W_x|^2\). At the same site the cross covariance of \(W\) at delay \(2T\) is the real positive \(6\times6\) matrix
\[
 Q_T=N^{-4}\sum_{k\ne0}e^{-2T\lambda(k)}P_{\rm curl}(k).
\]
The transverse two-form projection has rank three. Its trace is therefore between constant multiples of \(T^{-2}\) for \(1\le T\) and \(N\ge 8\sqrt T\): compare \(\lambda(k)\asymp \operatorname{dist}(k,2\pi\mathbb Z^4)^2\), bound the upper by the product of one-dimensional Gaussian sums, and use the nonzero grid points in a cube of side comparable to \(T^{-1/2}\) for the lower. Wick gives \(\|P_T(F-\mathbb EF)\|_2^2=\tfrac12\operatorname{tr}Q_T^2\asymp T^{-4}\), using \((\operatorname{tr}Q_T)^2/6\le\operatorname{tr} Q_T^2\le(\operatorname{tr}Q_T)^2\). This is an auxiliary-time covariance, not the Minkowski or Euclidean transfer time of the free field. At \(T\asymp a^{-2}/\log(1/a)\) in a fixed physical box this single-source tail gives \(a^8\log^4(1/a)\) in thermal units. For the diagnostic \(a^{-4}F\) normalization its variance bound does not vanish, and it is compatible with a gapless theory. No lower bound on the actual Wilson \(b/\beta\) follows from this comparator.

Thus nonnegative one-form energy, no matter how strong its short-time spatial control, does not by itself exclude hidden slow modes, log-soft physical spectra or retained gauge-neutral correlations. The estimate did not rely on favorable signs, Gaussian torons, raw loop comparison, or smallness of absolute clipping errors; negative Hessians and rare fields are included. Increasing physical volume or a tiny common hot energy difference does not improve the late term automatically. Even in an extensive gapped system there is no requirement here that the full heat trace be small; only the two actual local source tails enter. Conversely a general auxiliary spectral gap, or a cancellation in the Gaussian comparator, is not a physical energy inequality.

**Next decisive test:** bound the actual centered late term at the stated mesh-dependent time, using its gauge-invariant source overlap and the contact representative where it gives a demonstrable improvement, or falsify that improvement in an interacting compact control. In particular any control of \(\|P_T\bar F_{a,x}\|_2\) consistent with Maxwell must keep its correct source normalization and not replace the physically small positive Bohr band with auxiliary energies. The physical spectral comparison and the inverse-\(5/2\) moment remain unproved, as does a dense-family positive gap.

**Attribution and verification.** The covariance interpolation is the same starting point as Shen–R. Zhu–X. Zhu, [arXiv:2204.12737, §4.2, (4.26)–(4.30)](https://arxiv.org/pdf/2204.12737#page=29); their strong-coupling proof bounds the late term by Poincaré decay and uses a linear-distance time in the \(L^\infty\) crossing bound. The one-form representation is the established Helffer–Sjöstrand/Witten method; the conjugation has the classical [Davies graph heat-kernel mechanism](https://arxiv.org/pdf/1604.01911#page=4). Here the weighted objects are interacting differential operators on full compact link configurations with a graph only in the cotangent **label**; no entrywise stochastic positivity or strong-coupling curvature assumption is invoked. This is not a scientific-priority claim. An [independent arithmetic fixture](verify-wilson-diffusive-covariance.mjs) checks the quaternion block bound, exact 4D incidence, signed conjugation, distance/time optimization and numerical Maxwell trace control. The fixture is not an independent external referee, compact ensemble simulation, or proof by sampling.
