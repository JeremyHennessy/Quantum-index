# A source-weighted spatial bound for the actual four-Matsubara Wilson magnetic response

December 9 UTC · Track A C/D1 · temporal Hamiltonian limit at fixed spatial regulator. The complete mixed nonzero-frequency response of two bounded local magnetic marks on the original Wilson period has a spatial upper bound, with no conditioning of the ambient law, no energy cutoff and no small global heat trace. On a partition into link blocks it pays **only interactions crossing blocks**, however strong the exact intra-block dynamics is. The same estimate applies at a fixed positive packet clock for true padded magnetic midpoint marks. The bound loses its spatial exponent at the original period's inverse clock. This is an interacting magnetic result, not a bound for the time-spanning selected scalar or its continuum inverse moment.

## 1. Physical Hilbert space and the original thermal response

On a finite periodic spatial cubic nonaliasing lattice use the tensor space of probability Haar \(L^2(SU(2))\) on the links, and the usual site-gauge invariant subspace \(\mathcal H_{\rm ph}\). Fix any finite real plaquette couplings \(g_p\), with all of them left in the model. Use time spacing \(\varepsilon\), normalized temporal Wilson convolution \(K_\varepsilon\) at parameter \(1/\varepsilon\) on each link, and spatial action coefficient \(\varepsilon g_p\). With \(V=\sum_p g_p\,\Re\operatorname{tr}(U_p)/2\), the original unnormalized physical transfer is
\[
 T_\varepsilon=e^{\varepsilon V/2}K_\varepsilon e^{\varepsilon V/2},
 \qquad
 H=\tfrac12\sum_e(-\Delta_e)-V.
\]
These use the [standard Kogut–Susskind normalization](https://doi.org/10.1103/PhysRevD.11.395) and the [existing norm-resolvent argument](2026-11-27-wilson-bridge-hamiltonian-limit.md#norm-resolvent-passage-with-spatial-volume-fixed-for-the-passage). That argument's convergence proof uses bounded \(V\) at each fixed volume, not its separate small-coupling gap premise. The physical subspace is reducing for each factor. A scalar rescaling of the transfer cancels from every normalized period statement below.

Keep any \(L>0\) and \(q=2\pi/L\), and \(\rho=e^{-LH}|_{\mathcal H_{\rm ph}}/\operatorname{Tr}_{\rm ph} e^{-LH}\). Let \(F,G\) be bounded self-adjoint gauge-invariant spatial multipliers with declared supports and actual signed coefficients; general bounded local gauge-invariant operators work for the Hamiltonian statement. In particular all linear magnetic-source prefactors can be left unchanged. Let \(S(jq)\) be the cosine Fourier coefficient, integrated over \(0\le s\le L\), of the symmetric connected Euclidean pair (half the sum with \(F,G\) exchanged). No \(1/L\) is included. Put
\[
 I_4(F,G)=-\sum_{j=1}^4 {S(jq)\over \prod_{k\ne j}((jq)^2-(kq)^2)} .
\]
This is the thermal-mesh limit of the four-mode divided difference for instantaneous site marks on the original period, not a zero-frequency response and not a new assertion about the pinned width-one native packet.

In a physical energy basis with \(p_i=e^{-LE_i}/Z\), \(w=E_j-E_i>0\), integration and partial fractions give exactly
\[
 I_4(F,G)=2\sum_{E_i<E_j}(p_i-p_j)\Re(F_{ij}G_{ji})\,{w\over\prod_{l=1}^4(w^2+(lq)^2)}.
\]
For \(F=G\) it is positive. All equal-energy terms, including degeneracies, drop out; all distinct-energy pairs and all common energies remain. The spectral theorem suffices for the trace identities: \(\sum_{ij}p_i|F_{ij}G_{ji}|\le\|F\|\|G\|\); in each ordered Euclidean term its Boltzmann factor is bounded by the weight of the lower energy. This permits the integrals against the bounded finite-period kernels. Terms with constants vanish, so the centering changes none of these modes.

## 2. The exact real-time kernel is positive

With \(\tau_t(X)=e^{itH}Xe^{-itH}\), set
\[
 C(t)=\tfrac i2\operatorname{Tr}_{\rm ph}\rho\big([\tau_t(F),G]+[\tau_t(G),F]\big).
\]
Pairing the two orderings yields \(C(t)=2\sum_{E_i<E_j}(p_i-p_j)\Re(F_{ij}G_{ji})\sin(wt)\). Thus \(S(jq)=\int_0^\infty e^{-jqt}C(t)\,dt\). Detailed balance is the factor \(p_i-p_j\), not deletion of excited-state pairs. Combining before taking absolute values gives
\[
 I_4(F,G)=\int_0^\infty k_q(t)C(t)\,dt,\quad
 k_q(t)={y(1-y)(7-7y+2y^2)\over2520q^6},\quad y=e^{-qt}.
\]
Indeed the four partial-fraction coefficients in units \(q^{-6}/2520\) are \(7,-14,9,-2\). Consequently \(0\le k_q(t)\le e^{-qt}/(360q^6)\). This is a direct bound on the complete mixed response at the declared original \(L\), not four unrelated absolute error estimates. For the genuine signed paired trace there is also
\[
 |C(t)|\le 2\sigma_F\sigma_G,\qquad
 \sigma_F^2=\operatorname{Tr}_{\rm ph}\rho\,|F-\operatorname{Tr}_{\rm ph}\rho F|^2
\]
(and similarly for \(G\)), by Cauchy–Schwarz and stationarity. In particular use the physical centered source sizes, not an assumed trace purity or an independent exterior replica.

## 3. Pay only magnetic faces crossing a declared block partition

Partition the link tensor factors into any disjoint blocks; group each block's electric energies and all plaquettes lying completely in it into its exact self-adjoint on-block Hamiltonian. Each remaining plaquette is an interaction of norm \(|g_p|\), touching a set \(S_p\) of at most four blocks. For blocks \(B,D\) define
\[
 W_{BD}=2\sum_{p:\,|S_p|\ge2,\ B,D\in S_p}|g_p|,
 \qquad \gamma=\sup_B\sum_D W_{BD}.
\]
Diagonal entries count crossing terms containing \(B\); no completely internal face is counted. Write \(X,Y\) for disjoint block supports for the marks, and \(d=d(X,Y)\) for the edge distance on the graph of nonzero off-diagonal entries. For disconnected supports take \(d=\infty\). The following interaction-picture path estimate holds on the **full** link tensor space and therefore for the gauge-invariant commutator on the physical subspace:
\[
 \|[\tau_t(F),G]\|\le 2\|F\|\|G\| \sum_{B\in X,D\in Y}(e^{|t|W})_{BD}.
\]
The same bound holds with \(F,G\) exchanged since \(W\) is symmetric. In the interaction picture of the exact on-block Hamiltonians the crossing interactions are bounded, strongly continuous in the strong operator topology, unitarily conjugate terms with unchanged supports and bounds. The [unbounded-on-site Lieb–Robinson proof, Theorem 3.1 and its iteration of (71)](https://arxiv.org/pdf/1410.8174#page=10) applies to this partition. More specifically the \(n\)-fold coefficient counts ordered \(n\) crossing interaction supports starting at \(X\), consecutively intersecting, and ending at \(Y\), with weight \(\prod_p(2|g_p|)\) and time factor \(|t|^n/n!\). For each such chain pick a starting block, one block in each successive intersection and a final block. Summing all choices overcounts the path series by the displayed nonnegative matrix exponential. Conjugating the initial observable by its free on-block evolution does not change its norm or support. Gauge projection is taken after this tensor estimate; it need not factor across the blocks. If there is no crossing chain, there is no nonzero-mode mixed response even if the chosen physical thermal state has static correlations.

For every \(\mu>0\) the matrix sum is bounded by
\[
 |X|\exp(-\mu d+\gamma e^\mu t),\qquad t\ge0
\]
since each nonzero term is a walk of at least \(d\) steps and the max row sum of \(W^n\) is at most \(\gamma^n\). Symmetry also gives the bound with \(|Y|\). Put \(M=\|F\|\|G\|\), \(A_0=\sigma_F\sigma_G\), \(K=\min(|X|,|Y|)\), and \(\theta=\min(1,q/(2\gamma e^\mu))\) (the disconnected or \(\gamma=0\) case is zero for disjoint supports). Interpolating the two **simultaneous** bounds on \(|C(t)|\) using \(\min(u,v)\le u^{1-\theta}v^\theta\), and integrating the positive \(k_q\), proves
\[
 |I_4(F,G)|\le {A_0^{1-\theta}(KM)^\theta\over90q^7}\exp(-\mu\theta d).       \tag{1}
\]
If \(A_0=0\), the result is zero by the direct variance estimate (use that rather than \(0^0\)). The thermal sizes and operator norms may be those of individually centered marks, since constants do not affect the commutator or nonzero modes. No assumption about typically small link fields, field alignment, rare events or exterior independence is made. In each fixed choice of \(\varepsilon\to0\) spatial graph the constants depend on the actual local budgets, distances and period, not on a trace ratio or on the strength of a whole interior block. In particular adding decoupled ordinary spectators cannot enter (1) through a global purity cost.

If \(q>\gamma\), there is a more spatially resolved path bound:
\[
 |I_4(F,G)|\le {M\over180q^6}\sum_{B\in X,D\in Y}[(qI-W)^{-1}]_{BD}
 \le {KM\over180q^7}\,{(\gamma/q)^d\over1-\gamma/q}.                      \tag{2}
\]
The first inequality integrates the nonnegative matrix entries against the majorant for \(k_q\); the resolvent is the nonnegative convergent Neumann series. It retains inhomogeneous crossing strengths, unlike the second inequality. There is no division by individual representation or flux probabilities. Arbitrarily strong interactions **between** blocks cannot be ignored: they are in \(W\).

## 4. Fixed positive packet width: the aliases preserve the spatial bound

Keep \(b>0\), \(L=Mb\), integer \(M\ge9\). A true reflection-even padded magnetic midpoint mark is \(e^{-bH/2}F e^{-bH/2}\), and similarly for \(G\). Two separated such block marks have exactly the site-centered response at the lag of their block centers, with original partition and no energy projection. The weighted sum of the sampled modes annihilates lags \(0,1,2\) and their reflected lags, by the divided difference of \(T_m(1-b^2x/2)\), of degree at most two. Thus even the convention for a coincident block is immaterial. Set \(x_j=4\sin^2(\pi j/M)/b^2\), \(c_j=1/\prod_{k\ne j}(x_j-x_k)\). With sampled susceptibilities \(b\sum_{m=0}^{M-1}\cos(2\pi jm/M) C_E(mb)\) for the same symmetric connected pair, the exact real-time kernel of the *negative* divided difference is
\[
 k_{b,M}(t)=-\sum_{j=1}^4 c_j\,{e^{-jqt}+e^{-(M-j)qt}\over 1-e^{-Mqt}},\quad t>0.
\]
To verify this, for each fixed \(w>0\) take the Fourier series of its periodic exponential pair \(e^{-ws}+e^{-w(L-s)}\). Its coefficients decay as \(k^{-2}\) and are \(2(1-e^{-Lw})w/[L(w^2+(kq)^2)]\). Sampling on the \(M\) centers therefore aliases exactly the continuous coefficients with indices \(j+kM\). For each \(w\), the sum of \(\int_0^\infty e^{-|j+kM|qt}\sin(wt)\,dt\) is absolutely justified before the finite difference as an integration of the sum: near zero the geometric exponential sum is \(O(1/t)\) and \(|\sin(wt)|\le wt\); away from zero it decays. The resulting periodic kernel sum is the displayed numerator divided by \(1-e^{-Mqt}\). The bound below permits the interchange with *all* energy pairs only **after** taking the divided difference, by \(\sum p_i|F_{ij}G_{ji}|\le M_{\rm src}:=\|F\|\|G\|\). It does not assume a finite energy moment of the source.

In fact \(k_{b,M}(t)\ge0\). For \(x=x_j\) the fraction in the sum is
\[
 {\cosh((Mqt/\pi)\arcsin\sqrt{1-b^2x/4})\over\sinh(Mqt/2)}.
\]
As a function of \(r=1-b^2x/4\) its numerator has a power series with nonnegative coefficients: the arcsine series has positive odd coefficients and all powers entering the cosh are even. The series and its derivatives converge on compact subintervals of \(0<r<1\), containing the four nodes for \(M\ge9\). Hence its third derivative in \(x\) is nonpositive and so is its third divided difference. The integral cancellation is therefore compatible with the same two simultaneous norms on \(C(t)\).

A uniform (not sharp) majorant is \(k_{b,M}(t)\le88q^{-6}e^{-qt}\). Indeed
\[
 |x_j-x_k|=\frac4{b^2}|\sin(\pi(j+k)/M)\sin(\pi(j-k)/M)|
       \ \ge\ q^2|j^2-k^2|/12 .
\]
For the first sine its sinc factor on \([0,7\pi/9]\) is at least \(1/6\), by monotonicity and \(\sin(2\pi/9)\ge4/9\); the second sinc exceeds \(1/2\). Thus \(\sum |c_j|\le12^3(32/2520)q^{-6}<22q^{-6}\). For \(Mqt\ge1\) bound the denominator below by \(1-e^{-1}>1/2\) and both exponents above by \(e^{-qt}\). For \(Mqt\le1\) the common constant and linear numerator terms cancel since \(\sum c_j=0\), and each quadratic Taylor remainder is at most \((Mqt)^2/2\); the denominator is at least \(Mqt/2\). This gives the same majorant since \(e^{1/9}<2\). These bounds gain exact cancellation of the individual \(1/t\) pieces and give unit-normalized long-time decay on the original ring. Applying the same proofs gives (1) with prefactor \(352q^{-7}\) instead of \(q^{-7}/90\), and (2) with \(176 M_{\rm src} q^{-6}\) in front of the resolvent. None of these uniform constants converts the result into a bound on the selected time-spanning electric/magnetic packet. They do keep the exact positive physical clock for this genuine interacting spatial source, including \(b=1\).

## 5. Actually take the original Wilson temporal limit

Use \(N=L/\varepsilon\) integral, and for each \(j\le4\) use the original site two-mark Riemann sum at mode \(2\pi j/N\) with action untouched. The squared divided-difference nodes are \(4\sin^2(\pi j/N)/\varepsilon^2\). For completeness there is genuine trace convergence, not merely convergence of a few low eigenvalues:

1. The finite-volume norm-resolvent limit of \((I-T_\varepsilon)/\varepsilon\) implies convergence of every fixed isolated compact energy cluster with its projection; \(T_\varepsilon^{\lfloor s/\varepsilon\rfloor}\) on such a finite cluster converges in norm to \(e^{-sH}\), uniformly on \(\eta\le s\le L\) for \(\eta>0\). This also follows directly from the finite eigenvalue expansion \(1-\varepsilon E+o(\varepsilon)\).
2. The nonzero spectrum of \(T_\varepsilon\) equals that of \(K_\varepsilon^{1/2}e^{\varepsilon V}K_\varepsilon^{1/2}\). By min–max it is bounded termwise by the sorted eigenvalues of \(e^{\varepsilon\|V\|}K_\varepsilon\). The one-link ratios \(r_j=I_{j+1}(1/\varepsilon)/I_1(1/\varepsilon)\le r_1^j\), and \(r_1\le e^{-c\varepsilon}\) for sufficiently small \(\varepsilon\), by the Bessel ordering and fixed-index expansion already verified in the [compact two-dimensional control](2026-12-03-compact-2d-plaquette-source-bohr-control.md). The full unprojected grade \(\sum_e j_e\) has polynomial multiplicities at this fixed spatial volume, and bounds the projected trace from above. The sorted tail for times at least \(\eta\) is therefore dominated by a summable ordered sequence with exponential grade suppression. This pays all common energies before passing to the limit. Together with the cluster limits it yields uniform trace-norm convergence away from time zero. The same proof works if one uses integer powers \(m,N-m\) with \(m\varepsilon\to s\).
3. The normalized two-mark trace at any \(m\), including zero or \(N\), is bounded in absolute value by \(M\), by Schatten Hölder with exponents \(N/m,N/(N-m),\infty,\infty\), with the endpoint interpretation for zero powers. Consequently the omitted short pieces at the two ends of the Riemann interval are \(O(M\eta)\), uniformly as \(\varepsilon\to0\). Interior limits plus \(\eta\to0\) prove the four susceptibility limits and hence (1)–(2) for the temporal limit of the original magnetic marks.

This trace argument uses a fixed spatial graph before refining time, not uniform trace-norm convergence over volume or at isotropic spacings. The bounds on the limiting response are, separately, uniform over volumes with the same declared local budgets.

## 6. The clock obstruction is real

At large period and fixed nonzero crossing strength, (1) has length proportional to \(1/q=L/(2\pi)\) in block units, and an explicit \(q^{-7}\) prefactor. It does not give uniform physical-scale suppression on the required long-period sequence. Even a transparent **gapless** quadratic control shows why qualitative exponential decay at each nonzero mode cannot provide the missing moment. For the one-dimensional harmonic dispersion \(\Omega(k)^2=m^2+2c^2(1-\cos k)\), the exact Euclidean response of a stretch \(F_x=\phi_{x+1}-\phi_x\) at \(jq>0\) is the Fourier transform of \(2(1-\cos k)/(\Omega(k)^2+(jq)^2)\). At distance \(r\ge1\) its value is
\[
 -\frac{m^2+(jq)^2}{2c^4\sinh\kappa_j}e^{-\kappa_j r},\qquad
 \cosh\kappa_j=1+\frac{m^2+(jq)^2}{2c^2}.
\]
This follows by solving the constant-coefficient discrete Green equation; the term independent of \(k\) has zero off-site Fourier coefficient. The four-mode combination has nonzero first coefficient and \(\kappa_1<\kappa_2<\kappa_3<\kappa_4\), so the slow exponent actually survives. For fixed sample width the aliased terms have higher \(jq\) in magnitude and the \(j=1,k=0\) coefficient remains nonzero; this does not remove the slow exponent. At \(m=0\), \(\kappa_1=2\operatorname{arsinh}(q/(2c))\sim q/c\); use \(m\downarrow0\) at nonzero \(q\) and \(r\), so the removed scalar zero oscillator does not enter. This is an explicit massless wave (also the transverse Gaussian dispersion mechanism), not a bounded-operator Wilson lower bound. The gapped finite-temperature near-resonance and hidden neutral controls also remain possible: distinct transitions anywhere in the spectrum were not cut, and nothing proves their true small-\(w\) weights vanish with \(L\). This exact magnetic upper bound does not price source reconstruction, coherent interacting block couplings at the isotropic logarithmic scale, or time-spanning electric and non-additive parts of the fixed native packet. It cannot be turned into a claim of the inverse-5/2 moment, common threshold or novelty.

**Next decisive question:** whether the direct physical commutator method survives for the actual time-spanning normalized packet and admits cross-block velocities or source-weighted estimates bounded independently of the growing clock. Do not infer this from the existence of the finite-\(L\) bound, or from a spatially localized but artificially substituted time-zero mark.

[Verification fixture](verify-wilson-four-mode-real-time-locality.py), executed with NumPy 2.3.5, SciPy 1.17.0 and mpmath 1.3.0: 1,016 exact kernel/partial-fraction checks, 7,488 exact graph path comparisons, 560 high-precision alias positivity/normalization checks, 50 short-lag zeros, 54 SU(2) one-square spectral/Euclidean/real-time comparisons, 27 actual Wilson temporally refined Galerkin pages, 18 compact U(1) three-square disjoint-mark comparisons, and 189 massless clock diagnostics. Numeric checks are not enclosure proofs or simulations of the selected 4D scalar source. No separate theorem referee or Lean replay.
