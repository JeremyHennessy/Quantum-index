# Finite-period moving-source soft floor and its sharp cooling cost

December 15, 2026 UTC · Track A D1 · exact base 6e48b1de8d3b370dbe254fea376cd5571da74816 · comparator, not a Wilson theorem.

**Falsified mechanism.** A fixed positive physical momentum, exact removal of the zero-frequency block, the complete signed Maxwell insertion, and even a positive vacuum gap in a relativistic massive control do not imply a faster-than-linear original-period **forward** soft-shell upper bound. This is a continuum of strictly positive thermal transition frequencies, not an adjustable near-degenerate on-site level or a missing volume factor. We compute its coefficient and what period growth actually pays. The [earlier local gapped control](2026-12-12-local-gapped-vacuum-neutral-control.md) already refuted a generic gap inference; the new test has fixed homogeneous relativistic dispersion and uses two physical polarizations for the complete signed Maxwell mark. The thermal scattering cut is standard; see the thermal cutting context in [Brandt et al.](https://arxiv.org/abs/hep-th/0607196). The explicit source and shell accounting below is a project falsification control, not an originality claim.

## 1. Exact forward density below the vacuum creation threshold

Take a fixed nonzero spatial momentum \(k\), \(K=|k|\), and fixed period \(B>0\) before the soft limit. On periodic cubes use the Fourier source normalized by \(V^{-1/2}\); take the infinite-volume Riemann limit first, along allowed \(k\) tending to the given vector. For the massless field omit \(p=0\), which is irrelevant in the subcone used below. Wick-order the quadratic marks; their means at \(k\ne0\) are zero. Use the forward Lehmann weight, with Fourier delta convention in which the momentum density is \(d^3p/(2\pi)^3\), and no extra \(2\pi\) in the energy delta. These constants change if the source is rescaled, not the exponents.

For a massive scalar of mass \(m>0\) use \(O=\tfrac12:\phi^2:\). The improved-trace mass term differs by a fixed nonzero factor, up to the sign convention. Write \(E=\sqrt{|p|^2+m^2}\), \(E'=\sqrt{|p+k|^2+m^2}\), \(n_B(E)=(e^{BE}-1)^{-1}\). The one-particle scattering vertex is \(1/(2\sqrt{EE'})\) by the two choices of creation and annihilation in the Wick square. At \(p\ne p+k\), summing oscillator occupations gives \(n_B(E)(1+n_B(E'))\), with all other oscillators exactly traced out. No projection on common energy is made. Pair creation has threshold \(\sqrt{K^2+4m^2}\), and pair destruction has negative frequency. Thus at \(0<\omega<K\) the forward density is exactly
\[
 r_m(\omega,K;B)=\frac1{16\pi^2K}
  \int_{L_m(\omega,K)}^\infty n_B(E)(1+n_B(E+\omega))\,dE,\quad
 L_m=\frac{K\sqrt{1+4m^2/(K^2-\omega^2)}-\omega}{2}.
\]
Indeed choose \(p_x\) along \(k\), transverse radius \(r\); \(p_x=(2\omega E+\omega^2-K^2)/(2K)\) on the constraint. The inequality \(E^2-m^2-p_x^2\ge0\) on the physical positive branch gives precisely \(E\ge L_m\). Independently the change \((p_x,r)\mapsto(E,E')\) has Jacobian magnitude \(Kr/(EE')\) off the cylindrical axis. This leaves \(2\pi EE'/K\) in the measure and is integrated over \(E'=E+\omega\). Smoothness and exponential tails justify the shell Riemann limit (boundary levels have zero Lebesgue measure). The vacuum has gap \(m\) and this source's vacuum positive-frequency threshold is \(\sqrt{K^2+4m^2}\); neither is a gap for this thermal measure.

For transverse Maxwell use \(O=\tfrac12:(|\mathbf E|^2-|\mathbf B_{\rm mag}|^2):\). This is the signed action-density comparator, **not** the identically zero improved Maxwell stress trace. In transverse real polarization bases its scattering vertex is \(\sqrt{EE'}/2\) times
\[
 \epsilon'\cdot\epsilon-(\hat q\times\epsilon')\cdot(\hat p\times\epsilon),\qquad q=p+k.
\]
Use one polarization perpendicular to the \(p,q\) plane for each momentum and the other in that plane. The two diagonal bracket entries are \(1-\hat p\cdot\hat q\) and its negative, with off-diagonals zero. The polarization-summed modulus squared is \(EE'(1-\hat p\cdot\hat q)^2/2=(K^2-\omega^2)^2/(8EE')\). This retains the relative magnetic sign **before** squaring, as well as all allowed thermal states. The formula extends to the collinear set by continuity of its polarization sum. Hence
\[
 r_{\rm M}(\omega,K;B)=\frac{(K^2-\omega^2)^2}{32\pi^2K}
 \int_{(K-\omega)/2}^\infty n_B(E)(1+n_B(E+\omega))\,dE .
\]
No positivity assumption between magnetic and electric marks has been used. At \(K=0\) this moving scattering argument does not apply; the same-momentum Maxwell number-preserving vertex vanishes. Do not extrapolate any constant uniformly to \(K=0\).

## 2. Shell exponent and period budget; finite temperature is not the vacuum

Put \(E_*=\sqrt{m^2+K^2/4}\) for the massive case and \(K/2\) for Maxwell. At \(\omega\downarrow0\) the integral tends to \(n_B(E_*)/B>0\), since \(n_B'(E)=-B n_B(E)(1+n_B(E))\). Thus \((\epsilon,2\epsilon]\) has strictly positive weight asymptotic to \(r(0,K;B)\epsilon\). Multiplying by \(1-e^{-B\omega}\) converts to the positive-frequency commutator measure; its shell is instead asymptotic to \(\tfrac32 B r(0,K;B)\epsilon^2\). A stationary subtraction changes neither. The formulas have no adjustable small spacings, as the Hamiltonian and \(K\) are fixed.

This check gives more than a yes/no control. For \(B\ge B_0>0\) and \(0<\omega\le K/2\), write the integrand as \(e^{-BE}/[(1-e^{-BE})(1-e^{-B(E+\omega)})]\). Since \(L_m\ge K/4\), the integral is bounded above and below by fixed multiples of \(B^{-1}e^{-BL_m}\). In the same cone \(L_m=E_*-\omega/2+O_{K,m}(\omega^2)\). On dyadic shells \(\epsilon_j=2^{-j}\) with \(B_j=O(j)\) and \(B_j\ge B_0\), forward weight is therefore comparable to \(\epsilon_j B_j^{-1}e^{-B_j E_*}\), and commutator weight to \(\epsilon_j^2 e^{-B_j E_*}\). The constants are independent of \(j\); the estimates compare **each shell at its own period**, not shells of one fixed spectral measure.

For the test weight \(\omega^{-5}\) (the same exponent as \((\omega^2)^{-5/2}\), with no identification with the physical project measure), if \(B_j=c\log(1/\epsilon_j)+d\log\log(1/\epsilon_j)+O(1)\), \(c>0\), the resulting forward shell series converges iff \(cE_*>4\), or \(cE_*=4\) and \(dE_*>0\). For the commutator convention it converges iff \(cE_*>3\), or \(cE_*=3\) and \(dE_*>1\). This follows by the geometric test and the exact \(j^{-1-dE_*}\) or \(j^{-dE_*}\) at the respective critical slopes. In particular, taking \(B\to\infty\) at fixed \(\omega<K\) removes this term, but passing first to the inverse-weighted integral at fixed \(B\) gives infinity in both conventions. This is not a proposal to change the original Wilson period or to drop thermal transitions.

## 3. Consequence for the interacting route

Do not infer a sharper moving soft exponent from signed electric–magnetic structure, a vacuum gap, or deletion of the exactly static block. A valid Wilson argument must identify, at the actual calibrated source, what distinguishes its thermal excited-to-excited term from this floor (or explicitly bound its contribution in an authorized ordered limit). Neither a finite-step normalization rate nor a current or odd-moment bound by itself makes that distinction. A Wilson analogue of the displayed Boltzmann budget would also have to be **source-weighted and local**, not an assertion that the full extensive heat trace is small. This calculation gives no conclusion about Wilson at \(k=0\), the ambient exterior covariance, the actual project measure \(\sigma\), confinement, or the continuum mass gap. The targeted interacting estimate remains unpaid.

[Internal cross-check](verify-wilson-moving-thermal-soft-floor-2026-12-15.mjs) compares the invariant threshold with the direct momentum geometry, tests the full transverse polarization contraction and compares direct thermal quadrature with an independent finite-frequency primitive. It does not simulate Wilson or constitute external review.
