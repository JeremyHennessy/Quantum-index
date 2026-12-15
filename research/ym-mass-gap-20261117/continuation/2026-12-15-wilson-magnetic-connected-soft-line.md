# The actual moving Wilson magnetic share has a nonzero soft thermal line

December 15, 2026 UTC · Track A D1 · exact reviewed base d0b95038fdecea4f2594df02f69c3f1d39528942. Research only.

**Result.** In the genuine homogeneous compact SU(2) Wilson Hamiltonian, the **bounded magnetic share itself** (not the complete signed source whose first-shell lower is mostly electric) carries strictly positive soft thermal weight. At fixed spatial spacing on even \(L^3\) tori, with \(g=L^{-8}\), \(B_L=\frac12\log L+b_0\), and transfer \(q=(2\pi/L,0,0)\), a specified isolated-branch pair has
\[
  \omega_L\sim (4\pi^2/126)L^{-18},\qquad
  \langle b,M_q a\rangle\sim -\frac{71}{420}\frac{g^2}{\sqrt V},
\]
in aligned phase. Its normalized forward weight is asymptotic to \((71/420)^2e^{-6b_0-3e^{-6b_0}}L^{-38}\); its commutator weight is that weight times \((1-e^{-B_L\omega_L})\), of order \(L^{-56}\log L\). All common thermal energies remain in the full partition. This falsifies a scale-uniform inverse-fifth upper for the **unsubtracted moving magnetic estimator** along this specified strong-electric route, in actual Wilson theory. It does not falsify a timelike, fixed-interaction, or calibrated continuum estimate.

## 1. Actual source, ordered limit and analyticity

Use the [ordered first-shell compact Wilson construction](2026-12-14-wilson-first-shell-spacelike-stress-weight.md) in the canonical [Kogut–Susskind Hamiltonian convention](https://doi.org/10.1103/PhysRevD.11.395). Work with the exact physical Gauss space, \(V=L^3\), \(K=-\frac12\sum_e\Delta_e\), \(A_p=\chi_1(U_p)\), \(W=\frac12\sum_p A_p\), \(H'=K-gW\). The physical Hamiltonian differs by the scalar \(3Vg\); either representative gives precisely the same normalized spectral weights and gaps. For \(f_q(x)=e^{iqx}\), use the actual corner means \(f_p=\overline f_{q,p}\) and
\[
 W_f=\tfrac12\sum_p f_p A_p,\qquad
 M_q=-gV^{-1/2}W_f+\text{scalar}.
\]
The use of \(f_q\) without \(V^{-1/2}\) here is just to display the local matrix; the \(V^{-1/2}\) is restored exactly once in \(M_q\). \(M_q\) is the Fourier/corner-stencil version of the bounded magnetic share in the [finite-ball test](2026-12-15-wilson-finite-ball-magnetic-shell.md), in these cell units. We take the actual ordered time limit at every fixed \(L\) before varying \(g,L,B_L\).

Let \(P\) be the complete \(K=6\) shell with orthonormal basis \(A_p\). Put \(R=(1-P)(6-K)^{-1}(1-P)\) (reduced resolvent). For \(gV\) sufficiently small use the canonical polar identification \(J(g)\) with the true first shell, as in the existing homogeneous calculation. At real \(g\), \(J(0)\) is the inclusion and \(J'(0)=-RWP\). Its analytic extension and the adjoint continuation \(J^\sharp(g)=J(\bar g)^*\) are bounded on a disk of radius \(c/V\): the order-one Riesz isolation and Neumann estimate give bounded projection close to \(P\), and the positive polar factor extends by the convergent binomial series. Hence Cauchy estimates on a smaller disk are uniform once powers of \(V\) are displayed.

Link-center flips make \(PW_fP=0\). On an even torus the center cochain that assigns to the positive \(i\)-link at \(x\) the sign \((-1)^{\sum_{j<i} x_j}\) changes the sign of every elementary plaquette character. Its pullback preserves \(K\) and Gauss invariance and acts as \(-I\) on \(P\). Thus \(J^\sharp(g)W_fJ(g)\) is odd in \(g\). From the exact derivative and \(\|W_f\|\le3V\), regardless of \(q\),
\[
 J(g)^*W_fJ(g)=-gN_f+O(g^3V^4),\qquad
 N_f=P(W_fRW+WRW_f)P .
\]
The displayed remainder is an operator-norm error on the complete exact compressed shell, obtained from parity and third-order Cauchy bounds, not a fit to selected eigenvalues. The true magnetic share matrix equals \(g^2V^{-1/2}(N_f+O(g^2V^4))\).

## 2. Compute the connected Fourier vertex before spectral testing

For each chosen pair of basis faces, a product of four plaquette characters can contribute only if the set of face occurrences of odd multiplicity is empty. A nonempty set of at most four distinct square boundaries cannot sum to zero modulo two: a chosen face has four edges and each other face shares at most one. The reduced kinetic resolvent commutes with all link-center flips. This justifies retaining precisely the paired occurrences, independent of Haar axes or other thermal sectors. The [earlier Haar channel calculation](2026-12-14-wilson-even-torus-rest-window.md) gives the actual quadratic denominators; they may also be read off from \(j=1\) and \(j=2\) Casimirs. Including the \(1/4\) in \(W R W\), the diagonal intermediate value is \(1/60\) if the action face equals the basis face (channels \(0,16\) with squared coefficients \(1/4,1/4\)), \(-1/21\) if it shares a link (channels \(9,13\), weights \(1/16,3/16\)), and \(-1/24\) otherwise (energy \(12\), weight \(1/4\)). In a distinct-face off-diagonal entry the other ordering supplies vacuum \(+1/24\). It cancels the disjoint term exactly and leaves \(-1/168\) on adjacent faces.

For each nonzero grid \(q\), \(\sum_p f_p=0\) exactly by translation, even with the corner averaging. Write \(p\sim r\) for edge-sharing distinct faces. The result is
\[
  (N_f)_{pp}=\tfrac7{60}f_p-\tfrac1{84}\sum_{r\sim p}f_r,\qquad
  (N_f)_{rp}=-\tfrac1{168}(f_p+f_r)\quad (r\sim p);
\]
all other off-diagonal entries vanish. For example, the diagonal formula first has \(2\sum_r f_r t_{pr}\); subtracting the common \(-1/24\) is exact at nonzero \(q\), not a vacuum replacement or an estimate on a covariance. This is a genuinely volume-uniform finite-stencil vertex. At exactly \(q=0\) the common term is present and proportional to identity; do **not** identify that matrix with the nonzero-\(q\) connected limit. There are 12 neighbors per face, so the limiting row sum of the connected vertex is \(7/60-12/84-24/168=-71/420\). It survives all center-flip and cubic-neutral selection at moving momentum. Signs change if the magnetic term is defined with the opposite overall sign; the coefficient's squared magnitude is invariant.

## 3. The Bohr line and source-weighted obstruction

The [previous first-shell calculation](2026-12-14-wilson-first-shell-spacelike-stress-weight.md#3-one-explicit-true-frequency-and-its-exact-line-asymptotics) isolates the largest \(\Gamma^*\Gamma\) quadratic branch in both fibers, with principal singlet at \(0\). Its gap difference is \(g^2\theta^2/126+O(g^2\theta^4+g^4V^4)\) at \(\theta=2\pi/L\), positive for \(g=L^{-8}\) and large even \(L\). The true fiber directions approach the normalized three-orientation singlet with error \(O(\theta^2+g^2V^4)\). The finite-stencil vertex transfers precisely \(q\). Its centered \(3\times3\) overlap tends to the displayed row sum, and the true source error after removing \(g^2/\sqrt V\) is \(O(g^2V^4)=O(L^{-4})\). Inversion and the orientation-even branch make the transfer well-defined even with half-lattice Fourier phases.

Both exact endpoint Gibbs probabilities have leading factor \(L^{-3}e^{-6b_0-3e^{-6b_0}}\) by the same full normalized pressure estimate; no filtered or diluted partition is substituted. The source square contributes \((71/420)^2 g^4/V\). For \(\mu^c\) the extra exact KMS factor is asymptotic to \(B_L\omega_L\). Thus the inverse-frequency moment of this **one pair** diverges along the sequence for any forward \(\omega^{-p}\) with \(p>19/9\), and for the commutator convention when \(p\ge28/9\) (logarithmic divergence at equality). These are sufficient single-pair divergence ranges, not sharp cutoffs for the complete measure. The positive shell majorant from the finite-ball result therefore cannot have a volume-and-route-uniform inverse-fifth bound on the unsubtracted moving magnetic signal. Choosing a dyadic shell that contains the line uses genuine positive weights, not static \(\delta_0\), missed common thermal energies, an auxiliary energy, or an ultraviolet remainder.

In addition, a small fixed axial input momentum \(k_*\ne0\) and a sufficiently small fixed axial transfer \(q_*\) in the same direction have a strictly positive quadratic difference (strict derivative of the known axial principal branch). The local vertex stays nonzero by continuity near \((k,q)=(0,0)\) on the connected nonzero-\(q\) extension. Fixed small neighborhoods then give a two-momentum open patch with \(\omega\asymp g^2\) and normalized \(q\)-averaged forward contribution \(\gtrsim g^4/V\): there are \(\asymp V^2\) independent ordered momentum pairs, each at least a constant times \(g^4/V^2\), before the final \(1/V\) momentum average. This is a separate patch test and is weaker in inverse exponent than the particular softer one-point line for an unaveraged momentum estimate.

## 4. Falsification scope and next step

This is sharper than merely observing that a finite ball can represent a soft shell: the **original bounded marking of the interacting Wilson magnetic term** has an explicit nonzero coefficient on a true low positive transfer. It is consistent with the older stronger full-signed first-shell example, which was driven by its electric matrix element; it does not follow by dropping the electric term from that example. It also aligns with the massive thermal and Maxwell controls. All exhibited transitions are spacelike, all couplings tend toward strong electric rather than physical refinement, and the original period for each model grows logarithmically along this sequence (not a claim of fixed-period divergence in continuum). Unlike the hypothesized coherent-field mechanism, this test needs no pointwise small fields, rare clipping, perimeter division, external conditional law or continuum normalization. It excludes the plan of paying the **whole** unconditioned moving magnetic commutator by the finite-ball representation alone with a uniform inverse-fifth estimate across this route. It says nothing about the corresponding timelike-restricted low-energy source or the project measure \(\sigma\), and does not rule out fixed-\(b\) source-specific bounds with constants blowing up here.

Next, keep the actual moving sign and test a genuinely timelike/window-restricted estimate before trying another global magnetic majorant. Neither the missing inverse-\(5/2\) stress moment nor a dense-state mass gap has been established.

[Reproducible checks](verify-wilson-magnetic-connected-soft-line-2026-12-15.mjs) independently check resolvent coefficients, signed neighbor geometry, axial fiber overlap and scaling. They do not numerically diagonalize the full Wilson Hamiltonian.
