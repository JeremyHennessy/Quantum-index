# Changing the normalized native trace smear has an integrable low-energy error

2026-12-02 UTC. This qualifies a source-normalization comparison for the **actual ordered continuum trace spectrum**. It does not bound the missing moment of either positive source separately.

Take two fixed real smooth compact packets f,g of total mass one, for the **same** pinned degree-four trace and the same reflected spatial-cut pairing. Use a common fixed even anchor \(r_0\) larger than twice their normal support radii. Let \(d\mu_0\) denote the positive unsmeared scalar shell spectral measure, in variables \((s,k)\) with normal energy \(E=\sqrt{s+|k|^2}\), tangential momenta k and the vacuum plateau omitted. The established [spatial trace identification](2026-12-02-anchored-spatial-thermal-measure-weak-identification.md) shows that the two aggregate anchored continuum measures are its E-pushforwards after multiplication by
\[
 k_0(E)|F_f(E,k)|^2,\qquad k_0(E)|F_g(E,k)|^2,\qquad
 k_0(E)=e^{-r_0E}(1-e^{-r_0E})^2 .
\]
Here \(F_f(E,k)\) is the Fourier–Laplace smear in the direction of the spatial reflection. Sign conventions for the normal exponential do not affect the low-energy argument. These are physically normalized continuum measures in the prescribed order; no comparison of isolated arbitrary finite transfer matrix entries is made.

Because \(|k|\le E\) on a scalar shell and both packets are fixed compact mass-one smears, \(F_f,F_g=1+O(E)\) uniformly as \(E\to0\). Consequently \(\big||F_f|^2-|F_g|^2\big|\le CE\). If the packets are both even in the normal coordinate about their own anchors, the linear real normal moments vanish; since they are real, the first tangential moment is imaginary. The moduli squared then equal \(1+O(E^2)\), so their difference is \(O(E^2)\). This is a comparison of two profiles at the **same physical normalization**, not a filter deliberately vanishing in the soft sector.

Let \(\eta_0\) be the E-pushforward of \(k_0\,d\mu_0\). Because one mass-one profile has \(|F_f|\ge1/2\) on a sufficiently small energy interval, its actual Ward inverse-eighth bound transfers to \(\eta_0\) there by positivity. Away from zero the measure is finite, by positive separation and temperedness. The same carrier therefore gives
\[
 \int_{0<E\le1} E^{-9}\,|d\eta_f-d\eta_g|<\infty .
\]
Here total variation after pushforward is dominated by the pushforward of \(k_0\big||F_f|^2-|F_g|^2\big|\,d\mu_0\); there is no cancellation of an unknown signed remainder. For normal-even profiles the inverse **tenth** moment of the difference is finite by the same Ward budget.

Equivalently their plateau-free spatial double-difference responses \(B_f(r),B_g(r)\) differ by an integrable error:
\[
 \int_{r_0}^{\infty} r^6 |B_f(r)-B_g(r)|\,dr<\infty,
\]
or \(r^7\) for the normal-even profiles. To see this directly, the positive response kernel divided by the common anchor integrates to at most \(C E^{-9}\) at low E for r⁶ (and \(C E^{-10}\) for r⁷) by the same anchor comparison. At high energy the separated anchor pays the integral exponentially beyond the fixed near endpoint. Tonelli for the total variation bound gives the claim even though the difference itself has no sign.

The low cumulative masses of these two calibrated packets thus differ multiplicatively by \(1+O(u)\) for \(E\le u\) when the mass is nonzero, or \(1+O(u^2)\) in the normal-even case; when the common low carrier is absent both masses are zero. In particular the unresolved inverse ninth is genuinely the **common** low tail of the native scalar trace, not a choice of reasonable compact mass-one profile. We can change such a profile in a proof or a separated test without adding a new low-energy error at this selected moment. This does not justify substituting a field with a different stress normalization, an unboundedly growing family of cutoffs, or exchanging the physical far-distance and mesh/period limits.

The result is not stronger than Ward for any individual positive source. A logarithmically improved gapless spectrum can retain a divergent ninth moment in both packets despite the finite difference, and a common neutral or hidden light sector is not removed. No actual interacting spatial upper or mass gap follows. Independent internal review checked the common shell factors, low-energy modulus comparison, and absolute weighted integration.

The [fixture](2026-12-02-selector-cone-and-trace-profile-fixture.mjs) tests the even-profile Fourier–Laplace error at small energies.
