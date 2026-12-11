# The actual Wilson relative clock needed for a physical-shell comparison

December 11, 2026 UTC · Track A C/D1 · base 7b14aae0a477f4963ec0767eff42af770f4739ff.

**Result.** The [full quadratic near-light-cone estimate](2026-12-11-wilson-flat-annular-pair-count.md) can be transferred at **linear cost in a relative two-clock defect**, rather than the usual worst-case square-inverse resolution cost, because the reference itself has a linear collar bound. The two-clock defect is an exact weighted cross product of the original left and right Wilson heats. This gives a quantitative sufficient estimate involving a matched source error and the actual high-common-energy tail, without selecting a low-energy vacuum sector. A strictly positive gapped control with *identical original Gibbs partitions* shows that arbitrarily small **absolute** heat error and even exact common source matching cannot replace the relative defect: the missing coefficient can carry order-one physical near-light-cone weight. No claim that the interacting Wilson relative defect or its high-common tail has been proved.

## 1. A relative clock whose denominator contains the real high-common-energy cost

Use the actual vacuum-normalized Wilson transfer \(A\) and normalized signed, reflection-even source mark \(P\) of the [joint recovery theorem](2026-12-10-native-joint-momentum-cone.md). A physical clock interval \(h\) mesh steps has \(a h=1\); \(N=Mh\) is the original period. Keep \(Z=\operatorname{Tr} A^N\). Work on Hilbert–Schmidt kernels on the actual positive physical support, not just on single-state excitation energies. At any fixed regulator put \(\mathsf X=L_{A^h}\), \(\mathsf Y=R_{A^h}\) (left and right multiplication), \(\mathsf S=\mathsf X+\mathsf Y\); define \(\mathsf X_0,\mathsf Y_0,\mathsf S_0\) on the reference Hilbert–Schmidt space. All these are bounded and commute with their own transfer momentum differences. The positive support removes only exact zero transfer eigenvalues as in the pinned recovery. On a rank-one joint matrix element carrying left/right energies \(E_i,E_j\),
\[
 \mathsf Q=\frac{\mathsf X-\mathsf Y}{\mathsf X+\mathsf Y}
       = \tanh\!\left(\frac{E_j-E_i}{2}\right).
\]
The ratio is the bounded joint spectral function; no bounded inverse of \(\mathsf S\) is assumed. For a physical annulus \(0<q_0\le|\mathbf p|\le q_1\), subtract the bounded exact multiplier \(\tanh(|\mathbf p|/2)\) to obtain \(L\); use \(L_0\) for the reference. Near the positive cone, \(\lvert L\rvert\) is comparable, by fixed annulus constants, to \(\lvert\omega^2-|\mathbf p|^2\rvert\). On a sufficiently small \(\lvert L\rvert\) collar the frequency is positive, so null is not lost by omitting exactly zero Bohr frequencies. The anchored source vector can be taken as \(v=A^{(N-2h)/2}P/\sqrt Z\), on the specified momentum channels, so its squared components in this positive collar are exactly the existing oriented weights. The analogous reference \(v_0\) must use its own genuine period, normalization and the corresponding physical mark. No claim about their matching is implicit.

Let \(J\) be a proposed bounded matching operator from reference kernels to original kernels **intertwining the physical momentum multipliers on the matched annulus**. If it does not, the mismatch of the subtracted momentum clock is itself an additional debt. Set \(D=LJ-JL_0\). A direct operator identity is
\[
 \boxed{\quad \mathsf S\,D\,\mathsf S_0
      =2(\mathsf X J\mathsf Y_0-\mathsf Y J\mathsf X_0)
      =:\mathcal C .\quad} \tag{1}
\]
Expand the two products and use only commutation of \(\mathsf S\) with its own \(\mathsf X,\mathsf Y,L\) (similarly on the reference side). There is no claim that the two models commute or that \(J\) preserves either Hamiltonian. This formula isolates the **relative** issue: an absolute difference of the left/right heats can be much smaller than the true frequency error when both heats are small. The meaningful quantity is the two-clock cross error after the two indicated thermal denominators, not \(\|\mathcal C\|\) alone.

## 2. Use the reference collar, not a worst-case resolution norm

Let \(L,L_0\) be any bounded self-adjoint operators and suppose the reference source has
\(\|1_{[-r,r]}(L_0)v_0\|^2\le C_0(r+\rho)\) for all sufficiently small \(r>0\), with bounded total mass. Extend this bound to the entire bounded spectral range with adjusted constant. The flat covariance test above supplies \(\rho=O(a^2+h_{\rm grid}^2)\) for the stated quadratic geometry after checking that the same anchored reference source, smearing and normalization are used. Define \(d=\|v-Jv_0\|\), \(e=\|D\|\). Uniform bounds on \(\|J\|\) are required. Then
\[
 \boxed{\quad \|1_{[-\delta,\delta]}(L)v\|^2
       \le C(d^2+\delta+\rho+e).\quad}\tag{2}
\]
There is no spectral gap assumption and no restriction on either common thermal energy.

Proof: put \(P_\delta=1_{[-\delta,\delta]}(L)\), choose \(r\ge 2\delta,\rho\), and keep the near reference vector \(1_{[-r,r]}(L_0)v_0\) at cost \(\|J\|\sqrt{C_0(r+\rho)}\). For the positive and negative reference dyadic bands \(R_k^\pm\), \(2^k r\le\pm L_0<2^{k+1}r\), the separated Sylvester equation gives
\[
 \|P_\delta J R_k^\pm v_0\|
 \le \frac{e\,\|R_k^\pm v_0\|}{2^k r-\delta}.
\]
For the positive side integrate the derivative of \(e^{tL|_{P_\delta}}P_\delta J R_k^+e^{-t L_0|_{R_k^+}}\) from zero to infinity; the boundary at infinity is zero by separation, and its derivative has \(P_\delta D R_k^+\) in the middle. For the negative side reverse both signs. This is the elementary ordered-spectrum Sylvester integral, classical; see [Bhatia–Rosenthal, Theorem 9.2 and §10](https://repository.ias.ac.in/2521/1/2521.pdf#page=14). The reference collar gives \(\|R_k^\pm v_0\|\le C\sqrt{2^k r}\), with the same upper bound for the distant bands (by bounded mass). Summing the geometric series costs \(Ce/\sqrt r\), including interference between different reference bands by a genuine triangle inequality before squaring. This improves the blind \(e/r\) bound on the entire far reference vector. Thus the amplitude costs \(d+C(\sqrt r+e/\sqrt r)\); take \(r=\max(4\delta,\rho,e)\) inside the available scales, using the bounded mass estimate for the non-small case. The resulting transfer mass is linear in \(e\).

One may replace the operator norm \(e\) by a source-dependent debit **without measuring the actual target projector**. At external gap \(r\ge2\delta\), use in its place the pair of integrated debits
\[
 \sum_\pm\int_0^\infty e^{\delta t}
 \big\|D e^{\mp t L_0}\,1_{\{\pm L_0>r\}}v_0\big\|\,dt ,
\]
as an amplitude in the same decomposition. This follows from the same Sylvester integral applied directly to the outside vector (the actual projector is a contraction). It is the vector of true source-weighted defects before any averaging over signs or angular modes, not a diagonal expectation. This form is useful if \(\|D\|\) in the incoming band is large but the actual source overlaps only a smaller controlled part.

The linear \(e\) power in (2) is optimal at this level. Let \(L_0=\operatorname{diag}(1/n,2/n,\ldots,1)\), \(v_0=v\) the uniform unit vector and \(J=I\). For \(2\le m<n\), \(\epsilon=m/n\), choose \(u=1_{(0,\epsilon]}(L_0)v/\sqrt\epsilon\), \(P=|u\rangle\langle u|\), and \(L=(I-P)L_0(I-P)+(\delta/2)P\) with \(0<\delta\ll\epsilon\). This rank-coupling change is not commuting; \(\|L-L_0\|\le 3\epsilon+\delta\), while the positive small-shell eigenvector alone has weight \(\lvert\langle u,v\rangle\rvert^2=\epsilon\). The reference has the desired exact cap and source match. This is a coherent weight transfer, not a change in the source's raw norm or hidden exactly zero eigenvalue.

## 3. Pay a thermal cutoff only with an independently costed original tail

Neither \(\mathsf S\) nor \(\mathsf S_0\) is bounded below uniformly in a refining gauge regulator. For \(0<\tau<1\) let \(U=1_{\{\mathsf S\ge\tau\}}\), \(U_0=1_{\{\mathsf S_0\ge\tau\}}\), which commute with their own relative clocks. Compare \(Uv\) with \(U J U_0 v_0\). Restriction of (1) gives a bounded relative defect
\[
 e_\tau\le\tau^{-2}\,\|U\mathcal C U_0\|,
 \qquad d_\tau=\|Uv-U J U_0 v_0\|.
\]
Because the actual high-common tail is orthogonal on the relative clock, (2) yields
\[
 \mathcal M_{\rm orig}(|L|\le\delta)
 \le \|(1-U)v\|^2+C\big(d_\tau^2+\delta+\rho+e_\tau\big).
 \tag{3}
\]
The measured deficit \(\|(1-U)v\|^2\) includes both high initial and high final energy: both positive heat entries there are less than \(\tau\). It is not a certificate of small heat trace on the full physical slice. A possible separate tail estimate would be
\(\|(1-U)v\|^2\le\tau^\alpha\|A^{(N-2h-\alpha h)/2}P\|_{\mathrm{HS}}^2/Z\) for \(0\le\alpha\le N/h-2\), simply using \(\mathsf X<\tau\) on that support. This divided heat-source moment has the **original denominator**, but a changed heat exponent; it is not automatically a controlled observable of the original path law. Its control, or a source-local replacement uniform in volume, is a genuine additional input. For example, if a true source estimate paid a tail \(C\tau^\alpha\) and the absolute cross error were \(\varepsilon\) uniformly on the indicated retained sector, then the two debits would be \(O(\varepsilon^{\alpha/(\alpha+2)})\) at the balanced \(\tau=\varepsilon^{1/(\alpha+2)}\), provided the actual conditioned-source mismatch is also paid.

For the positive energy-density route of [the native comparison](2026-12-10-native-positive-energy-density-shell.md), after the fixed-shell ordered limits of the reference floor, (3) would pay the intermediate target if the sum of \(d_\tau^2\), the retained relative defect and the actual unpaid source tail is \(O(\delta^{1/2+\epsilon})\), or has the corresponding finite weighted dyadic sum. All window effects must be measured in the original source and physical collar; no auxiliary frequency has been called the invariant mass. This is strictly a proposed quantitative input for the interacting model, not progress obtained by assuming it.

## 4. Identical Gibbs partition does not cure absolute heat precision

Construct a finite thermally normalized comparison, not an actual four-dimensional Wilson lattice. Fix \(B>0\), \(q>0\) in the annulus, a spectator excitation \(m_*>0\) and vacuum \(0\) in both. At each high energy \(H\to\infty\), repeat \(M_H=\lfloor e^{B H}\rfloor\) copies of a triplet. Each carries one state \(i\) of momentum zero with energy \(H\) and two states \(j,j'\) of momentum \(q\). The actual energies of \(j,j'\) are \(H+q+\epsilon_H,H+2q+\epsilon_H\); the reference swaps them in their same-momentum block, with \(\epsilon_H\downarrow0\) and \(\epsilon_H>0\). All energies, momenta within the partition and the fixed vacuum gap agree as multisets. The full partitions are identically
\[
 Z_B=1+e^{-Bm_*}+M_H e^{-BH}
              (1+e^{-B(q+\epsilon_H)}+e^{-B(2q+\epsilon_H)}).
\]
Normalizing each transfer at vacuum preserves its strict positive definiteness. In the common labelled Hilbert space, both heat differences at a unit clock are \(O(e^{-H})\). Take the **same** norm-one comparison mark which switches \(i\) and \(j\) within each copy and has no vacuum-to-excited contribution. Its oriented forward \(q\) component, anchored with the original Gibbs weight on \(i\), has exactly identical vector in the two models and mass \(M_H e^{-BH}/Z_B\), bounded away from zero. If a fixed extra positive-time anchor is imposed it only multiplies the two weights by \(e^{-(q+\epsilon_H)t}\) and \(e^{-(2q+\epsilon_H)t}\), bounded nonzero factors. Exact source matching is true for the original forward Gibbs vector without that extra bounded factor; no physical result is inferred from artificially subtracting the factor.

In the reference that full oriented mass is outside the near-light-cone collar, so all small reference bands have zero mass. In the actual model it sits at positive \(s=(q+\epsilon_H)^2-q^2\downarrow0\), hence is a genuine failure even away from an exact null plateau at finite \(H\). Equation (1) identifies the missing cost: the absolute cross mismatch on this component is \(O(e^{-2H})\), but dividing by both actual heat sums gives the fixed difference \(\tanh[(q+\epsilon_H)/2]-\tanh[(2q+\epsilon_H)/2]\). In (3), retaining a uniform \(\tau\) leaves the entire hot weight in the charged tail; keeping it forces \(\tau\) as small as \(e^{-H}\), losing the absolute precision. This is a fixed-momentum thermal spectral comparison with a finite gap and growing high-state multiplicity, not a local thermodynamic-limit counterexample to Wilson dynamics. It explains why a spatial-momentum-averaged interacting bound must still pay hot channels, rather than declare a small absolute heat norm or a matched partition sufficient.

**Decision.** Apply (1) to the genuine paired spatial Wilson transfer only if a source-respecting physical-momentum matching can be justified. Estimate its retained relative mismatch and the actual discarded high-common source weight, or the signed vector debit above. The flat Gaussian cap alone (including transverse Maxwell), log-soft spectra, and the gapped hot comparator rule out promoting this bridge into mass generation. Rare-field precision, coherent curvature, magnetic sign effects and unseen neutral directions have not been paid. Inverse moment, physical null exclusion and common gap remain open; Track B's frozen manuscript and readiness B are unchanged.

**Reproduction.** [Fixture](verify-wilson-relative-clock-intertwining.mjs) checks 4,096 rational cross identities, 900 independently integrated sign-separated Sylvester tests, 28 coherent noncommuting sharpness cases, 60 exact-partition hot controls, and 20 paid cutoff-balancing checks. The calculus is classical and the analytic argument controls the norms; these checks are not a separate referee or verification of the interacting hypothesis.
