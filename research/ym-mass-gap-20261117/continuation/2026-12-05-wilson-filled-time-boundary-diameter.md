# A sharp filled-time obstruction to uniform Wilson strip boundary contraction

December 5, 2026 UTC. Track A C/D1. The [many-sheet strip](2026-12-05-wilson-many-sheet-neutral-strip.md) contracts by a strong bound uniform over vertical histories, including arbitrary right-hand normalizing weights. With every time slice active, this mechanism genuinely fails. An explicit single-cell log cross ratio grows like \(2(3-\sqrt5)\beta T\) on specific compact Wilson histories of length \(T\) at equal temporal and magnetic coupling. The two boundary choices have **identical total endpoint increments**. This does not obstruct a typical, source-weighted bound for the full normalized stress trace.

## Actual compact conditional partition with all time slices active

Keep the same open-time Wilson strip geometry, with its two private horizontal link paths within each cell, and let all its spatial plaquettes be active at \(t=0,\ldots,T\) at strength \(\beta\), equal to the temporal plaquette coupling. First condition on the two vertical paths of one cell. For either path use the prescribed values \(x^{(0)}_t=I\) or \(x^{(1)}_t=(-1)^t I\). Assume even \(T\ge2\) when comparing total endpoint increments. These choices are central but not temporally gauge equivalent: in the open temporal gauge the alternating link has negative normalized trace for its adjoining temporal plaquette at each step, unlike the constant link. Both nevertheless have total endpoint relative holonomy \(I\). In the row kernel obtained by integrating the two private horizontal paths, the two matched boundary pairs have the same value \(R_{\mathrm{flat}}\); the two mismatched pairs have the same value \(R_{\mathrm{alt}}\). Products of the two retained center signs are constant for matched pairs and alternate for mismatched pairs.

In the stationary unactivated two-path law the product \(H=B D\) of private links is itself a stationary central walk with one-step density \(f_\beta*f_\beta\). To see this, the left increment of \(B D\) is the product of the left increment of \(B\) and the left increment of \(D\) conjugated by the old \(B\); the increments are independent, and the central law is unchanged by this past-dependent conjugation. This is exact in the open temporal gauge with invariant constant boundary functions. The same convolution holds with inverses by inversion symmetry. Write \(Z(b)=\int e^{bW(v)}dv\), \(W=\Re\), and \(f_\beta=e^{\beta W}/Z(\beta)\). Direct quaternion Haar integration gives
\[
 (f_\beta*f_\beta)(u)=Z(\beta|1+u|)/Z(\beta)^2 .
\]
The spatial weight on \(H_t\) is \(f_\beta(H_t)\) in the flat case and \(f_\beta((-1)^tH_t)\) in the alternating case. Rephase the latter by \(G_t=(-1)^tH_t\). The onsite weights are now identical, but in the alternating case each convolution is evaluated at minus the relative increment. All ensembles in this paragraph use the original bounded compact integration. There is no Gaussian substitution.

## Sharp bulk penalty and bounds on the true integral

In both cases remove the same prefactor \(M=e^{\beta(T+1)+2\beta T}/Z(\beta)^{3T+1}\). For an alternating edge from \(x\) to \(y\), the sum of its kinetic deficit and half of each adjacent onsite deficit is
\[
 E_-(x,y)=3-\tfrac12(W(x)+W(y))-|1-yx^{-1}|.
\]
If \(\gamma\in[0,\pi]\) is the angle of the relative quaternion, then \(W(x)+W(y)\le|x+y|=2\cos(\gamma/2)\) and \(|1-yx^{-1}|=2\sin(\gamma/2)\). Thus \(E_-\ge d=3-\sqrt5\). Equality is attained on **every** edge of the alternating minimizing path \(G_t=\cos\alpha+(-1)^t i\sin\alpha\), with \(\tan\alpha=2,\ 0<\alpha<\pi/2\). The unassigned half onsite losses at both endpoints sum to \(b_0=1-1/\sqrt5\) on this path. In the flat case \(E_+(x,y)=3-\tfrac12(W(x)+W(y))-|1+yx^{-1}|\ge0\), and the constant identity path has zero full loss.

The elementary bound \(Z(z)\le e^z\) gives
\[
 R_{\mathrm{flat}}\le M,\qquad R_{\mathrm{alt}}\le M e^{-d\beta T}.
\]
For a lower bound, restrict each \(G_t\) to a Haar ball of angular radius \(\beta^{-1}\) about the relevant minimizing path for \(\beta\ge1\); its probability is at least \(c\beta^{-3}\). For each convolution factor restrict its own Haar integral to a ball of the same radius about a maximizer of its linear quaternion form. If the form vanishes pick any center. The onsite losses and the edge expenses change by at most \(C\beta^{-1}\) per local factor since the quaternion norm and scalar part are Lipschitz. Restricting the latter Haar integration also costs at worst a constant in the exponent per factor, since \(|1\pm yx^{-1}|\le2\). The exponential integrands are positive, so multiplying these local lower bounds gives
\[
 \begin{split}
 R_{\mathrm{flat}}&\ge M\exp[-C(T+1)\log(2+\beta)],\\
 R_{\mathrm{alt}}&\ge M\exp[-d\beta T-b_0\beta-C(T+1)\log(2+\beta)].
 \end{split}
\]
This proves the two-sided log-ratio estimate with leading \(d\beta T\) and errors \(C(T+1)\log(2+\beta)\) below and \(b_0\beta+C(T+1)\log(2+\beta)\) above. In particular both \(\beta,T\to\infty\) give the coefficient \(d\) after division by \(\beta T\), with no joint growth restriction. Half endpoint prices would remove the boundary penalty, but are not needed for the stated result.

## Consequence and limit of the countertest

For a positive cell kernel define its projective cross ratios \(K(x,y)K(x',y')/[K(x,y')K(x',y)]\). The exhibited ratio is \((R_{\mathrm{flat}}/R_{\mathrm{alt}})^2\), hence exponential in \(\beta T\), **not** bounded after replacing the paths by their total endpoint increments. Under any row mixing proof required to work for arbitrary positive future message \(h\), use \(h\) localized on tiny neighborhoods of the two column histories with balanced reference masses. Full support of the true unactivated vertical-path law and continuity allow such neighborhoods. The two normalized rows approach the swapped binary laws with masses \(R_{\mathrm{flat}}/(R_{\mathrm{flat}}+R_{\mathrm{alt}})\) and \(R_{\mathrm{alt}}/(R_{\mathrm{flat}}+R_{\mathrm{alt}})\). Their total variation tends to one in the above limit. This is a counterexample to a dimension-free contraction bounded away from one **uniformly over all histories and all future messages** in the fully activated model. It is not a lower bound on total variation using the actual future message, nor a claim that the oscillating exteriors are typical. At logarithmic coupling with \(T\) comparable to \(a^{-1}\) the obstruction already holds, even with just one spatial cell.

The key next step is not a longer or wider cavity: replace worst-boundary comparison with a genuinely source-weighted, normalized connected estimate under the actual interacting histories. A large penalty on these forced paths neither pays that estimate nor falsifies it. The complete stress trace, inverse moment, and mass gap remain open. This test does not use or contradict the Maxwell, hidden-state or Ward controls.

Separate internal referee checked the compact Markov and convolution identities, edge/boundary energy and saturation, and the exact implication for arbitrary right-hand row messages. [Fixture](verify-wilson-filled-time-boundary-diameter.mjs): 18,000 local variational tests, 280 compact class-path checks and 70 two-row checks (numerical diagnostics, not the proof).
