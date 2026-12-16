# A fixed-physical Dirichlet gap does not control the dynamic retained seam

December 16, 2026 UTC · Track A C/D1 negative control · exact base 6a4c61e9ebc316bfd09557dc5ef876dbe36fa897 · internal research only.

**Falsified implication.** Uniform physical Dirichlet gaps, exact absence of cross covariance conditioned on the full separating histories, and removal of the exact zero-Bohr plateau do not bound the inverse soft moment of the unconditional separated signal. The earlier [local gapped-vacuum comparator](2026-12-12-local-gapped-vacuum-neutral-control.md) put the separated obstruction in a strictly static plateau and the low dynamic line in local terms. Here the **separated contribution itself** has a positive soft line entirely in the actual conditioned means, with a nonzero physical residue coefficient as the spatial mesh goes to zero at fixed separation. This is a Gaussian control, not a Wilson theory or contradiction to its gap.

## 1. One fixed physical ring, two retained time histories

Let a periodic ring of circumference \(L\) have \(N\) even sites and mesh \(a=L/N\). On the Schrödinger oscillator space with \([q_i,p_j]=i\delta_{ij}\), let
\[
 H_m=\tfrac12 p^Tp+\tfrac12 q^T(m^2 I+a^{-2}\Delta_{\rm ring})q,\quad m>0,
 \qquad \Delta_{\rm ring}q_i=2q_i-q_{i+1}-q_{i-1}.
\]
Take any original period \(B>0\), and retain the **entire** Euclidean time histories of \(q_0,q_{N/2}\); the two open half arcs are \(A,C\). Choose nonnegative real smooth test functions \(f,g\) compactly supported away from these seams, one in each arc, fixed as \(a\downarrow0\), with strictly positive integrals. Use the deterministic displayed readout \(S_f=m^{3/2}\sqrt a\sum_i f(ai)q_i\) and likewise \(S_g\). This power is part of the test, not inferred from any Wilson stress calibration. The same source is used on the two sides of the conditional identity, with no recalibration. The sites supporting the two marks remain a fixed positive physical distance apart.

For Matsubara frequency \(\nu=2\pi n/B\), inverse path covariance in the orthonormal time convention is \(K(z)=zI+a^{-2}\Delta_{\rm ring}\), \(z=m^2+\nu^2\). The domain Markov decomposition is classical (cf. [Sheffield, Gaussian free fields for mathematicians](https://arxiv.org/abs/math/0312099)); the calculation here explicitly keeps the original period and the physical frequency residue. Conditional on the two histories, block \(A\) and block \(C\) are independent because \(K_{AC}=0\). The first spatial Dirichlet eigenvalue in each half arc is \(4a^{-2}\sin^2(\pi/N)\ge16/L^2\) by the sine chord inequality. Hence the conditional physical frequencies are at least \(4/L\), uniformly in mesh and \(m\), and the exact conditional connected cross response vanishes at all time differences. There is no assertion of uniform conditional mixing under volume increase \(L\to\infty\).

## 2. The retained means carry an actual nonstatic pole

Set \(R=A\cup C\) and \(D\) equal to the two seam sites. For any \(z>0\), completing the square gives conditional means \(-K_{RR}^{-1}K_{RD}q_D\), and true marginal seam covariance \((K_{DD}-K_{DR}K_{RR}^{-1}K_{RD})^{-1}\). Their cross covariance is exactly \((K^{-1})_{AC}\), by block inversion and zero conditional cross block. All identities extend as rational resolvent equalities, not analytic extrapolation from a sparse sequence of fitted data. In particular
\[
 \lim_{z\downarrow0}z (K^{-1})_{AC}=\mathbf1_A\mathbf1_C^T/N.
\]
At the pole the two harmonic extensions reproduce constant boundary data; the inverses on the Dirichlet interiors are regular there. After inserting the original source, its separated pole coefficient is
\(m^3 (\sum a f)(\sum a g)/L\). Since \(z=m^2+\nu^2\), this is the pole at a physical oscillator frequency \(m>0\), **not** a purely zero temporal harmonic or an equal-energy block. Both physical supports and the Riemann sums persist as the mesh is removed. No connected transport from one interior to the other is present *after conditioning*; the path dependent means contain it entirely.

The genuine Hamiltonian comparison does not assign energies to a Markov update or auxiliary seam. Diagonalize the original ring: the constant normal oscillator has frequency \(m\), and the rest have frequency at least \(4/L\). The time kernel for a unit coordinate at frequency \(E\) is
\[
 (e^{-Et}+e^{-E(B-t)})/[2E(1-e^{-BE})],\quad 0<t<B.
\]
Equivalently, using the original Gibbs occupation probabilities and \(\langle n+1|q|n\rangle=\sqrt{(n+1)/(2E)}\), the separated positive spectral weight at \(m\) is \(m^2(\sum a f)(\sum a g)/[2L(1-e^{-Bm})]\) in the forward measure and \(m^2(\sum a f)(\sum a g)/(2L)\) in the commutator measure. The cross measure can be signed at other frequencies; the isolated soft coefficient is strictly positive, and the same formula with \(g=f\) gives an honest positive spectral measure. Higher cross frequencies cannot cancel this atom. For \(m\) below the complementary threshold the complete positive line survives exact removal of all zero-Bohr blocks. There is no missing common-energy truncation: the formula sums all oscillator occupations and the unmarked modes trace out by their original normalizations.

In comparator frequency units, the isolated commutator line costs \(O(m^{1/2})\) against \(\omega^{-3/2}\), and at least \(c m^{-1/2}\) against \(\omega^{-5/2}\), uniformly at sufficiently fine mesh. Its first positive moment tends to zero. Other bands of the self measure have uniformly bounded inverse moments of either order: the weight of mode \(k\) is \(m^3|\langle\sqrt a f,u_k\rangle|^2/(2E_k)\), and \(E_k\ge4/L\) there, so Parseval bounds their contribution by \(C_L m^3\sum a|f|^2\). This explicitly distinguishes a paid lower inverse power from a failed higher inverse power, without equating \(\omega\) to the project's \(\sigma\)-variable \(s\).

## 3. Check and next decision

The [independent exact matrix audit](verify-dynamic-seam-dirichlet-2026-12-16.mjs) uses prime-field inversion, PDE-style nearest-neighbor matrices and explicit seam Schur inversion to verify the cross covariance for several masses, grids and temporal parameters. It also checks the analytic rational zero-resolvent residue via rank-one regularization on independent small rings and verifies the constant-extension mechanism. These fixtures audit algebra and are not numerical simulations of Wilson. The elementary Gaussian comparator is not a priority claim.

This refutes the next generic route from conditional locality or a Dirichlet gap to even plateau-subtracted ambient infrared control. Maxwell and the logarithmically soft test remain separate checks, as do hidden states, coherent nonabelian transport, exceptional relative amplification, true Wilson stress normalization, and the extensive gapped thermal control. Do not infer a Wilson lower bound or physical source norm from this example. For the actual normalized scalar source, the next useful test is an interacting estimate on its projection onto genuinely shared seam innovations (including their original-period covariance), or a proved orthogonality with a quantified leak that pays the weighted dyadic target. Merely strengthening conditional contraction cannot pay this term.
