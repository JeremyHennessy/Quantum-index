# Gauss symmetry forces order-one neighbouring-link curvature in the original Wilson vacuum

December 18 UTC · Track A C/D1. Actual compact SU(2) in continuous Hamiltonian time at fixed spatial regulator, finite periodic cubic side ≥3, true vacuum. The [previous neutral-return identity](2026-12-18-wilson-same-tail-neutral-return.md) identifies the unchecked force–drift term. This batch proves an original-law, weak-coupling- and volume-uniform lower bound on the mean square of **mixed neighbouring-link log-vacuum Hessian blocks**, in the kinetic normalization. Thus a link-diagonal approximation cannot even reproduce the local quadratic part of this return with a vanishing error in the specified norm. No bound on the centered neutral correlations is implied.

## 1. Use the infinitesimal compact gauge symmetry before averaging

Use H=−aΔ+κW, a=(2κ)^−1, Ω the gauge-invariant strictly positive finite-volume vacuum, u=log Ω, π=Ω² Haar, and L=Ω⁻¹(H−E₀)Ω. On the product round S³ define F_e=|∇_e u|² and H_ef the covariant Hessian block in link factors e,f. Frobenius norms use unit quaternion link frames. For a vertex v and α in an orthonormal imaginary quaternion basis let X_v^α be the generator of its simultaneous gauge transformation. On each incident e its component X_(v,e)^α is a left- or a right-invariant orthonormal frame (with the appropriate head sign); components on other links vanish. Infinitesimal gauge invariance says X_v^α u=0. Differentiate along X_(v,e)^i on just one incident e:
```
Σ_(f incident to v) H_ef(X_(v,e)^i,X_(v,f)^α)
   = −du(∇_(X_(v,e)^i) X_(v,e)^α).
```
For mixed factors the product connection gives zero on the differentiated field. On e the connection coefficient is half the bracket with the bi-invariant convention; on the unit quaternion sphere the skew family is ±ε_iαj. This follows directly from the invariant-frame Koszul formula (background: [Milnor's compact group geometry](https://doi.org/10.1016/S0001-8708(76)80002-3)). Its contraction with ∇_e u is skew in i,α and has squared Frobenius norm 2F_e; H_ee is symmetric. Cauchy–Schwarz among the five other incident blocks therefore proves, pointwise for every smooth gauge-invariant u,
```
Σ_(f∋v, f≠e) ‖H_ef‖_F² ≥ (‖H_ee‖_F²+2 F_e)/5.
```
Summing this inequality at both endpoints of e counts disjoint sets of fellow links on the simple periodic cubic graph. Write O_near=Σ_eΣ_(f≠e sharing a vertex)‖H_ef‖_F² (ordered pairs). Let D=Σ_e‖H_ee‖² and F=Σ_e F_e. Then O_near≥(2/5)(D+2F). If O_all counts every off-diagonal pair, O_all≥2/7 of D+O_all+2F pointwise, irrespective of correlation lengths. This fractional statement for **all** off-diagonal pairs cannot be transferred to just the nearby pairs without paying the far blocks.

## 2. Original Wilson sizes, not just a fraction of unknown activity

Weighted integration by parts gives EπΔ_e u=−2 EπF_e. Trace Cauchy–Schwarz in dimension 3 and Jensen give Eπ‖H_ee‖²≥(4/3)(EπF_e)². There are 3N links and aΣ_e EπF_e=⟨T⟩, T=−aΔ. Consequently
```
(a²/N) Eπ O_near ≥ (8/45)(⟨T⟩/N)².
```
The established [actual Wilson rest first-moment inequality](2026-12-17-wilson-rest-dynamic-lower.md), m₁⟨T⟩/N≥36(3−⟨W⟩/N)², together with m₁≤64 E₀/N and the volume-uniform vacuum energy density bound E₀/N≤C, makes the right-hand side uniformly positive when κ is sufficiently large. No independence, weak-field approximation, or rare-field omission was assumed.

For an absolute upper and the original return connection, the product Bochner identity applied to each F_e gives
```
−(1/2)L F_e = a(Σ_f ‖H_ef‖²+2 F_e) + κ C_e,
C_e=∇_e u·∇_e W.
```
Indeed Δu+|∇u|²=(κW−E₀)/a and the weighted drift term cancels ∇_e|∇u|² in differentiated Bochner; the link Ricci curvature is 2. Summing and integrating under π gives
```
 a Eπ(D+O_all+2F)= (κ/2)EπΔW ≤18κ N.
```
Here EπC=−(1/2)EπΔW, and ΔW=12(3N−W). Thus c≤(a²/N)EπO_near≤(a²/N)EπO_all≤9 in this lattice convention. This actually locates nonvanishing interactions in a quadratic ground-vacuum contribution to the original force–drift source. A model with only H_ee as response data misses these blocks; simply knowing every local variance or the one-link charge floor does not supply them. The pointwise drift identity also shows why subtracting a log-Hessian piece separately does not remove the need to pay its matched LF term.

## 3. Falsification and the still-unpaid component

This lower bound concerns the **mean** squared Hessian at the regulator, not a connected source correlator or a low-frequency lower bound. A massless transverse Gaussian vacuum has a nonzero mixed precision kernel but its Hessian is constant in the field, so the connected squared-Hessian density can vanish; the matched generator term and the quadratic stress can retain a critical low shell. Hence a large mixed curvature budget is not mass generation, nor does it establish that the Hessian piece dominates the original long-distance response. No hot common-energy, physical refinement, inverse fifth, or dense neutral threshold follows. The [exact matrix fixture](verify-wilson-neighbour-gauss-hessian-2026-12-18.mjs) verifies 96,080 orthogonality, connection-norm, trace and incidence assertions with a separately assembled five-neighbour constraint. It does not check actual vacuum coordinates by numerical simulation.

Next target: for the unchanged source, control the *joint connected* centred quadratic Hessian and generator contribution at fixed physical separation. A viable bound needs the spatial or spectral cancellation the above mean estimate does not capture. Do not treat block-diagonal closure or local mixed Hessian strength as a candidate infrared mechanism on its own.
