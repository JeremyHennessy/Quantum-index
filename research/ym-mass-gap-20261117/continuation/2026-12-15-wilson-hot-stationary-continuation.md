# Only rest and the null checkerboard admit regular continuation into the hot Wilson plateau

December 15, 2026 UTC · Track A D1 · exact base ae50d0956862baefab1cd5c960376dfa09b80b47. Compact SU(2) cubic tori, \(4\mid L,\ L\ge8\). Same original period and ordered fixed-graph hot reduction. Constants and the small-coupling threshold below may depend on this finite graph and the actual fixed profile. This is not an estimate in the calibrated four-dimensional limit.

**Result.** For every real site profile \(f\) other than a constant plus checkerboard, the literal hot Wilson kinetic and signed marks each have distance at least \(c_f z^{3/4}\) from the **entire** actual time-invariant subspace, for sufficiently small \(z>0\). No family of exact invariants can remain within \(O(z)\) of either kinetic or signed continuation in the common \(z=0\) Gibbs Hilbert space. Conversely constant-plus-checkerboard profiles admit an \(O(z)\) stationary continuation by the actual conserved total energy (the checkerboard mark is zero). The lower gives inelastic squared weight \(\gtrsim_f z^{3/2}\) without determining which positive frequencies carry it. In particular it does not put this weight in the much narrower fixed-coupling moving window.

## 1. Native source and the exact resonance obstruction

Let \(A_z=-iL_z\) with \(L_z=L_0+zV\) the [actual reduced generating flow](2026-12-14-wilson-hot-gauss-dynamics.md), and denote its entire stationary projection by \(P^z_0\). Make the two tests \(O_z=T_f\) or \(S_f=T_f-z\sum_p b_p(1-F_p)\), with \(a_e=(f_x+f_y)/2\), \(b_p\) the four-corner mean, and \(T_f=\sum_e a_e|p_e|^2\). The actual \(D=z^{-1}L_z O_z\) is independent of \(z\) as a function: for \(T_f\) it is \(VT_f\); for \(S_f\) it is \(VT_f+\sum b_p L_0F_p\). The explicit [divided derivative](2026-12-14-wilson-hot-signed-retained-stress.md) gives a component per face and edge-angle character \(m\in\{\pm1\}^4\) proportional to
\[
 i(\lambda^f_{p,m}+j b_p\lambda_{p,m})F_{p,m},\qquad
 \lambda^f_{p,m}=2\sum_{e\in p}a_e m_e|p_e|,\quad
 \lambda_{p,m}=2\sum_{e\in p}m_e|p_e|,
\]
with \(j=0,1\) respectively. The magnetic contribution vanishes on a free resonance, and cannot cancel a nonzero kinetic numerator there. This formula uses the actual gauge-invariant Poisson bracket evaluated upstairs and restricted to the zero Gauss fiber.

If the four \(a_e\) of some face are not all equal, take the simple resonant sign split \(m=(+,+,-,-)\) in oriented stored-link coordinates. On the hyperplane \(\lambda=0\) the linear functional \(\lambda^f\) is identically zero only if \(a_e\) is constant on the face. Use the [twelve private return-cycle chart](2026-12-15-wilson-hot-positive-penumbra.md), which gives a positive target momentum density and a nonzero fundamental cosine coefficient near aligned lengths \((1,4,2,3)\). Within its open resonant hyperplane pick a smaller chart where \(|\lambda^f|\) is bounded away from zero and where only the opposite harmonic pair approaches zero. Each small positive slab of width proportional to \(\delta\) in that chart carries probability \(\ge c_f\delta\) in the exact \(z=0\) law. At \(z=0\), the free Hamiltonian preserves the actual reduced measure; distinct face marks are exactly orthogonal under independent center flips even after any free spectral multiplier. Therefore, for one fixed real smooth \(m(u)\in[0,1]\) supported in \((1,2)\) with a nonempty plateau equal to one, \(Y_\delta=m(A_0/\delta)D\) satisfies
\[
 \langle D,Y_\delta\rangle_0\ge c_f\delta,\qquad
 \|Y_\delta\|_{2,0}\le C_f\sqrt\delta,\qquad
 \|L_0Y_\delta\|_{2,0}\le C_f\delta^{3/2}.
\]
The last two bounds use the established [weighted resonance probabilities](2026-12-14-wilson-hot-signed-retained-stress.md) for all local harmonics and actual polynomial momentum coefficients. No independence of horizontal momenta or links is assumed.

## 2. A test in the range of the true interacting generator

The sharp debit for the finite-time **spectral test** is \(\|VY_\delta\|_{2,\pi_z}\le C_f\delta^{-1/2}\), not a pointwise bound \(C/\delta\). For clarity:
- On differentiating a local Fourier coefficient, bounded compact derivatives and the angle-axis derivative give an envelope \(C J(1+|p_e|^{-1})\), \(J=1+\sum_{e\in p}|p_e|\), away from zero momentum. Split at \(|p_e|\ge\delta\); the weighted actual one-edge small ball \(E[J^2 1_{\{|p_e|\le r\}}]\le C r\) gives a squared inverse-radius bound \(C/\delta\) by dyadic summation.
- When differentiating the smooth multiplier, use \(\delta^{-1}\|m'\|_\infty\) on the actual free resonance slab and \(|\partial_{p_e}\lambda|\le2\). The squared costs are also \(C/\delta\) by the weighted face small ball. The orientation sign, centering and fixed profile coefficients do not affect the bounds.
- If the differentiated momentum satisfies \(|p_e|<\delta\), differentiate the unsplit free-time integral instead of a singular coordinate expression. Its time kernel is Schwartz and \(\int |\widehat m_\delta(t)|(1+|t|)\,dt=O(\delta^{-1})\). The Duhamel derivative of the compact exponential and the original linear force expression give the envelope \(C J/\delta\); squaring and applying the same weighted small ball on this region costs \(C/\delta\). If another momentum vanishes, this does not create a derivative singularity in the chosen edge; points with an exactly vanishing length are null. These are estimates of the same derivative on two regions, not differentiation of a cutoff.
There are finitely many relevant faces for the fixed test, all local compact forces are bounded per edge, and the actual momentum Gaussian proves the generator-domain statement by the same difference-quotient argument used for prior free primitives. The finite graph tilted densities have bounded ratio \(\|d\pi_z/d\pi_0-1\|_\infty=O_L(z)\), since \(W\) is bounded and only the position law is reweighted. Thus \(\langle D,Y_\delta\rangle_z=\langle D,Y_\delta\rangle_0+O_f(z\sqrt\delta)\) and \(\|L_zY_\delta\|_{2,\pi_z}\le C_f(\delta^{3/2}+z\delta^{-1/2})\).

Since \(L_zY_\delta\) is orthogonal to the **whole** invariant subspace, skew adjointness in the true Gibbs Hilbert space gives
\[
 \|(I-P_0^z)O_z^\circ\|_{2,\pi_z}
 \ \ge\ \frac{z\,|\langle D,Y_\delta\rangle_z|}
                {\|L_zY_\delta\|_{2,\pi_z}}
 \ \ge\ c_f\frac{z\delta}{\delta^{3/2}+z\delta^{-1/2}}
 \quad\text{at }\delta=\sqrt z .
\]
The mixed-term error is lower order there. This yields \(c'_f z^{3/4}\) in amplitude, \(c''_f z^{3/2}\) in squared nonzero-frequency weight (half on the positive half-line for real marks by evenness). The test is constructed from a free band, but the **distance** is in the real interacting law and the witness is the actual \(L_zY_\delta\). It need not be spectrally supported in that free band. In the prior fixed-graph quantum hot limit, the open strict-positive half-line transfers the classical lower by Portmanteau; it neither compares exact zero atoms nor gives a volume-uniform quantum rate. This is the complementary range test to conserved-quantity projections in the [Mazur/Suzuki framework](https://arxiv.org/abs/2007.04562), not an assumption of completeness of a list of charges.

## 3. The classification and the limit that survives it

If all faces have constant edge weights, the weights agree on any edges joined through a chain of plaquettes. That incidence graph is connected: a face can change orientation at a shared edge, and in each orientation moves across lattice steps can be made by such turns. Hence a common \(a_e=c\) gives \(f_x+f_y=2c\) on all nearest-neighbor links. The even periodic graph is connected and bipartite, so \(f_x=c+d(-1)^{x_1+x_2+x_3}\). Conversely those profiles have \(a_e=b_p=c\); both kinetic and signed marks differ from the conserved \(c(K+zW)\) by \(O_L(z)\) in \(L^2\), including after Gibbs centering. Comparability of \(\pi_z\) and \(\pi_0\) on the fixed graph makes the \(O(z)\) notion invariant under their use as common reference, and the conserved candidate has a regular first derivative. This proves exactly which site profiles admit an \(O(z)\) stationary continuation. In particular an arbitrary smooth nonconstant moving packet is not an exactly stationary one with a perturbatively regular correction, but it can still have order-one overlap with the interacting plateau.

The prior fixed-torus single-site pendulum calculation locates its signal in a strict band; this test instead classifies all profiles, with a simpler global stationary witness and no frequency localization of the interacting numerator. It is compatible with gapped systems with finite-period thermal scattering, Maxwell, logarithmic soft spectra, hidden states and an extensive stationary remainder. It does not tell whether the current's inelastic weight is in the deep fixed-coupling hot window, or control the volume or physical normalization of the numerator. Exact moving zero-block upper, inverse-5/2, and dense-family threshold remain open. The next decisive test should control the actual frequency **location** (or show a specific localization obstruction), not repeat a generator-range distance argument.

[Checks](verify-wilson-hot-stationary-continuation-2026-12-15.mjs): 180 hyperplane spanning checks, 25,600 checkerboard stencil checks, 100 scale balances and 100 finite generator-range tests. These are finite reductions and negative controls, not external review or empirical Wilson spectra.
