# An angle-balanced signed Wilson junction still carries a radial source

December 10, 2026 UTC · Track A C/D1 · exact base d7eb8e183a007cacf7327a7c28cb85422ec78dff.

**Result.** In the actual two-center, two-arm-per-center Wilson cut, take the signed sum of both left plaquettes minus both right plaquettes. The complete retained conditional source has exactly zero projection on the relative angle, at every coupling, but retains asymptotically **one half of its original variance** in the arm-sum lengths. In the true coupled conditional-force metric, after allowing any sufficiently small fixed relative L² residual, the infimal cost is **Θ(β⁻³)**. The generic unbalanced junction required Θ(β⁻¹). This proves a real saving from an exact source symmetry without mistaking it for disappearance of the source. The upper bound below is for a fixed relative residual, not an exact flux at that price.

## 1. Exact current and source

Use the [previous actual cut](2026-12-10-wilson-two-center-relative-force.md), with hidden links u,v and retained arms b₁,b₂,c₁,c₂. The compact density is proportional to
\[
 \exp[\beta(u\!\cdot A+v\!\cdot C+u\!\cdot v)],\qquad
 A=b_1+b_2=rs,\quad C=c_1+c_2=tw .
\]
All five plaquettes have their original coupling. Compare [Creutz's compact SU(2) heat bath](https://doi.org/10.1103/PhysRevD.21.2308); no auxiliary dynamics or gauge-dependent replacement of the Wilson law is introduced here. Let ρ be the retained law,
\[
 F_\beta=\beta(u\!\cdot A-v\!\cdot C),\quad H_\beta=\mathbb E[F_\beta\mid b,c],\quad
 X=\beta(2-r),\quad T=\beta(2-t),\quad Y=\beta(1-s\!\cdot w),\quad D=T-X .
\]
The sign choice already centers F; reflection exchanging both complete sides gives \(\mathbb E[H_\beta\mid Y]=0\) exactly. By simultaneous orthogonal invariance \(H_\beta\) is a function of \(r,t,Y\). Write \(z(j)=\int_{S^3}\exp(j e_0\!\cdot u)\,du\) with normalized Haar and \(\ell=(\log z)'\). For a retained weak vector field W use the **coupled** metric
\[
 \Gamma_\beta(W)=\beta\operatorname{Var}(u\cdot dA(W)+v\cdot dC(W)\mid b,c).
\]
Call W admissible with tolerance ε when \(-\operatorname{div}_\rho W=H_\beta-E_\beta\) weakly and \(\|E_\beta\|_2\le\epsilon\|H_\beta\|_2\). No sign-changing cancellation is made in the variance.

## 2. The unpaid radial conditional mean

At fixed endpoints define \(U=\beta(1-s\cdot u)\), \(V=\beta(1-w\cdot v)\). On \(r,t\in[1,2]\), \(Y\le L\), the conditional moments of U and V through order two are bounded by \(C_L\), uniformly for large β. Indeed the product size-\(\beta^{-1/2}\) ball chart around s used in the previous cut gives a partition lower bound \(c_L e^{\beta(r+t+1)}\beta^{-3}\). For the moment upper bound discard \(u\cdot v-1\le0\) and integrate the independent one-link radial factors with \(r,t\ge1\). This comparison **only** bounds moments; it does not replace the true conditional covariance.

Exactly \(H_\beta=D+\phi\), where \(\phi=-r\mathbb E[U\mid r,t,s,w]+t\mathbb E[V\mid r,t,s,w]\). At r=t, interchange u,v and apply an orthogonal involution swapping s,w; this proves \(\phi=0\) at each fixed angle. Differentiating in r before undoing the sign gives
\[
 \partial_r\phi=-\mathbb E U+r\,\operatorname{Var} U-t\,\operatorname{Cov}(U,V),
\]
with the true conditional law throughout. Thus \(|H_\beta-D|\le C_L|r-t|\) on that window, not just in formal Gaussian expansion.

For the ambient limit, given u,v the original five compact bath displacements can be sampled independently in their respective frames (rotate u to the pole, then left multiply right-arm baths by v). Each squared displacement \(\beta(1-g_0)\) has density proportional to \(e^{-x}\sqrt{x}\sqrt{1-x/(2\beta)}\) on \((0,2\beta)\), giving exponential tails and all fixed moments. In particular \(0\le X\le\beta(2-u\cdot A)\) and the analogous bound for T. The angle Y is tight by the chord triangle inequality and \(r,t\to2\) in probability; on \(r,t\ge1\), the squared chords \(|u-s|^2,|v-w|^2\) are bounded by a constant times their respective radial arm deficits. The fourth moments of \(F_\beta,X,T\) and, by Jensen, \(H_\beta\), are uniformly bounded. Restrict first to \(X,T,Y\le L\), then apply Cauchy–Schwarz to its complement and send L to infinity. This proves \(\|H_\beta-D\|_2\to0\) under the **actual original** measure.

For two arms \(X\) converges with fixed moments to \(|G_1-G_2|^2/4\), with independent standard three-dimensional \(G_i\) (expand the exact norm about the pole). The two arm radii are actually independent already at finite β: conditional on u,v each norm has a rotation-independent one-bath law. Thus \(D\) has limiting variance 3. The signed sum of the four independent arm deficits has limiting variance 6. This proves \(\|H_\beta\|_2^2/\|F_\beta\|_2^2\to1/2\); any angle-only fit loses all of H at every coupling, even though its transverse component can be cheap. One direct finite-coupling check is
\[
 \mathbb E[F_\beta\mid r,t]=\beta[r\ell(\beta r)-t\ell(\beta t)] .
\]
It follows by integrating the other arm orientation against Haar in the exact disintegration below.

## 3. The all-flux lower bound

Use a smooth nonnegative product cutoff \(\chi(X,T,Y)\), one when all arguments are at most L and zero when any exceeds 2L. Pair the weak divergence with \(\psi=D\chi\), extended by zero when either arm sum vanishes. With L fixed and β large its support and derivative support lie in the earlier true covariance floor region: in the s-frame
\[
 \Gamma_\beta(W)\ge c_L(|P_{\rm tan}|^2+\beta^{-1}|P_{\rm nor}|^2),
 \quad P=(dA(W),dC(W)).
\]
Gradients of X,T have size β, and gradients of Y are at most \(C_L\sqrt\beta\) there. Consequently \(|d\psi(W)|\le C_L\beta^{3/2}\sqrt{\Gamma_\beta(W)}\), including radial gradients. By \(\|H_\beta-D\|_2\to0\), tightness and the fourth-moment bounds, \(\langle H_\beta,D\chi\rangle\) is bounded away from zero when L is sufficiently large. The same overlap stays bounded away from zero with a sufficiently small fixed relative residual removed. Weak integration by parts proves \(\int\Gamma_\beta(W)d\rho\ge c\beta^{-3}\) for **every** such W.

## 4. Matching fixed-tolerance upper bound from an actual radial transport

For two independent Haar arms the base radius density is proportional to \(r^2\sqrt{4-r^2}\): use \(b_1\cdot b_2=r^2/2-1\) with density proportional to \(\sqrt{1-x^2}\). After integrating the two centers, the retained \(r,t,s,w\) density has the exact form \(p_\beta(r)p_\beta(t)q_\beta(r,t,s,w)\), with
\[
 p_\beta(r)\propto r^2\sqrt{4-r^2}\, z(\beta r),\qquad
 q_\beta=\frac{\iint e^{\beta(rs\cdot u+tw\cdot v+u\cdot v)}\,du\,dv}
                   {z(\beta r)z(\beta t)z(\beta)}.
\]
Indeed the integral of the numerator over either s or w is the denominator. At fixed s,w,
\(\partial_r\log q_\beta=\beta[\mathbb E(s\cdot u)-\ell(\beta r)]\) and likewise for t. The moment bound in §2 and the one-link mean deficit bound make both derivatives \(O_L(1)\), so the corresponding X,T derivatives are \(O_L(\beta^{-1})\). If \(p_X\) is the density in the scaled coordinate X, the exact radial drift is
\[
 1+X\partial_X\log p_X
   =1-X\ell(\beta r)-\frac{2X}{\beta r}+\frac r{r+2}
   =\frac32-X+O_L(\beta^{-1})
\]
uniformly on \(0<X\le2L\), including approach to zero. The singular boundary factor has thus been paid, not differentiated under an unbounded error. Use scaled velocities
\[
  (W_X,W_T)=\chi(X,T,Y)(-X,T)
\]
holding s,w and the two relative arm directions fixed. On the actual arm spheres the lifts use \(b_{1,2}=A/2\pm\sqrt{1-r^2/4}\,e_A\) and similarly for the right pair. The fields vanish at the collapsing radial endpoint rapidly enough for weak integration by parts: \(p_X=O_\beta(\sqrt X)\) at zero, \(W_X=O(X)\), and no derivative is taken along the angular fibers. There is no other radial boundary term because of the cutoffs. Since W preserves Y, its divergence is
\[
 -\operatorname{div}_\rho W
  =\chi\,[D+O_L(\beta^{-1})]+X\partial_X\chi-T\partial_T\chi ,
\]
where the latter two terms are bounded uniformly in L and supported where a radius test is already in its tail. This proves that the relative residual can be made smaller than any fixed ε>0 by first taking L large and then β large. The velocities in A,C are purely radial, each of size \(O_L(\beta^{-1})\). The actual conditional second-moment bounds for U,V give \(\Gamma_\beta(W)\le C_L\beta^{-3}\) on support, zero elsewhere. In particular no independence of the conditional radial forces was assumed. Together with §3 this gives \(\Theta_\epsilon(\beta^{-3})\) for \(0<\epsilon\le\epsilon_0\).

There is also an exact zero-price reduction at this junction: any *within-pair* coefficient difference in the projected arm source is a linear harmonic in \(e_A\in S^2\subset s^\perp\) or \(e_C\in S^2\subset w^\perp\). Conditional on A,C the arm directions are uniform on those spheres and independent. For a linear harmonic \(g\), use the fiber velocity \(\tfrac12\nabla_{S^2}g\), since \(-\tfrac12\Delta_{S^2}g=g\). Its pushforward has zero currents dA,dC and gives exactly that component of the weak divergence. Disintegration gives the equality for full smooth tests by integration on each regular fiber; the endpoint radii of measure zero do not enter. This removes no information from the divergence equation and cannot cancel the group-sum radial term.

## 5. Controls and decision

The [standalone fixture](verify-wilson-balanced-radial-source.mjs) uses 270,000 deterministic original-law draws at β=80,320,1280, 4,096 fiber identity checks and 21 separate quadrature/finite-difference drift checks. The estimated radial variances were 2.981, 3.002, 2.952 and angle covariances −0.0143, −0.0160, +0.0207. These are corroboration, not a referee. Reflection, the coupled moment comparison and the exact density transport prove the result.

This is an order-of-magnitude split between two signed sources on the **same** actual compact graph and fixes the balanced obstruction without simply truncating the mark. The limiting radial mechanism already has a Gaussian counterpart. It does not distinguish massless transverse Maxwell, logarithmically soft spectral weight, or hidden physical states; no absolute clipping argument or rare-event denominator shortcut is used. In particular Θ at fixed residual is not a statement about the exact zero-residual flux, nor about any tail uniform in a growing physical region. The literal four-dimensional stress, its ambient exterior law, physical normalization and positive thermal window remain unpaid. Do not generate more small graphs to improve these powers: next test the native source in the direct physical mass tube, or prove an actual fixed-physical-scale comparison that controls the coherent radial component along with the angles. The inverse-5/2 moment and dense-family mass gap remain open.
