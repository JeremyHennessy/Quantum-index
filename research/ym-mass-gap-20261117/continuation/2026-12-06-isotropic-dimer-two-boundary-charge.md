# Two boundary vertices of an isotropic Wilson dimer: charged propagation is paid at scale β

December 6, 2026 UTC · Track A D1. The exact shared-link dimer now meets an arbitrary finite spectator at **both** ends of its common link. The common link stays in the source cell; no exterior face uses a source link, and no plaquette crosses between components. Both endpoint Gauss projections are retained.

## Exact open endpoint kinetic law

Use SU(2) with probability Haar and \(h(g)=1-\Re g\). The dimer consists of a direct link \(s:x\to y\) and two internally disjoint three-link paths \(W_1,W_2:x\to y\). After gauge quotient at interior bivalent sites, use \(U=W_1s^{-1}\), \(V=W_2s^{-1}\), and the open link \(s\) as product Haar coordinates. The two unprojected boundary actions are \(U,V\mapsto g_x(U,V)g_x^{-1}\), \(s\mapsto g_x s g_y^{-1}\). Do not gauge \(s\) to identity before gluing. Central increments on the three original edges of an outer path compose to an independent \(p_\beta=k_\beta^{*3}\) increment. The exact one-step update is
\[
 s'=Hs,\quad U'=X_1 U H^{-1},\quad V'=X_2 V H^{-1},
 \qquad H\sim k_\beta,\ X_1,X_2\sim p_\beta
\]
independently before the magnetic weights. Here \(k_\beta=Z_\beta^{-1}e^{-\beta h}\). Thus the conditional density of \(H\), at both local face endpoints, is proportional to
\[
 k_\beta(H)\,p_\beta(U'HU^{-1})\,p_\beta(V'HV^{-1}).
\]
The two magnetic half-weights are unchanged and do not depend on \(s\). The transfer normalized on its \(y\)-trivial sector, \(A_0\), is exactly the full rooted [isotropic dimer](2026-12-06-isotropic-dimer-articulation-exterior.md). This sector still retains the left conjugation at \(x\); it is not yet separately projected there.

## Upper charged bound and its sharp scale

For each fixed \(R>0\), let \(E\) be the face chart with both principal angles at most \(R/\sqrt\beta\). On \(E\times E\) the conditional density above dominates \(\epsilon_R k_{C\beta}\) for constants \(\epsilon_R>0,C<\infty\) independent of β. To see this use \(p_\beta\le\|k_\beta\|_\infty\le C_0\beta^{3/2}\). Restrict the first two increments of \(p_\beta(g)\) to identity balls of radius \(\beta^{-1/2}\), each with uniformly positive probability. By the unit-quaternion chord bound \(h(ab)\le 2(h(a)+h(b))\) (or the n-term squared triangle inequality), the remaining normalized density is \(\ge c\beta^{3/2}e^{-C_1\beta h(g)}\). On the stated endpoint boxes, \(h(U'HU^{-1})\) and \(h(V'HV^{-1})\) are at most \(3h(H)+C_R/\beta\). The conditional normalizer is at most \(C\beta^3\), giving the claimed minorant by normalized Haar Laplace bounds. Nothing is truncated from the actual kernel.

In right-boundary Peter–Weyl label \(j\), the \(s\) motion is a matrix unitary averaged in this conditional law. Away from the box its norm is at most 1. On \(E\times E\), for every \(j\ge1\), it is at most \(1-c_R/\beta\) for large β: the minorizing central component acts by \(I_{j+1}(C\beta)/I_1(C\beta)\le I_2(C\beta)/I_1(C\beta)\), with the remainder a probability average of unitaries. The coefficient comparison follows from the [order Turán inequality](https://arxiv.org/abs/1009.4814) and the first-coefficient deficit is order \(1/\beta\) by [large-argument Bessel asymptotics](https://dlmf.nist.gov/10.40). No centrality of the conditional remainder is assumed.

For normalized charged vector \(\xi\), write \(f(U,V)=\|\xi(U,V)\|\) in that Fourier fiber. The quadratic form is bounded above by
\[
 \langle f,A_0f\rangle-\frac{c_R}{\beta}\langle 1_E f,A_0\,1_E f\rangle .
\]
All vacuum norms refer to the full rooted angular \(A_0\). Its scalar spectral gap is fixed in lattice units for large β by the established Gaussian HS limit; let its positive vacuum be \(\psi\). The restricted energy \(\langle 1_E\psi,A_0 1_E\psi\rangle\) stays bounded below by a positive constant, by that limit and the positive Gaussian kernel. If \(f\) lies sufficiently close to \(\psi\) in \(L^2\), boundedness of \(1_EA_0 1_E\) preserves a fixed fraction of this energy. Otherwise \(1-\langle f,A_0 f\rangle\ge(1-\rho_0)(1-\langle f,\psi\rangle^2)\) gives a fixed loss, since \(f,\psi\ge0\). Therefore all \(j\ge1\) have transfer norm at most \(q=1-c/\beta\). The operators are positive as restrictions of Wilson \(MKM\). In particular the full two-boundary norm equals the top norm of the scalar sector, with vacuum independent of \(s\) and invariant under both boundaries.

This scale cannot be improved uniformly to a fixed lattice-step contraction on the charged sectors. The \(j=1\) trial vector \(\psi(U,V)\chi_1(s)\) has norm one and
\(\int\chi_1(Hs)\chi_1(s)\,ds=\chi_1(H)/2=1-h(H)\).
Its Rayleigh shortfall, relative to the normalized scalar vacuum, is at most
\[
 C\beta^3\,{\mathbb E}_{k_\beta} h(H)\,
 \big(\int M_\beta\psi\big)^2/\lambda_0
 \le C'/\beta.
\]
Here \(p_\beta^2\) in the two kernel factors contributes the \(\beta^3\) budget, \(\mathbb E h(H)=O(\beta^{-1})\), and Cauchy–Schwarz gives \(\int M_\beta\psi\le\|M_\beta\|_2=O(\beta^{-3/2})\) for the two face variables. The rooted scalar top \(\lambda_0\) is bounded below by its Gaussian limit. Hence the maximum charged ratio has deficit \(\Theta(\beta^{-1})\). This is a **preprojection boundary mode**: the global physical constraint still matches both charges to admissible exterior degrees. It does not identify an auxiliary link-update mode with a full-lattice physical Hamiltonian eigenstate.

## Both twists and original-period source mass

Let \(A\) be the normalized two-boundary transfer, \(\Pi\) its joint-invariant vacuum. The full normalized HS bound is \(\mathrm{Tr}(A^2)\le C\beta^{3/2}\). Indeed integrate \(s,s'\) by \(s'=Hs\), use \(\int k_\beta(H)^2dH=O(\beta^{3/2})\), the two squared \(p_\beta\) factors bounded by \(C\beta^6\), and the independent magnetic weights for \(U,V\) at input and output each integrating at scale \(\beta^{-3}\). The same bound holds for \(\|FA\|_{\rm HS}^2\) for each \(\beta h(U),\beta h(V)\) and their difference, since the extra polynomial endpoint mark keeps its thermal integral scale. Combined with the fixed scalar nonvacuum gap, \(\|A-\Pi\|\le q\) for all large β. Thus for the joint root action \(C_{g_x,g_y}\) and \(N\ge2\),
\[
 |{\rm Tr}(C_{g_x,g_y} A^N)-1|\le C\beta^{3/2}q^{N-2}.
\]
The twisted traces in both source and exterior are strictly positive by their actual positive rooted kernels. The edge-disjoint source and spectator complex factor before applying \(P=\int C_{g_x,g_y}\otimes D_{g_x,g_y}\, dg_x\,dg_y\). This is the full two-vertex Gauss projection, not a single common conjugation. Integrating over the two real twists and dividing by the original period trace therefore costs at most \((1-C\beta^{3/2}q^{N-2})^{-1}\) when positive, exactly the scalar-majorant argument at two interfaces. No exterior spectral bound, dependence factorization of the two twists, or exterior purity enters.

For each face mark \(F\), the selected positive-frequency trace comparison of the [one-vertex dimer](2026-12-06-isotropic-dimer-articulation-exterior.md) works with the joint twist. The exterior eigenvalue stays fixed at both endpoints of a nonzero transition and carries the full period \(N\). The source mark preserves the \(y\)-boundary label exactly. On the nontrivial sectors, the positive balanced soft mass numerator is at most
\[
 q^{N-2}\sum_{i,j}\lambda_i\lambda_j|F_{ij}|^2
 \le q^{N-2}\|FA\|_{\rm HS}^2 \le C\beta^{3/2}q^{N-2}.
\]
Both endpoints in this sum are charged; the last comparison uses self-adjointness and arithmetic–geometric mean. The invariant \(j=0\) sector gives the established full-rooted dimer estimates, exact swap-odd block deletion and the small even thermal mark bound. After division, for arbitrary such exterior, all sufficiently large β, and \(N\ge C_0\beta\log\beta\) with sufficiently large \(C_0\), the same original positive lattice detuning window has the previous dimer bounds plus \(C\beta^{3/2}q^{N-2}\), up to a uniform constant. This does not change the window or gain a power of its width. In particular at logarithmic running and fixed physical period the added charged price vanishes faster than any mesh power. This result retains both exterior boundary variables but **only** under exact edge/face separation; it is not full-dimensional fixed-separation native stress control. Cross-interface plaquettes, truly shared exterior links, and the untruncated inverse moment remain open.

Separate internal mathematical review checked exact conditional density, domination, uniform sector gap and Rayleigh sharpness, weighted HS and two-boundary Gauss averaging; [fixture](verify-isotropic-dimer-two-boundary.mjs) passed 120,064 quaternion, spectral-mass-budget and trace diagnostics. Finite comparators are not Wilson simulations or external peer review.
