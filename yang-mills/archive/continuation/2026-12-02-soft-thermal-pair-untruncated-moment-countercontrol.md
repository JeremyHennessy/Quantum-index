# Vanishing soft transfer weights can defeat an untruncated finite inverse moment

2026-12-02 UTC. A positive, reflection-compatible finite transfer countercontrol with an actual local source. It is not a Wilson field. It demonstrates why the correct target is the [ordered fixed-window moment](2026-12-02-spatial-transfer-anchor-and-low-difference-test.md), not a uniform untruncated bound on every finite lattice measure.

Let \(a\downarrow0\), take \(0<\epsilon_a\downarrow0<m\), and use the normalized three-state positive transfer
\[
 T_a=P_0+e^{-a\epsilon_a}P_1+e^{-am}P_2
\]
where \(P_i\) project onto the orthonormal real vectors
\[
 v_0=(1,1,1)/\sqrt3,\qquad v_1=(1,1,-2)/\sqrt6,\qquad
 v_2=(1,-1,0)/\sqrt2 .
\]
The entries are strictly positive: \(T_{13}=T_{23}=(1-e^{-a\epsilon_a})/3\), and
\(T_{12}=(1-e^{-am})/2-(1-e^{-a\epsilon_a})/6>0\); diagonal positivity is immediate. The rows sum to one. Thus its finite periodic weights are positive and symmetric and the same two-cut reflection algebra applies. No finite hard spectral gap uniform in a is imposed.

Use a real single-slice multiplication source
\[
 f_a=v_2+\gamma_a v_1,\qquad \gamma_a=\epsilon_a^{(\alpha-2)/2},
 \qquad 8<\alpha<9 .
\]
Its coordinates are uniformly bounded and its mean in the constant state is zero. In a centered slab of fixed physical half-width s use its exact even insertion kernel \(B=T_a^{s/a}\operatorname{diag}(f_a)T_a^{s/a}\) on mesh sequences with integral s/a. This is a local source, not arbitrary assignment of a transfer matrix element. In the energy basis the only unequal-energy absolute source entries are
\[
 |B_{01}|=e^{-s\epsilon_a}\gamma_a/\sqrt3,\qquad
 |B_{02}|=e^{-sm}/\sqrt3,\qquad
 |B_{12}|=e^{-s(m+\epsilon_a)}/\sqrt6 .
\]
For example the \(01\) entry follows from \(\sum v_0v_1^2=1/\sqrt3\) and \(\sum v_0v_1v_2=0\); the other two use \(v_1=1/\sqrt6\) on the support of \(v_2\). Diagonal entries are removed by the commutator.

Use the exact physical period partition \(Z=1+e^{-P\epsilon_a}+e^{-Pm}\). In the [anchored thermal measure](2026-12-02-anchored-spatial-thermal-measure-weak-identification.md), the \(01\) transition has difference \(d=\epsilon_a\), initial energy t=0 and anchored mass
\[
 \eta_a(\{\epsilon_a\})
 =k_{r_0}(\epsilon_a)e^{-2s\epsilon_a}\gamma_a^2/(3Z)
 \asymp \epsilon_a^\alpha .
\]
The comparison is uniform over physical P because \(1\le Z\le3\) and \(k_{r_0}(\epsilon)\asymp\epsilon^2\) at fixed separated \(r_0\). Hence its contribution to the untruncated eighth moment is \(O(\epsilon_a^{\alpha-8})\), and to the untruncated ninth moment **diverges** as \(\epsilon_a^{\alpha-9}\). The remaining transitions have \(d=m\) and \(d=m-\epsilon_a\); they are bounded away from zero and harmless for both moments.

For each fixed P, take \(a\downarrow0\) first. The soft anchored mass vanishes in every bounded test, including each fixed physically truncated inverse-ninth test. The hard contributions converge to a single difference m, with combined unanchored weight \(e^{-2sm}/[2(2+e^{-Pm})]\), by the stated entries and initial thermal factors. Next send P to infinity. The wrap term at m vanishes and the weight tends to \(e^{-2sm}/4\). The final positive physical response at every fixed r is exactly
\[
 {\cal B}(r)=\tfrac14 e^{-rm}(1-e^{-rm})^2.
\]
In particular this scalar channel has a genuine positive exponential threshold m in its ordered limit, and its physical truncated-moment criterion passes after the final supremum over fixed R, even though every sequence of untruncated finite ninth moments diverges. The two zero-energy limits in the finite model also show why weak source identification does not by itself attribute the surviving aggregate spectrum to a unique finite-regulator vacuum.

This rules out treating a uniform untruncated inverse-ninth estimate as necessary in a proof based solely on the thermal commutator and bounded weak limit. For an actual stronger upper, seek the **ordered** fixed-threshold low-difference estimates before sending the threshold down, or a direct bound on the continuum limit. No assertion is made that Wilson has the added soft state in this example or that its physical trace spectrum is gapped. Independent internal review checked positivity, the local insertion, and the two limits.

The [fixture](2026-12-02-bond-jump-and-soft-transfer-fixture.mjs) checks the strict positive transfer entries and normalized soft weight over multiple periods, mesh scales and source exponents.
