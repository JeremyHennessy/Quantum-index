# A volume-free low-Bohr debit for actual Wilson nonzero electric grades, and a surviving neutral resonance

December 13, 2026 UTC · Track A C/D1 · exact base c313a6b9f07380e2d371a88b19870a00b5e2d279 · original ordered Wilson Hamiltonian, not a replacement resonant Hamiltonian.

**Result.** For an actual local bounded gauge-invariant source, remove only its exactly kinetic-grade-zero component. The remaining source has an original full-Gibbs positive frequency weight bound on \(0<\omega\le\Delta/2\) proportional to the **square of nearby magnetic coupling**, with no assumption on the global magnetic norm, no electric-energy cutoff, and no new period. For a magnetic plaquette source including its coupling, this is fourth order in the local strength. The remaining grade-zero source cannot be included by the same rule: a genuine anisotropically weighted coupled compact two-square graph has a physical soft line of order \(g\) with nonzero \(g^2\) oriented weight for one original plaquette. The result localizes just the charged part of the preceding weak-rest estimate and identifies the exact remaining obstruction.

## 1. Literal Hamiltonian and charges

Use the canonical compact SU(2) gauge-side Hamiltonian \(H=K+gV\) after the ordered time-continuum limit on a fixed finite spatial Wilson graph, \(K=\Delta\sum_e w_e(-\Delta_e)\) with \(w_e\) positive integers (including the isotropic case \(w_e=1\)), and positive \(\Delta\). We use the product Haar metric \(-\Delta_e=j(j+2)\). Thus \(K/\Delta\) has integer spectrum, not necessarily all integers. Let \(V=\sum_p V_p\) be the actual Wilson spatial magnetic action, \(V_p=1-\operatorname{Re}\operatorname{tr}_2 U_p\), where \(\operatorname{tr}_2\) is the normalized trace; bounded real weights per plaquette are also permissible. We keep full Gauss projection and actual \(Z_B=\operatorname{Tr}_{\rm phys}e^{-BH}\) for any \(B>0\). No restriction \(\|gV\|<\Delta\) is imposed for the bound below.

For a bounded gauge-invariant operator W supported on a specified link set X, put
\[
 U(t)=e^{itK/\Delta},\quad W(t)=U(t)WU(t)^*,\quad
 W_r=(2\pi)^{-1}\int_0^{2\pi}e^{-irt}W(t)\,dt,
 \quad W_{\ne0}=W-W_0 .
\]
These are strong vector integrals of bounded strongly continuous families; \(t\mapsto W(t)\) is periodic. All \(W(t)\), and hence \(W_r\), act only on X upstairs because K is a sum of independent link Laplacians. They are gauge invariant since each link Casimir commutes with gauge rotations. Restriction to the physical space preserves commutators of such invariant operators. For \(v_X=\sum_{p:\,p\cap X\ne\varnothing}\|V_p\|\),
\(\|[V,W(t)]\|\le2 v_X\|W\|\). There is no assumption that W only changes finitely many possible kinetic energies. By the exact Fourier definition \(W_r\) sends the K-eigenspace at \(k\) to that at \(k+r\Delta\), or zero. This proves domain preservation on \(D(K)\) and \([K,W_r]=r\Delta W_r\) there, including in the unbounded rotor model.

## 2. All thermal inputs at the actual Bohr window

Write \(E_n,\psi_n\) for the exact eigenpairs of H, not those of K. For an actual Bohr difference \(\omega=E_m-E_n\), the domain computation gives
\[
 (\omega-r\Delta)(W_r)_{mn}=g([V,W_r])_{mn}.
\]
Fix the source column n and \(0<\omega\le\Omega\le\Delta/2\). For a finite Fejér sum of nonzero r, Cauchy–Schwarz in r gives an upper for the squared matrix entry of
\[
 \frac{4\pi^2g^2}{3\Delta^2}
 \sum_{r\ne0}|([V,W_r])_{mn}|^2
\]
using \(\sum_{r\ne0}(|r|\Delta-\Omega)^{-2}\le4\pi^2/(3\Delta^2)\). The weights of Fejér sums are bounded by one. Sum over the actual allowed outputs m. Hilbert-valued Parseval, applied to the **single** vector family \([V,W(t)]\psi_n\), then gives
\[
 \sum_{r\ne0}\|[V,W_r]\psi_n\|^2
 \le (2\pi)^{-1}\int_0^{2\pi}\|[V,W(t)]\psi_n\|^2dt
 \le4 v_X^2\|W\|^2 .
\]
The Fejér sum converges strongly to \(W_{\ne0}\) by strong continuity; apply Fatou for the nonnegative output sums. For every n the same bound holds, hence at the original period
\[
 \frac1{Z_B}\sum_n e^{-BE_n}\sum_{0<E_m-E_n\le\Omega}
       |(W_{\ne0})_{mn}|^2
 \le\frac{16\pi^2}{3}\frac{g^2 v_X^2\|W\|^2}{\Delta^2}.
                                                        \tag{*}
\]
This sums all common hot energies. It does not identify a kinetic label with a physical gap, need a global operator bound on V, require an independent-spin approximation, change H, or assume factorization of its Gibbs law. Exactly equal energies may be omitted as above (no conclusion about the original source's nonstatic neutral part). The balanced thermal readout is smaller for the positive oriented window, not a second temperature. For the actual local magnetic mark \(g V_p\), the bound on its nonzero-grade part is order \(g^4\), with \(M\) from the [preceding global rest estimate](2026-12-13-wilson-rest-kinetic-cluster-selection.md) replaced by a bounded local support budget. A separated or extended physical source must still pay its coefficients and full neutral part, not just a count of local plaquettes.

## 3. The actual neutral part can be larger: coupled compact gauge example

Use the [two actual spatial Wilson squares sharing an edge](2026-12-13-wilson-shared-edge-relative-propagation.md). Keep unit electric weights on the two exclusive length-three chains and set the electric weight of the one shared link to 3. This is anisotropic on purpose; both magnetic face couplings stay exactly equal to g. The physical Gauss kinetic eigenvalues are \(3\Delta[j(j+2)+k(k+2)+\ell(\ell+2)]\) at triangle/parity-admissible labels. The shell \(\lambda=42\Delta\) has exactly the three permutations \(e_0=(1,1,2),\,e_A=(2,1,1),\,e_B=(1,2,1)\); all other labels give different electric energies. The Gauss space of each triple is one-dimensional.

To verify the actual plaquette transition, use the two quotient holonomies A,B with product probability Haar before the remaining simultaneous conjugation. Write \(f=\chi_1(A), h=\chi_1(AB^{-1}), b=\chi_1(B)\), with unnormalized characters. Then
\[
 e_0=2(fb-h/2)/\sqrt3,\qquad
 e_A=2(fh-b/2)/\sqrt3
\]
are normalized vectors in the claimed physical lines. Indeed \(h\) is common-edge trivial, its pairing with \(fb\) is \(1/2\), and the other shared label in the product is 2. The product \(fh\) has only shared label 1 and \(B\)-chain label 1; the A-chain product of two fundamentals contains labels 0 and 2, with \(b\) its normalized label-0 vector and coefficient \(1/2\). Interchanging the faces gives \(e_B\). Character orthogonality gives \(\mathbb E(bh\mid A)=f/2\), \(\mathbb E(h^2\mid A)=1\), \(\mathbb E f^2=1\), \(\mathbb E f^4=2\), and the A,B marginals are independent. Therefore
\[
 \langle e_A,f e_0\rangle
 =\tfrac43\mathbb E[(fh-b/2)f(fb-h/2)]=\tfrac16 .
\]
Every other off-diagonal entry of the first face within this three-state shell vanishes by the unchanged B-chain label, and diagonal entries vanish by the fundamental parity change. Thus \(P V_A P=P-\frac1{12}(|e_A\rangle\langle e_0|+|e_0\rangle\langle e_A|)\) and analogously for B. In particular their neutral projections do **not** commute within this actual shell. The positive magnetic weights were never replaced by a hand-picked signed matrix.

By the ordinary isolated finite-cluster perturbation argument (the [prior Wilson calculation](2026-12-13-wilson-rest-kinetic-cluster-selection.md) supplies its domain and remainder), for \(g\downarrow0\) the physical dark state \((e_A-e_B)/\sqrt2\) and upper bright state \((e_0-(e_A+e_B)/\sqrt2)/\sqrt2\) have energies \(\lambda+2g+O(g^2)\) and \(\lambda+(2+\sqrt2/12)g+O(g^2)\). These first-order eigenvalues are simple. The exact \(g V_A\) amplitude between them, and also that of \(g(V_A)_0\), has magnitude \(g/24+O(g^2)\). Hence its positive line at \(\omega=(\sqrt2/12)g+O(g^2)\) contributes \((e^{-B\lambda}/Z_{B,0})g^2/576+o(g^2)\) at each fixed original B. The sum of the two face operators **does** diagonalize the first-order splitting; this is not a counterexample to the complete zero-momentum signed rest cancellation. It is an actual coupled obstruction to extending (*) to each local neutral block or treating that discarded block as harmless.

## 4. Verification and decision

The [fixture](verify-wilson-local-charge-low-band.mjs) uses independent product-Haar quaternion quadrature with the two angular nodes needed for the traces, exact enumeration of the three allowed Gauss states, 6,144 original-Bohr charge matrix identities and 384 all-input normalized thermal tests. No cutoff on the original rotor enters the proof. [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) supplies the canonical gauge model. The integer-charge separation is related to [Abanin, De Roeck, Ho and Huveneers §3](https://arxiv.org/pdf/1509.05386), but no prethermal transformed Hamiltonian or dynamical approximation from that work is substituted here. Trigonometric Parseval and the elementary commutator are standard; no novelty assertion follows.

This pays the nonzero **kinetic** grades of a true local mark in a real, but restricted, physical **frequency** window. Its usefulness still depends on the local ratio \(g/\Delta\), the actual observable's signed normalization and the remaining neutral projection. It does not control arbitrarily weighted inverse moments, establish null exclusion, reach unrestricted continuum parameters, or exclude Maxwell, log-soft spectra, perimeter or rare normalization problems and hidden neutral state transmission. Next target the unchanged **collective grade-zero physical source**, where summing the actual interacting signs or a connected covariance mechanism is essential, rather than sharpening (*) in isolation.
