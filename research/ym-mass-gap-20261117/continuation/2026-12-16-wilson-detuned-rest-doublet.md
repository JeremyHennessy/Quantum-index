# A signed rest thermal line in the true lowest SU(2) Wilson loop shell

December 16 UTC · Track A C/D1 · actual ordered Hamiltonian on two adjacent open spatial squares. The time scale and kinetic units are the original electric units, not a calibrated continuum limit. This is an interacting countertest to eliminating low-energy neutral thermal pairs just by suppressing high electric labels or requiring zero spatial modulation.

Use the two-face compact physical Gauss space with normalized fundamental faces \(w_i=\chi_1(U_i)/2\), \(W=w_1+w_2\), and homogeneous bare electric operator \(K=\sum_\ell K_\ell\), \(K_\ell(n)=n(n+2)/2\). Select a private edge \(e\) of the second square. For a fixed \(\lambda>0\), set \(D=(2/3)K_e\) and use
\[
 H(g)=K+\lambda g^2D-gW .
\]
This is the anisotropic [Wilson Hamiltonian convention](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) after the time limit: one positive electric coefficient is detuned by \(2\lambda g^2/3\); both magnetic couplings are the actual equal \(g\). The irrelevant scalar \(2g\) is removed. The complete spatially constant electric-minus-magnetic signed source, modulo its scalar, is \(S(g)=K+\lambda g^2D+gW=H(g)+2gW\). This is the source with detuning held at its specified value, not a derivative along the varying one-parameter family.

There is a true positive transition within the complete lowest neutral excited band with
\[
 \omega_g=g^2\Delta+O(g^4),\qquad
 |\langle +,S(g)-\,\rangle|=\frac{4|\kappa|\lambda}{\Delta}g^2+O(g^4),\qquad
 \kappa=-1/168,\quad\Delta=(\lambda^2+4\kappa^2)^{1/2}.
\]
Here \(\langle +,S(g)-\,\rangle\) denotes the matrix element from the lower to the upper eigenstate. The true vacuum gap stays at least \(6-2g\) for small positive \(g\). No already-known homogeneous rest suppression is contradicted: when \(\lambda=0\), reflection interchanges the two faces, and the homogeneous spatially constant source cannot connect the two opposite reflection eigenstates.

## 1. Exact Wilson mixing and detuning, without a fitted effective operator

The \(K=6\) physical space \(P\) is exactly the two orthonormal fundamental plaquette characters \(\phi_i=\chi_1(U_i)\). Any nontrivial graph of occupied spin-network links has no leaf by Gauss invariance, hence contains a cycle; the smallest cycle has length four. Each occupied link costs at least \(3/2\), and equality at energy six is possible only on one of the two four-cycles, all labels one, with unique invariant contractions. The vacuum is one-dimensional and the spectrum is discrete. The reduced resolvent is \(R=(1-P)(6-K)^{-1}(1-P)\).

Multiplication by \(W\) has \(PWP=0\). The shared-edge integral of \(\phi_1\phi_2\) is \(\tfrac12\chi_1(U_{\rm perimeter})\) by fundamental Haar orthogonality. The product has total norm squared one because the two private holonomies are independent Haar conditional on the shared link. The only other shared label is two, so its square norm is \(3/4\). Their energies are 9 and 13, respectively: six fundamental private links cost nine and the shared label two costs four. The product \(\phi_i^2\) is the sum of the vacuum and the label-two character around that face, at energy sixteen. These face-only character vectors have zero mutual overlap and are orthogonal to the crossed products by independent private-link center parity. Thus direct evaluation gives
\[
 A=PWRWP=d I+\kappa \sigma_x,\quad
 {1\over4}\left({1/4\over6-9}+{3/4\over6-13}\right)=-{1\over21},\quad
 d={1\over24}-{1\over40}-{1\over21}=-{13\over420},\quad
 \kappa={1\over24}-{1\over21}.
\]
Also \(PDP=\mathrm{diag}(0,1)\) exactly. All bare intermediates at this order use highest weight at most two; an arbitrarily high bare label is not needed.

## 2. The actual source and eigenpair

Since \(0\le D\le(2/3)K\), the finite-graph compact operator family has the common domain of \(K\) and its resolvent around the isolated six-energy band is analytic for complex \(g\) near zero; the product \(D(z-K)^{-1}\) is bounded there. Polar identification \(J(g)\) of the exact band with \(P\) can be defined by the near-identity binomial series for the compressed Riesz projector. Its first derivative is \(-RWP\). The simultaneous center flip on one private edge of each face takes \(g\) to \(-g\) and acts as \(-I\) on \(P\). This gives evenness of the exact reduced Hamiltonian (restricted analytic resolvent moment) and oddness of its compressed \(W\). Hence the true finite-band matrices are
\[
 J(g)^*H(g)J(g)=6I+g^2(A+\lambda\,\mathrm{diag}(0,1))+O(g^4),\qquad
 J(g)^*WJ(g)=-2gA+O(g^3).
\]
All estimates are at fixed graph and \(\lambda\). The displayed leading Hamiltonian has level separation \(\Delta>0\), so its normalized eigenprojections differ from the actual rotated ones by \(O(g^2)\) within the band. In that eigenbasis the exact off-diagonal magnitude of \(A\) is \(|\kappa|\lambda/\Delta\), by the rotation diagonalizing the real symmetric two-by-two matrix. The Hamiltonian piece of \(S=H+2gW\) contributes zero to the distinct-energy matrix element, giving the claimed coefficient. The vacuum gap bound is independent: \(H(g)\ge K-2g\), and the vacuum trial vector has energy zero, hence by min–max the first excitation lies at least \(6-2g\) above the actual ground. This does not identify a near-degenerate thermal difference with a vacuum gap.

For fixed original \(B>0\), the normalized positive forward atom has weight
\[
 {e^{-6B}\over Z_0}\left({4\kappa\lambda\over\Delta}\right)^2g^4(1+O_B(g^2)).
\]
Indeed \(Z_g=\operatorname{Tr}_{\rm Gauss}e^{-BH(g)}\) tends to \(Z_0\) under bounded magnetic comparison and positive quadratic electric detuning; the stronger \(O_B(g^2)\) follows by the even bounded-magnetic Dyson series about \(K+\lambda g^2D\) and the elementary trace difference of the commuting electric terms, bounded by \(B\lambda g^2\operatorname{Tr}(D e^{-BK})\). No high common energies were removed. The balanced atom has the same leading coefficient. The commutator multiplier is \(1-e^{-B\omega_g}\sim B\Delta g^2\). Thus at fixed period this atom alone obstructs a uniform inverse-frequency moment of exponent \(p>3\) for the full commutator readout (and \(p>2\) for forward readout) along this detuned strong-electric family. These are cell-unit positive transition frequencies, not a proposed identification of the physical \(\sigma\) variable.

## 3. Decision and limits

The line uses the static spatial source, full interacting compact gauge model and the lightest electric loop sector. It survives stationary subtraction because its frequency is strictly positive, and cannot be discarded by a high-electric tail. Its mechanism is the failure of the detuning matrix and magnetic mixing matrix to commute. At homogeneous coupling the leading line coefficient vanishes, in agreement with the previously proved homogeneous result. This answers only a robustness question about thermal arguments that replace exact homogeneous structure by local positivity, low electric occupation, a vacuum gap or arbitrary small electric discrepancies. It neither demonstrates an obstruction in the homogeneous continuum theory nor measures the zero-temperature gap. The earlier Maxwell, hidden-state and extensive gapped controls remain relevant. The next attempt should preserve exact homogeneous symmetries while looking for an absolute bound on surviving higher neutral sectors; do not compensate for this countertest by a stricter bare cutoff.

[Independent fixture](verify-wilson-detuned-rest-doublet-2026-12-16.mjs) verifies the shared-edge quadratic Haar integral by a quaternion spherical design, independently checks the reduced resolvent coefficients and tests the signed rotation on 2,400 choices of detuning/coupling. The infinite-dimensional analytic justification is in the proof, not in the two-by-two computation.
