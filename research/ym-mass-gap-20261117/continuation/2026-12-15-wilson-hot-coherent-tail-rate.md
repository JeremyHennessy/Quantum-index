# Quantitative coherent-tail regularity of the actual retained hot Wilson stress

December 15, 2026 UTC · Track A C/D1 · base 7982c28f9a8ab2eb83b75a894c206162b54f657c. Same finite filled periodic cubic torus, compact SU(2) law, ordered time-then-hot limit, signed mark \(M=DQ_z(A_T-zVY_T)\) and posterior \(R\) as in the [actual coherent-tail limit](2026-12-15-wilson-hot-coherent-tail-cancellation.md). Constants here may depend on the fixed torus, \(z\), and finite \(T\); in particular there is no thermodynamic or fixed-physical-scale claim.

**Result.** Write \(t=r_{x_0}\ge2\), \(\Delta=t^{-1}+\max_x|r_x/t-1|\), and \(\phi(d)=d[1+\log(1/d)]\) for \(0<d\le1\), continued by \(1\) for \(d\ge1\). For all positive \(r\) in the indicated regime,
\[
 |G(r)-g_*|\le C_{L,z,T}\phi(\Delta),
 \qquad G(r)=\mathbb E[M\mid r].
\]
Along the exact three-axis \(U(\epsilon)\) ray this gives
\[
 |R(U(\epsilon))-g_*|\le C\phi(\epsilon),\qquad
 \operatorname{Var}(G\mid U(\epsilon))\le C\phi(\epsilon)^2,\qquad
 |(d/d\epsilon)R(U(\epsilon))|\le C(1+\log(1/\epsilon)).
\]
This replaces the previous merely qualitative cancellation of the potential inverse-linear singularity by a logarithmic upper bound for the actual source. No bound for arbitrary radial tests, no exponent claim in volume, and no bound on the full low-energy response.

## 1. Charge tails before projecting

It suffices to treat \(\Delta\) small, so \(k=r_xr_y\ge t^2/2\) on each edge. Couple the exact radial link base with its axial limit by independent exponential \(s_e\) of mean one, and fixed independent uniform phases. The exact squared off-diagonal quaternion coordinate is \(s_{e,k}/k\), where
\[
 s_{e,k}=s_e-\log(1+(e^{s_e}-1)e^{-k})\in[0,s_e].
\]
If \(s_e\le k/2\), the difference of square roots is at most \(e^{-k/4}\), by \((\sqrt a-\sqrt b)^2\le a-b\). Otherwise it is at most \(\sqrt{s_e}\le C s_e/t\). Let \(B=1+\max_e s_e\), with every finite moment. Retaining the phase factors and \(|a_e|=\sqrt{1-|b_e|^2}\), one obtains simultaneously
\[
 \|U_t-U_0\|\le C_L B/t,\qquad
 \|t(D_t-D_0)-\dot D\|\le C_L\Delta B^2 .
\]
For the second estimate \(t/\sqrt{k}=1+O(\Delta)\), the change of the diagonal quaternion modulus is \(O(|b_e|^2)\), and the adjoint rotations are polynomials of degree two in quaternion coordinates. These are all-sample bounds at fixed torus, not estimates assuming each off-diagonal variable is small. The original reweighting \(\exp(zP)\) is uniformly bounded above and below by finite positive constants there; changes of its unnormalized value cost \(C_{L,z}B/t\).

For an axial link phase realization, let \(\rho\) be the maximum over eight edge-disjoint elementary plaquettes of \(|1-e^{i\theta_\square}|\) for the charged adjoint plaquette angle. Such disjoint plaquettes exist on the admitted tori. The angles are independent uniform mod \(2\pi\), hence \(\Pr(\rho\le h)\le C_L h^8\) for small \(h\). A covariant telescoping sum around a maximizing plaquette bounds the value of the charged vertex field there by \(2\|D_0 v\|/\rho\); a tree path bounds its value at every other fixed vertex by that plus \(C_L\|D_0v\|\). The neutral zero-mean direction pays the ordinary scalar Poincare constant on this same torus. Consequently \(D_0|_{w^\perp}\) has least singular value at least \(c_L\rho\), with \(w\) the constant neutral vertex unit vector. These bounds do not regard the charged connection as flat.

Let \(P_t^H\) project onto the complement of \(D_t(w^\perp)\), and \(P_0\) onto the complement of \(D_0(w^\perp)\). The elementary subspace perturbation bound gives \(\|P_t^H-P_0\|\le C_L B/(t\rho)\); indeed in the small-perturbation case, the distance of a unit vector in either range to the other is bounded by the operator error divided by the corresponding least singular value; if the error exceeds half the original least singular value the projector bound by a constant suffices. This is the usual [singular-subspace estimate](https://doi.org/10.1007/BF01932678) in this full-column-rank setting. Now \(tP_t^H D_t w\) differs from \(\eta=P_0\dot D w\) by at most \(C_L\Delta B^2(1+\rho^{-1})\). Normalizing this vector inside its one-dimensional projector costs \(C/|\eta|\), including the large-perturbation case by bounding the difference of projectors by one. Consequently the **actual** full Gauss projector and its corrected axial limit satisfy
\[
 \|\mathsf P_t-\mathsf P_*\| \le \Delta H,\qquad
 H=C_L\left(1+B/\rho+B^2(1+\rho^{-1})(1+|\eta|^{-1})\right).
\]
Here \(\mathsf P_*=P_0-\operatorname{proj}\eta\), not \(P_0\). At fixed axial phases, \(\dot D w\) has independent isotropic nondegenerate transverse Gaussian edge components with a common variance proportional to \(1/N\). Its projection to the charged edge complement is a Gaussian of dimension \(2(E-N)\), so the conditional inverse moments of \(|\eta|\) up to \(3\) are bounded by a finite torus constant uniformly in these phases. Hölder with three factors, the eight-plaquette small-ball bound and the exponential moments needed for polynomial \(B\) give \(\mathbb E H<\infty\). This does not assume \(B\) and \(\eta\) independent. The exact positive magnetic tilt can now be restored; its volume-dependent density bound is one reason this argument is not uniform.

## 2. The remaining logarithm comes from actual momentum axes

Use the same standard Gaussian \(\xi\) on edges in \(p_t=\mathsf P_t\xi/\sqrt2\), \(p_*=\mathsf P_*\xi/\sqrt2\). Thus \(|p_t-p_*|\le\Delta H|\xi|\) after adjusting \(H\). For each edge \(e\) the axial component of \(p_{*,e}\) has variance at least \(1/8\), since a normalized neutral plaquette current supported on four edges is in \(\operatorname{ran}\mathsf P_*\) and its component there has magnitude \(1/2\). Writing that axial component as \(c_e g\), \(g\) a standard scalar normal, one can split \(\xi\) orthogonally into \(g\) and an independent normal vector with radius \(W\), giving \(|\xi|\le |g|+W\). At fixed phases and off-diagonal draws,
\[
 \mathbb E_\xi\min(1,d|\xi|/|p_{*,e}|)\le C_L \phi(d).
\]
For \(d\le1\), split the scalar Gaussian at \(|g|=d,1\): the small region costs \(O(d)\), the middle integral of \(1/|g|\) costs \(O(\log(1/d))\), and the tail uses \(\mathbb E W<\infty\). For \(d\ge1\) use one. This retains events with very small momentum; it never divides by a presumed uniform lower bound on the angle axis.

At finite \(L,z,T\) the mark before \(D\), \(Q_z(A_T-zVY_T)(U,p)\), is bounded. Its difference between two samples is bounded by a constant times the compact link and momentum differences (each truncated at one) plus \(\sum_e\min(1,C|p_{t,e}-p_{*,e}|/|p_{*,e}|)\). To prove this bound, vary \(p_e\) in the finite normalized angular integral using the unit-axis maps: when a change is at most half the limiting length the local derivative of that map costs \(C/|p_{*,e}|\), and when larger the uniform mark bound suffices. Changes of the unconstrained free-flow and \(VY_T\) arguments have bounded derivatives by the real unitary Duhamel bounds, at this finite \(T\). The magnetic change in the angular normalization obeys the same bound by boundedness and positivity. The elementary inequality \(\phi(dH)\le H\phi(d)\) for \(H\ge1\), and the finite \(H\) moment, now pay the entire unconditional difference. Reweighting the outer position law and dividing by its partition function preserves this estimate, since the old and new unnormalized magnetic factors differ in mean by \(O(1/t)\) and their masses are bounded below. This proves the asserted rate for the actual \(G\).

## 3. Exact posterior cost along the obstructing ray

On the three-axis ray the posterior auxiliary vector decomposes into an independent common Gaussian vector of size proportional to \(\epsilon^{-1}|Y|\), \(Y\) standard in three dimensions, and a nonconstant Gaussian field whose maximum \(J\) has bounded second moment as \(\epsilon\downarrow0\) at fixed torus. When \(J\) is at most half the common radius and \(r_{x_0}\ge2\), \(\Delta\le C_L\epsilon(1+J)/|Y|\). Outside this event the same expression is bounded below by a positive constant, so the uniform mark bound is covered by enlarging the \(\phi\) estimate. The squared multiplier \(\max(1,C_L(1+J)/|Y|)^2\) is integrable uniformly in \(\epsilon\), since \(\mathbb E |Y|^{-2}<\infty\) and the nonconstant Gaussian part is independent of the common part. Apply the scaling inequality for \(\phi\), then the [posterior score bound](2026-12-15-wilson-hot-posterior-score.md), whose directional cost on this ray is \(O(\epsilon^{-1})\) in norm. This proves all three displayed rates.

**Remaining obstacle.** The proof uses volume-dependent norm and normalization costs and targets one coherent posterior degeneration. The logarithm is sharp for the scalar estimate used in isolation (integrate from \(d\) to one), but is not claimed optimal for the true three-color signed mark. It cannot establish the fixed-z inverse-5/2 moment or common mass gap: the proof never estimates the actual physical Bohr projectors and does not bound shared exterior means from typical fields. Maxwell, hidden low-energy states, log-soft spectra, magnetic sign cancellations, rare relative amplification and normalization controls still apply. A second single-ray refinement is not the right next milestone; take the charged loss and axis bookkeeping into an actual local/source-weighted dual test, or pivot if that does not connect to the strict physical band.

[Executable check](verify-wilson-hot-coherent-tail-rate-2026-12-15.mjs): inverse-CDF edge draws, logarithmic scaling, and scalar Gaussian integrals with matching logarithmic lower budget. This is internal verification, not external review.
