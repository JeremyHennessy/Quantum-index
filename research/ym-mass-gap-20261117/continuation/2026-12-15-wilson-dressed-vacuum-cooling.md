# Exact vacuum dressing removes the Wilson soft-source virtual floor

December 15, 2026 UTC · Track A C/D1 · base c631bd0cf597f2f30d0a2d1775830cc3a8da80b7. Ordered time-refined compact SU(2) Wilson Hamiltonian at fixed spatial mesh, **sufficiently strong electric coupling only**.

**Result.** For each \(0<\kappa<6\), there are \(g_\kappa>0\), \(B_\kappa<\infty\) and a fixed \(\eta_*>0\) such that the original positive signed rest commutator shell on even tori of side at least eight satisfies
\[
 \mu_{S,B}([\eta,2\eta])\le
 C_\kappa\,g^2 e^{-\kappa B}(1+g/\eta)^3,
 \qquad 0<g\le g_\kappa,\quad B\ge B_\kappa,\quad0<\eta\le\eta_* .
\]
This pays all common thermal energies with the original period and exact frequency differences, uniformly in volume at fixed \(g\); no restriction on \(Bg\) or \(gV\). Unlike the [finite normal-form cooling](2026-12-15-wilson-source-selective-cooling.md), it has **no virtual-occupation floor at any fixed allowed \(g\)**. This uses the known existence of a product-phase lattice gap in this regime, not a proof of a continuum gap or a fixed-period absolute infrared estimate.

## 1. Exact dressing and a local no-floor representation

Work upstairs on the complete link-tensor Hilbert space. Write \(H_s=K-sW\) for \(0\le s\le g\), \(K=-\tfrac12\sum_e\Delta_e\), \(W=\tfrac12\sum_p\chi_1(U_p)\), and \(V=-W=\sum_x V_x\) with bounded finite stencil. Group the three outgoing link spaces at each site. The single site has constant vacuum and first excitation \(3/2\), and its Casimir is diagonal in the product of Peter–Weyl decompositions. To fit the common support convention in [Yarotsky, Theorem 1](https://arxiv.org/pdf/math-ph/0412040#page=3), write the same \(K\) as the sum of fixed-window Casimirs averaged by window size and rescale by a fixed constant so the window gap is at least one. The perturbations are bounded with relative form coefficient zero. The theorem allows infinite-dimensional sites and periodic boxes, giving a nondegenerate ground projection \(P_s\) with a uniform full-link-space gap lower \(\gamma>0\) for all small \(s\). Gauge transformations commute with \(H_s\); the unitary dressing below commutes with them individually, so \(P_s\) is physical.

Choose real even Schwartz \(w\) with Fourier transform smooth, supported strictly inside \((-\gamma,\gamma)\), and equal to one at zero. With the convention \(e^{it\omega}\), use \(L(t)=\mathrm{sgn}(t)\int_{|t|}^\infty w(u)\,du\), so \(L'=\delta_0-w\). The self-adjoint generator \(D_s=\int L(t)\tau_t^{H_s}(V)\,dt\) and \(U'_s=iD_sU_s\), \(U_0=I\), give \(U_sP_0U_s^*=P_s\) by the exact spectral-flow identity. Indeed the off-ground multiplier of \(L\) at \(|\omega|\ge\gamma\) is \(i/\omega\); multiplication by \(i\) gives the standard \(-1/\omega\) derivative. See [Nachtergaele–Sims–Young, Theorems 6.3 and 6.14](https://arxiv.org/pdf/1810.02428), and [Bachmann–Michalakis–Nachtergaele–Sims](https://arxiv.org/abs/1102.0842) for the general method. The vacuum relative-form step is in the spirit of block-diagonal gap stability, not a claim that spectral flow is new.

More specifically, integration by parts gives the exact identity
\[
 \frac{d}{ds}\left(U_s^* H_s U_s\right)
 =\sum_x U_s^* \left(\int w(t)\tau_t^{H_s}(V_x)\,dt\right) U_s .
\]
For domain bookkeeping: differentiate the matrix elements of \(\tau_t(V)\) between vectors of \(\operatorname{Dom}K=\operatorname{Dom}H_s\), then integrate \(L'\) in distributions. The resulting commutator \(i[H_s,D_s]=-V+\int w(t)\tau_t(V)dt\) is bounded in form at fixed box. Hence \(D_s\) preserves \(\operatorname{Dom}K\), with bounded graph-norm estimate via \([K,D_s]=[H_s,D_s]+s[W,D_s]\). Solving the unitary equation also on that graph domain justifies the derivative identity, or equivalently its integrated form. Use strong integrals for the unbounded onsite dynamics. All bounds used below are local, rather than bounds on the operator norm of the total \(D_s\).

Each displayed derivative summand, after subtracting its vacuum scalar, **individually kills the product vacuum \(\Omega\)**: the frequency filter has no matrix elements between the original ground and excited energies. Its dressed localization errors on radius-\(R\) boxes are \(C_N(1+R)^{-N}\) for every fixed \(N\), uniformly in \(s\) and the torus, by the onsite interaction picture and spectral-flow quasi-locality. Explicitly one can use the filter integral split at \(|t|\) proportional to \(R\), exponential finite-range bounds on the bounded-interaction clock, and the Schwartz tails; the generator has all fixed spatial moments. Its finite \(s\)-length flow preserves arbitrarily many fixed moments by the quasi-local-map theorem. These assertions apply to bounded \(V_x\), not to \(K_x\).

Let \(\mathcal E_R\) be compression against the product vacuum outside the radius-\(R\) site set: \(\mathcal E_R(A)=(I\otimes\langle\Omega_{\rm out}|)A(I\otimes|\Omega_{\rm out}\rangle)\), embedded with identity outside. It is contractive, exact on supported operators and gauge-covariant since the constant on each link is invariant under both endpoint actions. If \(A=A^*\) kills \(\Omega\), then \(\mathcal E_R(A)\) kills the vacuum of its radius-\(R\) set. Every telescoping difference \(\mathcal E_R(A)-\mathcal E_{R-1}(A)\) therefore lies between two copies of \(Q_R=1-|\Omega_R\rangle\langle\Omega_R|\); this is not true for an arbitrary thermal partial trace. Each difference retains a rapid norm envelope. After integrating over \(s\) and subtracting the exact ground energy \(E_g\), use \(Q_R\le 2K_R/3\) and sum the \(O((1+R)^3)\) translate overlap to get the two-sided form
\[
 (1-Cg)K\le G:=U_g^*(H_g-E_g)U_g\le(1+Cg)K .
\]
No uncontrolled scalar \(O(g^{12}V)\) remains. There is exact gauge and translation covariance. The unitary is a proof device only; no physical or thermal energies, original periods, or projectors have been deleted.

## 2. Exact Gauss pressure and shell estimate

Put \(Z(u)=\operatorname{Tr}_{\rm phys}e^{-B(G-uK)}\) for fixed small \(u>0\). The Gibbs variational inequality and \(Z(0)\ge1\) (exact ground) give \(Bu\langle K\rangle_B\le\log Z(u)\). Min–max and the [bare Gauss heat estimate](2026-12-14-wilson-first-shell-spacelike-stress-weight.md#4-exact-full-thermal-normalization-and-the-extensive-patch) bound the right side by \(CV\exp[-6(1-Cg-u)B]\). The rate 6 is the minimum nontrivial cycle cost in the bare physical Gauss trace, not the value we assign to a true interacting excitation. Thus for any prescribed \(\kappa_0<6\), at sufficiently small \(g\) and large \(B\),
\[
 \langle K\rangle_B/V \le C_{\kappa_0}B^{-1}e^{-\kappa_0 B}=:\varrho .
\]
The use of \(K\) here is in the *exactly dressed* state. It does not bound the bare electric density in the true ground of \(H_g\), which generally has virtual excitations.

At rest the exact signed source differs from \(2gW/\sqrt V\) by the diagonal energy term and a scalar; see [the uncut rest theorem](2026-12-15-wilson-uncut-submagnetic-rest-bound.md). Take another smooth even frequency filter supported strictly below \(\gamma\) and equal to one on \([-2\eta_*,2\eta_*]\). Applied to each \(2gW_x\), conjugated by \(U_g\), and centered in \(\Omega\), it gives a rapid quasi-local source \(F_x\) of norm \(O(g)\) with \(F_x\Omega=0\). This **leaves unchanged** every actual matrix element on the target positive shell. In particular it retains near-degenerate excited-to-excited and exterior-mediated lines. Only the auxiliary upper-bound probe uses the fixed filter; no continuum observable is substituted.

By the same local compression and telescope, \(F_x=\sum_R F_{x,R}\), with each summand in \(Q_{x,R}\), and \(\|F_{x,R}\|\le C_Ng(1+R)^{-N}\). Minkowski for the normalized Gibbs Hilbert–Schmidt norm and Cauchy–Schwarz with stationarity give
\[
  \|F_x \rho_B^{1/2}\|_2\le Cg\sqrt{\varrho},\qquad
  |\langle[F_x(t),F_y]\rangle_B|\le Cg^2\varrho .
\]
For the first inequality use \(\langle Q_{x,R}\rangle_B\le C(1+R)^3\varrho\); both factors in the second use the actual Gibbs trace. This estimates the unconditional signal including the exterior. It neither assumes independence of exterior means nor estimates an unweighted global probability of excitation.

Work back in the original frame for real-time propagation; the centered fixed-filtered \(2gW_x\) there is also rapidly localized. The original bounded face dynamics in the onsite interaction picture has velocity \(v g\) in electric units. For \(d(x,y)>vg|t|\), approximate each original source on radius \((d-vg|t|)/4\), use the finite-range exponential bound on the approximants and add their Schwartz tails. Polynomial support factors in the exponential bound may be absorbed as follows: when \(d-vg|t|\) is large use the exponential after the radius split; the support prefactor depends only polynomially on that radius, not on \(t\) or \(d\). Thus for any fixed \(N\) the commutator norm is at most \(C_N g^2(1+(d-vg|t|)_+)^{-N}\). This stays true after exact unitary transport. Taking its minimum with the Gibbs bound and summing over \(y\), use a tail offset \(R_0=\lceil \varrho^{-1/N}\rceil\). Within \(vg|t|+R_0\), ball counting costs \(O(\varrho(1+vg|t|+R_0)^3)\). Outside, the radial bound costs \(O((1+vg|t|)^2 R_0^{1-N}+R_0^{3-N})\). Both are bounded by \(C_N\varrho^{\,1-3/N}(1+g|t|)^3\) for \(N>3\), uniformly also when the ball covers the torus.

The [positive compact-time odd shell test](2026-12-15-wilson-finite-ball-magnetic-shell.md) now applies to \(\sum_x F_x/\sqrt V\). It majorizes a whole positive shell with bounded time-kernel \(L^1\) cost and horizon \(1/(2\eta)\). Choose \(\kappa<\kappa_0<6\) and \(N\) so that \(\kappa_0(1-3/N)>\kappa\); absorb the extra cooling and factors \(B^{-1}\). This proves the stated bound on the original signed rest shell. In the fixed-\(g\) strong-electric regulator, \(B\ge(8+\epsilon)\kappa^{-1}\log(1/\eta)\) is sufficient for summable dyadic commutator shells after a weight \(\eta^{-5}\); the analogous sufficient logarithmic coefficient for forward weights is \(9+\epsilon\) because of the detailed-balance divisor. These are sufficient joint-limit estimates, not estimates at fixed period.

## 3. Controls and scope

- The [actual thermal shortest-route rest line](2026-12-15-wilson-shortest-route-commutator.md) remains positive. Its \(e^{-36B}\)-weighted lower on the declared path does not contradict a bound with any exponent \(<6\). The exact soft filter leaves legitimate lines in a massive excited doublet, as confirmed by the rational rotation fixture; it does not produce a spectral gap by deleting those lines.
- A gapped extensive control can have huge total excited heat weight, and is not excluded: only local pressure divided by volume is used. Maxwell and logarithmically gapless controls do not satisfy the uniform gap hypothesis for the rotation. Hidden states outside a scalar channel, coherent curvature, perimeter attenuation and rare amplification remain open in the physical limit. No strong-electric gap is assumed at asymptotic freedom.
- [Exact controls](verify-wilson-dressed-vacuum-cooling-2026-12-15.mjs): 900 nested vacuum-compression identities, 225 telescoping controls, 70 exact rational rotations preserving an excited-to-excited line and checking the commutator, 576 cooling-exponent checks and 41 independent ball counts. These validate algebra and scope, not the general spectral-flow theorem.
- The first physical inverse-5/2 moment is not paid. The result depends essentially on the known fixed-regulator product-phase gap; it is a noncircular thermal comparison there, not a way to assume the sought continuum threshold. The next decisive issue is whether a source-selective replacement for the **gap-based local annihilation** can survive at physical normalization and non-small \(g\).
