# Fixed-dimensional local countertest for the surviving thermal neutral sector

December 12, 2026 UTC · Track A C/D1 · exact base 1d3d34ca7da63ebdfaefa8e99e45ac4648ad3632 · internal research only.

**Result.** One fixed four-state site space and uniformly bounded nearest-neighbor local terms suffice to combine: (i) a unique, uniformly gapped vacuum, (ii) strict local real-time evolution of the selected signed cells, (iii) a nonzero long-distance, zero-harmonic covariance carried entirely by actual separating-seam means, and (iv) a strictly **positive**, arbitrarily small original-period Bohr line of nonvanishing signed-source weight at every spatial Fourier mode. Site-dependent bounded coefficients even realize a prescribed soft continuum of positive frequencies, with no atom at zero in the dynamic part. Each cell is the exact logarithmic difference of two positive Hamiltonian parts. This strengthens prior countertests that used a growing local alphabet, nonlocal all-ones couplings or an entirely static comparison. It is not a counterexample to Yang–Mills: the local variables and total Hamiltonian here are explicitly different. In particular it does not settle the actual Wilson estimate.

## 1. Local Hamiltonian and complete signed derivative at the original period

Fix the designated original period \(B>0\), \(U>0\) and \(0<\epsilon_*\!<U/2\). Later let each \(\epsilon_i\) lie in \((0,\epsilon_*]\). The site Hilbert space is \(\mathbb C^2\otimes\mathbb C^2\). Let \(q_i\in\{0,1\}\) be the flag projection in the first factor, \(X_i,Z_i\) the Pauli matrices on the second factor, \(P_i^-=(1-Z_i)/2\). Operators at distinct sites commute. Put
\[
 z_A=1+e^{-BU},\quad d_i=B^{-1}\log\frac{1+e^{-2B\epsilon_i}}{z_A},\qquad d_*=
 B^{-1}\log\frac{1+e^{-2B\epsilon_*}}{z_A}>0.
\]
On a periodic square spatial graph take
\[
 H=J\sum_{\langle ij\rangle}(q_i-q_j)^2+
 \sum_i [(1-q_i)UP_i^-+q_i(d_i+\epsilon_i(1-Z_i))],
 \quad J>0 .
\]
All original terms of \(H\) commute. Local dimension, support and term norms are uniformly bounded. The exact ground state has every flag zero and every spin up, energy zero. Any other configuration either pays \(U\), or includes a flag of value one and pays at least \(d_*\). Thus the vacuum gap is at least \(\min(U,d_*)>0\), independently of volume and the positive \(\epsilon_i\). This is the actual quantum Hamiltonian gap, not a transfer or configuration update proxy.

Choose \(0<g<d_*/4\). Allocate half of each incident bond to the associated site, then split that amount equally between \(D_i\) and \(V_i\). For the on-site terms define
\[
 D_i^{\mathrm{on}}=(1-q_i)UP_i^-+
 q_i\{\tfrac12[d_i+\epsilon_i(1-Z_i)]+gX_i\},\quad
 V_i^{\mathrm{on}}=q_i\{\tfrac12[d_i+\epsilon_i(1-Z_i)]-gX_i\}.
\]
Both are nonnegative: on flag one their diagonal part is at least \(d_*/2\), whereas \(gX_i\) has norm \(g\). The split terms generally do not commute with one another on flag one. Their exact sum is \(H\). Indeed the admissible positive perturbation \(H(u)=\sum_i(e^{u_i}D_i+e^{-u_i}V_i)\) at \(u=0\) gives the same local signed marked derivative
\[
 S_i=D_i-V_i=(1-q_i)UP_i^-+2gq_iX_i .
\]
No magnitude is amplified as \(\epsilon_i\to0\); centering uses the genuine Gibbs law. We choose \(d_i\) once for the countertest at the given B; no dependence on a tilt or on an evaluation state is used. This is not a single model claimed to exhibit the same coexistence at all temperatures.

## 2. Gibbs flags are exactly the interacting zero-field Ising law

For any fixed flag configuration \(q\), the spin partition is
\[
 \prod_{i:q_i=0}(1+e^{-BU})\,
 \prod_{i:q_i=1} e^{-Bd_i}(1+e^{-2B\epsilon_i})=z_A^{|\Lambda|}.
\]
Thus the original-period flag marginal is exactly proportional to \(e^{-BJ|\partial q|}\), even for irregular \(\epsilon_i\). It is symmetric, so \(\mathbb P(q_i=1)=1/2\) without a volume limit. Spins are conditionally independent. Let \(m_A=U e^{-BU}/z_A>0\). The true conditional mean of \(S_i\), including at any imaginary time, is \(m_A(1-q_i)\). For different sites \(i,j\), the entire original Euclidean covariance is independent of time:
\[
 K_{ij}(\tau)=m_A^2\operatorname{Cov}(q_i,q_j)
 =\tfrac14 m_A^2\,\mathbb E[(1-2q_i)(1-2q_j)].
\]
The equality retains all flag configurations; offdiagonal flips on distinct sites cannot close together in the trace. Conditioning on the flags in two full separating spatial slices gives exact conditional independence between the marks in the two interiors. Thus the separated covariance is wholly the covariance of the actual two-seam means, not a residual conditional covariance. The real-time signed-cell commutator for distinct sites vanishes identically: \(q_iX_i\) rotates only under the on-site \(Z_i\) term, and no bond changes that rotation. More generally, since all the terms in H commute, evolving a general local operator can enlarge its support only to its nearest-neighbor shell. There is no real-time propagation estimate left to improve to fix this thermal static example.

For completeness take even \(L\) on an \(L\times L\) torus and \(BJ\) a sufficiently large **fixed** constant. The [Peierls contour argument](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/on-isings-model-of-ferromagnetism/C0584C5711BC3D25830B63A4C2F09609) gives an elementary lower independent of the separation \(i,j\) for all large L. Here are the periodic details. Resolve degree-four wall vertices in the dual lattice by fixed disjoint arcs so walls decompose into closed curves with total mod-two homology zero. For a specified set of edge-disjoint curves with mod-two sum zero, flip the spins of one primal region with that boundary. All indicated wall edges then agree, others are unchanged, and the flip is injective: the event costs at most \(e^{-BJ\sum|\gamma|}\). If there are no noncontractible curves and the two spins differ, some contractible wall encloses exactly one of them. For a fixed enclosed site the number of length \(\ell\) curves is at most \(C\ell^2 C_0^\ell\) by lifting to a planar walk around a lift of the site, choosing an edge within distance \(\ell\), and bounding the finitely many choices per step. The classical sum can be made less than \(1/8\) for the two sites by fixing \(BJ\) large. If there is any noncontractible curve, among their nonzero homology classes in \(\mathbb F_2^2\) some two or three have zero sum, since the total sum vanishes. An embedded essential simple curve on the torus has primitive nonzero class, hence nonzero mod two. Each member of the selected subset has length at least \(L\); a union count costs at most \(C L^6\,[C_0e^{-BJ}]^{2L}\) for \(C_0e^{-BJ}<1/2\). The exceptional probability vanishes with L. Altogether \(\mathbb P(q_i\ne q_j)\le1/4\) for all large L, yielding \(K_{ij}(\tau)\ge m_A^2/8\). No growing interaction strength, boundary pin, finite spin-sector conditioning, or extensive hot-state multiplicity built directly into one site is needed.

## 3. Positive thermal line, at arbitrary momentum and after plateau subtraction

For deterministic \(f\in\mathbb C^\Lambda\) with \(\sum_i|f_i|^2=1\), set \(S(f)=\sum_i f_i(S_i-\langle S_i\rangle)\). Define the positive oriented thermal spectral measure with source squared matrix elements, true forward Gibbs probabilities and strict physical frequency \(\omega=E_{\text{final}}-E_{\text{initial}}>0\). The diagonal piece and centering have no such entries. The \(q_i X_i\) piece on an up spin at flag one flips it down at energy \(2\epsilon_i\). All final states for different sites from any one initial configuration are orthogonal, even when the gaps coincide. Therefore, exactly,
\[
 \boxed{\quad
 \mu^{+}_{f}(d\omega)=2g^2\sum_i
 \frac{|f_i|^2}{1+e^{-2B\epsilon_i}}\,
 \delta_{2\epsilon_i}(d\omega).\quad}
\]
No thermal sector is dropped; the formula sums over every original thermal configuration, and exchanging endpoints produces the other Gibbs leg by detailed balance. For symmetric balanced square weights, multiply every displayed atom by \(e^{-B\epsilon_i}\), which is bounded below independently of volume. When all \(\epsilon_i=\epsilon\) the original Hamiltonian is translation invariant and \(f\) can be any normalized spatial Fourier mode, including any nonzero one. The line has weight at least \(g^2\) for all small positive \(\epsilon\), persists after projecting out **every equal-energy block**, and has any desired ratio \(\omega/|k|\) tending to zero at fixed nonzero allowed \(k\). An exact canonical vacuum gap and even strict locality do not give a thermal near-null response bound.

A genuinely gapless **non-atomic** variant uses \(|f_i|=|\Lambda|^{-1/2}\) and chooses the empirical distribution of \(2\epsilon_i\) to converge to a probability law on \((0,2\epsilon_*]\) with density proportional near zero to
\[
 \frac{\omega^{r-1}}{\log(e/\omega)},\qquad r>0 .
\]
Use \(\epsilon_*<1/2\) for this formula and a quantile grid, for instance. The dynamic limiting measure has no atom at zero, has every inverse moment of order \(s<r\), and has divergent inverse moment of order \(r\) by \(\int d\omega/[\omega\log(e/\omega)]\). The bounded analytic spectral multiplier \((1+e^{-B\omega})^{-1}\) does not change those facts; neither does symmetric balance. This heterogeneous sequence is not microscopically translation invariant, but its original flag marginal remains the same translation-invariant interacting Ising law, so the exterior static lower remains. The uniform single-line family above is separately exactly translation invariant. No equivalence between this comparator's \(\omega\) and the calibrated Yang–Mills \(s\) is asserted.

## 4. Consequence for a physical proof

The [original spatial susceptibility objection](2026-12-12-wilson-spatial-susceptibility-shell.md) used an exponentially large local matrix of hot doublets; the [high-harmonic result](2026-12-12-wilson-normalized-matsubara-tail.md) used separate commuting exterior and soft two-level controls. The present example combines the two obstructions in a fixed-dimensional, bounded-range *interacting* model with the same normalized Gibbs law and complete signed derivative. Locality, a vacuum gap, thermal moment control, high-harmonic suppression, sector neutrality as an abstract label, and subtraction of exact degeneracies are not sufficient hypotheses for the requested original-coupling inference. The missing ingredient must constrain the actual Wilson magnetic action and its source overlap on the coupled retained sectors. The local denominator here is positive and regular; no raw-loop perimeter attenuation or rare-event amplification made this obstruction. Maxwell remains an independent gauge-specific comparator. This Hamiltonian neither realizes the Wilson gauge curvature nor models its sign cycles or coherent non-Abelian field cost, and cannot establish a scalar lower or upper for the actual isotropic theory.

[Independent exact finite fixture](verify-local-gapped-vacuum-neutral-control.mjs) enumerates the four-state model on finite graphs, checks original trace/flag probabilities, all thermal single-spin lines with nonuniform coefficients and phases, actual conditional separation, the local positive split and uniform vacuum gap. The large-volume contour and logarithmic moment arguments are analytical; this is not an external referee or a lattice Yang–Mills simulation.
