# Rigidity of exact diagonal-kinetic invariants in compact SU(2) Wilson dynamics

December 14, 2026 UTC · Track A C/D1 · exact base 79a23f27bb1542ffda461d336ca8e1fe182d3e03. Nonaliasing periodic connected cubic spatial lattice as used for the actual compact Wilson clock, with side lengths at least eight. Positive electric and magnetic coefficients. This statement concerns exact invariance in a declared local ansatz, not a lower on positive Bohr frequencies or a classification of the entire zero sector.

**Result.** Both for the actual finite spatial quantum Hamiltonian and on its actual classical Gauss quotient, the only conserved energy-like mark with fixed edge-diagonal quadratic kinetic weights and an arbitrary smooth gauge-invariant configuration correction is a constant plus a constant multiple of the true Hamiltonian. In particular the native moving energy density cannot be an exact conserved operator of this form, apart from a staggered spatial profile which is a literal zero mark. A two-neighboring-plaquette curl isolates each original electric weight. The proof pays the otherwise singular Abelian test by approaching it through actual principal non-Abelian configurations with the test momenta still horizontal. It does **not** show that the zero-frequency projection of that moving operator is small or belongs to this ansatz.

## 1. Same Wilson Hamiltonian and exact conservation question

The physical quantum Hamiltonian at the spatial regulator (dimensionless original-period units) is
\[
 A=h^2 K+zW,\quad K=\sum_e C_e,\quad W=\sum_p(1-\operatorname{tr}U_p/2),\quad h,z>0.
\]
This is the [original compact Hamiltonian](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) in the normalization used by the [actual Wilson hot clock](2026-12-14-wilson-hot-gauss-dynamics.md). \(C_e=-\Delta_e\) are the commuting round single-link Casimirs, restricted with full Gauss invariance. Consider
\[
 Q=h^2\sum_e w_e C_e+V(U)
\]
with fixed real \(w_e\) and smooth real gauge-invariant \(V\). Assume its commutator with \(A\) vanishes on the invariant smooth core. The classical statement replaces \(h^2 C_e\) by \(|p_e|^2\), with \(p\) in the zero-charge horizontal fiber, and assumes conservation in the actual classical invariant Gibbs \(L^2\) space (a smooth polynomial of degree two in momenta). Denote \(D_w\) the real diagonal multiplication by \(w_e\) on the product Lie-algebra tangent directions.

In the quantum calculation the only nonzero commutators are Casimir with multiplication. Their exact first-order symbol, divided by \(-2h^2\), is the horizontal pairing of \(\nabla V-z D_w\nabla W\) with the test gradient. On every principal quotient chart, local smooth invariant test functions have arbitrary horizontal gradients at a point; take a smooth cutoff in the quotient and lift it to the principal stratum, extending by zero outside its compactly supported chart. Hence
\[
 dV_U(v)=z\langle D_w\nabla W,v\rangle,\qquad D_U^*v=0
 \tag{1}
\]
at every principal configuration. Classically this is the same conclusion from the exact Poisson bracket \(2\langle p,\nabla V-z D_w\nabla W\rangle\), since free kinetic flow conserves each link energy and true reduced conditional momentum is a Gaussian with full support in its horizontal space. If the bracket vanishes only in thermal \(L^2\), positivity of the position density and continuity on the principal bundle give (1) there.

The expression (1) is a local integrability requirement for the **original** potential \(V\); we do not assume \(D_w\nabla W\) itself is horizontal or globally exact. It is not legal to take a general horizontal limit without checking the Gauss rank at singular configurations.

## 2. The singular-slice check with actual non-Abelian nearby configurations

Take all link configurations in a fixed common maximal torus, \(U_e=\exp(\theta_e X)\), for a unit direction \(X\) and a \(2\pi\)-period in the round normalization. Choose any two elementary plaquettes \(p,q\) that share exactly one edge. Write \(c_p,c_q\in\{0,\pm1\}^{E}\) for their signed edge boundary vectors. The vectors with Lie-algebra components \((c_p)_e X\), \((c_q)_e X\) are genuine horizontal: along any of these incident links the adjoint fixes \(X\), and the scalar incidence divergence is zero at each vertex.

To use (1) for these two specified vectors, choose two remote elementary plaquettes with distinct private edges, avoiding the support of the tested face pair and the connecting base paths to their loops. Such choices exist on the stated nonaliasing cubic lattice, for example in a slice outside the small coordinate neighborhood occupied by \(p,q\); choose base paths avoiding the two private edges. Vary only the private edge in each remote loop. At fixed other links the corresponding based holonomies vary submersively and independently, since each varied edge is traversed exactly once in its own loop and does not occur in the other expression. Arbitrarily small variations can make the two based holonomies noncentral and noncommuting, even when the originals were central. Their simultaneous centralizer is just the SU(2) center, so these are principal configurations for the effective gauge action. The links supporting both original tested vectors have not changed; therefore these very vectors are horizontal along the entire approximating sequence. Taking the limit in (1) proves the two directional identities on the whole Abelian torus of original link angles. This step does not assert that all extra horizontal directions at a singular point can automatically be approximated.

## 3. An exact two-face curl isolates a single edge weight

On that Abelian torus the original plaquette angles are \(c_r\cdot\theta\), so
\[
 W(\theta)=\sum_r(1-\cos(c_r\cdot\theta)).
\]
At a torus configuration its link gradient is axial: transverse variations have zero trace to first order, since the remaining word is diagonal in the chosen common torus. Thus the right side of (1) along a specified torus direction \(v\) is precisely \(\omega(v)=z\sum_r\sin(c_r\cdot\theta)\langle v,D_w c_r\rangle\).

The directions \(c_p,c_q\) commute as constant vector fields on the angle torus. The smooth scalar \(V\) forces \(D_{c_p}\omega(c_q)-D_{c_q}\omega(c_p)=0\). But that curl is
\[
 z\sum_r\cos(c_r\cdot\theta)
 \{\langle c_p,c_r\rangle\langle c_q,D_wc_r\rangle
       -\langle c_q,c_r\rangle\langle c_p,D_wc_r\rangle\}.
 \tag{2}
\]
Different elementary plaquettes give different characters up to overall sign on the unquotiented angle torus. This is exact at the nonaliasing lattice: each has its own four-link support, with one orientation used in \(W\). Averaging the product of (2) with \(\cos(c_p\cdot\theta)\) therefore isolates its \(r=p\) coefficient. If the shared edge is \(e\) and \(s=(c_p)_e(c_q)_e=\pm1\), this coefficient is
\[
 4zs\left(w_e-\frac14\sum_{l\in p}w_l\right).
 \tag{3}
\]
This also gives a quantitative \(L^2\) curl witness on the **angle test torus**, at least the coefficient magnitude divided by \(\sqrt2\). It is not a lower in the original thermal link norm, since the Abelian slice is singular and negligible there.

For every edge of \(p\) one can choose a neighboring plaquette sharing just that edge; hence all four edge weights of every face agree. All outgoing coordinate edges at a site now have their common face value, and every face transports that value to the adjacent site's other outgoing edges. Connectivity gives \(w_e=w\) everywhere. Returning to (1), \(\nabla(V-zwW)\) vanishes horizontally on the principal set, and vertically by gauge invariance. The principal set is dense (two independently variable based loop holonomies force it), so the original product gradient vanishes everywhere. The connected product configuration space gives \(V=zwW+\text{constant}\). Conversely this is exactly a multiple of the true Hamiltonian plus constant in the corresponding quantum or classical setting. No continuum, hot, weak-coupling, perturbative truncation or ergodic hypothesis was needed for this classification; the classical assertions use the stated actual reduced Gibbs law.

## 4. Consequence for the original energy-density plateau, and what it does not imply

In the native spatial packet \(w_{xy}=(f_x+f_y)/2\). For its energy density, if all these equal \(w\), along every edge \(f_y-w=-(f_x-w)\); connected even periodic spatial graphs give precisely a constant plus a staggered checkerboard profile \(f_x=w+c(-1)^{x_1+x_2+x_3}\). The checkerboard part produces zero edge and face weights; the constant part gives the original Hamiltonian times \(w\). In particular ordinary nonzero near-rest Fourier modes are not conserved in this ansatz, at **any positive coupling on the exact regulator**. The corresponding signed mark is also not conserved unless it is the literal zero mark: its remaining spatial constant case has \(V=-zw W\), unlike the required \(+zw W\) for \(w\ne0\).

This eliminates a local diagonal-kinetic **identification of the full moving energy as an exact invariant**. It does not eliminate the projection of that mark onto a different invariant, which can be nondiagonal in link momenta, highly nonlocal, or a quantum operator with no such finite symbol. A conserved nonlinear function of the total energy is outside the ansatz and was never excluded. Nor does noncommutation bound the positive fraction uniformly when gaps and matrix entries become tiny. It cannot substitute for actual positive shell control or the physical normalization and limit order of the scalar stress.

The result is consistent with the pinned harmonic counterexample: a gapped coupled system can have order-one positive density weight arbitrarily close to zero while no nontrivial moving density is exactly conserved. At \(z=0\), by contrast, each electric link Casimir is conserved and (3) is identically zero. Both cases are mandatory checks. Maxwell response, hidden light states and logarithmically soft densities do not become excluded; the curl is a structural obstruction on a restricted operator family, not a mass-generation criterion.

**Decision.** Abandon the hypothesis that a different smooth static potential can restore exact conservation of the diagonal moving energy at finite coupling. A decisive next question is whether the **full** equal-energy projector can generate an order-one overlap with it through genuinely nonlocal/mixed-momentum invariants, or whether an original normalized positive low-frequency estimate can bypass that question. Neither extending this local classification to another small polynomial ansatz nor presuming full ergodicity will answer it.

[Independent finite checks](verify-wilson-diagonal-invariant-2026-12-14.mjs) verify 6,144 neighboring-face curl coefficients, 107 full local-force finite differences, 2,139 distinct neighboring Fourier-mode checks and 3,072 checkerboard cancellation cases. They support the derived incidence/curl rules, not a simulation of the invariant sigma-field. No calibrated inverse-5/2 moment, common threshold, external referee or novelty claim.
