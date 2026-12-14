# Actual hot Wilson radial means have a typical volume-uniform fluctuation floor

December 14, 2026 UTC · Track A C/D1 · exact reviewed base de55f02641d93cc786b9ee60e3bdf7d1c56090d7. Compact periodic SU(2) Wilson Hamiltonian, original finite period B. Take the ordered hot limit at each fixed spatial torus, then allow volume to grow; keep a fixed sufficiently small positive magnetic tilt z=Bg. The result is on the actual retained radial mean in this limit, not on the complete signed stress spectral measure.

**Result.** Small magnetic tilt does not make the actual radial means self-average on the fluctuation scale relevant to the previous energy-regression estimate. Their centered variance per spatial site is bounded **below** by c z² for the dimensionless magnetic action W, both at rest and for all admitted small lattice momenta. An independently resampled sparse set of radii already gives a difference of order z√N with a probability bounded away from zero. In the original zW/√N units this gives a fluctuation of order z² with positive probability at every volume. Thus the proposed way of killing the radial-mean term by concentration to zero fails in the true Wilson law, not merely in a mixture model. A linear or signed posterior cancellation remains possible.

## 1. Actual joint law and source

Use the [verified hot Gauss reduction](2026-12-14-wilson-periodic-center-neutral.md) and [conditional hot regression](2026-12-14-wilson-hot-radial-regression.md). On the cubic torus of side L divisible by 4, L≥8, let N=L³, P=3N and E=3N. After time refinement and then β=BΔ→0 on the fixed torus, the unpinned probability is
\[
 d\mathcal P_z(v,U)=Z_z^{-1}e^{-zW(U)}
  \prod_{e=xy}\exp[-|v_x-\operatorname{Ad}_{U_e}v_y|^2/4]\,dv\,dU,
 \qquad W=\sum_f W_f,\quad W_f=1-\chi_1(U_f)/2 .
\]
Write \(r_x=|v_x|\). The fair common center bit can be omitted here because these are center-even sources. The axes of v can be aligned independently for a conditional calculation at fixed r; no neutral radial component has been removed.

For allowed momentum \(k\in (2\pi/L)\mathbb Z^3\) represented with \(\|k\|_\infty\le 1\), let \(a_f=e^{i k\cdot c_f}\), where \(c_f\) is the spatial center of the plaquette, and \(W_k=\sum_f a_f W_f\). Put \(M_k(r)=E_z(W_k\mid r)\). Variance for complex quantities means \(E|X-EX|^2\). We prove
\[
 \operatorname{Var}_{\mathcal P_z} M_k(r) \ge c z^2 N,\qquad
 \mathcal P_z\!\left(|M_k(r)-E_z M_k(r)|\ge c' z\sqrt N\right)\ge c'',
                                                                    \tag{1}
\]
with L,k independent constants and \(0<z\le z_0\). The dimensionless conditional mean for the previous signed rest cell uses \(k=0\) and \(\mu(r)=z(M_0(r)-E_zM_0)/\sqrt N\), so (1) gives \(E_z\mu^2\ge c z^4\) and \(\Pr(|\mu|\ge c'z^2)\ge c''\).

## 2. A local change of the conditional pressure pays only its true star

Given r, the z=0 compact link measures are independent and invariant under separate link-center flips. The adjoint link mean in aligned axes is \(L_1(r_xr_y/2)|e_3\rangle\langle e_3|\), with \(L_1(t)=\coth t-1/t\), extended continuously at zero. For \(R_f(r)=\prod_{xy\in f} L_1(r_xr_y/2)\),
\[
 E_{0,r}\chi_1(U_f)=0,\quad E_{0,r}\chi_1(U_f)^2=1+R_f,\quad
 E_{0,r}\chi_1(U_f)\chi_1(U_g)=0\quad(f\ne g).
\]
The square follows from the fundamental tensor-square identity and the product of four independent rank-one adjoint means. In the last identity there is a link in exactly one plaquette, whose center flip changes the sign. No magnetic connected sign assumption is made.

Let \(Z_r(z,h)=E_{0,r}\exp[-\sum_f (z+h a_f)W_f]\) and write \(\ell_r=\log Z_r\) on its branch from zero. If \(r,r'\) differ only at x then
\[
 (M_k(r')-M_k(r))=-{z\over4}\sum_{f\ni x}a_f(R_f(r')-R_f(r))+O(z^3).
                                                                    \tag{2}
\]
The crucial uniformity is that the O(z³) term costs **one star**, not the whole volume, even for arbitrary r,r'. Here is the proof. Expand in exact factors \(e^{-(z+h a_f)W_f}-1\) on the shared-link face graph. A polymer of m faces has activity bounded by \(b^m\) for \(b=e^{2(|z|+|h|)}-1\); it is the positive-product reference expectation of those possibly complex factors, not a product at the interacting measure. On sufficiently small common complex disks the rooted bounds in the [conditional regression](2026-12-14-wilson-hot-radial-regression.md) apply verbatim. By the absolute rooted expansion ([Ueltschi, Theorem 1](https://arxiv.org/pdf/math-ph/0304003#page=2)), every connected log term which differs under the radius change contains at least one polymer with a face touching one of the six changed link marginals. Sum the absolute pinned bound over the at most 24 anchor faces, once for each of the two radii configurations. Thus \(|\ell_{r'}-\ell_r|\le C\), not \(CN\), on both disks, and Cauchy in h gives a bounded analytic single-site difference for \(M_k=-\partial_h\ell_r(z,0)\).

The common link-center pattern \(s_{x,i}=(-1)^{\sum_{j<i}x_j}\) flips the sign of every fundamental face trace and is periodic for even L. After cancelling the deterministic plaquette constants in the pressure difference, that difference is even under \((z,h)\mapsto(-z,-h)\); \(-\partial_h\) at h=0 gives an odd function of z. Differentiation at zero uses exactly the variance and cross moments above, with the factor 1/4 because \(W_f=1-\chi_f/2\). Cauchy on a smaller disk pays the remaining odd terms uniformly, proving (2). Bounds do not require differentiability with respect to r, a radius cutoff, or ferromagnetism of the finite-z radial interaction.

In particular **every** one-site replacement changes \(M_k\) by at most \(Cz\). If \(r_x\) is moved from \(I_-=[1,5/4]\) to \(I_+=[2,9/4]\), \(R_f\) is nondecreasing on all incident faces, because \(L_1\) is increasing and nonnegative for t≥0. For the forward xy plaquette at x with the other three radii in a fixed \([a,b]\subset(0,\infty)\), the increment is at least a strictly positive constant on the compact product of these intervals. The phase \(\operatorname{Re}(e^{-i k\cdot x}a_f)=\cos(k\cdot(c_f-x))\) is ≥\(\cos(1)>0\) on *every* incident face, including across periodic boundaries. Thus, after reducing z₀, such a swap decreases \(\operatorname{Re}(e^{-ik\cdot x} M_k)\) by at least \(c_{a,b}z\), uniformly in all the other radii. This is a local-order inequality for the actual complex-weighted source, not a global FKG claim at z>0.

## 3. Independent conditional radii without changing the ambient ensemble

Use \(S=(4\mathbb Z/L\mathbb Z)^3\), \(|S|=N/64\), and let \(\mathcal H\) retain all links, all axes, and the radii outside S. This auxiliary sigma-field is used to give a **lower** bound on ambient variance, not to remove its unexplored part. Under the full joint Gibbs law, conditional on \(\mathcal H\) the radii in S are independent. There are no nearest-neighbor bonds inside S, the ambient magnetic factor is constant given U, and the individual density for \(r_x=t\) is
\[
 q_{A_x}(t)\,dt\ \propto\
       t^2\exp[-3t^2/2+A_xt/2]\,dt,\quad t>0,\qquad
 A_x=\sum_{y\sim x}r_y \widehat v_x\cdot\operatorname{Ad}_{U_{xy}}\widehat v_y .
                                                                    \tag{3}
\]
The indicated transporter is the inverse for a reversed edge. From (3), if all six neighbors have radii ≤b, the probabilities of I₋ and I₊ admit one common positive lower bound by compactness of \(|A_x|\le6b\). No independence is asserted after averaging \(\mathcal H\).

We need a volume-uniform probability of a favorable retained stencil. The [actual radial chessboard estimate](2026-12-14-wilson-radial-chessboard.md) in this same hot law bounds the upper tail \(\Pr(r_y>b)\le C(1+b)^{-4+1/N}\). A uniform lower-tail bound as a→0 follows by conditioning on all other radii and U and axes at a single site, still using (3). First make the probability of any neighbor exceeding a fixed b₁ small using the upper tail. On the complement \(q_A\) integrates to \(O_{b_1}(a^3)\) near zero uniformly in \(|A|\le6b_1\). Taking the desired error tolerance first, then b₁ and a, pays any prescribed fixed number of such lower tails uniformly in L and \(z\in[0,z_0]\). A union bound now chooses fixed a,b such that the event Gₓ, consisting of the six neighbors ≤b and the other three forward-face vertices in \([a,b]\), has probability at least 1/2. All these radii belong to the retained set; no probability is inferred from the value of \(M_k\).

Given \(\mathcal H\), set \(F_x(t)=E_z[M_k(r)\mid\mathcal H,r_x=t]\). The distribution of the other free radii does not change with t. Thus on Gₓ the separated real-part inequality from (2) survives in \(F_x\). Both intervals have conditional probability at least a fixed \(p>0\) by (3). The identity \(\mathrm{Var}(f(V))=\tfrac12E|f(V)-f(V')|^2\) for independent identical draws gives \(\mathrm{Var}(F_x(r_x)\mid\mathcal H)\ge p^2 c_{a,b}^2z^2\) on Gₓ. The centered projections \(F_x-E_z[M_k\mid\mathcal H]\) are pairwise orthogonal under the conditional product probability (complex Hilbert space). The squared norm of each equals its inner product with \(M_k-E_z[M_k\mid\mathcal H]\). Bessel's inequality therefore gives the sum as a lower bound on \(\mathrm{Var}(M_k\mid\mathcal H)\), not an upper tensorization. Average, sum over S, and retain the rest of the total-variance identity as nonnegative. This proves the first part of (1).

For the probability claim, make two conditionally independent copies of the sparse radii, holding the same \(\mathcal H\), and set \(D=M_k(r)-M_k(r')\). Then \(E|D|^2=2E\,\mathrm{Var}(M_k\mid\mathcal H)\ge c z^2N\). For the real or imaginary part of D, expose the \(2|S|\) independent sampled coordinates at fixed \(\mathcal H\). By the single-site bound from (2), each Doob martingale increment has conditional range of length at most \(Cz\). The bounded-variable exponential inequality \(E[e^{t V}]\le e^{t^2(\sup V-\inf V)^2/8}\) for a centered V follows by interpolating the exponential between the endpoints (the tilted variance of a two-point variable is at most the squared range divided by four). The increments give a conditional sub-Gaussian tail with scale \(z\sqrt N\); the conditional mean of D is zero. Integrate its tail to get \(E|D|^4\le C z^4 N^2\) also unconditionally. Cauchy–Schwarz on the event \(|D|^2>\frac12 E|D|^2\) then supplies a probability bounded away from zero. Both copies have the actual ambient marginal. If \(|D|\) exceeds the threshold, at least one copy differs from the ambient mean by half that threshold. The union bound proves the second part of (1). This shows ordinary fluctuations, not variance manufactured by vanishing-probability fields.

## 4. Scope, decisive obstruction, and next mechanism

For nonzero admitted k, \(M_k\) transforms with a nontrivial character under spatial translations, while the total energy \(T+z W\) is invariant (the exact independent Gamma kinetic energy T may be adjoined as before). It follows by translation averaging that \(M_k\) is orthogonal to **every** square-integrable function of the total energy. This is a magnetic retained-source statement at fixed dimensionless lattice units. It does not identify the local signed kinetic source at k, which may cancel it. At rest, \(E\mu^2\to0\) in the sufficient test (4) of the previous note is impossible at fixed nonzero z. Even convergence of µ to zero in probability is impossible. The order of limits and unit factors are essential.

This lower bound does **not** imply a nonlinear energy posterior. If the actual nondegenerate mean approached a Gaussian independent of the residual magnetic fluctuation and the latter had a deterministic limiting variance, conditioning on the sum with independent Gaussian kinetic noise would give an exactly affine limiting regression. A Gaussian comparator with three independent parts checks this. Nor is an extensive variance lower evidence of connected persistence: independent local variables give the same scaling, and a massless comparator or a gapped extensive system may have ordinary equal-time susceptibility. There is no bound on the orthogonal quantum dephased block, on any positive-frequency spectral window, or on the calibrated stress at fixed physical separation/refinement. Maxwell, log-soft, hidden-light-state, coherent-field, sign-cycle, perimeter and relative-normalization controls remain mandatory.

The [independent calculation fixture](verify-wilson-radial-mean-floor-2026-12-14.mjs) reconstructs 96 conditional face squares by literal quaternion second moments and angular quadrature, 512 center-sign terms, 19,008 periodic-face packing cases, 2,052,864 Fourier-phase checks, 7 conditional radial integrations and 24 independent complex product projection/replica checks. Three Gaussian controls illustrate the exact limitation. These are not samples of the full Wilson torus or external referee review; the analytic argument establishes the uniform lower bound.

**Pivot.** Do not spend another cycle trying to show the conditional mean vanishes by stronger concentration. The remaining energy-only route requires its actual finite-z joint limit with the conditional variance or a Wilson-specific cancellation in the original posterior. The distinct primary route is an upper bound on the original signed source at *positive* slow frequencies, retaining the low neutral sector instead of replacing it by this magnetic static variance. The inverse-5/2, common threshold and manuscript readiness do not change.
