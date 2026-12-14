# Actual hot Wilson magnetic weight in the retained pendulum band

December 14, 2026 UTC · Track A C/D1 A1 · exact base 9fe29e027aa1471ad2ba6528fea80b55229139f1. Full compact SU(2) Gauss law on cubic tori (\(4\mid L,\ L\ge8\)). Original \(B\); time continuum first and then the hot electric limit at each fixed spatial lattice. Only then take weak positive \(z=Bg\). This is an actual interacting **local magnetic** spectral result in the hot clock \(u=B\omega/\sqrt{B\Delta}\), not an absolute-frequency or signed continuum stress claim.

**Advance.** Retaining one genuine simple resonance of the Wilson plaquette produces pendulum motion over times of order \(z^{-1/2}\). Its source overlap gives a matching magnetic spectral band of squared weight of order \(\sqrt z\) between positive multiples of \(\sqrt z\) in the actual interacting hot-clock spectrum. The upper is spatial-volume uniform; the lower constants and choice of band are fixed-torus. In particular the \(z^{1/4}\) amplitude scale found by the previous first-force bound is not just an error of that proof for a local magnetic mark. A full signed native stress estimate on this band does not follow.

## 1. First sharpen the actual low-ball upper

Use the original interacting reduced Gibbs law \(\pi_z\), \(K=\sum_e I_e^2\), \(I_e=|p_e|\), \(F_q=\frac12\operatorname{tr}U_q\), \(P=\sum_qF_q\), \(L_0=\{\cdot,K\}\) and \(L_z=L_0+zV\), \(V=\{P,\cdot\}\). For a target face \(p\) use the [two-cycle free small-ball estimate](2026-12-14-wilson-hot-two-cycle-resonance.md) and the [sharp first-force estimate](2026-12-14-wilson-hot-neutral-regeneration.md):
\[
 F_p=L_zY_T+A_T-zVY_T,\qquad
 \|A_T\|_{2,\pi_z}\le CT^{-1/2},\quad \|VY_T\|_{2,\pi_z}\le CT^{3/2}.
\]
There is also a stronger thermal estimate than the deterministic bound on \(Y_T\). Each of its sixteen coefficients has multiplier \(h_T(\lambda)=-\int_0^T (1-t/T)e^{it\lambda}\,dt\) with \(|h_T|\le\min(T/2,2/|\lambda|)\). The proved \(\Pr_{\pi_z}(|\lambda|\le b)\le Cb\) for \(0<b\le1\) pays its squared norm by \(CT\) using the inner interval \(1/T\) and dyadic annuli. Bounded coefficient norms and the finite sum give \(\|Y_T\|_{2,\pi_z}\le C\sqrt T\). Thus if \(\mu_{z,p}\) denotes the two-sided spectral measure of the actual centered face under \(L_z\),
\[
 \mu_{z,p}([-\ell,\ell])^{1/2}
 \le C(T^{-1/2}+\ell\sqrt T+zT^{3/2}).
\]
Take \(T=1/\max(\ell,\sqrt z)\) if \(0<\ell,z\le1\) and use boundedness of \(F_p\) when \(\ell\ge1\). Uniformly on the admitted tori and all \(\ell>0\),
\[
 \mu_{z,p}([-\ell,\ell])\le C(\ell+\sqrt z).                    \tag{1}
\]
No spatial susceptibility, missing exterior mean or changed Gibbs state is used. Equation (1) still has a fixed-\(z\) constant near zero and cannot pay the physical inverse moment.

## 2. Isolate a genuine simple resonance in the real Gauss phase space

Set \(\varepsilon=\sqrt z\) and \(\lambda=2\sum_{e\in p}n_e I_e\) for the orientation signs \(n=(1,1,-1,-1)\) on a target \(xy\) face. At the [previous regular Gauss configuration](2026-12-14-wilson-hot-neutral-regeneration.md#4-a-true-gauss-resonance-with-nonzero-weight-and-sharp-lower), the links in a collar are identity, two distant holonomies with distinct axes kill the parallel-vector stabilizer, and the target four stored momenta are collinear of magnitudes \((1,4,2,3)\). Thus \(\lambda=0\), only this pair of target modes vanishes, and its complex Fourier amplitude \(A=F_{p,n}\) is \(1/2\).

Improve the chosen phase point so every Fourier frequency of each *other* face sharing a target edge is nonzero and all momenta on these local faces are nonzero. The same construction permits any additional fixed list of faces in this collar. Work with scalar currents in the common Lie direction so the local Gauss constraints are exactly the ordinary divergence. For a tested face \(q\ne p\), pick an edge in \(q\setminus p\), and use one of its two outside plaquettes perpendicular to the plane of \(q\). Each of the two touches \(q\) only in the chosen edge. At least one avoids every edge of \(p\): its three remaining edges lie in or extend into the respective positive or negative side of the plane of \(q\); a single elementary plaquette not containing the chosen edge cannot extend to both sides. This witness changes the chosen edge of \(q\) independently of all the other edges of \(q\) and all of \(p\). Nonzero momenta can be arranged by these independent directions for any tested edge outside the target. On each nonzero sign chamber the undesired signed magnitude equalities are then finitely many proper hyperplanes on the available current space. Avoid them by a small perturbation without changing the target magnitudes. These witnesses use only a bounded collar: the relevant faces sharing a target edge lie within one unit in each transverse coordinate and the avoidance witness adds at most one. The two distant holonomies can be placed around \((4,4,4)\) in coordinates with target at the origin, away from all these local paths. Generic changes in the collar preserve the chosen target amplitude because they leave its four momenta and links fixed.

The relevant frequencies, nonzero target amplitude, and independent variation of \(\lambda\) therefore persist in an open chart of the regular Gauss surface (with the other frequencies uniformly separated from zero by a chart-dependent constant). This is a positive-density chart for \(\pi_0\); \(\pi_z/\pi_0\to1\) uniformly at **fixed** volume by bounded \(W\), so volumes of its momentum slabs have the same lower order for small \(z\). Choose a compact subchart on which \(|A|\) is near \(1/2\) and its phase is near zero, and restrict \(\lambda/\varepsilon\) to a fixed small interval about \(1\). The resulting set has \(\pi_z\) mass at least \(c_L\varepsilon\), by the nonzero derivative of \(\lambda\) along a target-edge witness and the inverse function theorem. This statement has no volume-uniform lower.

## 3. Actual resonant evolution, retaining all forces

At nonzero momentum the \(I_e\)-angles are Hamiltonian circle actions; the trace harmonics have weights \(\pm1\) as in the preceding correction proof. Write \(A=a e^{i\phi}\). Along the full interacting trajectory,
\[
 L_z A=i\lambda A+z\{P,A\},\qquad
 L_z\lambda=2iz\sum_{q,m} (n\cdot m) F_{q,m}.
\]
Here extend \(n,m\) by zero outside their plaquettes. Only faces sharing a target link occur in the second identity. The terms for \(q=p,m=\pm n\) are \(-4|n|^2 z a\sin\phi\). For all local edges of these faces, \(I_e\) has drift \(O(z)\) because \(L_0 I_e=0\) and the true full momentum force has bounded components. The amplitude \(a\) has drift \(O(z)\) because \(L_0 |A|=0\) and its local derivatives are bounded away from zero momenta and \(A=0\). These bounds persist for times \(|t|\le S/\varepsilon\) by a first-exit argument in the nonzero-momentum/frequency thresholds. They do not require the link configurations or the fast angles to stay in their initial coordinate chart. The \(\phi\) coordinate can be continuously lifted while \(a>0\).

In slow time \(s=\varepsilon t\), write \(y=\lambda/\varepsilon\). Then \(\phi'=y+O(\varepsilon)\), and \(y'=-4|n|^2 a\sin\phi\) plus all the truly present nonresonant terms. A nonresonant \(F_{q,m}\) in this list solves the exact bounded identity \(L_z C_{q,m}=F_{q,m}+z V C_{q,m}\), \(C_{q,m}=F_{q,m}/(i\lambda_{q,m})\), with \(C_{q,m},V C_{q,m}\) uniformly bounded along the indicated short slow interval. The denominator is controlled by the drift of the relevant \(I_e\)'s; the force appearing in \(VC_{q,m}\) includes all neighboring faces, and coefficient derivatives are bounded there. Integrating in \(s\) makes the fast terms \(O_S(\varepsilon)\), including against any fixed smooth time weight by one integration by parts. Also \(a(s)=a(0)+O_S(\varepsilon)\). The integral equations and Gronwall give an \(O_S(\varepsilon)\) discrepancy from the pendulum with the same initial \(\phi,y\):
\[
 \phi'=y,\qquad y'=-4|n|^2 a(0)\sin\phi.                       \tag{2}
\]
This is a finite-time averaging estimate along actual compact Wilson flow. It does not assert global persistence of an invariant island, cancellation of repeated near-resonant encounters, dominance in Gibbs probability, or integrability of the full interacting model.

## 4. Convert the retained motion to actual spectral weight

For the reference initial data \(\phi(0)=0,y(0)=1,a(0)=1/2\), the shadow signal \(2a(0)\cos\phi(s)\) in (2) has second derivative \(-1\) at zero, so it is not constant. Choose two disjoint smooth real unit-integral time pulses, one supported close to zero and one at a fixed small positive time where the signals differ. Their difference \(b(s)\) has integral zero. By continuous dependence the difference of the shadow integrals stays separated from zero on a sufficiently small common initial subchart of the slab above. The actual target trace's nonresonant harmonics have time-weighted integral \(O_S(\varepsilon)\) by the same bounded identity, while its resonant part is \(2a\cos\phi\) and obeys (2). Thus, on a set of unchanged thermal probability at least \(c_L\varepsilon\),
\[
 \left|\int b(s)F_p(\Phi_z^{s/\varepsilon})\,ds\right|\ge c_L'>0
\]
for all sufficiently small \(z>0\). This is a pointwise bound on the **complete local magnetic mark**, not on its surrogate or an assumed conditional fluctuation only. The positive \(L^2\) pairing has no cross-sign loss from states outside this set. Let \(g(v)=\int b(s)e^{ivs}\,ds\). By the invariant Gibbs Koopman spectral theorem, centering immaterial since \(g(0)=0\),
\[
 \int |g(u/\varepsilon)|^2\,\mu_{z,p}(du)\ \ge c_L''\varepsilon. \tag{3}
\]
It does not by itself localize positive spectral weight, so pay both omitted ranges. For \(|u|\le\delta\varepsilon\), use \(|g(u/\varepsilon)|\le C_b \delta\) and (1) to bound the contribution by \(C\delta^2(1+\delta)\varepsilon\). For \(|u|\ge R\varepsilon\), use arbitrary polynomial decay of \(g\) and (1) on dyadic \(u/\varepsilon\) annuli to bound it by \(C_j R^{1-2j}\varepsilon\), \(j\ge2\) and \(R\ge1\). Choose fixed \(\delta_L>0,R_L<\infty\) so those bounds together use less than half of (3). The remaining positive-frequency part is half the two-sided one: the real stationary face has a symmetric measure. By bounded \(g\) and (1),
\[
   c_L\sqrt z
   \ \le\ \mu_{z,p}\big([\delta_L\sqrt z,R_L\sqrt z]\big)
   \ \le\ C(1+R_L)\sqrt z ,\qquad 0<z<z_0(L).                 \tag{4}
\]
The upper estimate in (1) is uniform in the torus, while (4)'s lower, band choice, and admissible \(z\) need not be. An exterior equilibrium approximation or an identification of auxiliary angles with physical Hamiltonian energies would not justify (3); the proof uses finite-time trajectories and spectral measures of the **actual** \(L_z\). The hot-clock theorem at fixed \(z,L\) passes this lower to a slightly enlarged open interval in the ordered quantum hot limit by weak convergence.

**Scope and next test.** This result pays and measures the retained simple resonant core rather than lengthening a free approximation. The lower is for one fundamental magnetic face. It gives no lower or upper for the complete signed physical trace from such a magnetic lower: local kinetic and moving energy contributions can cancel it. The upper separately improves the same earlier timelike, momentum-averaged literal signed estimate to \(Cz(\sqrt\ell+z^{1/4}+R_{\rm mask})\) in amplitude by the unchanged energy-current argument. None controls spatial aggregation at a selected interacting momentum, multiple/dense resonances, very soft positive weight at fixed \(z\), or a common gap. In original \(B\omega\) units the band in (4) is \(\sqrt{B\Delta}\sqrt z\), shrinking in the ordered comparison. The Maxwell, gapped extensive, logarithmically soft and hidden-state controls all remain compatible with this scope. The next useful test must either determine signed energy cancellation for a retained simple resonance in the original spatial geometry, or bound the measure and evolution of overlapping resonant networks. Merely repeating the free cutoff cannot discriminate these.

[Verification fixture](verify-wilson-hot-retained-pendulum-2026-12-14.mjs): 3,882 candidate collar faces, 15,456 outside-edge witnesses on two tori, exact signed resonance, six forced-pendulum comparisons at two step sizes, 625 scaling balances, 25 spectral-tail balances and six squared small-ball summations. The fixture is an algebra and averaging check, not a simulation of the full lattice or external review.
