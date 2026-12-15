# The actual retained rest-stress pressure is controlled in a growing hot-volume window

December 15, 2026 UTC · Track A C/D1 · Base d7f9162456a01db63e6f6a5e8c9c6e896ef36bfa. Same compact SU(2) Wilson tori, exact Gauss Gibbs hot law, original period and ordered time and hot-electric limits. Let \(N=|\Lambda|\) be the number of spatial vertices. Constants are independent of \(N\) and small real \(z\) under the stated regulator; the estimate itself has an explicit \(N\)-debit.

**Result.** Write \(B_z=Q_zP=\partial_z\mathcal W_z\) for the exact retained magnetic term in the flat original signed source. For every \(2<s<3\),
\[
 \frac{\|L_z B_z\|_2}{\sqrt N}
 \le C_s(|z|^2+|z|^5 N^{(4-s)/4}).
\]
The first term is the actual angular innovation; the second is the surviving Poisson drift, estimated using conditional momentum reversal, analytic locality, and inverse-length moments. On the actual strict band \(|u|\asymp\sqrt{|z|}\), the contribution of \(2zB_z/\sqrt N\) to the original rest-stress norm is \(O_s(|z|^{5/2})\) whenever \(N\le |z|^{-12/(4-s)}\); for example \(s=5/2\) permits \(N\le |z|^{-8}\). The direct rest decomposition uses \(P=(1-Q_z)P+B_z\) before the actual projector. This theorem does **not** bound the first term of that decomposition on the same band, nor the distinct paired-resolvent mean in the previous construction. It controls a genuine source component rather than a substitute free energy.

## 1. Local pressure derivatives, using the actual orbit pressure

Use the [prior Gibbs identity](2026-12-15-wilson-hot-retained-free-energy.md):
\(\mathcal W_z=\log\Pi e^{zP}\) at a fixed retained angle orbit, \(Q_z L_z B=\{\mathcal W_z,B\}\) for an invariant \(B\), and \(L_0 B=0\). Define \(C_z=B_z-2\mathcal W_z/z\), with its analytic extension at \(z=0\). The same global half-turn assignment on the even spatial torus reverses every face and thus makes \(\mathcal W_z\) even in \(z\); it also does so for **any subset of faces**, with no change of retained phase point. Thus \(\mathcal W_z=O(z^2)\), \(B_z=O(z)\), \(C_z=O(z^3)\) in the rooted derivative estimates below. In particular \(Q_zL_z B_z=\{\mathcal W_z,C_z\}\), exactly. This does not postulate that \(\mathcal W_z\) and \(B_z\) commute.

Here are the required local analytic estimates. For differentiating at a fixed stored link \(e\), telescope the derivatives of the pressure in successive face balls about the faces touching \(e\). A derivative in the group variable or in the normalized axis of \(e\) roots the cluster on that star. In the [existing bounded-polymer proof](2026-12-15-wilson-hot-cubic-retained-pair-current.md), the difference of successive balls retains only clusters reaching the new shell, which costs \(Ce^{-cR}\) on a fixed complex \(z\)-disk by the size-weighted [Kotecký–Preiss criterion](https://www.math.ucla.edu/~biskup/290k.1.24w/PDFs/Kotecky-Preiss.pdf#page=1). For a second axis or group derivative, simultaneously perturb at most two local factors' inputs in fixed-radius analytic circle or unit-quaternion charts. If both derivatives act at the same edge, use a two-parameter composition of the same local chart; the chart sizes and group multiplication bounds remain uniform. Every face factor touched still has a uniformly bounded holomorphic extension and the adjacency graph is unchanged. Cauchy in these small disks and in \(z\), after using exact even parity and zero constant term for each truncated pressure, gives the rooted bounds with up to one further derivative in a normalized axis or group direction: \(C |z|^2 e^{-cR}\) for \(\mathcal W_z\), \(C|z|e^{-cR}\) for \(B_z\), and \(C |z|^3 e^{-cR}\) for \(C_z\). The \(\partial_z-2/z\) operation kills every quadratic coefficient before this estimate, including that of every truncation. A momentum derivative replacing one axis derivative costs \(C/I_l\), with its second derivative costing \(C/I_l^2\). Angle averages do not depend on the lengths themselves, except through these unit-axis differentiation factors. The truncated pressures are devices in the exact convergent expansion, not replacements of the interacting law. At fixed \(R\) their derivative supports have polynomially bounded cardinality and overlap.

## 2. Paid innovation and singular but odd compressed drift

Just as for \(\mathcal W_z\), \(\partial_{p_e}B_z\) is independent of other links' angles when viewed on the gauge orbit's angular lift: differentiating an invariant identity in \(p_e\) commutes with every other link's rotation because those maps have no \(p_e\) dependence. Its full orbit envelope is \(C|z|/I_e\) by section 1. Thus \(V B_z\) is a sum of bounded-angular-footprint force products with that envelope. Conditional angular covariance and the actual inverse-square moment give
\(\|(1-Q_z)L_zB_z\|_2\le C |z|^2\sqrt N\), including all momenta. A smooth small-length cutoff justifies the generator domain on each fixed graph exactly as for \(\mathcal W_z\) (use an inverse moment strictly above two for its derivative term).

For the compressed part, write the cotangent Poisson bracket as a sum over stored links. The terms at \(e\) pair a group derivative with a momentum derivative, or pair two momentum derivatives multiplied by \(p_e\) in the Lie-Poisson term. Apply this bracket at \(e\) to the two pressures on each successive ball, then telescope the *products* in the ball radius. This gives \(\{\mathcal W_z,C_z\}=\sum_{e,R} J_{e,R}\) with exact local supports and envelopes
\[
 |J_{e,R}|\le C |z|^5 e^{-cR}/I_e,\qquad
 |\partial_{p_l} J_{e,R}|\le C |z|^5 e^{-cR}
                  (I_e^{-1}I_l^{-1}+\mathbf1_{e=l} I_e^{-2}).
\]
Derivatives outside the root ball vanish. The \(p_e\) factor in the Lie term leaves exactly one inverse \(I_e\); differentiating it is covered by \(I_e^{-2}\). Each truncated pressure is even under simultaneous \(p\mapsto-p\) at fixed \(U\): reverse all angle parameters. That reversal is anti-symplectic, so **each** root bracket is odd. Given the actual compact links \(U\), the true horizontal Gaussian is symmetric; every root has conditional mean zero, including after multiplying by an even length cutoff. This does not assume anything about covariance of the retained compact position fields.

Use smooth cutoffs equal to zero below \(\epsilon\) and one above \(2\epsilon\) on each root support. For the discarded terms, use the true [inverse length moments](2026-12-15-wilson-hot-three-cycle-angular-gradient.md) with \(2<s<3\). Without independence, Hölder gives
\(E[I_e^{-2}\mathbf1_{I_l<2\epsilon}]\le C_s\epsilon^{s-2}\);
probability and inverse moments are taken in the unchanged law. Thus the sum of discarded norms costs \(C_s |z|^5 N\epsilon^{(s-2)/2}\) after the exponentially weighted polynomial support cost. On the retained terms use \(I_e,I_l\ge\epsilon\) and
\(I_e^{-2}I_l^{-2}\le (I_e^{-4}+I_l^{-4})/2\); each truncated inverse fourth moment costs \(C_s\epsilon^{s-4}\). A differentiated cutoff similarly costs \(\epsilon^{-1}I_e^{-1}\) on its transition annulus, with squared expectation bounded by \(C_s\epsilon^{s-4}\) by the same mixed-event inequality. Conditional Gaussian Poincaré, zero conditional mean, and bounded support overlap at each radius give \(C_s |z|^5\sqrt N\,\epsilon^{-(4-s)/2}\) for the retained sum. The square-gradient calculation uses \(\|\mathrm{Cov}(p\mid U)\|\le1/2\) and then anneals \(U\); no conditional Gaussian nondegeneracy is assumed. Balance at \(\epsilon=N^{-1/2}\). The resulting norm divided by \(\sqrt N\) is \(C_s |z|^5 N^{(4-s)/4}\), proving the claimed growing-volume debit.

## 3. Spectral consequence and limits

Spectral calculus for the actual skew generator gives
\[
 \big\|\mathbf1_{\{|u|\ge\eta\}}(-iL_z) (2z B_z/\sqrt N) \big\|_2
 \le C_s(|z|^3+|z|^6 N^{(4-s)/4})/\eta.
\]
A positive strict band inherits this inequality; constants and the Hamiltonian do not contribute away from zero. The result is no stronger than stated: a fixed small \(z\) with \(N\to\infty\), or an increasingly small frequency at fixed \(z\), is not controlled by this growing-window argument. It neither imposes a spectral gap nor pays the normalized inverse-5/2 moment or the full original stress. It is consistent with Maxwell, log-soft spectra, hidden neutral propagation and finite-temperature soft lines in a gapped extensive model. This calculation exposes the next real obstruction: better square-summation of the singular odd root brackets (rather than merely expanding another coefficient) or a cancellation in the **complete** retained response at true physical scales.

[Independent fixture](verify-wilson-hot-retained-pressure-window-2026-12-15.mjs): three exact exponent balances and 315 oddness and homogeneity checks for a compact-axis cotangent-bracket model. These support the scaling and parity bookkeeping; the interacting inequality uses the analytic and Gaussian proof above, not the fixture. No external peer review.
