# Full-tilt, source-weighted control of nonlinear retained Wilson star remainders

December 5, 2026 UTC. Track A C/D1. The [genuine three-link retained interaction](2026-12-05-wilson-checkerboard-irreducible-three-link-interaction.md) rules out uniform pairwise closure. This note keeps nonlinear terms at each selected star and proves a joint comparison at **full likelihood tilt**, not only an infinitesimal perturbation. It uses the actual exterior distribution, with no assumption that the retained stars are independent or that their staple fields all stay aligned.

## All-field remainder, including cancellation of the staple sum

Work on an original compatible isotropic SU(2) Wilson page as in [M1 §1](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md), with bounded \(\log(2+\beta)/N\). Integrate a plaquette-disjoint layer of links exactly, retaining its full exterior measure \(\mu\); the earlier orientation checkerboard is one instance. For any of its stars let \(d=6\), \(r=|S|\), \(x=1-r^2/d^2\in[0,1]\), and write the effective action, up to an additive constant, as
\[
 V_\beta(x)=\log Z(\beta d)-\log Z(\beta d\sqrt{1-x}),\qquad
 Z(k)=\mathbb E_{\rm Haar}e^{k u_0}.
\]
By the classical [Bessel product](https://dlmf.nist.gov/10.21.E15),
\[
 V_\beta(x)=\sum_\nu-\log(1-a_\nu x)=\sum_{k\ge1}c_k x^k,\qquad
 a_\nu=\frac{\beta^2d^2}{\lambda_\nu+\beta^2d^2}<1,\quad c_k\ge0 ,
\]
where \(\lambda_\nu\) are squared positive \(J_1\) zeros. These are exact original conditional integrals. At \(x=1\) the value is finite and the positive power expansion holds by monotone convergence. Put \(V_{\beta,J}=\sum_{k=1}^J c_k x^k\) for fixed \(J\ge1\), and \(R_J=V_\beta-V_{\beta,J}\).

For an original live-link value let \(A_b=\beta\sum_{p\ni b}h_p\). Pointwise \(A_b\ge\beta(d-r)\) and \(x\le 2A_b/(\beta d)\). Two bounds hold *simultaneously*:
\[
 0\le R_J(x)\le C_J A_b^{J+1}\beta^{-J},
 \qquad
 R_J(x)\le C A_b/\sqrt J .
\]
For the first, when \(x\le1/2\) use \(c_k\le\sum_\nu a_\nu=V_\beta'(0)\le\beta d/2\) and the geometric tail. When \(x>1/2\), \(V_\beta(x)\le \beta d\) and \(A_b\ge c\beta d\). The second, global, bound is the key to paying the full tilt. The radial mean lies in \([0,1]\) at nonnegative argument, so \(V_\beta'(x)\le\beta d/(2\sqrt{1-x})\). Positivity of the coefficients gives
\[
 (1-e^{-1})\sum_{k>J}c_k
 \le V_\beta(1)-V_\beta(1-1/J)
 \le \beta d/\sqrt J.
\]
Multiplying by \(x\) bounds the actual tail at any exterior. This avoids a singular bound at \(r=0\) or a uniform quiet-field condition.

## Joint estimate under the original Wilson law

Take any deterministic subset of \(M\) eliminated stars and let \(S_J=\sum_b R_J(x_b)\). Their original incident face sets are disjoint. The marked-action moment from M1 implies for every subset \(B\) and deterministic thresholds \(t_b\ge0\)
\[
 \mathbb P_W(A_b>t_b\ \forall\, b\in B)
 \le C_0^{|B|}\exp(-\delta_0\textstyle\sum_{b\in B}t_b).
\]
This uses the sum of the **distinct** marked original faces; it is not conditional on an artificial product exterior. The constants are uniform on the stated period pages. Choose any fixed tilt cap \(Q\ge1\) and take fixed \(J\) large enough that \(QC/\sqrt J\le\delta_0/2\). For \(0\le\theta\le Q\), bound each \(e^{\theta R_J}-1\) by the nondecreasing
\[
 f(t)=\exp\{\theta\min(Ct/\sqrt J,C_Jt^{J+1}/\beta^J)\}-1
\quad\hbox{at } t=A_b .
\]
Layer-cake integration uses the joint orthant bound to pay each product on a subset \(B\) by
\[
 \big[C_0\int_0^\infty e^{-\delta_0 t}\,df(t)\big]^{|B|}
 \le [C_J'\theta\,\beta^{-J}]^{|B|}.
\]
Indeed integration by parts is allowed since \(\theta C/\sqrt J\le\delta_0/2\), and \(f(t)\le \theta C_J\beta^{-J}t^{J+1}e^{\delta_0t/2}\); the remaining integral is a finite, fixed moment. Expanding \(\prod_b[1+(e^{\theta R_J}-1)]\) and using that each \(R_J\) lives on the exterior gives the actual marginal estimate
\[
 E_\mu e^{\theta S_J}\le (1+C_J'\theta/\beta^J)^M.
\]
It applies even when the exterior variables of the stars directly couple. It makes no assertion about normalized conditional moment bounds at adversarial fixed exteriors.

## Normalized comparison and what it buys

Replace \(V_\beta\) by \(V_{\beta,J}\) just on the designated stars and keep every other term. The new **analysis comparator** \(\mu_J\) is a positive measure, with
\(d\mu_J/d\mu=e^{S_J}/E_\mu e^{S_J}\).
The proved \(\theta=1\) bound is necessary here: a small-tilt tail by itself would not justify the normalization. Writing \(b=C_J'M/\beta^J\), total variation is at most \(1-e^{-b}\) because the density ratio is at least \(e^{-b}\). Moreover for any signed \(G\in L^p(\mu)\), \(p>1\), fix \(J\) large enough to pay \(q=p/(p-1)\) in the same theorem. Then
\[
 |E_{\mu_J}G-E_\mu G|
 \le \|G\|_p[(e^{qb}-1)^{1/q}+e^b-1].
\]
Use \((e^{S_J}-1)^q\le e^{qS_J}-1\) and keep the change of normalization explicitly. This allows source weighting without ignoring rare exteriors. It applies to a selected repeated-link exterior polynomial or its product where an actual \(L^p\) norm with the declared physical multiplier is available. It is an absolute, not a relative, estimate. In particular for purely polylogarithmic \(M\), a sufficiently high fixed \(J\) can make the unweighted comparison small. At fixed physical volume \(M\) can be of order \(a^{-4}\); no fixed \(J\) in this bound pays that count or a power-divergent source norm at logarithmic \(\beta\). The comparator retains higher-body interactions; it does not become a pairwise model by increasing \(J\). No part of this argument proves ambient spatial decay, a trace inverse moment, or a positive physical threshold.

Separate internal referee checked both the joint layer-cake argument and the full-tilt repair up to \(r=0\). [Fixture](verify-wilson-retained-star-full-tilt-remainder.mjs) tests 255 dependent orthant bounds, 960 exact layer-cake identities and 576 numerical local Bessel remainder cases; these support the formulae and do not sample the Wilson exterior. No external review or scientific priority claim.
