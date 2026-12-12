# Collective magnetic oscillator strength in the unchanged Wilson thermal law

December 12, 2026 UTC · Track A C/D1 · exact base 0ae9ea122957012822d28591241685a8602d97e2 · research only.

**Result.** In the actual time-refined spatially periodic compact SU(2) Wilson theory, a complete slowly weighted magnetic cell source has an original-period, volume-uniform, strictly positive first odd Bohr moment. Its third odd moment is uniformly bounded. Both are in **cell units**, with the whole Gauss space and all common hot energies. The lower bound uses integration by parts plus an actual local electric bound and applies to the sum of the incident plaquette forces, including all their potentially negative cross terms. It is not a bound inferred from separate plaquette variances. Consequently a fixed band in cell units, excluding the exactly static block, carries nonzero magnetic weight. A second conserved-energy f-sum estimate extends a band lower to the complete signed cell at small **nonzero** spatial momenta. At rest its magnetic weight is exactly fourfold. The band is not fixed in physical units under refinement; explicit same-moment controls show that this argument cannot give an upper on the physical infrared signal.

## 1. Actual Hamiltonian, source and period

Use the ordered temporal limit at each fixed cubic periodic spatial graph and coupling from [the native Hamiltonian identification](2026-12-12-wilson-electric-guard-light-front.md). The canonical spatial Hamiltonian is the [Kogut–Susskind Hamiltonian](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) in the specified quaternion normalization. Set \(b=\sqrt{\kappa\gamma}\), \(t_*=\sqrt{\kappa/\gamma}\), \(\mathcal H=t_* H=-\frac1{2b}\sum_e\Delta_e+b\sum_p h_p\) with \(h_p=1-w_p\) and \(w_p=\Re U_p\). Work on full physical Gauss-invariant Hilbert space, represented as invariant functions upstairs on ordinary product probability Haar. Keep \(\rho=e^{-\mathcal B\mathcal H}/Z\), with \(\mathcal B=B/t_*\) and the original physical period \(B\). All eigenvalues \(\mathcal E_n=t_*E_n\) below are genuine interacting ones, not link-representation or stochastic-update labels.

Take the common hypotheses of the [instantaneous actual magnetic endpoint](2026-12-12-wilson-magnetic-endpoint-bridge.md) and [adaptive electric guard](2026-12-12-wilson-adaptive-electric-guard.md): the stated spatial dyadic tori, \(B\ge4t_*\), bounded \(\log b/L\), and sufficiently large \(b\). We use only their ordinary moments \(\langle h_p\rangle\le C/b\) and \(\langle -\Delta_e/(2b)\rangle\le C_D\), at the original period. Cubic symmetry and translations give \(m_b=\langle w_p\rangle\ge1/2\) independent of \(p\) for \(b\) larger than a uniform constant. No small-field restriction is used.

Let \(f\) be real with \(\sum_x f(x)^2=1\). Put \(a_p=\bar f_p\), the four-corner average, and \(M=b\sum_p a_p h_p=t_*V(f)\), the same magnetic part as in the [opposite-edge identity](2026-12-12-wilson-opposite-edge-thermal-current.md). Write \(p_n=e^{-\mathcal B\mathcal E_n}/Z\). For \(\lambda>0\), the positive forward measure is
\[
 \mu_f(d\lambda)=\sum_{\mathcal E_m>\mathcal E_n}p_n|M_{mn}|^2
                     \delta_{\mathcal E_m-\mathcal E_n}(d\lambda),
 \qquad R_j(f)=\int\lambda^j(1-e^{-\mathcal B\lambda})\,\mu_f(d\lambda).
\]
The exact equal-energy block is not included, and all states on either leg of each distinct pair are counted. The balance factor removes no interval of positive frequencies.

## 2. Exact magnetic f-sum and an ambient lower independent of incident signs

By the double commutator identity, on a fixed regulator,
\[
 2R_1(f)=\langle [M,[\mathcal H,M]]\rangle_\rho
   =b\sum_e\mathbb E_\rho|\nabla_e W_e|^2,\qquad
 W_e=\sum_{p\ni e}a_ph_p .
\]
The first identity uses both orientations and detailed balance; the kinetic product rule gives the second because the magnetic potential commutes with \(M\). Exact compact sphere calculus gives \(\Delta_e W_e=3\sum_{p\ni e}a_pw_p\) and \( |\nabla_e h_p|^2=1-w_p^2\le2h_p\). Do **not** approximate the \(\nabla_e W_e\) square by a sum of independent squares. Instead integrate by parts for every normalized smooth physical eigenfunction \(\psi_n\) and then apply joint positive Cauchy–Schwarz under the weights \(p_n\):
\[
  3m_b|c_e|=|\mathbb E_\rho\Delta_e W_e|
       \le2\big(\mathbb E_\rho|\nabla_e W_e|^2\big)^{1/2}
           \left(\sum_n p_n\|\nabla_e\psi_n\|^2\right)^{1/2},
 \qquad c_e=\sum_{p\ni e}a_p .
\]
The last squared factor is at most \(2bC_D\). This avoids any division by a configuration density and works for complex eigenfunctions by taking a real part. It does not require a gauge fixing, affine approximation or low-rank compression. Thus
\[
 R_1(f)\ge \frac{9m_b^2}{16C_D}\sum_e |c_e|^2.
\]
The upper \(R_1(f)\le C\|f\|_{\ell^2}^2\) follows from the four incident faces, the same exact local gradient bound and \(\sum_p a_p^2\le3\sum_x f(x)^2\).

For a unitary lattice Fourier mode, the link coefficient at \(e=(x,x+\widehat i)\) has multiplier
\[
 C_i(k)=\frac{1+e^{ik_i}}4(4+2\cos k_j+2\cos k_l),\qquad
 \{i,j,l\}=\{1,2,3\}.
\]
Indeed the four corner weights at that link have factors \(1+e^{\pm ik_j}\) or \(1+e^{\pm ik_l}\). For real packets use Plancherel with conjugate frequency pairs. If \(|k_\nu|\le\pi/3\) on the packet support, \(|C_i(k)|\ge3\sqrt3/2\) for every orientation. Hence \(R_1(f)\ge c>0\) uniformly on this **whole low spatial momentum box**, including \(k=0\), with no volume-momentum averaging. This does not assert nonzero static covariance at arbitrary separation.

## 3. Local interacting third-moment upper and a forced nonstatic band

Put \(A=i[\mathcal H,M]=\sum_p a_p A_p\), \(A_p=-i(X_p+\operatorname{div}X_p/2)\) with \(X_p=\sum_{e\in p}\nabla_e h_p\cdot\nabla_e\). On the common smooth core this is a first-order symmetric differential form, gauge invariant as an actual commutator. Then
\[
  2R_3(f)=\langle[A,[\mathcal H,A]]\rangle_\rho.
\]
In the genuine eigenbasis \(A_{mn}=i(\mathcal E_m-\mathcal E_n)M_{mn}\), and the ordinary double commutator supplies the last odd power and the same balance factor. For rigor on a fixed compact graph, all smooth differential terms have finite order and bounded coefficients. Compact elliptic integration estimates give polynomial graph-norm bounds in the eigenvalue for their products; the fixed-graph heat trace absorbs such polynomial weights. Expand first in smooth eigenstates, with the intermediate Parseval/frequency sums justified by their higher graph norms, then take the Gibbs sum. The following local estimates, not those fixed-graph bounds, give uniform constants.

* **Kinetic terms.** Only \([A_p,[-\Delta_e,A_q]]\) with \(e\in q\) and \(p\) meeting the link support of \(q\) can be nonzero. This is a differential operator of order at most two, in the global left-invariant link frames. All coefficients and their first derivatives needed for a single form integration by parts are uniformly bounded: \(h_p\) is a fixed product of four unit quaternions or inverses, and each spatial link belongs to four faces. For normalized \(\psi_n\), an integrated second-order term is bounded by a fixed local sum of \(1+\|\nabla_{e'}\psi_n\|^2\), using integration by parts and Cauchy–Schwarz, also for different link directions. The Gibbs expectation is \(O(b)\); the explicit prefactor \(1/(2b)\) pays it. No factor equal to the number of lattice links is introduced.
* **Magnetic terms.** \([A_p,[h_r,A_q]]=X_p(X_q h_r)\), multiplication, and it vanishes if the respective differentiated supports do not meet. The term in which the derivative hits the coefficients of \(X_q\) has one factor of \(\nabla h_p\) and one of \(\nabla h_r\); their \(L^2(\rho)\) norms are \(O(b^{-1/2})\). When it hits the first derivative of \(h_r\), there are the two factors from \(X_p,X_q\) and a bounded Hessian. Bounded derivatives and Cauchy–Schwarz give \(O(b^{-1})\) in the actual ambient Gibbs expectation in either case. This pays the explicit magnetic coefficient \(b\) without assuming the factors are independent. Every contributing \(r\) meets the link support of \(q\), and \(p\) meets the union of those two supports.

There are boundedly many neighbors for each \(p\) and each \(q\). Sum the resulting quadratic form via \(2|a_pa_q|\le a_p^2+a_q^2\); \(\sum a_p^2\le3\) as above. This proves \(R_3(f)\le C_3\) uniformly on *all* the real packets. Consequently \(\int_{(R,\infty)}\lambda(1-e^{-\mathcal B\lambda})\,d\mu_f\le C_3/R^2\). For each low spatial packet, choose any common \(R\ge\sqrt{2C_3/c}\) and obtain the **original-period positive** lower
\[
   \mu_f((0,R])\ \ge \ \frac{c}{2R}.
\]
At \(k=0\), the full dimensionless electric-minus-magnetic cell has \(t_*S(f_0)_{mn}=-2M_{mn}\) when \(\mathcal E_m\ne\mathcal E_n\), by total Hamiltonian conservation. Its positive measure there is fourfold. The separate argument in §4 transfers a band lower to the signed cell for small nonzero spatial momenta, without making a pointwise relative comparison. The upper endpoint is physical frequency \(R/t_*\), tending to infinity under the ordinary scaling \(t_*\asymp a\). Nor does this estimate give a positive lower frequency, a density bound, or continuum source normalization. It is a genuine interacting lower on a surviving channel, not the sought long-distance or near-null upper.

## 4. Extend the band lower to the complete signed cell at nonzero momentum

The ordinary current bound uses \(d(k)/\lambda\), which becomes order one on a physical near-null shell. Here a **different** statement is available by using the whole original first f-sum before restricting its positive mass. Write \(Q_x=t_*H(1_{\{x\}})\), \(Q_f=\sum_x f(x)Q_x\), and \(S_*=Q_f-2M\). The legitimate equal-time double commutator of these local second-order operators gives the thermal kernel
\[
 K_{xy}=\langle[Q_x,[\mathcal H,Q_y]]\rangle_\rho,\qquad
 R_1(Q_f)=\tfrac12\sum_{x,y}f(x)K_{xy}f(y).
\]
Each inner commutator is a finite sum of first-order Wilson currents: terms with two electric parts, or two magnetic parts, commute; the other terms are \([-\Delta_e/(2b),b h_p]\) for incident links. Its principal coefficient is a derivative of \(h_p\), and the remaining coefficient is a bounded scalar Laplacian. The outer commutator with an electric term is again an order-at-most-two operator with a \(1/b\) coefficient; the kinetic form argument of §3 pays it using the same true local electric means. The outer commutator with the magnetic term is a sum of \(b\,\nabla_e h_p\cdot\nabla_e h_q\) multipliers, whose same-period expectations are \(O(1)\) by the actual two ambient local moment bounds. Only a bounded spatial neighborhood contributes. Thus \(|K_{xy}|\le C_K\) in finite support, uniformly in the specified pages. Jacobi and Gibbs commutation imply \(K_{xy}=K_{yx}\) (they differ by the trace of a commutator with \(\mathcal H\)); its row sums vanish because \(\sum_y Q_y=\mathcal H\). Its entries are real because for Hermitian \(Q_x,Q_y\), the inner commutator is skew and the outer commutator is symmetric. Therefore
\[
 0\le R_1(Q_f)=-\tfrac14\sum_{x,y}K_{xy}(f(x)-f(y))^2
      \le C_E \sum_{x,i}|f(x+\widehat i)-f(x)|^2.
\]
The last estimate uses a uniformly bounded number of finite shift types, resolving each into nearest-neighbor steps and using Cauchy–Schwarz and translation of the summation variable. The termwise kernel need not have a sign. This exact first-moment estimate uses *only* energy conservation, locality of the nested commutator and the stated genuine interacting bounds, not spatial covariance decay. It does not imply the raw first-moment spectral measure in an individual narrow momentum-frequency window has a sharper upper than the one just stated.

On the restricted positive frequency band \((0,R]\), the square root of the \(R_1\) sum is a Hilbert seminorm in the source, with fixed weights \(\lambda(p_n-p_m)\) on distinct pairs. Use the same Hamiltonian and band for all three terms. For packets in the low box and with \(\sup_k d(k)\le d_0\), Plancherel gives
\[
 \|S_*\|_{R_1,(0,R]} \ \ge\ 2\|M\|_{R_1,(0,R]}-\|Q_f\|_{R_1}
 \ \ge\ 2\sqrt{c/2}-\sqrt{C_E}\,d_0 \ \ge\sqrt{c/2}
\]
if \(d_0\) is chosen sufficiently small and fixed. Thus the **complete signed cell** has original positive-frequency weight at least \(c/(2R)\) on the same band for all such packets, including genuinely nonzero momenta. This is a lower over a large cell-frequency band; it does not control the narrow physical near-null tube or establish that any part of the lower survives a fixed physical upper frequency as \(t_*\to0\).

## 5. Adversarial controls and strategy

* **Gapless thermal Maxwell.** In the Gaussian transverse control with the zero mode removed, the magnetic half of one oscillator contributes exactly \(\Omega^2/[8(1-e^{-\mathcal B\Omega})^2]\) at \(2\Omega\) to the forward measure, by summing the \(n\mapsto n+2\) matrix elements. The balanced moments multiply it by \(1-e^{-2\mathcal B\Omega}\) and by \((2\Omega)^j\). A fixed lattice has bounded dispersion. The \(k=0\) normalized sum over independent standing-wave modes has uniformly bounded first/third moments at fixed \(\mathcal B\ge4\), with positive first moment from any positive-density finite-frequency annulus. It has arbitrarily soft spectral support in increasing volume. The order-one lower/upper moment information is not specific to mass generation.
* **Hidden-weight and soft-log control with unchanged moments.** Fix two positive unequal frequencies \(x_1,x_2\), positive atomic weights, and \(q(x)=x(1-e^{-\mathcal B x})\). Add a small positive soft measure, for example in \(s=x^2\) near zero with density \(s^{3/2}/\log(e/s)\). Restore both odd moments exactly by subtracting at the two original atoms the unique solution of the linear system with columns \((q(x_i),x_i^2q(x_i))\), whose determinant is nonzero. One correction is allowed to have either sign and sufficiently small perturbations leave both atomic weights positive. That soft component has every inverse moment strictly below order \(5/2\), but the inverse-\(5/2\) integral diverges. One can use signed or neutral matrix probes with the same positive spectral weights; this is a moment-information obstruction, not an assertion that this is the Wilson spectral measure. Gapped extensive copies can likewise share identical moments per normalized packet. Hence even **exact** first and third moments do not resolve the infrared weight or exclude hidden neutral states.
* **Coherent curves, rarity and normalization.** The ambient estimate includes all coherent configurations and all currents' cross terms rather than using weak-field sign or dropping exceptional sets; no bound on the fraction of the actual source coming from a rare configuration or narrow spectral event has been inferred. Exact time reflection removes neither the interacting low modes nor nonzero frequency pairs. In particular the lower does not justify a band-independent clipping error, divide by a perimeter-attenuated source, or identify the lattice cell with the fully calibrated physical trace.

**Decision.** Place the all-plus incident magnetic collective sector explicitly on the list of channels that require screening. The opposite-edge current tells when the complete signed source can cancel it; the present result shows that the same interacting magnetic source is not identically static or null. Do not refine more positive odd moments without a concrete physical-shell concentration estimate: a finite family of such constraints also permits soft inserts by the same Vandermonde construction. The next test should control **resolved physical shell weight**, e.g. via an actual connected magnetic response at fixed separation, not infer it from oscillator strength in cell units. The inverse-\(5/2\) objective, physical null exclusion and common dense-family threshold are still unpaid.

[Reproducible structural fixture](verify-wilson-collective-magnetic-fsum.mjs) checks the spectral signs and numerical factors from independent commutator algebra, the cubic stencil, the conserved kernel identity, the hidden-weight reallocation and oscillator controls. These are internal algebraic checks, not a simulation of the full compact spectrum or an external referee.
