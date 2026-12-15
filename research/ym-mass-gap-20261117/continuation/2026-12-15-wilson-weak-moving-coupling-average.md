# Weak Wilson coupling-average response at a nonzero timelike momentum

December 15, 2026 UTC · Track A C/D1 · exact base b80e473215a969848cf6f5f2c90bee42ff3dac3e. Research only.

**Result.** On the actual ordered compact SU(2) Wilson lattice in the weak-coupling cell regime, take one fixed original period \(\mathcal B\ge4\), an admitted log-coupling interval \(I=[r_-,r_+]\), \(b_+=e^{r_+}\), and the full signed cell at an allowed momentum \(k\). For \(0<\eta\le1\),
\[
 \int_I \mu_{r,\mathcal B,k}([\eta,2\eta])\,dr
 \le C\left[(1+|I|)\eta
         + |I|\, |k|^2(1+\log b_+ + b_+/\eta)^5\right].
\]
Here \(\mu\) is the true strictly positive commutator measure, and no bound on either common energy is assumed. Consequently the rest bound extends to genuine nonzero cell momenta \(|k|\lesssim b_+^{-5/2}\eta^3\) with the same averaged \(O(\eta)\) cost. Crucially, the quadratic continuity comparison uses the **complete signed signal at \(k\) versus itself at zero**, not the previously proved signed-minus-magnetic comparison at the same \(k\). It keeps the *homogeneous* Gibbs law at each coupling. No inhomogeneous source-deformed trace, gap, or altered period is needed. The cone is narrow; the full physical timelike region and prescribed-coupling inverse moment remain open.

## 1. Gibbs locality for two unbounded signed insertions

Use \(H=K/b+bP\) and let \(S_x=Q_x-2M_x\) be the complete symmetric cell with half edge-shares and quarter face-shares. Set \(S(k)=V^{-1/2}\sum_x e^{ikx}S_x\) and \(\alpha_t(X)=e^{itH}Xe^{-itH}\). By the [electric guard](2026-12-12-wilson-adaptive-electric-guard.md) and [magnetic endpoint](2026-12-12-wilson-magnetic-endpoint-bridge.md), the magnetic and electric cell parts have fourth Gibbs moments bounded independently of \(b\) in the stated cell normalization, on admissible tori (bounded \(\log b/L\)). Each individual electric energy is positive. Keep the dynamics and state unchanged and truncate just the electric factors in **both probes**, at a cell-energy level \(R\). Thus
\[
 \|S_{x,R}\|\le C(R+b),\quad
 \|(S_x-S_{x,R})\rho^{1/2}\|_2\le C/R,\quad
 \|S_x\rho^{1/2}\|_2+\|S_{x,R}\rho^{1/2}\|_2\le C
\]
for \(R\ge b\ge2\). The tail follows by domination of the squared test by the fourth moment divided by \(R^2\). The local probes preserve gauge invariance and their support; the estimates do not require \(S_x\) to commute with \(\rho\). Use the quadratic trace pairing \( \langle AB\rangle_\rho=\langle A^*\rho^{1/2},B\rho^{1/2}\rangle_{\rm HS}\) for such insertions. Stationarity preserves both Gibbs Hilbert–Schmidt norms and gives a two-sided combined truncation debit \(C/R\) for \(\langle[\alpha_t(S_0),S_z]\rangle_\rho\). Separately it gives the unconditional trivial bound \(C\) for the uncut commutator. These statements use the same full interacting trace, not independent sites or conditioned endpoint measures.

The thermal cutoff is only in the probes, so the evolution still has exactly the original unbounded on-link generators and bounded plaquette interactions of norm \(O(b)\). In the onsite interaction picture, the commutator-chain estimate for bounded stencils gives
\[
 |\langle[\alpha_t(S_{0,R}),S_{z,R}]\rangle|
 \le C(R+b)^2 e^{-\lambda(d(0,z)-v b|t|)}
\]
outside the cone, with uniform \(v,\lambda\). This is the finite-range [Lieb–Robinson theorem with unbounded onsite terms](https://arxiv.org/abs/1410.8174): onsite unitaries preserve the supports and norms of the plaquette multiplication interactions. No \(\|K\|\) enters the speed. Let \(u=\lambda(d-v b|t|)_+\). Taking \(R=b e^{u/3}\) yields \(C b^2 e^{-u/3}\) for the sum of the bounded estimate and the two Gibbs tails outside the cone. Combine with the trivial bound everywhere. In particular
\[
 \left|\langle[\alpha_t(S_0),S_z]\rangle_\rho\right|
 \le C\exp[-c(d(0,z)-v b|t|-C'\log b)_+] .
\]
Thus both signed insertions have actual Gibbs locality with only a logarithmic spatial pad beyond the \(b\)-dependent velocity. Using an operator norm bound inside the cone would instead put extra powers of \(b\) in the amplitude. This is an absolute commutator bound, not an ordinary covariance bound on the exterior.

## 2. Quadratic comparison in the same interacting ensemble

By translation invariance the two-wave commutator is the Fourier sum of the kernel \(U_z(t)=\langle[\alpha_t(S_0),S_z]\rangle\); inversion gives \(U_z(t)=U_{-z}(t)\). Taking the difference with \(k=0\) replaces the phase by \(\cos(k\cdot z)-1\). On an even torus differing minimal representatives at the boundary give the same cosine on allowed momenta. Thus its absolute value is bounded by \(|k|^2 d(0,z)^2/2\). Sum the near ball and the geometric outside tail using at most \(C(1+n)^2\) sites per distance shell \(n\). This proves
\[
 |U(k,t)-U(0,t)|\le C |k|^2(1+\log b+b|t|)^5 .
\]
The power five is two powers from the vanishing linear term and three from the spatial volume. No claim of twice differentiable long-range ordinary thermal covariance is needed. The Fourier identity and test are meaningful also for the unbounded electric factors: the Gibbs Hilbert–Schmidt bounds give absolute convergence of the Lehmann coefficients at each fixed finite regulator, and the unequal-energy orientation is selected by the Fourier transform before any large-volume limit.

Choose smooth nonnegative \(h\), supported in \((1/2,4)\), with \(h\ge1\) on \([1,2]\); put \(h_\eta(\omega)=h(\omega/\eta)\). In the commutator convention \(e^{-it\omega}\) the Fourier integral with the inverse transform of \(h_\eta\) selects \(\omega>0\), producing exactly \(W_{\eta}(S,k)=\int h_\eta\,d\mu_k\). This is positive, majorizes the whole desired shell and says nothing about equal-energy atoms. The scaled time kernel has bounded fifth weighted moment after replacing \(t\) by \(\eta t\). Therefore
\[
 |W_\eta(S,k)-W_\eta(S,0)|\le C_h |k|^2(1+\log b+b/\eta)^5
\]
pointwise in coupling and the original period. In contrast to the [fixed-window mixed debit](2026-12-15-wilson-quadratic-moving-shell-debit.md), neither operator in this difference has been changed to a magnetic proxy. Integrate over \(I\) and use the [gap-free inverse-first coupling budget at rest](2026-12-15-wilson-coupling-average-rest-response.md) and support of \(h_\eta\) to bound \(\int_I W_\eta(S,0)\le C_h(1+|I|)\eta\). This proves the claimed result. In the allowed range \(b_+\ge2,\eta\le1\), \(1+\log b_++b_+/\eta\le C b_+/\eta\). The cone condition follows directly. The exact commutator still contains all near-degenerate thermal lines: the bound makes no pair-wise state replacement. At fixed period, forward weights require the original divisor \(1-e^{-\mathcal B\omega}\), so the same gain is automatic only if \(\mathcal B\eta\) is bounded away from zero. A same-box subsequent vacuum limit is permitted by positivity and Fatou.

## 3. Scope and decisive remaining cost

- In continuum-calibrated units this is not the whole timelike set: its cell ratio \(|k|/\eta\) is at most \(C b_+^{-5/2}\eta^2\), vanishing in the shrinking shell. On tori of fixed physical side where \(k_{\min}\) is proportional to the spatial mesh and \(\eta\) is also of that order, this narrower cone need not contain **any** nonzero Fourier momentum. Do not claim a physical-volume limit on the basis of the discrete cone.
- The exterior propagation in this estimate is the full commutator. Correlated conditional means, ordinary connected long-time tails, and original physical observable scaling are not estimated separately. The \((b/\eta)^5\) cost is a light-cone counting upper, not the observed signal or a lower. Improving it requires additional actual decay or structure, not a higher Taylor subtraction with more spatial moments.
- Transverse Maxwell, logarithmically soft spectra and massive extensive models can share the locality and inversion ingredients and can have soft signed thermal scattering. The previous sharp coupling-concentration counterexample remains valid; hidden singlets, magnetic coherent curvature, perimeter/source normalization and rare relative amplification remain unpaid. The coupling average and the cell cone neither imply the required inverse-5/2 moment nor determine a common mass gap.

[Exact controls](verify-wilson-weak-moving-coupling-average-2026-12-15.mjs): 663 two-probe cutoff inequalities, 676 torus ball/second-moment counts including wrap, 32 exact even Fourier difference checks, and 2,697 rational cone debit checks. Next decisive test: exploit the actual stress-current structure or signed exterior propagation to replace the ball-moment cost on a physical cone; do not optimize this collapsing cone if it cannot contain physical momenta.
