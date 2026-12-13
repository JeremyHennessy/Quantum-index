# Complete bare Wilson magnetic/electric innovations at the original time mesh

December 13, 2026 UTC · Track A C/D1 · exact base 193a0b93425a1fbe1a963e7ecfb0dbd81bf3c9d2 · branch-only research.

**Result.** On homogeneous original isotropic compact Wilson pages, for a symmetric bare magnetic-minus-electric mark with all spatial and temporal plaquettes retained, an actual exterior-conditioned part of every thermally normalized paired response decays exponentially in the number of time steps. On low spatial momenta, that very conditional innovation has a uniform, strictly positive square budget for **every** time waveform, without averaging in the coupling. At fixed positive physical delay the conditional part is negligible even after polynomial source amplification; it is precisely the cross-covariance of retained exterior means that is still unpaid. The original-period Nyquist probe further forces nonzero actual magnetic transition weight above a constant in **step units**, with no ordered Hamiltonian limit or truncation of common hot states. These do not estimate the low physical band.

## 1. Native geometry and the complete specified source

Use the original compact SU(2) Wilson density proportional to \(\exp[-\beta\sum_p h_p]\) against ordinary gauge-unfixed product probability Haar, with \(h_p=1-w_p,\ w_p=\tfrac12\Re\mathrm{Tr}\,U_p\). Take the nonaliasing native even cubic spatial torus and even \(N\ge4\) time pages of the [original joint scaled-action estimate](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md), in particular its volume/coupling range. Write \(a\) for time spacing and \(B=Na\) for the actual period. No time-first limit, modified background law, or conditioning to trivial wrapping holonomy.

For a real deterministic spatial weight \(f\), let \(M_t(f)=\beta\sum_{p\,{\rm spatial\ at}\ t}\bar f_p h_p\), with four-corner average. Let \(U_t(f)=\beta\sum_{e\ {\rm spatial}} \bar f_e h_{e,t,t+1}\), where \(h_{e,t,t+1}\) is the actual temporal plaquette over \(e\) and \(\bar f_e\) averages its spatial endpoints. Use the symmetric bare signed mark
\[
 S_t(f)=M_t(f)-\tfrac12[U_t(f)+U_{t-1}(f)] .
\]
All three spatial and all three temporal orientations are present in these readings; an overall change of sign would not change a same-source covariance. This is a declared literal finite-regulator source, **not** an identification with the calibrated native continuum stress.

Fix one spatial direction \(i\), with \(j,l\) the other two spatial directions. For \(p=0,1\) select all direction-\(i\) links with \(x_j+x_l=p\bmod2\), at every time, and condition on their true complement \(\mathcal E_p\). A spatial face contains at most one selected link and a temporal face can contain two only on the **same trajectory at consecutive times**. Thus conditional on \(\mathcal E_p\) the different selected spatial trajectories are independent original interacting time cycles. A spatial face that sees a selected trajectory is a one-site observable along it; a temporal face is a two-site observable. Exterior-only faces give zero conditional covariance but remain in the retained means and full action. The parity average below is literally the average of two valid total-covariance decompositions, not conditioning on both complements jointly.

## 2. Actual separated two-marker innovation, including the electric faces

For two bounded marks on support sets \(A,D\) of size at most two along the same trajectory, draw two exact replicas given \(\mathcal E_p\). Use the [full-strength Wilson time-cycle swap construction](2026-12-04-full-strength-wilson-temporal-score-innovation.md): each conditional pair bond product resolves into its same/crossed minimum plus the positive same-copy excess, introducing an open bond only in the excess. The two-body product, the closed-bond minimum and the one-body factor are invariant under swapping whole open clusters. If no open cluster connects \(A\) to \(D\), swap the **union** of the clusters meeting \(A\); this changes the sign of the first replica difference and leaves the second unchanged. It is an involution because the chosen components are unchanged. Thus the exact covariance identity with half the product of replica differences and the connection indicator holds for the **two-site** temporal faces as well. For intersecting supports keep the ordinary variance/Cauchy bound.

The established original-law folded-arc estimate bounds each connection probability by \(C e^{-c d_N(x,y)}\) for selected endpoints \(x,y\), including both arcs of the original cycle. At most four endpoint pairs are tested for each pair of marks, with nearest separation at least \((d_N(t,t')-2)_+\). The required moments of the two-site temporal faces are supplied directly by the same original-law joint action tail for arbitrary distinct faces, not by a one-site replacement. Hölder over the true coupled replicas gives \(C e^{-c'(d_N(t,t')-2)_+}\) for each averaged conditional covariance of two \(\beta h\) marks on that trajectory. Distinct trajectories contribute exactly zero. On each selected trajectory the absolute incident weights of \(S_t(f)\) have squared sum bounded by \(C\|f\|_2^2\) after summing over trajectories: each incident face appears once at each time placement, degree is bounded, and edge/face averaging is an \(\ell^2\) contraction up to the three orientations. The mixed bound is therefore
\[
 \left|K_{tt'}(f,g)\right|
 \le C\|f\|_2\|g\|_2 \exp[-c(d_N(t,t')-2)_+],
 \qquad
 K_{tt'}=\tfrac12\sum_{p=0}^1\mathbb E\operatorname{Cov}(S_t(f),S_{t'}(g)\mid\mathcal E_p).
 \tag{1}
\]
For \(\|f\|_2,\|g\|_2\) bounded and a fixed positive clockwise *and* counterclockwise physical separation, this term goes to zero faster than any power of \(a\), even with polynomial amplification of either bare marker and polynomially many terms. Moment constants are on the declared native pages. What survives is the exact averaged covariance of both exterior-conditioned means; (1) provides no estimate for it. This extension from one-site magnetic supports to complete mixed signed bare supports is needed before attributing the full delayed response to the exterior.

## 3. Uniform innovation floor for time waveforms at low spatial momentum

Inside each \(\mathcal E_p\)-conditional law fix additionally one time parity in the selected trajectories. Each remaining active link now belongs to no plaquette containing another active link, so their conditional law is a product of the exact SU(2) one-link densities \(e^{\eta X\cdot n}\,dX/Z\), \(0\le\eta\le6\beta\). For every staple configuration the covariance matrix of \(X\in S^3\) has least eigenvalue \(\ge c/(1+\eta)^2\). Indeed for \(\eta\ge2\) the radial variable \(y=1-X\cdot n\) has density proportional to \(e^{-\eta y}\sqrt{y(2-y)}\), and the intervals \([1/(4\eta),1/(2\eta)]\) and \([1/\eta,5/(4\eta)]\) each carry probability bounded below by a universal constant, using the normalizer upper \(C\eta^{-3/2}\). Independent draws give the radial variance floor; the transverse eigenvalue is \(\mathbb E[y(2-y)]/3\ge c/\eta\). At \(\eta\le2\) compare the bounded positive density to Haar. This is a variance in **all** radial and angular directions and does not assume off-diagonal plaquette signs are positive.

Let \(A=\sum_t g_t S_t(f)\) with arbitrary real \(g\). On the remaining active links \(A\) is a sum of linear terms with coefficient \(\beta\) times each **actual signed** weighted staple vector plus an exterior constant. The conditional variance is at least \(c\) times the sum of the squared weighted staple norms. For an active link \(e,x,t\), the expectation of the inner product of that vector with the same unit link equals \(m_\beta\) times
\[
 c_{x,t}=g_t\sum_{p\,{\rm spatial},\,p\ni e}\bar f_p
          -(g_t+\tfrac12g_{t-1}+\tfrac12g_{t+1})\bar f_e .
\]
Indeed every elementary \(w_p\) has the same expectation \(m_\beta\) on the symmetric homogeneous native torus, and the joint action moment gives \(m_\beta\ge1/2\) for sufficiently large \(\beta\). If orbit lengths differ, equality of orientation means is an explicit hypothesis here (native equal-coordinate tori suffice). Jensen and \(|X|=1\) lower-bound the expected squared staple by \(|m_\beta c_{x,t}|^2\); this keeps the potentially canceling pieces before taking the square. The law of total variance controls the smaller conditional variance by the larger one. Averaging the two additional time parities and the two exterior choices gives
\[
 K(A,A)\ge c\sum_{x,t}|c_{x,t}|^2 .
\]
Here \(K(A,A)=\sum_{tt'}g_tg_{t'}K_{tt'}(f,f)\). In spatial/time Fourier variables the coefficient of \(\widehat f(k)\widehat g(\theta)\) is
\[
 \tfrac12(1+e^{ik_i})[\,2+\cos k_j+\cos k_l-(1+\cos\theta)\,].
\]
This follows by summing the four actual spatial face-corner averages and the two actual temporal neighbors with half placements. For \(|k_\nu|\le\pi/3\) the bracket is at least \(1\) and the first factor has magnitude at least \(\sqrt3/2\). Plancherel and the summable upper (1) now yield, on that entire spatial band, \(c\|f\|_2^2\|g\|_2^2\le K(A,A)\le C\|f\|_2^2\|g\|_2^2\). No time waveform, exact degeneracy or high common energy was removed. This bound is for an actual annealed conditional covariance, not a new Markov spectral gap or separated ambient covariance.

## 4. A true original-period high-difference magnetic witness

Take \(g_t=(-1)^t/\sqrt N\) on the even ring. The symmetrically placed temporal face terms cancel **as functions of the entire field**, leaving the magnetic Nyquist mark. For the [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349) on the full physical space, let \(x=a(E_m-E_n)>0\) and let \(\mu_f\) have mass \(e^{-BE_n}|(M_f)_{mn}|^2/Z_B\) at each distinct-energy pair \(E_m>E_n\). The exact kernel of the positive Nyquist variance is
\[
  \operatorname{Var}\!\left(\sum_t (-1)^t M_t(f)/\sqrt N\right)
     =\int_0^\infty (1-e^{-Nx})\tanh(x/2)\,\mu_f(dx).
\]
Sum the forward and reverse geometric series on the **original** ring; the whole exactly equal-energy block cancels, including degenerate transitions, and arbitrary high common endpoint energies remain. For an orthonormal real basis of low spatial modes, the mean of \(\mu_f\)'s total mass is bounded: across the full spatial basis Parseval sums the exact centered one-site variances, uniformly bounded by the action tails; the low box occupies a volume-uniform positive fraction. Because the integrand is at most \(x/2\), its contribution averaged over that box from \(0<x<x_0\) is at most \(Cx_0/2\). Choose \(x_0>0\) fixed small. The true forward magnetic weight averaged over the low spatial box on \(a(E_m-E_n)\ge x_0\) is then at least a positive constant. This is an original finite isotropic step **semi-infinite** band, not the [different finite-width Hamiltonian f-sum band](2026-12-12-wilson-collective-magnetic-fsum.md) obtained after taking the time limit first. No fixed physical energy window or upper frequency cutoff is claimed.

Local noise and microscopic high-frequency weight can also coexist with massless Maxwell, logarithmically soft spectra, soft hot doublets and hidden states. Coherent fields and rare calibrated source weights have not been removed from the exterior covariance or replaced by an absolute-error argument. The next actual target is the surviving positively weighted or signed exterior **mean** pairing with the actual source calibration, not a better exponent for (1). No inverse-\(5/2\) moment, physical null exclusion or mass gap follows. [Checks](verify-wilson-mixed-face-time-innovation.mjs) verify link geometry, exact two-support replica switching on a finite-ring comparator, Fourier coefficients and Nyquist weights; they are not simulations or external review.
