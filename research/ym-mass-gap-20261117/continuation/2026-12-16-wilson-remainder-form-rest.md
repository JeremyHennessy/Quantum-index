# Wilson signed remainder: local energy forms replace the long-time volume cost

December 16 UTC · Track A C/D1 · base d86773fe5ed1b387894f63c41af071dc836cfe58.

**Result.** In the actual ordered compact SU(2) strong-electric problem, at the same logarithmic cooling as the [cold subquadratic theorem](2026-12-16-wilson-cold-subquadratic-rest.md), the full signed zero-momentum source satisfies
\[
 \mu_{S,B}([\eta,2\eta])\le Cg^5\eta,\qquad
 g^{7/2}\le\eta\le g,\quad B\ge1,\quad B\ge(12/c)\log(1/g).
\]
The estimate is uniform in volume and the original period, for sufficiently small \(g>0\). It extends the prior \(g^{5/2}\) lower endpoint without adding a normal-form order. The bounded signed remainder's old \(g^{15}/\eta^3\) cost is replaced by \(Cg^{12}/\eta\). It is an improved discrete window, not decay to zero at fixed interaction and not a continuum mass gap.

## 1. The actual three bounded remainders are controlled on local electric form domains

Use \(H=K-gW\) with the compact gauge Hamiltonian ([Kogut–Susskind](https://doi.org/10.1103/PhysRevD.11.395)), the exact fifth-order unitary \(U\), and \(\widetilde H=UHU^*=K+D+R\) of the [uncut rest theorem](2026-12-15-wilson-uncut-submagnetic-rest-bound.md). Retain its source operators \(J,T_o,X,Y,E_0,E_1,E_2\) and their exact finite-order equations. For a supported bounded operator \(A_Z\) define the local norm
\[
 m_Z(A_Z)=\max\{\|A_Z\|,\ \|T_Z A_Z T_Z^{-1}\|,\ \|T_Z A_Z^* T_Z^{-1}\|\},
 \qquad T_Z=(1+K_Z)^{1/2},\quad K_Z=\sum_{e\in Z}K_e .
\]
These are bounded-operator norms, with the conjugated forms first defined on the natural form domain. Embedding into a union of supports does not increase this norm: the contribution of the additional link energies to \(\|T_{Z'}A_Z\psi\|^2\) is bounded by \(\|A_Z\|^2\) times the corresponding input energies, since exterior link derivatives commute with \(A_Z\). Multiplicativity of each conjugated product on the form domain then gives submultiplicativity on combined supports and the usual factor two for a commutator. These facts apply on the unrestricted tensor product before restricting to Gauss space.

The actual compact Wilson plaquette multiplication lies in this algebra with a uniform constant because its value and first derivatives are bounded on four compact link copies; apply the first-derivative product rule. The local electric motion \(e^{itK_Z}\) preserves \(T_Z\), so the exact period average and one inverse integral in the original proof act boundedly in this algebra and preserve support. All finitely many formal coefficients assembled from these operations therefore have the same local form bounds. In the exact conjugation of \(K\), use the Duhamel formula with \([A_j,K]=-(1-\mathcal E)V_j\) (the fixed-order generators of the earlier proof). This commutator is already in the algebra; do not use a second unbounded \(K\)-derivative. The conjugations of bounded input are the same absolutely convergent linked-support series as previously: union cardinality grows at most linearly in the number of factors, finite-range generators have bounded link incidence, the resulting \(C^\ell \ell!\) count is canceled by the series factorial, and the form algebra adds at most another fixed exponential constant. For small \(g\) this proves a volume-uniform exponentially weighted support bound also in \(m_Z\); terms of total coupling degree at least six have norm strength \(Cg^6\). This is finite-order bookkeeping on actual compact links, not an application of a bounded-spin prethermal theorem (compare [Abanin et al.](https://arxiv.org/abs/1509.05386)).

In particular \(R\) and \(E_0\) have this \(O(g^6)\) strength. For \(E_1=T_o-[\widetilde H,Y]\) and \(E_2=Y-[\widetilde H,X]\), the exact electric commutators of the finite inverses are bounded in the local algebra because \([K,\mathcal I A]=(1-\mathcal E)A\). The other terms use only bounded commutators with \(D,R\); cancellation through order five is the same algebraic cancellation as before. Thus each \(E_i\) has strength \(O(g^6)\) in the form algebra, with enough fixed support weight for all polynomial incidence sums below. Take Hermitian or anti-Hermitian parts as dictated by the exact equations (multiplication by \(i\) preserves the norm and the pair weights). No issue of assuming an arbitrary bounded remainder differentiable twice is hidden here.

## 2. Connected first moment directly, on the exact original Gibbs state

For a Hermitian form-local sum \(F=\sum_A F_A\) of strength \(f\), expand the quadratic form \([F,[K,F]]\) only over overlapping \(A,B\): \([K,F_B]=[K_B,F_B]\) as a form, and an operator on disjoint links commutes with it. On the union \(Z=A\cup B\), each of the four forms obtained by expanding \([F_A,[K_B,F_B]]\) has absolute value on a vector \(\psi\) bounded by
\[
 C m_A(F_A)m_B(F_B)\|T_Z\psi\|^2 .
\]
Indeed insert \(K_B^{1/2}\) on each side of the energy form and use the support embedding and product inequalities in §1, also for adjoints. This is a direct form estimate, not a norm estimate on \([K,F_B]\). The constant part sums to \(CVf^2\). To bound the coefficient of any \(K_e\), sum over \(A\ni e\) first, with partners weighted by the at most \(|A|\) touching-link sums, and include the symmetric case \(B\ni e\). The weighted interaction norm bounds both by \(Cf^2\). The separate bounded \([F,[D+R,F]]\) term costs \(CV g f^2\) by ordinary support incidence. For the original-period Gibbs state let \(k=\langle K\rangle/V\). It follows that
\[
 \int_0^\infty\omega\,\mu_{F,B}(d\omega)
 = \frac1{2V}\langle[F,[\widetilde H,F]]\rangle
 \le C f^2(1+k).
\]
At fixed volume the spectral identity is legitimate in this form setting: a bounded perturbation leaves the \(K\) form domain unchanged, \(F\) preserves it, and the weighted absolute energy sums are finite by the original heat trace and its first energy moment. For example shift \(\widetilde H\) by a finite constant so its form is positive, and bound \(F\psi_n\)'s energy by a fixed-volume constant times \(1+E_n\). Thus thermal summation and pairing the two directions are justified; no cutoff on common energies is needed. The uniform bound is from support estimates, not from that fixed-volume constant.

Apply this to \(E_i\). The [exact rotated occupation estimate](2026-12-16-wilson-cold-subquadratic-rest.md) gives bounded \(k\) for \(B\ge1\), and \(k=O(g^{12})\) under the stated cooling. Thus \(\mu_{E_i,B}([\eta,2\eta])\le C g^{12}/\eta\) for every \(\eta>0\), keeping the original signed commutator normalization. The \(\omega E_2\) contribution has the extra square factor \(O(\eta^2)\); the \(\omega^2X\) term still uses the original finite-ball bound \(Cg^5\eta\) for \(\eta\le g\). The exact \(Q=-D\) replacement and the cold common-block estimate still give \(Cg^{14}/\eta\). Combining by the triangle inequality for the exact thermally weighted pair amplitudes yields
\[
 \mu_{S,B}([\eta,2\eta])\le C\left[g^5\eta+g^{12}(1+\eta^2)/\eta+g^{14}/\eta\right]\quad(0<\eta\le g).
\]
For \(\eta\ge g^{7/2}\), all terms are bounded by \(Cg^5\eta\), including at the new lower endpoint.

## 3. Remaining physical obstruction

A centered local remainder can still move the electric vacuum into excited electric sectors, so its first moment need not inherit the small cold occupation factor. The form argument controls the **whole** positive first moment, not its low-frequency concentration. A gapless or logarithmically soft spectrum, or hidden low states not read by this source, is not ruled out. In particular the displayed \(g^{12}/\eta\) cannot be extrapolated to an inverse-5/2 physical moment. The next decisive test is to separate the actual off-electric remainder's high-frequency first moment from light physical transitions using source-specific matrix elements, not to add more formal orders or assume the physical threshold.

[Fixture](verify-wilson-remainder-form-rest-2026-12-16.mjs) checks exact tensor disjointness, a nontrivial overlapping energy form, local-to-union quadratic tests with unequal exterior energies, and the shell exponents through the new boundary (1,709 checks). The compact derivative and thermal form arguments establish the infinite-dimensional link-Hilbert-space bounds. No independent external review, priority claim or continuum conclusion.
