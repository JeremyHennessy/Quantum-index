# A positive-frequency ultraviolet cost for the literal Wilson trace packet

December 10 UTC · Track A C/D1 · original compact isotropic Wilson law.
The normalized **local** stress-trace packet cannot have a uniform unweighted thermal source norm, even after ALL exactly equal energies and an increasing band of small positive physical frequencies are removed. The proof combines a new two-cavity bound at fixed physical separation with a nonzero growing-lattice-delay contrast of the fixed selected scalar. The contrast identifies a mandatory high-frequency cost. It does not establish the low-frequency moment, a continuum contact formula, or a gap.

## 1. Keep the fixed selected polynomial and its actual multiplier

Use the [fixed SU(2) signed-scalar representative and verified nonzero separated anchor](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) and [scalar terminal restriction](2026-11-30-pinned-scalar-terminal-projective-test.md). On these native bare pages the exact scalar at an anchor is
\[
 \Theta_x=\alpha_{N,p}+a^{-4}b_{N,p}\Psi_x
         =\text{constant}+g\,X_x,\qquad
 X_x=\beta(\Psi_x-\Psi(1)),\qquad g=a^{-4}b_{N,p}/\beta .
\]
Here \(\Psi\) is the actual fixed section polynomial, not a bare plaquette replacement or a cutoff-fitted witness. Its first nonconstant local Taylor degree is two and its constant-curvature quadratic symbol is a nonzero multiple \(s_\Psi E\) of the sum of the six squared color curvatures. Keep the exact signed normalization, including the inverse terminal and threshold factors absorbed in \(b_{N,p}\). Constant subtraction and the arbitrary sign of \(g\) do not enter the connected difference.

Assume the same qualifying bare isotropic pages and ordered tails on which the above actual physical separated anchor is positive and bounded below. Use \(H=\lfloor\beta^\eta\rfloor\) at a fixed \(0<\eta<1/120\), side \(n\ge H^2\) and \(aH\to0\), as on logarithmic refinement. Only use the stated compatible periods and the finite fixed nonwrapping stencil. No alternate representative of the chosen \(\Psi\) is used at finite cutoff.

## 2. Two disjoint cavities bound the raw source at macroscopic separation

For one such box let \(\mathscr G_x\) be its actual exterior field and \(B_x\) the scaled harmonic mean on the good exterior, set to zero elsewhere as in the [proved common harmonic regression](2026-12-04-actual-native-common-harmonic-energy-regression.md). With \(\mathcal E_x=H^{-4}\|B_x\|^2\), the earlier [equipartition bracket](2026-12-02-actual-wilson-equipartition-and-harmonic-mean.md) gives \(\mathbb E\mathcal E_x\le C e_\beta\to0\), and its marked-moment argument gives bounded fixed moments. In particular \(\|\mathcal E_x\|_2\le C e_\beta^{1/4}\) by \(L^1,L^3\) interpolation. The central harmonic estimate gives \(\sup_{\rm core}|B_x|^2\le C\mathcal E_x\). Prior exact compact regression yields
\[
 \mathbb E[X_x\mid\mathscr G_x]=\kappa_x+Q_\Psi(B_x|_{\rm stencil})+R_x,\qquad
 \|R_x\|_2\le C\rho_\beta,\quad
 \rho_\beta=H^4\beta^{-1/5}+\beta^{-3/10}+\text{chart tails}.
\]
The deterministic covariance counterterm \(\kappa_x\) is harmless after centering. The genuinely random, possibly correlated value of the exterior-conditioned harmonic curvature is not deleted. Its quadratic size and the remainder give
\[
 \big\|\mathbb E[X_x\mid\mathscr G_x]-\mathbb E X_x\big\|_2
       \le C(e_\beta^{1/4}+\rho_\beta).                      \tag{1}
\]

Now take two boxes with the respective stencils central, and with **no plaquette touching their two sets of free interior links**. Condition on the single common complement. By the actual unmodified Wilson conditional density, the two interiors are conditionally independent because every local action factor belongs to at most one of them. The conditional marginal of each is the same as under its own outside condition: that conditional kernel only uses the links on its own boundary and adjacent action support, all included in the common complement. This is an application of the Markov property in the native lattice variables; no independence of the two boundaries, gauge-chosen charts, or harmonic means is assumed. Gauge choices may be made separately inside the conditional moment calculation because the insertion is gauge invariant. The full covariance now equals the covariance of the two actual conditional means. By (1),
\[
 |\operatorname{Cov}_{W}(X_x,X_y)|\le C\,\delta^{\rm far}_\beta,\qquad
 \delta^{\rm far}_\beta=e_\beta^{1/2}+\rho_\beta^2\longrightarrow0 .           \tag{2}
\]
Unlike a one-box Gaussian comparison, the placement is not restricted to have \(|x-y|\le H\); the two-cavity bound applies also across fixed nonzero physical separation on the original torus. It gives no better dependence on separation once the cavities are disjoint, and still includes the correlated exterior-means term through Cauchy–Schwarz.

For the existing actual positive separated anchor, both packet supports are separated on the physical page and have uniformly bounded total absolute quadrature mass. All opposite pairs are thus eligible for (2) at sufficiently fine mesh, with separation understood in the original torus metric. Signs of the packet weights are never used to infer an improvement. In the anchor's connected covariance (or the reflected zero-total-mass form, which is the same for constant contributions), insert the exact factors \(g^2\) at the two sources. Since the anchor is bounded below, (2) implies
\[
                     |g|^2\ge c/\delta^{\rm far}_\beta .                   \tag{3}
\]
This is an actual lower normalization requirement, beyond nonvanishing of the scalar terminal factor or the old bound from a single thermal second moment. No upper bound or asymptotic for \(g\) follows.

## 3. A growing microscopic delay has a nonzero original-law contrast

Use the [fixed-section polynomial moment bridge](2026-12-04-actual-wilson-native-section-polynomial-moment-bridge.md) in a **single** central cavity for near observations. On any fixed number of stencils at possibly varying central locations, it compares moments of \(X\) to those of its homogeneous quadratic curl expression \(Q_\Psi\) in the centered full-lattice three-color Gaussian curvature. Denote its error bound by
\[
 \epsilon_\beta=C(\rho_\beta+\sqrt{e_\beta}+H^{-4}+\text{tails})\to0 .
\]
The comparison is for actual compact exterior-weighted polynomial moments, not for a bounded-test TV estimate multiplied by the divergent physical envelope. It bounds the corresponding connected covariance error since the true means and Gaussian comparison means are uniformly bounded in \(X\) units.

The [proved free Wick tail](2026-12-04-maxwell-fixed-polynomial-wick-tail.md) applied just to \(Q_\Psi\) gives the Gaussian connected covariance at integer axial separation \(t\to\infty\),
\[
 C_G(t)=C_\Psi t^{-8}+O(t^{-9}),\qquad C_\Psi>0.
\]
For the quaternion coordinates in which the Gaussian action is half the sum of squared curls and \(E=\sum_{\mu<\nu,c} F_{\mu\nu,c}^2\), \(C_\Psi=36s_\Psi^2/\pi^4\). At the leading axial separation the six Maxwell cross-curvature coefficients are \(\pm 1/(\pi^2t^4)\); both Wick legs thereby pay their nonzero constant-curvature block. The unknown higher coefficients of the selected section are not used. This gives a lower bound on a separated comparison, unlike merely noting that its one-stencil Gaussian variance is nonzero. It is also not a substitution of Maxwell at **fixed physical** separation.

Choose \(\delta_\beta=\epsilon_\beta+\delta^{\rm far}_\beta\) (increase by an arbitrarily small positive term if needed), and choose an integer \(r_\beta\to\infty\) no larger than \(H/100\) or \(\delta_\beta^{-1/16}\). For example take four times the integer part of one fourth of the minimum. Then \(a r_\beta\to0\) and \(\delta_\beta r_\beta^8\to0\). Place the source and its translated reflected copies at axial separations \(r_\beta,2r_\beta\), all in the central interior. Its invariance under axis reflection makes these the same translate of the scalar at the reflected anchor; the full finite support, including time links, is kept. For all sufficiently fine cutoffs the copies are disjoint by more than any fixed lattice contact range. The **actual Wilson** connected contrast satisfies
\[
 D_X^{\rm near}
 =\operatorname{Cov}_{W}(X_0,X_{r_\beta e_0})
  -\operatorname{Cov}_{W}(X_0,X_{2r_\beta e_0})
 = C_\Psi(1-2^{-8})r_\beta^{-8}+o(r_\beta^{-8})>0 .          \tag{4}
\]
For a simple explicit slow-growth choice, the earlier bracket gives \(\delta_\beta=O(\beta^{-\eta/4}(\log\beta)^{1/4})\) when \(H=\lfloor\beta^\eta\rfloor\). One may take \(r_\beta=4\lfloor\beta^\chi/4\rfloor\) for any fixed \(0<\chi<\eta/32\) instead. No microscopic exponent is optimized.

This uses the free law only within the qualified growing microscopic window, where \(2\epsilon_\beta=o(r_\beta^{-8})\). A continuum contact counterterm is not analyzed, but a term supported on exact coincident/overlapping lattice placements cannot remove (4). In full native units its size is at least \(c|g|^2r_\beta^{-8}\), which diverges by (3).

## 4. The divergent contribution is above a growing *physical* Bohr cutoff

Take the true positive normalized Wilson site transfer \(A\), with \(N_t\) original time steps and \(Z=\operatorname{Tr}A^{N_t}\). Here \(N_t\) is a time-step count, not the earlier hierarchy index \(N\). Use the [physical transfer construction](https://bib-pubdb1.desy.de/record/396349) and the original-clock two-block representation; place the fixed local real reflection-even mark \(P\) in a fixed \(h\)-step packet with its actual blank clearances. Fix the clock convention that axial center separation in lattice time is \(h+p\), with \(p\) unmarked steps on one arc and \(M-p\) on the other, \(M=N_t-2h\). All delay choices above satisfy disjoint support eventually. If the opposite trace is centered, its constant subtraction is independent of \(p\), and no positive-frequency entry changes. The argument applies either in raw \(X\) units or in \(\Theta\) units with the same \(P\) scalar factor.

Let \(\lambda_i>\lambda_j>0\) be a true physical spectral pair, \(r=\lambda_j/\lambda_i=e^{-a\omega}\), \(\omega>0\); order pairs once. By self-adjoint reflection of the packet, its two orientations in the normalized trace contribute
\[
  Z^{-1}\lambda_i^{M}|P_{ij}|^2 s_r(p),\qquad
  s_r(p)=r^p+r^{M-p}.
\]
Every term with equal energies contributes exactly a \(p\)-independent plateau, including off-diagonal matrix entries within degenerate energy spaces. Thus it cancels in every contrasted pair below. For \(p_1<p_2\le M/2\), the difference \(s_r(p_1)-s_r(p_2)\) lies in \([0,1]\): the two orientations together decrease, and their decrease is at most \(r^{p_1}-r^{p_2}\). In particular any positive-frequency portion of the contrast is at most the corresponding strict-forward squared amplitude
\[
 \big\|\mathcal M_\mathcal I Z^{-1/2} A^{N_t/2-h}P\big\|_2^2
\]
for the identical physical band \(\mathcal I\). No removal of common energies, division by a physical gap, or identification of an electric label with \(\omega\) is made.

The divergent contrast can be located in a **bounded moving ultraviolet band**, not merely “some large frequencies”. On this same original page use two more near-microscopic contrasts with center separations \((r_\beta/2,3r_\beta/4)\) and \((4r_\beta,8r_\beta)\), denoted \(D_X^{\rm early}\) and \(D_X^{\rm late}\). These are integers, fit in the qualified central cavity, and their scaled moment errors are \(o(r_\beta^{-8})\) by the same choice of \(r_\beta\). Therefore
\[
 \frac{D_X^{\rm early}}{D_X^{\rm near}}\longrightarrow
 \frac{2^8-(4/3)^8}{1-2^{-8}}<300,\qquad
 \frac{D_X^{\rm late}}{D_X^{\rm near}}\longrightarrow4^{-8}.     \tag{5}
\]
All four sets of placements are separated much more than the fixed packet width. The original period has all of them below a quarter clock on the qualifying tails.

For an early increment starting at blank time \(v\), its exact pair weight is
\[
   s_r(v)-s_r(v+1)=(1-r)r^v(1-r^{M-2v-1}).
\]
Let a near increment start at \(p\) and a late one at \(w\). The ratio of a near increment to a late increment is at most \(r^{-q_2}M/(M-2q_2)\) where \(q_2=8r_\beta-h\) is the last blank time in the late window. Indeed the first exponential loses at most \(r^{-q_2}\), and \((1-r^x)/x\) decreases with positive \(x\) by concavity. This latter argument is uniform down to arbitrarily nearly equal energies. Sum the near and average the late increments, then sum physical pairs with \(0<\omega\le(8 a r_\beta)^{-1}\). The late duration is \(4r_\beta\), the near duration \(r_\beta\), and \(r^{-q_2}\le \exp(1)\) in this band. Hence the total near contrast below this moving cut is bounded by \((\exp(1)/2)D_X^{\rm late}\), using \(M/(M-2q_2)\le2\).

Conversely a near increment starts at least \(r_\beta/4\) after any early increment. For \(p>v\), the ratio to the early increment is at most \(r^{p-v}\): the last parenthesis is smaller at the later starting point. Thus the part of the near contrast at \(\omega>64/(a r_\beta)\) is at most \(4\exp(-16)D_X^{\rm early}\), again summing near and averaging early increments. Both bounds apply to the same original physical transfer, not separately refitted spectral measures. Together with (5) they leave more than half of the positive near contrast in the moving band
\[
       \mathcal I_\beta=\left((8a r_\beta)^{-1},\,64/(a r_\beta)\right].
\]
One can also compare to a **fixed physical** late window: if its blank endpoints \(q_j\) satisfy \(a q_j\to u_j>0\), \(u_1<u_2\), and \(q_2\le M/4\), the same increment inequality and the independent two-cavity bound give \(D^{\rm near}_{X,(0,\Omega]}\le C(a r_\beta)e^{a q_2\Omega}\delta_\beta^{\rm far}\). This is consistent with the absence of an infrared explanation; it is not an upper bound on the unweighted low-frequency source.

Return now to the **actual \(\Theta\)** packet. Equations (3)–(5) and the original forward comparison give the lower bound
\[
 \boxed{\quad
 \big\|\mathcal M_{\mathcal I_\beta} Z^{-1/2}A^{N_t/2-h}P_\Theta\big\|_2^2
   \ \ge\ \frac{c}{\delta_\beta^{\rm far} r_\beta^8}
   \ \longrightarrow\ \infty .
 \quad}                                                     \tag{6}
\]
The normalization is anchored at macroscopic separation, the mark is the fixed selected scalar, and the band in (6) consists of true *physical transition energies of order \(1/(a r_\beta)\)*. Its lower end tends to infinity. The conclusion is not explained by a vacuum atom, a time-overlap contact, infrared growth, or by the other orientation of a finite periodic clock.

## 5. What this changes

The [dressed electric and charged seam estimate](2026-12-10-wilson-dressed-electric-seam.md) prices fixed \(\beta\)-normalized words and correctly keeps their actual color charges. A cutoff-independent bound on the **full unguarded forward norm of the corresponding physically normalized local trace packet**, even after removing everything outside the declared moving ultraviolet window, is now excluded. A direct termwise conversion to a uniform absolute price fails for a physical ultraviolet reason, not merely because an unspecified coefficient could be large. Constant subtraction or an energy-diagonal subtraction cannot repair it. A positive-time or frequency-selective **physically smeared** full-source estimate may still work; this result does not apply to those guarded norms or upper-bound the physically smeared anchor. It supplies a finite-period band comparison and a concrete requirement: preserve the separated source and suppress the real high-\(\omega\) weight before imposing any uniform absolute norm. The low-frequency Ward deficit and the typical correlated exterior term in full physical units remain unpaid.

The Maxwell, logarithmic soft-spectrum, hidden-state, coherent-field, perimeter, and rare-relative controls remain in force. Maxwell predicts the same leading ultraviolet coefficient; it cannot establish mass generation. This proof makes no extrapolation of the Gaussian comparison to fixed physical distances: only the exact two-cavity outside expectation and original transfer identities enter there. It is a falsification of one previously plausible normalization mechanism, not a proof or disproof of the continuum mass gap. The [fixture](verify-native-uv-forward-cost.py) independently integrates the free axial curl kernel and checks the spectral plateau, two-delay band comparison, and disjoint conditional algebra. Its numerical free examples are not simulations of the underlying compact Wilson law; a separate proof referee remains pending. No change to the frozen manuscript, production, or authorization.
