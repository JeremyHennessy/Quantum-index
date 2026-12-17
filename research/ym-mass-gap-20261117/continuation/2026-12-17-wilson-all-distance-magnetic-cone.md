# Coupling-uniform all-distance magnetic commutator for the compact SU(2) Wilson Hamiltonian

December 17 UTC · Track A / A2–C. The previous all-spin electric seed progresses to a connected estimate for **all** graph distances. The mechanism is not Dyson iteration with the magnetic interaction norm. Retain the angular momentum as an intermediate variable so every new spatial seam involves one time-integrated magnetic force and one time-integrated coordinate response.

## 1. Setting and assertion

On a finite regular periodic spatial cubic lattice (all side lengths at least three) take the continuous-time Hamiltonian
\[
 H=a\sum_e\sum_{i=1}^3L_{e,i}^2+\kappa\sum_p w_p,\qquad
 w_p=1-\tfrac12\operatorname{ReTr}U_p,\qquad a,\kappa>0 .
\]
The links carry the full round SU(2) rotor Hilbert spaces, not a spin cutoff. This is the spatial [Kogut–Susskind Wilson Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395), not the logarithm of a positive finite-step isotropic Wilson transfer. Let two links be adjacent if they belong to a common plaquette; let \(d\) be graph distance between supports. For smooth finite-support multiplication \(B\), put \(b_e=\sum_i\|[L_{e,i},B]\|\). In particular \(b_e=0\) off its support. There is a universal finite nonnegative symmetric range-one matrix \(A\), including diagonal, with row-sum bound \(\Lambda\) independent of volume, such that for every link \(e\) and time \(t\),
\[
 \|[\tau_H^t(X_e),B]\|_{\rm col}
 \le C a\sum_{j\ge0}(a\kappa)^j(A^j b)_e
             \frac{|t|^{2j+1}}{(2j+1)!}.
\]
Here \(X_e\) is the four-real-coordinate quaternion column; the column operator norm is from the scalar Hilbert space to its four-component extension. Constants may be absorbed into \(A,C\). Consequently for fixed \(\mu>0\) there are box-independent \(C,C_\mu\) such that
\[
 \|[\tau_H^t(w_p),B]\|
 \le C a\,|t|\,\|b\|_\infty
  \exp\!\left[-\mu\,d(p,\operatorname{supp}B)
                 + C_\mu\sqrt{a\kappa}\,|t|\right].
\]
This holds for the original interacting gauge-invariant magnetic plaquettes on the Gauss space by restriction, since both end operators for \(B=w_q\) and the Hamiltonian preserve it. The proof uses full-space intermediate vectors, not a projection or claim that individual quaternion components are physical observables. The first contribution that can span \(d\) seams is of order \(a(a\kappa)^d |t|^{2d+1}\), including \(d=2\).

## 2. Exact closed operator inequalities

Use the invariant vector fields \(D_i\) inducing real skew matrices \(J_i\) on the quaternion column, with \(\sum_i J_i^2=-3I\). For example use the three infinitesimal actions of left multiplication by the imaginary units; signs can be fixed by \(D_iX=J_iX\). Put \(L_i=-iD_i\), \(M_i=-iJ_i\). Then \(M_i\) are Hermitian, \( [L_i,X]=M_iX\), and the Casimir commutes with every \(L_i\). The kinetic identity on the smooth core is
\[
 [\textstyle\sum_i L_i^2,X]
 =2\sum_i M_i L_iX-3X.
\]
Since \(W=\sum_p w_p\) commutes with the original coordinate, write \(X_e(t)=\tau_H^t(X_e)\) and \(L_{e,i}(t)=\tau_H^t(L_{e,i})\); the exact equations are
\[
 X_e'(t)=iQ_e(t) X_e(t),\quad
 Q_e(t)=2a\sum_i M_i L_{e,i}(t)-3a I,\quad
 L_{e,i}(t)=L_{e,i}+ i\kappa\int_0^t \tau_H^s([W,L_{e,i}])\,ds .
\]
The force consists only of plaquettes touching \(e\). Each such derivative of a plaquette trace is a real finite linear combination of products of one coordinate on each link of that plaquette; reversing a link replaces a quaternion by its conjugate with fixed signs. All coefficients and number of terms are bounded independently of the box. Thus, writing \(f_e(t)=\|[X_e(t),B]\|_{\rm col}\), the product commutator rule gives
\[
 \|[L_{e,i}(t),B]\|
 \le \|[L_{e,i},B]\|+
 \kappa\int_0^t\sum_{e'}C_{ee'} f_{e'}(s)\,ds,\quad t\ge0
\]
with \(C_{ee'}\) controlled by the number of plaquettes containing both links. No factor of \(\|W\|\) or any bound on \(L_{e,i}(t)\) occurs.

For rigor on the unbounded coefficient, \(Q_e(0)\) is self-adjoint as a direct sum of finite spin matrices (tensored with all spectator link spaces). The exact force identity gives \(Q_e(t)-Q_e(0)\) a bounded strongly continuous self-adjoint perturbation. Its strongly continuous unitary left propagator therefore follows by passing to the interaction picture and converging bounded Dyson integrals on compact time intervals. It preserves each integer Sobolev space on the fixed box, since the free coefficient commutes with the total Casimir and the perturbation is locally bounded in each such operator norm. Commutator identities can first be justified on smooth vectors: on the fixed finite lattice \(W\) acts boundedly on each integer Sobolev space and the product Casimir flow is unitary there, so the full flow preserves smooth vectors by bounded perturbation on each Sobolev space. This proves the integrated force equality on that core; \(X_e(t)\) and fixed smooth \(B\) preserve it. The resulting forced coordinate equation can be integrated weakly against the propagator or in the interaction picture on the core and then extended by boundedness. In particular \(Y_e(t)=[X_e(t),B]\) starts at zero and satisfies
\[
 Y_e'=i Q_e(t)Y_e+i[Q_e(t),B]X_e(t).
\]
The propagator does not amplify the column norm. The column \(X_e(t)\) is an isometry since \(\sum_\alpha X_{e,\alpha}(t)^2=I\). These facts yield
\[
 f(t)\le C a\,t b+a\kappa\,A\int_0^t(t-s) f(s)\,ds .
\]
The transposition choice for the quaternion coordinate matrices is immaterial provided \(M_i=-iJ_i\) is used consistently and \(\sum_iM_i^2=3I\). The same argument in reversed time gives the absolute-time envelope.

Iterating the nonnegative Volterra inequality is rigorous since \(\|f(s)\|_\infty\le2\|B\|\), so the remainder is bounded by \(2\|B\|(a\kappa\Lambda)^N t^{2N}/(2N)!\) and tends to zero. Range-one support gives \((A^j b)_e=0\) for \(j<d\) and \((A^j b)_e\le\Lambda^j\|b\|_\infty\). Insert \(e^{-\mu d}e^{\mu j}\), bound the odd exponential series by \(t\exp(t\sqrt{a\kappa\Lambda e^\mu})\), and telescope over the finitely many actual coordinate products in \(w_p(t)\). This proves the assertion. Equilibrium, vacuum, thermal truncation, sign assumptions on magnetic transitions, relative flux conditioning and spin truncation are not required. The generic unbounded-on-site theorem of [Nachtergaele–Sims–Young, §3](https://arxiv.org/abs/1810.02428) supplies general bounded-interaction locality; applying just that interaction norm to this model costs order \(\kappa\) in the velocity. The present estimate uses the specific force/coordinate structure and only applies to the displayed observable family. The argument does not settle historical priority.

## 3. Physical range and falsification

On \(a=(2\kappa)^{-1}\), the spatial real-time cone speed in lattice units stays bounded at weak coupling. If spatial/time conversion is \(t=\tau/\epsilon\), \(d\) at least physical-distance/\(\epsilon\) less a fixed endpoint offset, the decay away from this cone survives the mesh limit for polynomially amplified magnetic endpoints and polynomially many terms with a uniform spacelike margin; the propagation bound is in operator norm without a state assumption. This is a statement for the specified **Hamiltonian clock** under that conversion, not a transfer-to-continuum calibration for the original isotropic signed stress response. It controls neither the electric part of the physically normalized stress source nor its infrared timelike covariance. A real-time cone does not bound equilibrium correlations inside it or low-energy spectral weight. The analogous force/coordinate system works for commuting compact U(1) rotors, and the massless transverse Maxwell wave system has a light cone. Hence the mechanism cannot by itself establish mass generation, pay the weighted moment, exclude hidden low-energy states, or remove correlated retained means. The previously documented logarithmic gapless and extensive gapped controls still apply. No late-time cooling or exponential cluster estimate is asserted.

Internal exact arithmetic checks the quaternion force algebra and independently counts periodic graph walks contributing to the Volterra series, including their factorials. These support, not replace, the all-spin core and operator proof. **Next:** test whether the same closed system can control the genuinely electric endpoint without an unrestricted angular-momentum factor, then return to the actual normalized finite-period and low-frequency source estimate. Do not identify either standard propagation or this uniform magnetic cone with spacelike decay of the full thermal stress correlation.
