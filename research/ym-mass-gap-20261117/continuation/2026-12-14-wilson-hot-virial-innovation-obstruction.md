# A dual kinetic obstruction to a bounded virial for the original hot Wilson stress

December 14, 2026 UTC · Track A C/D1 · exact base 5e18abd66fb009887297b93886f1e54b05a2b7ab. Actual original-period compact SU(2) Wilson zero-Gauss-charge Hamiltonian in the ordered hot limit: time continuum and then \(h=\sqrt{B\Delta}\downarrow0\) at each fixed spatial lattice, followed by comparing the spatial profiles. \(z=Bg>0\) is weak and fixed for the spatial comparison. Literal \(BH\) cell, not a calibrated continuum trace.

**Advancement.** The actual signed Wilson cell has a uniform two-time overlap with its kinetic innovation on a hot-clock interval of order \(1/z\). More decisively, testing a putative same-source dynamical cancellation against this innovation gives a quantitative lower on its residual: a thermal \(o(z^{-1})\) virial generator of bounded derivative cannot eliminate this component, even with an arbitrary static configuration correction. Subtracting almost exactly the moving energy density can defeat the test, but removes a separately established slow sector that is not known to be an exact zero mode. This rules out applying the familiar harmonic virial on its \(z^{-1/2}\) norm scale to the compact hot law. It does not bound the actual low-positive physical spectral weight.

## 1. Exact ambient test, including the Gauss law

Take the [actual Gauss-reduced clock and Gibbs law](2026-12-14-wilson-hot-gauss-dynamics.md), whose Hamiltonian is \(a(U,p)=\sum_e|p_e|^2+zW(U)\), with compact Wilson \(W=\sum_p(1-\operatorname{tr}U_p/2)\). Let \(L\) denote the skew generator of its invariant Koopman flow \(\tau_t\) on the reduced Gibbs \(L^2\) space. All norms and expectations in this note use that same law. The auxiliary variables, if used for a conditional expectation, are not evolved.

For a real, normalized \(f\) let \(T_f\), \(M_f\), \(H_f=T_f+M_f\), \(S_f=T_f-M_f\) carry the original edge-endpoint and face-corner weights. Put \(T_f^\circ=T_f-ET_f\), \(d_f=E(T_f^\circ\mid U)\), \(Y_f=T_f^\circ-d_f\), \(v_f=\|Y_f\|_2\); \(Q=I-E[\,\cdot\mid U]\) then gives \(Y_f=QT_f^\circ\). When needed \(Q\) can also remove auxiliary static radii because those are conditionally independent of the original momenta given U. The [actual compact horizontal loops](2026-12-14-wilson-hot-slow-density-innovation.md) give \(0<c_F\le v_f\le3/\sqrt2\) for smooth, nonzero, fixed-size normalized physical profiles \(f_x\propto a^{3/2}F(ax)\): the lower is pointwise conditional on U before averaging. The [native Gauss projector identity](2026-12-14-wilson-hot-native-kinetic-divergence.md) gives
\[
 \|d_f\|_2\le C\|\mathfrak D f\|_1=O_F(a^{1/2}),
 \qquad \|\nabla_{\rm lat} f\|_2=O_F(a).
\]
Here \(\mathfrak D\) is the unscaled scalar lattice Laplacian. The use of \(d_f\) does not differentiate a possibly singular connection Green function.

On the product cotangent flow the kinetic evolution conserves each link energy, so the true Wilson potential gives \(L T_f=-2z\sum_e a_e^f\langle p_e,\nabla_e W\rangle\). Gauge conservation preserves horizontality, and conditioning on U gives covariance \(P_U/2\) for \(p\). There are four incident plaquettes per edge with \(\|\nabla_e W_p\|\le1\). As \(\sum_e|a_e^f|^2\le3\|f\|^2=3\),
\[
 \|LT_f\|_2\le\sqrt{96}\,z.
 \tag{1}
\]
The original [local energy-density current](2026-12-14-wilson-hot-kinetic-annulus.md#2-the-original-energy-density-not-the-radius-becomes-a-slow-part) separately gives \(\|LH_f\|_2\le2\sqrt2\,z\|\nabla_{\rm lat}f\|_2\). Gauss constraints enter through a true orthogonal horizontal projector, not independent-link Gibbs dynamics. These identities are in the skew-generator domain because the fields are smooth upstairs and have polynomial momentum growth, with Gaussian moments and an invariant complete flow on finite energy sets.

## 2. Quantitative obstruction with arbitrary static corrections

Let \(G(U)\) be arbitrary square-integrable static multiplication, allowing dependence also on the conditionally independent auxiliary static variables. Let \(\gamma\in\mathbb R\) and \(V\in\mathrm{Dom}(L)\) be any real gauge-invariant thermal candidate generating a dynamical correction. Define the **original-source comparison residual**
\[
 R=S_f^\circ-\gamma H_f^\circ-LV-G(U).
\]
No source has been redefined to declare a smaller spectral answer. Since \(M_f\) is a position observable, exact conditional centering gives
\[
 \langle Y_f,S_f^\circ-\gamma H_f^\circ-G(U)\rangle=(1-\gamma)v_f^2.
\]
On the other hand, by skew-adjointness of the actual flow and \(Y_f=T_f^\circ-d_f\),
\[
 |\langle Y_f,LV\rangle|
 \le \|LT_f\|_2\|V\|_2+\|d_f\|_2\|LV\|_2.
\]
This step does **not** assert that \(Y_f\) itself is in the generator domain. With (1) it yields
\[
 \boxed{\;
 \|QR\|_2 \;\ge\;
 |1-\gamma|\,v_f-
 \frac{\sqrt{96}\,z\|V\|_2+C\|\mathfrak D f\|_1\|LV\|_2}{v_f}.
 \;}
 \tag{2}
\]
If the right-hand side is negative it is only trivial. No assumed upper on the unknown ambient magnetic susceptibility occurs in this inequality; neither conditional law approximation nor rare-field clipping is used. The result applies to any domain element, not just an assumed smooth local dilation.

For fixed weak \(z\), (2) excludes a small residual whenever the paid generator norm budget is sufficiently smaller than \(1/z\), the derivative budget stays spatially bounded, and \(|1-\gamma|\) stays away from zero. Along allowed ordered weak-\(z\) sequences this includes \(O(z^{-1/2})\) norm, as long as the spatial Laplacian debit times \(\|LV\|\) tends to zero and the quoted uniform lower and regular-profile bounds are retained. This is an operational scaling obstruction, not just the impossibility of an exact constant homothety on a compact space. It does not exclude a larger generator, a costly compensating residual, or a physical comparison outside this hot regime.

At rest \(\gamma=1\) subtracts an exactly conserved energy source. At nonzero wavevector this same operation subtracts the **original moving energy density**, for which the actual order-one slow innovation of the prior note remains. Showing \(LH_f\) small at small momentum does not make \(H_f\) stationary, and there is no basis here to subtract a possibly strictly positive part of it as “contact”. Other time-invariant functions are not the same as the admitted static multiplication \(G(U)\) and are not ruled out by (2).

## 3. Two-time overlap without differentiating the conditional mean

Let \(F_\gamma=S_f^\circ-\gamma H_f^\circ=2T_f^\circ-(1+\gamma)H_f^\circ\). Combining the two exact derivatives gives
\[
 D_\gamma:=2\sqrt{96}\,z+2\sqrt2\,|1+\gamma|z\|\nabla_{\rm lat} f\|_2
 \ \ge \ \|L F_\gamma\|_2 .
\]
Unitarity and the generator domain give \(\|\tau_t F_\gamma-F_\gamma\|_2\le |t|D_\gamma\). In particular,
\[
 \left|\langle Y_f,\tau_t F_\gamma\rangle-(1-\gamma)v_f^2\right|
 \le v_f|t|D_\gamma .
 \tag{3}
\]
For the full signed source take \(\gamma=0\). This shows a nonzero ambient overlap on \(|t|\le v_f/(2D_0)\), a time of order \(1/z\) for the bounded physical packet. The fixed-graph hot clock uses physical time \(Bt/h\), so the hot interval is not itself a fixed-coupling continuum time claim. On the enlarged static space the same inequality uses tests at the initial time and the original \((U,p)\) flow. In particular the cross-correlation is not a stress autocorrelation or a proof that its nonzero part is strictly positive in frequency; even its order-one overlap may include a zero line.

An independent version of the norm obstruction does not require any estimate of \(\|LV\|\) if there is **no arbitrary static correction**. Exact time integration and invariance yield \(\int_0^\tau \tau_t LV\,dt=\tau_\tau V-V\) as a Hilbert-space identity. Testing the residual against \(Y_f\), then applying (3) with the sign of \(1-\gamma\), gives for all \(\tau>0\),
\[
 \|F_\gamma-LV\|_2
 \ge |1-\gamma|v_f-\tfrac12\tau D_\gamma-\frac{2\|V\|_2}{\tau}.
 \tag{4}
\]
An appropriate \(\tau\asymp z^{-1}\) when \(\gamma\) is bounded and separated from 1 makes this obstruction uniform after spatial comparison. This version does not bound the conditional residual and must not be used after adding arbitrary \(G(U)\). Its significance is that making a generator oscillate rapidly is not a way to evade the thermal norm obstruction with no other correction.

## 4. Falsification and research decision

The noncompact harmonic example \(a=p^2+zq^2\) really has \(V=pq/2\) and \(LV=p^2-zq^2\). At its original Gibbs law \(\|V\|=1/(4\sqrt z)\), but \(\|LT\|=2\sqrt z\), **not** \(O(z)\): the force is evaluated on thermal \(q\) of scale \(z^{-1/2}\). Thus the compact uniform-force argument does not falsely rule out harmonic cancellation. The general Hamiltonian calculus is ordinary [Liouville and virial calculus](https://academic.oup.com/book/43937/chapter-abstract/368894573); the new item is pairing it with the actual co-closed compact Wilson kinetic innovation and price. The previously established pinned harmonic moving-density example distinguishes energy and signed positive-frequency mass; it remains compatible with weak coupling not described by this compact force bound.

Frozen or very slow motion can have the overlap (3), and hidden low-energy states, logarithmically soft spectra and Maxwell thermal modes are not excluded. Neither a nonzero dynamical probe nor the refusal of a bounded correction proves mass generation. All compact nonflat configurations were retained in the estimate, but its hot ordered limit and literal source normalization prevent transfer to the physical asymptotic freedom ray. Raw perimeter attenuation, contact susceptibility and calibrated stress renormalization are different and still unpaid.

**Pivot.** Do not attempt a second small-norm harmonic-style virial or a stronger global dilation. If the route survives, it must price a genuinely \(z^{-1}\)-scale or otherwise expensive collective corrector in the *actual* low-positive projection, or establish a different magnetic mechanism while preserving the uncompensated moving-energy contribution. Nothing here closes inverse-5/2, null exclusion, common threshold or the continuum construction.

[Verification script](verify-wilson-hot-virial-innovation-obstruction-2026-12-14.mjs): 512 independent finite-dimensional conditional-innovation bounds and 512 time-integrated boundary/cutoff checks on skew generators with large static components, plus 72 harmonic identity/force-scale checks. These do not simulate a growing Wilson lattice or externally referee the analytic argument.
