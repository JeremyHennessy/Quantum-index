# A conserved-energy obstruction in the actual moving Wilson thermal source

December 14, 2026 UTC · Track A C/D1 · base 3c96421c0c87cc64e1c2716325e1d843783238e8. This concerns the ordered time limit of the actual compact SU(2) Wilson model at fixed spatial spacing and finite original period. It is a result about the literal signed cell, not yet the calibrated continuum stress-trace observable.

**Result.** On all sufficiently large even cubic tori, at a fixed sufficiently cold electric period and a strictly positive volume-independent range of weak magnetic couplings, the actual signed source at nonzero momentum \(k\) has a volume-independent amount of spectral weight in a band \(|E_m-E_n|\le D_\beta g\,d(k)\), where \(d(k)^2=\sum_\nu|1-e^{ik_\nu}|^2\). This is the combined elastic and inelastic weight, not a positive-frequency lower by itself. In contrast, the strictly positive band at exactly \(k=0\) has at most an \(O_\beta(g^2)\) total weight. A proof of uniformly small weight at small moving momentum cannot pay both the exact elastic block and the complete strict-positive band in this regime. The key new dependency paid here is a **uniformly positive heat variance in the interacting Gauss law**, established at a fixed magnetic coupling by an electric lower and uniform interacting continuity. There is no guess of a transport pole, diffusion rate, nonresonance, or vacuum gap.

## 1. Native source, two endpoints and order of limits

Set \(c_j=j(j+2)\), \(K=\sum_e C_e\), \(C_e=-\Delta_e\), \(W=\sum_p(1-\chi_1(U_p)/2)\), \(A=K+\lambda W\), where the physical Hamiltonian is \(H=\Delta A\), \(\lambda=g/\Delta\) and \(\beta=B\Delta\). Take first the [ordered time-continuum limit](2026-12-12-wilson-electric-guard-light-front.md) at a fixed nonaliasing even spatial torus of side \(L\ge8\). All traces are on the full Gauss sector with the *same* original density \(\rho_\lambda=e^{-\beta A}/\operatorname{Tr}_{\rm G}e^{-\beta A}\). Let \(N=L^3\). For \(f_k(x)=N^{-1/2}e^{ik\cdot x}\), use its two-endpoint and four-corner coefficients \(a_e,b_p\) and define
\[
 Q_k=\sum_e a_e C_e+\lambda\sum_p b_p W_p,\quad
 S_k=\sum_e a_e C_e-\lambda\sum_p b_p W_p,\quad
 V_k=-2\sum_p b_p W_p,\qquad S_k=Q_k+\lambda V_k .
\]
These are the actual symmetric energy density and the full literal signed cell in units of \(\Delta\). Center them in the original Gibbs state; a mean is automatically zero for \(k\ne0\). No source is replaced in the assertion.

Write \(\|F\|_\rho^2=\operatorname{Tr}\rho_\lambda F^*F\) and \(\mu_{F,k}(I)=\sum_{m,n:\,\omega_{mn}\in I}\rho_n |(F_k)_{mn}|^2\), with \(\omega_{mn}=A_m-A_n\). The spectral projection \(P_I\) of the self-adjoint Liouvillian \([A,\cdot]\) acts entrywise in this Hilbert space. In the balanced convention \(\rho_n\) is replaced by \((\rho_m\rho_n)^{1/2}=\rho_n e^{-\beta\omega/2}\). The equal-energy block is the entire equal-Bohr spectral projection, not a choice of basis diagonals. Multiplication by \(\Delta\) in the observable costs \(\Delta^2\) in the measure, and physical frequency is \(\Delta\omega\).

## 2. A quantitative free-electric heat variance without changing Gauss law

Choose a fixed \(\beta\) such that \(u(\beta)=\sum_{j\ge1}(j+1)^2e^{-\beta c_j}\le1/400\) (all \(\beta\ge3\) suffice by the two elementary exponential bounds in the fixture). This is stronger than, and compatible with, the resummed interacting spatial criterion. In the free trace the actual link irrep label law is proportional to
\[
    \prod_e e^{-\beta c_{j_e}}\prod_x
      \dim\operatorname{Inv}\!\left(\bigotimes_{e\ni x}V_{j_e}\right).
\]
This is Peter–Weyl followed by independent vertex intertwiner selection, not independent links. All irreps are self-dual. The components \(\gamma\) of the nonzero link set, connected by shared vertices, form a positive vertex-disjoint polymer gas. Summing labels over each fixed edge set, the activity satisfies \(a(\gamma)\le u^{|\gamma|}\) by bounding each intertwiner dimension by the corresponding tensor product dimension. The event that \(\gamma\) is a component has probability \(\le a(\gamma)\), since the compatible-background partition is at most the full positive partition. Each connected \(m\)-edge set containing a fixed vertex has a closed walk of length \(2m\) starting there and using every edge (double each edge; take the first Euler circuit in a fixed ordering). The edge set is recovered from the walk, so there are at most \(6^{2m}\) such sets. Thus the probability any of the four vertices of a selected plaquette touches a nonzero link is at most \(4\sum_{m\ge1}(36u)^m<1/2\). In particular the weaker event that all **exterior** labels incident to its four vertices are zero has probability \(>1/2\).

Tile each \(xy\)-plane by vertex-disjoint \(xy\) squares based at even \(x,y\), for \(N/4\) plaquettes across all \(z\). Condition on the exterior labels outside their \(N\) total edges. The exact physical label law of their internal edges is now a product over these cells, because no vertex touches two interiors. This statement does not require the conditioned exterior to be independent. If the four vertices of a cell meet only zero exterior labels, its four internal labels equal one common \(j\), since each bivalent singlet multiplicity is one exactly when its two labels agree. The probability of \(j\) is then \(e^{-4\beta c_j}/Z_\square\), \(Z_\square=\sum_{j\ge0}e^{-4\beta c_j}\); there is no spurious factor \((j+1)^2\). The cell energy is \(4c_j\), so the two \(j=0,1\) outcomes alone give conditional variance \(\ge144 e^{-12\beta}/Z_\square^2\). Variances add under the stated conditioning. Total variance (including, not replacing, covariance through the exterior) gives the genuine extensive bound
\[
 N^{-1}\operatorname{Var}_{0}K\ \ge\ v_\beta :=
          18 e^{-12\beta}/Z_\square^2>0 .
\]
This proof retains extensive thermal excitation; it would fail to prove this lower if one inserted a vacuum restriction or a volume-dependent bound on the full heat trace.

## 3. Uniform interacting continuity, including the unbounded source

Work over \(0\le\lambda\le\lambda_1(\beta)\), with \(\beta\lambda_1\le z_0\) of the [actual resummed Gibbs covariance theorem](2026-12-14-wilson-electric-background-dobrushin.md). That theorem gives spatially exponential connected bounds for bounded fixed-support marks, on the original thermal circle, and in particular for the two independent imaginary-time placements used in a Duhamel derivative. Its proof separates the direct fixed-gauge linked term from the covariance of the two gauge-dependent means; both are needed here. The [physical local electric tail](2026-12-12-wilson-electric-guard-light-front.md#2-pay-the-gibbs-local-moment-without-changing-the-period), with \(B\) fixed and \(g\) bounded, supplies uniform polynomial moments and factorial-type label tails. Its explicit exponential-rotation cost stays bounded over this whole weak-magnetic interval.

In real space let \(Q_x\) assign half of each link's kinetic term and a quarter of each face's magnetic term at each incident vertex; define \(V_x\) by the same face stencil as above. Approximate each unbounded \(C_e\) by \(C_e1_{\{j_e\le J\}}\). For the capped \(Q_x\) the norm is \(O(1+J^2)\) on the same fixed support. The original thermal \(L^2\) cap error is \(O_a(e^{-aJ})\) for each fixed \(a>0\). Cauchy–Schwarz in the *same* thermal norm controls the errors of both factors in each connected covariance. Choosing \(J=\max(1,\lfloor d(x,y)\rfloor)\) therefore gives a common summable exponential covariance envelope for \(Q_x,Q_y\) and for any nearby \(\lambda\) in the fixed interval, with a finite first spatial moment. For bounded \(V_x\) there is directly an exponential envelope and thus \(\|V_k\|_\rho\le C_M\) at every normalized momentum, including the centered zero mode.

For clarity, uniform continuity at zero coupling does not follow from finite-volume eigenvector analyticity with a bound on \(\|\sum W_p\|\). First discard distances \(>R\) in the two-point covariance sum using the common envelope. For the bounded set of remaining separations, take one fixed sufficiently high cap \(J\) using the uniform thermal tail. For each capped one- or two-mark expectation \(\omega_\lambda(F)\), differentiation with respect to \(\lambda\) gives the explicitly differentiated coefficients plus the connected imaginary-time integral of \(F\) against \(-\beta\sum_p W_p\). Here \(F\) is a bounded product supported on the two fixed neighborhoods with mutual separation \(\le R\). Its finite support and norm are independent of volume; summing the actual imaginary-time connected bound over \(p\) is finite uniformly in volume and \(\lambda\). The same argument pays subtraction of the two means. This gives a uniform \(O_{\beta,R,J}(\lambda)\) bound before removing \(J,R\). Choosing \(R\), then \(J\), then \(\lambda\) proves
\[
 \sup_L\left|\sum_y\operatorname{Cov}_{\rho_\lambda}(Q_0^{\rm site},Q_y^{\rm site})
             -N^{-1}\operatorname{Var}_{0}K\right|\longrightarrow0 .
\]
The summable first spatial moment and \(|e^{ik\cdot y}-1|\le |k|\,|y|\) with a shortest torus representative transfer this to \(k\) close to zero uniformly; the exact reciprocal lattice makes the representative immaterial. In particular for some \(\lambda_\beta>0,k_\beta>0\),
\[
       \|Q_k\|_\rho^2\ge v_\beta/2,\qquad
       0<\lambda\le\lambda_\beta,\quad |k|\le k_\beta .
\]
Here \(Q_k\) in the norm is the centered Fourier field. No singular behavior at \(\lambda=0\) and no gauge-angle-only approximation was used. This variance is an ambient observable even in the presence of correlated exterior means.

## 4. Exact continuity equation forces budget migration

The [opposite-edge current identity and actual pointwise Gibbs Gram bound](2026-12-14-wilson-quadratic-current-interference.md#2-pay-the-actual-differential-current-in-the-ambient-law) apply with \(A=K+\lambda W\) and give
\[
       \|[A,Q_k]\|_\rho\le C_J \lambda\,d(k).
\]
To see that the constant may be taken uniform here, each current has a factor \(\lambda\); after division by it the first-order coefficients are fixed compact plaquette functions. The local norm and label tail argument and the capped spatial Dobrushin estimate then have exactly the uniform parameters of §3. This is the genuine time generator, with the correct phases and no substitution of an auxiliary electric rate; equivalently, verify on smooth actual eigenvectors, and take the \(\rho\)-square sum controlled by the current Gram bound. The scalar centering commutes.

For any \(r>0\), using the entire spectral complement,
\[
 \|(1-P_{[-r,r]}) S_k\|_\rho
    \le C_M\lambda + C_J\lambda\,d(k)/r ,
 \qquad
 \|P_{[-r,r]} S_k\|_\rho
    \ge\|Q_k\|_\rho-C_M\lambda-C_J\lambda\,d(k)/r .
\]
This uses the spectral theorem on \(Q_k\) and then \(S_k-Q_k=\lambda V_k\); it keeps all mixed signed amplitudes of the *actual* source. Make \(\lambda_\beta\) small enough to pay \(C_M\lambda_\beta\le \sqrt{v_\beta/2}/4\) and fix \(D_\beta\) large enough to pay \(C_J/D_\beta\le\sqrt{v_\beta/2}/4\). Then for every eligible nonzero \(k\), with \(r=D_\beta\lambda d(k)>0\),
\[
 \mu_{S,k}([-r,r])\ge v_\beta/8 .
\]
The dimensionful frequency radius is \(D_\beta g d(k)\) and squared weight bound for the dimensionful cell is \(\Delta^2 v_\beta/8\). Reflection sends \(S_k\) to \(S_{-k}=S_k^*\), so exact KMS pairs the two signs with factor \(e^{-\beta\omega}\). Consequently
\[
 \mu_{S,k}(\{0\})+2\mu_{S,k}((0,r])\ \ge v_\beta/8 ,
\]
and in the balanced midpoint convention the same left side with midpoint weights is at least \(e^{-\beta r/2}v_\beta/8\). Positive frequency cannot be deduced until the full exact elastic block is independently bounded. At \(k=0\), \(Q_0=N^{-1/2}(A-\omega_\lambda(A)I)\) is exactly conserved, so \(\mu_{S,0}((0,\infty))\le C_M^2\lambda^2\); this comparison does not authorize subtracting \(Q_k\) at moving \(k\), where it generally carries actual transitions. On the sequence \(k=(2\pi/L,0,0)\) the thermal radius goes to zero at fixed original \(\beta,\Delta,g>0\) while the combined weight does not. A simultaneous uniform \(o(1)\) upper for elastic weight and for strictly positive moving soft weight is therefore impossible there. This is not a lower on a selected timelike shell.

**A usable calibration test rather than another spectral representation.** For any proposed source \(T_k\) in the same thermal Hilbert space (no assumption that it equals the literal \(S_k\)), Cauchy–Schwarz on the same two spectral regions gives
\[
 |(Q_k,T_k)_\rho|
 \le \|Q_k\|_\rho\|P_{[-r,r]}T_k\|_\rho
       + C_J\lambda\,d(k)r^{-1}\|T_k\|_\rho .
\]
Thus if the two full-temperature norms stay uniformly bounded, and both the elastic and positive low band of a reflection-compatible \(T_k\) vanish for windows \(r(k)\downarrow0\) with \(d(k)/r(k)\to0\), its energy overlap must vanish. If the connected \(Q,T\) spatial first moment is summable, this overlaps continuously with the rest expression. For a fixed operator \(T_x\) (hold all explicit \(\beta\)-dependence of the insertion fixed when differentiating the state), the rest overlap is exactly
\[
 (Q_0,T_0)_\rho
    = N^{-1}\operatorname{Cov}_{\rho_\lambda}(A,\textstyle\sum_x T_x)
    = -N^{-1}\partial_\beta\omega_\lambda(\textstyle\sum_x T_x).
\]
This is a check on an actually calibrated source when the norms, price and parameter order can be paid. It does not authorize dropping the energy part of a moving observable, identify a renormalized trace, or prove sufficiency even if the overlap is zero. A multiplier that diverges with the cutoff must also pay the entire displayed remainder; nothing is uniform in an unverified physical normalization.

## 5. Adversarial controls and known precedence

On an even ring take the exactly gapped free hopping Hamiltonian with one-particle energies \(\epsilon_p=m-2t\cos p\), \(m>2|t|\). Its empty Fock vacuum is unique, gap at least \(m-2|t|>0\). The energy density from symmetric link splitting has Fourier cell \(L^{-1/2}\sum_p(\epsilon_p+\epsilon_{p+k})a^*_{p+k}a_p/2\). At \(k=2\pi/L\), all its original thermal Bohr support is \(|\omega|\le2|t|d(k)\) with pair weights
\[
 L^{-1}\left(\frac{\epsilon_p+\epsilon_{p+k}}2\right)^2
       n_F(\epsilon_p)\left(1-n_F(\epsilon_{p+k})\right).
\]
For \(t>0\) and even \(L\) there are no equal-energy pairs in this mark, since \(\sin(p+k/2)\ne0\). Half the transitions are strictly positive. Their total is bounded below by \((m-2t)^2 n_F(m+2t)(1-n_F(m-2t))/2>0\) at fixed inverse temperature. At \(t=0\) it is entirely elastic. This realizes both alternatives in genuinely gapped extensive systems and checks the vacuum/finite-temperature distinction directly, with no large heat trace assumption. Neither comparator closes the separate scalar Wilson gap. Maxwell has its own conservation channel; the identity must not be conflated with the vanishing conformal trace of the continuum free Maxwell field. A log-soft strict-positive spectrum does not provide the missing elastic control. No assumption of independent exterior fields, near-flat coherence, Gaussian signs or small absolute source-normalization error enters this derivation. None of the hidden-state, coherent-curvature, magnetic-sign, rare amplification or perimeter controls is removed.

The general physics of a thermal conserved-energy contribution is known. [Meyer, JHEP 04 (2010) 099, §3 and §3.1](https://arxiv.org/pdf/1002.3343#page=9) separates the continuum bulk energy delta term and discusses the small-momentum hydrodynamic contribution. We neither assume his hydrodynamic form nor claim priority; the present project-specific estimate derives an original-period all-hot-state bound from the actual compact electric Gauss heat lower, magnetic continuity, and exact lattice current. The project's earlier [nonzero-momentum plateau witness](2026-12-10-wilson-nonzero-momentum-plateau.md) used a fixed anisotropic transfer and a specific exact degenerate cluster. Here the uniform lower is for a shrinking moving window in a different, explicitly stated ordered regime and allows either share. The prior [collective f-sum](2026-12-12-wilson-collective-magnetic-fsum.md) gives nonstatic weight in a different, fixed cell-frequency band and cannot choose this branch of the dichotomy.

**Verification and precise limit.** The independent [finite fixture](verify-wilson-moving-thermal-energy-2026-12-14.mjs) rederived the elementary \(\beta\ge3\) price, all 2401 Gauss loop label cases via Clebsch–Gordan recursion, 7552 disjoint-cell vertices, 162 direct many-body thermal trace versus one-particle-pair comparisons, 1188 KMS pairings, and 144 band/taper stress tests. The analytic argument is not a finite-graph spectral extrapolation, independent referee release, or claim of scientific priority. The large-electric-\(\beta\), small-magnetic-\(\beta\lambda\) guard is essential; \(v_\beta\) itself becomes small at large \(\beta\). No lower or upper is reported on the logarithmic physical ray, on the prescribed continuum \(\sigma\), or after a vacuum limit. The inverse-5/2 moment, null exclusion in the prescribed limit, and dense common threshold remain open.

**Next decisive test.** Do not continue searching for a single ambient upper on the combined thermal signal in every moving direction. Separate the energy channel in the actual time/period limit using a Wilson-specific bound on the *physical* overlap, or resolve the inelastic branch with a verified bound on the full equal-energy moving projection. Neither operation may silently change the physically normalized scalar source. Any successful comparison must account for the nonzero, explicitly lower-bounded moving energy channel exposed here.
