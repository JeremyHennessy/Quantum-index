# Joint interacting Wilson innovations cost true energy after revealing a small exceptional mask

**2026-12-02 | Research only | Parent 16574c3379fe43bf64328d398af5187522dc2386.** This goes beyond the [unguarded individual-link product bound](2026-12-02-actual-unguarded-packed-link-innovation.md): the active region may contain **multiple links of the same plaquette**, including almost the entire spatial slice. The conditional law of those links is interacting. Exceptional coordinates are revealed, not discarded in a small-probability approximation of a source norm.

## Actual conditional selection

Use four successive distinct time slices \(U_{-1},U_0,U_1,U_2\) in the original Wilson path, stationary or on a genuine finite period. Freeze the outer endpoint slices and all temporal connectors, and regard the slices as parallel transported to the same reference frame. For each spatial link take the reference \(n_e=U_{-1,e}\), and use a fixed small cap radius \(r\) about \(n_e\) on both central slices. Set a deterministic weak-staple flag on any link not \(\delta\)-close to \(U_{2,e}\) in the transported frame, or incident to a non-\(\delta\)-flat reference spatial face of \(U_{-1}\). Record both actual central cap membership flags.

Freeze both central link values at every site with a weak flag or a failed cap in either slice and all their face-neighbor sites; freeze outside the chosen spatial window as well, with a fixed one-face halo at its boundary. Denote by \(H\) the full record of frozen endpoints, temporal data, flags, and revealed central coordinates. This is a measurable disintegration of the original measure. For each \(H\) the remaining pair of active spatial families is on a product of the **fixed** geodesic caps; its density is the original interacting conditional Wilson Boltzmann factor there. Selection depends only on the recorded flags and exterior variables and hence imposes no other inequality on the remaining numerical choices. Any face touched by an active variable has a flat reference and all actual neighboring coordinates in their assigned caps, including any revealed values on that face.

## Intrinsic Hessian of the whole conditional pair

For the pure spatial term, an exact plaquette chord identity is \(h_p=\tfrac12|U_p-1|^2\). Along simultaneous link geodesics its Hessian is a nonnegative square plus \(\langle U_p-1,U_p''\rangle\). On every touched face \(|U_p-1|\le\delta+C r\), and finite incidence and product differentiation bound the full negative part of the two spatial Hessians by \(C\beta(\delta+r)\sum|v_e|^2\). This keeps spatial interactions instead of freezing one active link per face.

For the actual normal bond joining central paired links \(x,y\), in tangent velocities \(v,w\) the Hessian of \(-x\cdot y\) is
\[
 |v-w|^2-(1-x\cdot y)(|v|^2+|w|^2).
\]
The negative remainder costs only \(O(r^2)\) in the same quadratic form. The two outer temporal bonds give diagonal Hessian at least \(0.95\beta\) on each active slot by endpoint alignment for sufficiently small \(r,\delta\). Choose these fixed parameters small enough that the full two-slice intrinsic Hessian is at least \(c\beta I\) on the product of geodesically convex caps. This bound also holds for the \(x\) conditional when \(y\) is fixed. The weighted Neumann Bochner identity on the caps gives joint and one-side Poincaré constants \(C/\beta\): sphere Ricci and convex boundary terms do not reduce the lower bound. For the product caps the identity applies by the corresponding convex-product boundary forms, or approximation by smooth convex domains in their interiors. There is no dimension loss.

For \(G(y)=E[f(x)\mid H,y]\), the only \(x\)-dependent part of its conditional score in a joint unit direction \(w\) of \(y\) is \(\beta\sum_e x_e\cdot w_e\). Its \(x\)-gradient has norm at most \(\beta\), since the direction is unit in the full product metric. Conditional Poincaré and Cauchy–Schwarz therefore give \(|\nabla G|^2\le C\beta\operatorname{Var}(f\mid H,y)\). Joint Poincaré applied to \(G(y)\), followed by total variance, yields
\[
             \operatorname{Var}(f\mid H) \le
                  C E[\operatorname{Var}(f\mid H,y)\mid H].
\]
The constant is **independent of the number of active link pairs and \(\beta\)** for all sufficiently large \(\beta\). The inequality holds even on masks with very few active coordinates; no unconditioned good-event assertion enters it.

## True physical transfer and mask density

For \(\psi\) in the original stationary physical Hilbert space, take \(I\psi=(\psi/\Omega)(U_0)\), where \(\Omega\) is the positive transfer ground state and \(K\) has top value one. Predict \(I\psi\) by the same slice function evaluated on \(U_1\). The above form gives the actual innovation operator
\[
   \big((1-E_H)I\big)^*\big((1-E_H)I\big)\le C(1-K).
\]
Thus the squared innovation on the physical band up to \(E\) is \(O(aE)\), with no rare-event error and no \(\beta\) loss for the full **interacting** active variables. The same conditioning on a finite periodic page gives \(C D_P(F)\) for real multiplication probes of \(U_0\), and so the genuine all-common-energy transition-difference estimate of the [periodic formula](2026-12-02-actual-periodic-coherent-innovation-difference-form.md), not a statement for unqualified Hilbert–Schmidt insertions.

The actual mask is typically small in a dense fixed physical spatial window. A bad reference face, a failed endpoint chord, or a failed central cap forces a fixed positive ordinary plaquette-price sum on a bounded witness set: use reference spatial faces and one to three actual normal faces connecting a link to its transported reference. Bounded incidence pays enlargement to face-neighbors. Excluding more than \(C_0 L/\beta\) of \(L\) links, apart from deterministic window boundary sites, therefore forces a total scaled price at least \(c C_0L\) on \(O(L)\) distinct actual faces. The [native joint energy estimate](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) yields \(e^{-c'L}\) failure for large fixed \(C_0\). It also survives reweighting by the first-endpoint trace on a true bare periodic page with the polynomial envelope and nonzero balanced anchor. This is a statement about the mask distribution, **not** a low-band-weighted rare bound used in the form inequality. On all exteriors the form already holds because bad coordinates were revealed.

## Remaining obstruction

The result suppresses genuinely interacting, full radial-and-angular innovations of almost the whole spatial region when the indicated variables are held fixed. It does not suppress the conditional mean carried by \(H\), which contains complete adjacent outer slices as well as the mask and holes. Treating those records as independent or ignoring them is not authorized by the form. A massless system can exhibit excellent two-slice innovations conditional on endpoint slices and still transmit a neutral mode via those endpoints. The native normalized time-spanning trace has not been shown to lie in the paid innovation class. No fixed physical trace decay, missing inverse moment, or mass gap is proved.

Independent internal review checked the exact observed-mask conditional law, intrinsic Hessian, aggregate score comparison, and true mask-count tail. [850 arithmetic checks](2026-12-02-verify-interacting-cap-mask-innovation.mjs) exercise the pair Hessian identity and mask dilation, not Wilson continuum behavior.
