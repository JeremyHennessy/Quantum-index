# The first true plaquette band pays the dissipative inverse fifth in the strong-electric limit

December 18, 2026 UTC · Track A/C–D1 · actual compact SU(2) Hamiltonian on a finite even spatial cubic torus, exact rest source. For each such box, the complete contribution **touching the interacting first plaquette band** has a dissipative inverse-fifth bound uniform down to zero magnetic coupling and uniformly through cooling. The quantitative box dependence is large; this is not the full Gibbs response, weak physical regime, or a continuum claim. This result uses a cancellation in the original signed source before squaring and a genuine physical Bohr-spacing input; it does not bound an auxiliary update spectrum.

## 1. Fixed true cluster and original source

Use the conventions of the [exact even-torus rest-window proof](2026-12-14-wilson-even-torus-rest-window.md): \(K=-\tfrac12\sum_e\Delta_e\), \(W=\sum_p\operatorname{ReTr}(U_p)/2\), \(H=K+u(3V-W)\), \(V=L^3\), even \(L\ge6\). Set \(T(u)=K-uW\); the constant shift cancels in frequencies and normalized Gibbs weights. It is **not** a time rescaling. The complete signed homogeneous rest mark on strict positive transitions is \(2uW/\sqrt V\), up to a global sign, by subtracting the conserved total Hamiltonian. Keep the original physical period \(B>0\).

Let \(P(u)\) be the Riesz projection around the exact original \(K=6\) plaquette shell, \(P_0=P(0)\). The prior result proves that for \(0<u\le cL^{-7}\), every inside-cluster strictly positive transition with nonzero rest-source amplitude has
\[
 \omega\ge u^2/(1050L^2).
\]
This uses all exact symmetries of the complete source, including equal state momentum, and not just a lower bound on the distinct eigenvalues of an approximation. Smaller, symmetry-forbidden transitions have identically zero amplitude. Separately, the Riesz gap from that whole cluster to the rest of the spectrum is bounded below by an absolute \(\delta>0\), by the unperturbed half-integer Casimir grid and \(\|uW\|\le3uV\) sufficiently small. The band has rank \(3V\) and absolute energy at least 3 above the exact vacuum in the stated small coupling range.

## 2. An exact cancellation in the cluster using parallel transport

Use analytic Kato transport \(J\) on the full Gauss space, not a basis of individually varying eigenvectors:
\[
 J'=[P',P]J,\quad J(0)=I,\quad P(u)J(u)=J(u)P_0 .
\]
For real \(u\), \(J\) is unitary. For complex \(|u|<c_1/V\) the Riesz Neumann estimate bounds \(P\), \(P'\) by \(C,CV\) after reducing \(c_1\); the transport ODE and its inverse along radial paths then give bounded \(J,J^{-1}\), uniformly. See [Kato's analytic spectral-projection treatment](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=429). Put \(F(u)=P_0 J^{-1}T(u)J P_0\) on \(P_0\). The centered \(F(u)-6P_0\) is bounded independently of volume there: use the Riesz contour with integrand \((z-6)(z-T(u))^{-1}\) before multiplying by the bounded transports. This avoids trying to bound the unbounded full \(K\).

Differentiate the bounded compressed expression (equivalently its eigenvector forms for real \(u\)). The transport logarithmic generator \([P',P]\) is purely off-diagonal between \(P(u)\) and its complement, and \(T(u)\) preserves both spaces. Its commutator contributes zero in the \(P(u)\) compression. Therefore
\[
 F'(u)=-P_0J^{-1}WJ P_0.
\]
The even-torus link-center transformation maps \(T(u)\) to \(T(-u)\), and restricts to \(-I\) on the fundamental plaquette shell. Covariance and uniqueness of the analytic transport equation give \(F(-u)=F(u)\). This also holds in the analytic disk and does not assume simple eigenvalues. Write \(F=6P_0+\sum_{j\ge1}u^{2j} F_{2j}\). Cauchy gives \(\|F_{2j}\|\le C(C_1 V)^{2j}\). For real \(uV\) sufficiently small,
\[
 \|uF'(u)-2(F(u)-6P_0)\|\le C u^4 V^4 .
\]
The removed term is a function of the **actual exact** compressed transfer generator and hence has no strict positive-frequency entries, even at exact degeneracies. Thus the complete rest source on the continued cluster, on all nonzero frequencies, is represented by the signed residual with norm at most \(C u^4 V^{7/2}\) (factor \(2/\sqrt V\)). A termwise norm of the bare electric and magnetic marks, or the separate \(O(u^2)\) terms of the compressed source, would lose this cancellation. This argument does not require termwise cancellations of positive spectral weights.

## 3. Inverse-fifth estimate at the original Gibbs period

Write \(p_i=e^{-BE_i}/Z\), original full Gauss partition. For positive cluster frequencies \(\omega=E_j-E_i\), the dissipative weight is exactly \(p_i(1-e^{-B\omega})|S_{ji}|^2\le Bp_i\omega|S_{ji}|^2\). By the proved nonzero-amplitude spacing and residual operator norm,
\[
 \int \omega^{-5}\,\mu^{c}_{\text{inside}}(d\omega)
 \le C B\,\rho_B(P(u))\,(L^2/u^2)^4\,u^8 V^7
 = C B\,\rho_B(P(u))L^8 V^7 .
\]
There is no sum over unobserved endpoint energies or \(Z\) replacement; the bound uses \(\sum_j|S_{ji}|^2\) for the actual residual, then sums \(p_i\) over the actual cluster. The contribution from one endpoint inside but the other outside is bounded above by \(C u^2 V\), using \(\omega\ge\delta\), the positive-frequency bounded magnetic representative, and normalization of the full Gibbs measure. Finally \(\rho_B(P(u))\le\min(1,3V e^{-3B})\) from the true excitation lower bound to the vacuum and \(Z\ge e^{-BE_0}\). Hence \(B\rho_B(P(u))\le C(1+\log(3V))\) for all \(B>0\). These give a single uniform bound \(C L^8 V^7(1+\log(3V))+ C u^2 V\) for the **touching-band dissipative inverse fifth**. For the squared-frequency pushforward of this measure it is the corresponding inverse-5/2 integral. It is not identified with the complete calibrated measure \(\sigma\). Forward weights lack the KMS factor and this same argument instead leaves \(u^{-2}\) in the inside bound. The two statements cannot be interchanged.

## 4. Proof boundary and comparator tests

This is a genuine infrared moment estimate on a full **specific interacting spectral band** at each finite box, not merely the previous exclusion window or a bound on the positive first moment. It depends on both the even analytic clock/source subtraction and the actual same-sector Bohr spacing. The isolated comparison disk shrinks like \(1/V\); admission shrinks still faster like \(L^{-7}\). The explicit factor \(L^8V^7\) prevents deducing an infinite-volume estimate, and the hypothesis goes in the opposite direction to physical weak magnetic coupling. Higher common-energy clusters may have larger multiplicity and need not have the same finite-gap/selection estimate, even if an analogous subtraction can be made. The [moving soft line](2026-12-15-wilson-magnetic-connected-soft-line.md) is not this rest comparison: its source is not the derivative of the homogeneous coupling and changes state momentum. Maxwell/logarithmic soft and hidden neutral controls survive outside the admitted band. No full infrared moment, continuum limit or mass gap is established.

[Reproducible internal fixture](verify-wilson-first-band-dissipative-inverse-fifth-2026-12-18.mjs): 140,000 exact polynomial and numerical scaling/KMS checks; these support the algebra and not the original Wilson spectral spacing theorem. Next test is whether a source-relative derivative subtraction survives beyond a single isolated cluster without assuming that the global physical Gibbs heat trace is small.
