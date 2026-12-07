# An original-period thermal collision invisible to the acoustic vacuum packet

December 7 UTC · Track A C/D1. On the actual homogeneous adjacent-path compact Wilson strip, a literal **single-face** action has a positive thermal packet at $\omega\asymp_g h^{-2}$ even though the Gaussian vacuum starts at energies of order $h^{-1}$. The packet has mass at least $c_{g,N}h^{-2}$ and gives an inverse-fifth lower bound $c_{g,N}h^8$ at fixed original even period $N\ge4$, in the ordered limit. This is a test of the inference from vacuum control to finite-period inverse moments, not a statement about native stress or invariant mass. The earlier spatially **summed** marks do not see this intermode transition.

## Same transfer, a different source channel

Use the [homogeneous compact transfer and actual singlet projection](2026-12-06-isotropic-adjacent-path-full-log-score.md), normalized to top value one. Fix $g\ge2$, take $h$ even, and retain the actual single-face slice insertion $F_\beta=\beta(1-\operatorname{Re}U_{h/2})$. Centering is immaterial at nonzero detuning. On the fixed-geometry Gaussian chart the insertion is $|Y_{h/2}|^2/2$. Let
\[
 e_j=2\operatorname{arsinh}(\sqrt g\sin(\pi j/(2h))),\
 v_j=\tanh(e_j/2),\
 \phi_j=(2/h)^{1/2}\sin(\pi j/2).
\]
Use oscillator normalization $Y_{h/2,\alpha}=\sum_j\phi_j\sqrt{v_j}(a_{j\alpha}+a_{j\alpha}^*)$. Take $k=h-1,\ j=h-3$ and the two normalized singlets in the $(j,k)$ Fock factor:
\[
 u=6^{-1/2}\sum_\alpha(a_{k\alpha}^*)^2|0\rangle,\qquad
 w=3^{-1/2}\sum_\alpha a_{j\alpha}^*a_{k\alpha}^*|0\rangle .
\]
Both are invariant under the simultaneous adjoint rotation, with energies $2e_k$ and $e_j+e_k$, respectively. The only contributing term in $F$ is the mode hop with coefficient $\phi_j\phi_k\sqrt{v_jv_k}$, because the two endpoints retain identical spectator occupations and the two selected modes exchange one quantum. Direct creation and annihilation gives $\langle w,\sum_\alpha a_{j\alpha}^*a_{k\alpha}u\rangle=\sqrt2$; hence the squared matrix element is $8v_jv_k/h^2$. Same-mode raising/lowering does not produce this packet. In the spatial sum, sine orthogonality instead sets the hop coefficient to zero. This explains why the [summed-action thermal logarithm](2026-12-07-acoustic-wilson-optimal-thermal-balance.md) does not detect this mechanism.

The difference $\omega_h=e_k-e_j$ is positive, with
\[
 h^2\omega_h\longrightarrow 2\pi^2\sqrt{g/(1+g)} .
\]
Indeed the upper dispersion edge is quadratic in the index defect, with coefficient $\pi^2\sqrt{g/(1+g)}/4$; the squared defects differ by eight. This is a difference of **excited** energies of order one, not the acoustic vacuum threshold. Under the same quadratic mark the vacuum sees only pair creation (minimal nonzero energy at least $2e_1$); a constant or any zero-frequency plateau subtraction cannot remove this positive-detuning hop.

## No exponentially small spectator penalty

Write $Z_{N,\mathrm{phys}}=\operatorname{Tr}_{\mathrm{Inv}}A_G^N$. Pair the same spectator singlet eigenstate in the two endpoints, and sum over a complete spectator singlet eigenbasis. Their selected positive weight in just one orientation, with midpoint convention, is
\[
 \frac{8v_jv_k}{h^2}\exp[-N(3e_k+e_j)/2]\,
 \frac{Z_{N,\mathrm{rest,phys}}}{Z_{N,\mathrm{phys}}}.
\]
This uses orthogonal physical vectors in every energy eigenspace even when there are degeneracies; it is a lower bound on the full squared blocks, not an isolation assumption. For an adjoint rotation of angle $\theta$, the twisted trace of each three-color oscillator is
\[
 f_b(\theta)=\frac1{(1-b)(1-2b\cos\theta+b^2)},\qquad b=e^{-Ne_\ell}.
\]
The formula follows by the three geometric series with eigenvalues $1,e^{\pm i\theta}$. It is strictly positive and bounded above by its identity value $(1-b)^{-3}$. Haar averaging the total trace therefore gives
\[
 Z_{N,\mathrm{phys}}\le (1-e^{-Ne_j})^{-3}(1-e^{-Ne_k})^{-3}Z_{N,\mathrm{rest,phys}} .
\]
Here $g,N$ are fixed and both selected energies stay bounded away from zero. Thus the selected packet is $\ge c_{g,N}h^{-2}$ without retaining only the spectator vacuum or assuming independent gauge projections in the full measure. Dividing by $\omega_h^5$ gives the asserted scale of the lower bound.

## Transfer to positive compact frequencies

Fix $h$ first. Embed all root charts via the Haar square-root isometry, which intertwines simultaneous conjugation with adjoint rotation, and extend the kernels by zero. The existing fixed-geometry chart argument gives HS convergence of $A_\beta$, and also of $F_\beta A_\beta$ to $F A_G$: on the capped chart multiply by the converging local quadratic mark (Taylor error times polylogs); on its complement the magnetic Gaussian tail absorbs the bound $0\le F_\beta\le2\beta$ by raising the logarithmic cap. The fixed-dimensional Gaussian terminus is polynomial times Gaussian. Projecting the kernels to invariants preserves the norm bound. Thus $B_\beta=A_\beta F_\beta A_\beta$ converges in HS. For $N\ge4$ the midpoint matrix is $A_\beta^{N/4-1}B_\beta A_\beta^{N/4-1}$ and converges in HS by continuous functional calculus (identity factors for $N=4$). Normalizers converge because the positive contractions converge in HS and $\operatorname{Tr} A^N=\|A^{N/2}\|_{\rm HS}^2$; equivalently telescope integer powers for even $N$.

First test the positive double spectral measure using continuous endpoint-energy cutoffs supported in a finite interval and a frequency bump supported in $(\omega_h/2,3\omega_h/2)$ with value one at $\omega_h$. Convergence follows by uniform polynomial approximation of the test in the two endpoint **transfer eigenvalues**, with those cutoffs extended continuously by zero at eigenvalue zero, and HS convergence of the midpoint matrices. Enlarge the endpoint cutoff to recover the selected spectator mass by monotone convergence. Consequently the liminf of the actual positive compact packet is at least the Gaussian lower estimate; the compact inverse-fifth liminf follows using the maximum frequency of that interval. No finite-$\beta$ exact degeneracy assumptions, uniform compact width tolerance, or analytic continuation from lattice lags is needed. The ordered limit is essential to the stated result.

## Adversarial interpretation

This falsifies transfer of the *vacuum* packet exclusion to the original period even for a local gauge-invariant source on the same compact family. It does not show that the full signed and normalized stress trace has this weight. This near-degeneracy mechanism occurs already in a free oscillator comparator, so it cannot establish mass generation; it isolates exactly what a new interacting **source** estimate would need to remove. A zero-frequency subtraction and a vacuum threshold do neither. Next decisive test: an operator identity or bound suppressing mode-hopping blocks for the native signed trace, with both energy endpoints near the same high energy, not merely global spatial summation of this surrogate.

[Independent arithmetic and Fock diagnostic](verify-acoustic-wilson-thermal-edge-collision.mjs). This check verifies the benchmark formulas and scales, not the full Wilson continuum.
