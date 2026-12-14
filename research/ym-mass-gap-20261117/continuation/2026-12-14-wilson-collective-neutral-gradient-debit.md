# The collective neutral Wilson magnetic component has a volume-free quartic rest debit

December 14, 2026 UTC · Track A C/D1 · exact base b41843061477dc63f712214749c75819c9b5c81a. Ordered time-continuum on fixed spatial compact Wilson regulators; not an isotropic continuum or a mass-gap claim.

**Result.** For the actual kinetic-grade-zero magnetic density of the interacting SU(2) Wilson Hamiltonian, the complete original-Gibbs odd first spectral moment of a collective packet \(gX_f\) has the bound
\[
  C g^3\|\nabla f\|_2^2+Cg^4\Delta^{-1}\|f\|_2^2 .
\]
At rest the gradient term is exactly zero. The proof does not assume a small total magnetic operator, restrict common hot energies, or approximate positive physical differences by electric labels. Translation invariance and locality give a **squared** spatial gradient, not a first-difference norm. A real equal-coupling shared-edge Wilson graph makes the quartic all-band power sharp, from virtual intercluster transitions. This is a weighted upper on the surviving electrically neutral component, not an unweighted low-window or full stress-trace bound.

## 1. Actual Wilson operators and the local inverse

Use the physical Gauss-invariant Hilbert space of the ordered, compact fundamental SU(2) Wilson Hamiltonian, in the product Haar metric where \(-\Delta_e\) has eigenvalues \(n(n+2)\). See [Kogut–Susskind, Hamiltonian formulation](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) and the branch's [native normalization](2026-12-12-wilson-opposite-edge-thermal-current.md#1-exact-original-setting-divergence). On a nonaliasing spatial periodic lattice take
\[
 K=\Delta\sum_e(-\Delta_e),\quad \Delta>0,\qquad
 H=K+gU,\quad U=\sum_x U_x,\quad
 U_x=\sum_{p\text{ anchored at }x}(1-\operatorname{tr}_2 U_p).
\]
The normalized fundamental trace is real; each plaquette appears at one anchor and the number per anchor is uniformly bounded. For the gradient result assume the original action is spatially translation invariant, with the uniform bounded local stencil just stated. We allow arbitrary finite volume and \(g>0\), with no condition on \(g\|U\|\). The original Gibbs state is \(\rho=e^{-BH}/\operatorname{Tr}_{\rm phys}e^{-BH}\), \(B>0\).

Write \(V_t=e^{itK/\Delta}\). The physical spectrum of \(K/\Delta\) is integer, so \(V_t\) is \(2\pi\)-periodic. For every site \(x\) define
\[
 A_x=\frac{1}{2\pi}\int_0^{2\pi} V_tU_xV_t^*\,dt,\qquad
 Y_x=\frac{i}{2\pi\Delta}\int_0^{2\pi}(t-\pi)V_tU_xV_t^*\,dt .
\]
Use strong operator integrals of bounded families, not an operator-norm differentiability assertion. Automorphisms of this free kinetic action preserve the exact finite support of \(U_x\), since the edge Casimirs act on independent link factors upstairs. They also preserve gauge invariance. Thus \(A_x\) and the anti-selfadjoint \(Y_x\) are local, with \(\|A_x\|\le \|U_x\|\) and \(\|Y_x\|\le\pi\|U_x\|/(2\Delta)\). The latter is the bound by the actual sawtooth integral. In the complete kinetic basis the multiplier of \(Y_x\) on a nonzero grade \(r\) is \(1/(r\Delta)\), obtained by integration by parts on the scalar Fourier integral. Its diagonal grade vanishes. Consequently
\[
 [K,A_x]=0,\qquad [K,Y_x]=U_x-A_x .
\]
For rigor, these identities first hold as matrix pairings on the finite spectral core. The right sides are bounded, so \(Y_x K v+(U_x-A_x)v\) gives the vector of spectral coefficients of \(K Y_x v\) on that core; closure extends the graph identity to \(D(K)\). This also proves preservation of \(D(H)=D(K)\) by these local bounded operators and all bounded products used below. Let \(U_0=\sum A_x,\ Y=\sum Y_x\). The source for a real spatial test \(f\) is \(gX_f\), \(X_f=\sum_x f_x A_x\), not the entire bare magnetic density and not the renormalized scalar trace. This is the collective version of the electrically neutral part that remained unpaid in the [one-site nonzero-grade estimate](2026-12-13-wilson-local-charge-low-band.md). No finite-dimensional local-spin assumption from prethermalization is used.

## 2. A second exact Gibbs cancellation at a closed physical period

Given a selfadjoint \(A\) in this class, use the true energy eigenpairs of \(H\) and complete lower-input thermal weight
\[
 \mu_A(d\omega)=\sum_{E_j>E_i}\rho_i |A_{ji}|^2\,\delta_{E_j-E_i}(d\omega).
\]
The positive weighted first-moment identity is
\[
 \int_{(0,\infty)}\omega(1-e^{-B\omega})\,\mu_A(d\omega)
       =\tfrac12\operatorname{Tr}\big(\rho[A,[H,A]]\big).             \tag{1}
\]
This is the ordinary double-commutator Gibbs identity with both orders joined by the ratio \(\rho_j/\rho_i\); no equal-energy term is divided by a zero difference. Here \([H,X_f]=g[U,X_f]\) is bounded on each actual finite regulator, giving domain validity and summable weighted pairings. \(A=gX_f\) therefore has
\[
 \operatorname{Tr}\rho[A,[H,A]]
  =g^3\operatorname{Tr}\rho[X_f,[U_0,X_f]]
       -g^4\operatorname{Tr}\rho[U,[X_f,[Y,X_f]]].                 \tag{2}
\]
Indeed the nonzero-grade part of \(U\) is \([K,Y]\), and \([K,X_f]=0\). By the Jacobi identity
\([X_f,[[K,Y],X_f]]=[K,[X_f,[Y,X_f]]]\). Thermal stationarity of the **full** \(H\), not of \(K\), gives \(\operatorname{Tr}\rho[K,W]=-g\operatorname{Tr}\rho[U,W]\) for \(W=[X_f,[Y,X_f]]\), whose commutator is bounded. This gives the extra \(g\) with the actual signed pairing. The trace of \([H,W]\) vanishes term by term in the physical energy basis. Taking absolute values before this cancellation would have lost the quartic result.

For constant \(f=1/\sqrt{|\Lambda|}\), \(X_f=U_0/\sqrt{|\Lambda|}\) so the first term is identically zero as an operator. This is also the spectral statement for the nearly conserved collective charge \((K+g(U-U_0))/\sqrt{|\Lambda|}=H/\sqrt{|\Lambda|}-gX_f\) at positive frequency, without using a perturbatively rotated Hamiltonian. In particular the identity does not impose a gap between exact interacting kinetic clusters. Every hot eigenpair in (1) is retained.

## 3. Two spatial differences without an extensive potential norm

Let \(D_{xy}=\operatorname{Tr}\rho[A_x,[U_0,A_y]]\). This kernel is real, finite range, and bounded entrywise uniformly in volume and \(B\): in the inner commutator only \(A_z\) with intersecting support contribute, and the outer commutator adds at most one fixed-radius neighborhood. Its row sum is zero, since \(\sum_y A_y=U_0\). Translation invariance of the original Hamiltonian, thermal trace and anchoring makes \(D_{xy}=D_{0,y-x}\), so its column sum is also zero. It need not be symmetric or entrywise positive. For real \(f\),
\[
 \operatorname{Tr}\rho[X_f,[U_0,X_f]]
       =-\tfrac12\sum_{x,y}D_{xy}(f_x-f_y)^2 .
\]
The absolute right side is at most \(C\|\nabla f\|_2^2\) by the fixed neighborhood and telescoping along short lattice paths. This is why a first commutator norm alone, which sees only one spatial difference, gives a weaker conclusion.

For the second term in (2), expand \([U,[X_f,[Y,X_f]]]\). Only chains of mutually touching finite supports contribute, including the final \(U_z\) nearest the inner union. Thus for each pair of \(f\) sites \(x,y\) their possible separation and number of choices for the other two sites are bounded by fixed stencil constants. With \(\|Y_x\|\le C/\Delta\),
\[
  \big\|[U,[X_f,[Y,X_f]]]\big\|
       \le (C/\Delta)\sum_{x,y:\,|x-y|\le C_{\rm loc}}|f_xf_y|
       \le (C'/\Delta)\|f\|_2^2 .
\]
No Gibbs clustering or assumption that the simultaneous color energies are small is used. Combining (1) and (2) proves the claimed positive first-moment bound. Real and imaginary parts of a normalized Fourier packet give the same order \(Cg^3 \widehat k^2+Cg^4/\Delta\), where \(\widehat k^2=\sum_\nu|e^{ik_\nu}-1|^2\); no identification of the dimensionless lattice momentum with a relativistic cone is needed. For a fixed physical Bohr interval \(0<\delta\le\omega\le\Omega\), the corresponding oriented weight is bounded by the right side divided by \(\delta(1-e^{-B\delta})\), and the midpoint measure on that positive interval is no larger. This denominator is essential and becomes quadratic in \(\delta\) as the lower endpoint tends to zero at fixed \(B\).

## 4. The all-band quartic exponent is attained in an actual equal-coupling graph

Use two actual spatial squares sharing one link, with the same magnetic coupling on both faces, all physical Gauss degrees kept. After bivalent projection through each exclusive three-edge chain, physical kinetic vectors have labels \((j,k,\ell)\), with energy numerator \(3j(j+2)+3k(k+2)+\ell(\ell+2)\) in units \(\Delta\); shared \(\ell\) obeys the trivalent Clebsch–Gordan rule. Write \(\varphi=(0,3,3)\) for the normalized pure second-loop character in shell 60, and \(\psi=(0,4,4)\) in shell 96. The magnetic operator on this graph is \(U=2-(\chi_1(A)+\chi_1(B))/2\), with \(A,B\) the two based plaquette holonomies.

Acting on \(\varphi\) by the first character gives \((1,3,2),(1,3,4)\) in shells 62 and 78, and the second character gives just the pure characters in shells 32 and 96. Thus \(U_0\varphi=2\varphi\), \(P_{96}U\varphi=-\psi/2\). In shell 96, the first character applied to \(\psi\) has a nonzero projection to \((1,4,3)\): the common-edge fraction of squared norm is \(4/(2\cdot5)=2/5\) by the [actual Haar fusion identity](2026-12-13-wilson-shared-edge-relative-propagation.md#2-exact-shared-channel-weights-in-the-actual-physical-vectors). Equivalently expand the tensor character trace in the irreducible shared-edge blocks; reference Haar orthogonality of the two return paths makes the fraction their block dimension divided by the full tensor dimension. Therefore the squared matrix element of \([U,U_0]\) between \(\varphi\) and \((1,4,3)\) is \(1/40\). The signs of the first and second plaquette multipliers have not been replaced by their magnitudes in forming the commutator; the squared number is from the single nonzero contribution:
\[
 P_{96}[U,U_0]\varphi
    =-\tfrac12(2-U_0)\psi .
\]

On this fixed graph ordinary spectral projector continuity under bounded perturbation separates the actual descendants of shells 60 and 96 for sufficiently small \(g\). Their \([U,U_0]\) Hilbert–Schmidt cross block stays bounded below by the just-computed nonzero value up to a small error. The exact identity \([H,gU_0]=g^2[U,U_0]\) then places \(O(g^4)\) squared source amplitude, with a strict positive lower coefficient, in a positive-frequency band near \(36\Delta\). A fixed original \(B>0\) gives uniformly positive lower Gibbs weights on this specified finite input cluster, and the first-moment factor is bounded above and below there. Thus there is a genuine \(c_{B,\Delta}g^4\) contribution to (1). This **sharpens the all-band power only**. It is a transition between clusters and does not prove a matching lower for the infrared window or a gap.

## 5. Scope, attribution and verification

The bound provides a new volume-free and momentum-sensitive control of the neutral collective magnetic contribution without the [earlier global operator-smallness premise](2026-12-13-wilson-rest-kinetic-cluster-selection.md). It is a different observable and a weighted sum rule, not a uniform unweighted fourth-order bound at every positive Bohr difference. The periodic grade inverse is a first-order version of the homological step familiar from [Abanin, De Roeck, Ho and Huveneers, separation-of-energy-scales case](https://arxiv.org/abs/1509.05386); here the local factors are compact gauge-link operators, and the extra cancellation uses *equilibrium stationarity and a double commutator*, not a long-time approximation or a quasi-local unitary normal form. The spatial difference identity uses actual translation covariance of the original law.

At the logarithmic-coupling spatial scaling the constants \(g,\Delta\) need not yield a small cell parameter (\(g/\Delta\) can grow). A bounded first odd moment can coexist with constant mass arbitrarily close to zero: its weight \(\omega(1-e^{-B\omega})\) itself tends to zero there. Neither Maxwell, the logarithmically soft controls, hidden states, nor the truly gapped vacuum with a hot near-null trace is excluded. This result does not control the unweighted normalized exterior-mean covariance, the complete scalar inverse-\(5/2\) moment, or the dense physical threshold. Treating the positive weighted moment as a low-frequency suppression would reverse its meaning.

The [independent checker](verify-wilson-collective-neutral-gradient-debit-2026-12-14.mjs) verifies 162 exact thermal cancellations and squared-gradient identities in finite correlated Gibbs models, 36 stationarity checks, and the genuine shared-edge shell and Clebsch dimensions for the nonzero block. It complements, but does not replace, the domain, finite support, equilibrium and physical graph arguments. Internal review only.
