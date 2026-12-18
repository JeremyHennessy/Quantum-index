# Joint exponential electric-label control at its thermal scale in actual Wilson Gibbs

December 18, 2026 UTC · Track A/C–D1/A2 with Track B priority comparison. Actual compact spatial \(SU(2)\) after ordered time refinement, original physical Gauss Gibbs period \(B\ge B_0>0\), weak electric coefficient \(a=(2\kappa)^{-1}\). The previous local pressure bound now implies a **joint exponential** Gibbs tail for electric highest weights at scale \(\sqrt\kappa\), also for dense prescribed link sets and every sufficiently late original period. No independent link law is assumed. The same short slab gives a norm estimate on the whole actual low physical band. This sharpens the input cutoff for the signed stress readout; it does not control the physical low-frequency weight remaining below it.

## 1. Capped electric tilt on the actual compact Hamiltonian

Let \(N_e\) be the central highest-weight label on link \(e\), with \(K_e=aN_e(N_e+2)\). For a prescribed set \(A\), \(m=|A|\), let \(L_R=\sum_{e\in A}\min(N_e,R)\). These bounded spectral multipliers commute with the full link kinetic and Gauss projection. Use a short slab of length \(b=\min(1,B/2)\), \(s(t)=\epsilon t/\sqrt\kappa\), \(X_R(t)=e^{s(t)L_R}\) for \(0\le t\le b\), where \(\epsilon>0\) is fixed. All calculations at fixed \(R\) use bounded invertible weights commuting with the common electric operator domain.

The Hamiltonian \(H=K+\kappa W\) keeps the original compact plaquette multipliers. A fundamental plaquette character times a wavefunction on an incident link moves its Peter–Weyl highest weight by one in either direction, by \(V_n\otimes V_1=V_{n+1}\oplus V_{n-1}\); each link appears at most once on the original elementary faces. Thus the nonconstant part of each plaquette splits into at most 16 shifts indexed by the signed increments of its selected link labels. For each fixed increment tuple, the initial joint label blocks and the targets of these blocks are both pairwise orthogonal. The norm of this partial shift is at most the multiplier norm. If \(r\le4\) selected links meet the face, its change in the capped sum is an integer of modulus at most \(r\) even when some labels hit the cap. Consequently
\[
 \left\|\tfrac12(X_R H X_R^{-1}+X_R^{-1}H X_R)-H\right\|
  \le C\kappa m[\cosh(4s(t))-1]\le C_\epsilon m .
\]
In the first step the constant part and all unmarked faces and kinetic terms cancel. On each fixed shift, the coefficient of the difference is precisely \(\cosh(s(t)\Delta)-1\), where \(\Delta\) is the difference of capped scores, and orthogonality allows the maximum coefficient rather than a sum over unbounded labels. Sum over at most four incident faces per marked link. Keeping the **real symmetric** combination is decisive: a bound linear in \(s\) would cost \(\sqrt\kappa m\), not a constant. All of these are full kinematic form facts before restricting to the original gauge sector.

Use the [local pressure theorem](2026-12-18-wilson-local-electric-energy-readout.md) with its fixed coloring count \(q\), \(\alpha=1/(2q)\) and \(H_\alpha=H-\alpha J_A\), \(J_A=K_A+\kappa\sum_{e\in A}D_e\) the genuine kinetic-plus-staple-excess form. On each link rewrite \(n/\sqrt\kappa=x\) and complete the square \(\epsilon x-\alpha x^2/2\le\epsilon^2/(2\alpha)\). Thus \(s'L_R\le\alpha K_A+C_\epsilon m\le\alpha J_A+C_\epsilon m\). The real part of the generator of
\[
          Y_R(t)=X_R(t)e^{-tH}
\]
is consequently bounded above in forms by \(-H_\alpha+C_\epsilon m\), uniformly in \(R,t,\kappa,A\). The actual comparison changes only localized coefficients; there is no pointwise Gibbs comparison and no component of the original state is conditioned away.

## 2. Keep the actual long complementary heat and the full band

For a \(k\)-frame propagated by \(Y_R(t)\), the derivative of its log volume is the real generator traced on the instantaneous orthonormalized span. The form upper bound and the Ky Fan variational principle give
\[
 \sum_{j\le k}\log s_j(Y_R(b))
 \le C_\epsilon mbk-b\sum_{j\le k}E_j(H_\alpha).
\]
The assertion on the operator norm of the \(k\)th exterior power follows by taking the supremum over orthonormal frames (the top singular vectors realize the norm); the finite-\(R\) heat smoothing and bounded multiplier justify the derivative on the form core, or by approximation starting at positive time and then taking it to zero. Weak log-majorization implies \(\|Y_R(b)\|_{S_p}\le e^{C_\epsilon mb} Z_\alpha(pb)^{1/p}\) for every finite \(p>0\): multiply the partial log sums by \(p\), bound their positive-part sums by the supremum over prefixes, then use \(\int e^u(x-u)_+\,du=e^x\). This uses the same weighted determinant logic as the [short-slab theorem](2026-12-18-wilson-short-slab-thermal-excess.md), here with a noncommuting electric weight rather than a configuration multiplier.

Put \(p=B/b\) and place the entire unused \(e^{-(B/2-b)H}\) on the right, at the original unmodified Hamiltonian. Schatten Hölder and the exact same-period pressure then show
\[
 {\rm Tr}(\rho_B e^{2s(b)L_R})
 \le e^{2C_\epsilon mb}\left(\frac{Z_\alpha(B)}{Z_H(B)}\right)^{2b/B}
 \le C_{B_0}^{m}.
\]
The log ratio in the prior theorem is at most \(C_{B_0}(1+B)m/q\), hence no growing \(B\) debit remains. Monotone convergence of the bounded central weights yields, for constants \(c_{B_0},C_{B_0}>0\),
\[
 {\rm Tr}_{G}\!\left[\rho_B
             \exp\!\left(c_{B_0}\sum_{e\in A}N_e/\sqrt\kappa\right)\right]
       \le C_{B_0}^{|A|}.
\]
This is an exponential moment of a **commuting label measurement** in the actual Gibbs state, not instead the pressure \(\operatorname{Tr}\exp(\log\rho_B+\theta L)\). Their noncommutation is precisely why the weighted slab is used. No electric truncation of the original Gibbs generator occurs.

At time \(b=1\), use just the operator norm consequence of the same form bound, and insert \(e^{H}P_E\), where \(P_E\) projects to every physical energy in \([E_0,E_0+E]\). As \(B\to\infty\) at fixed regulator the original local pressure bound gives \(E_0-\inf H_\alpha\le C_{B_0}|A|\). Thus
\[
 \| e^{\epsilon\sum_{e\in A} N_e/\sqrt\kappa}P_E\|
       \le e^{C|A|+E}.
\]
The infinite weight is read as the closed norm limit of the capped weights, justified by the uniform bound and their increasing squared spectral forms. There is no dependence on band multiplicity and no equivalence of label and physical Bohr energy.

## 3. Effect on the actual finite-time stress comparison

Apply the singleton Gibbs estimate and a union bound on a finite comparison ball \(A\). For its original reduced state \(\rho_A\) the high-label loss of the exact local \(Q_J\) is at most \(C m e^{-cJ/\sqrt\kappa}\). The magnetic stress packet \(F\) entering the nonzero-frequency rest readout has label bandwidth one on each link. Therefore \(\|e^{\sigma N_e/\sqrt\kappa}F e^{-\sigma N_e/\sqrt\kappa}\|\le 3 e^{\sigma/\sqrt\kappa}\|F\|\) by the same orthogonal shift decomposition (or by first using caps and then removing them). With \(2\sigma\le c_{B_0}\), the corresponding Markov bound for the initial vector \(F\rho_A^{1/2}\) is at most \(C m\|F\|^2 e^{-2\sigma J/\sqrt\kappa}\). Interpolation with its true norm \(\rho_B(F^2)^{1/2}\) can retain a square-root source weight at half the exponent; the separate [entropy result](2026-12-18-wilson-thermal-marked-electric-readout.md) may be better for especially rare marks and all real times. None of these bounds permits dropping the original \(F\)-dependent normalization.

In the [actual finite local dynamical comparison](2026-12-18-wilson-local-finite-dynamics-readout.md) this changes the **input** label scale to \(J_{\rm in}\ge C\sqrt\kappa\log[(1+m)/\delta]\) for an input error target \(\delta\) and a bounded normalized mark. The extra propagation margin \(O(\kappa T+\log(1/\delta)+\log(1+\kappa mT))\) remains. This improvement does not assume small total Gibbs energy or alter the genuine signed difference of the two packets. It is not a controlled efficient algorithm at the physical continuum scales, nor a proof of spatial covariance decay. The exact normalization constants in the local method must still be retained when converting these errors to physical stress units.

## 4. Exact antecedents and scientific boundary

- [Tong–Kuwahara–Gong, Theorem 1, equation (14), and Theorem 2, equation (15)](https://arxiv.org/pdf/2411.10759#page=8) give all \(s!\beta^{-s/2}\)-type number moments and **separate** connected clustering for high-temperature Bose–Hubbard-class Gibbs. The former entails an exponential normalized occupation tail by summing the exponential series. Thus exponential local occupation control for infinite-dimensional quantum lattices is established and not an originality claim. Their hypothesis \(0<\beta\le\beta_c\), high-temperature cluster input and tensor-factor argument do not provide this all-\(B\ge B_0\) gauge-projected compact Wilson estimate; reciprocally our short slab gives no analogue of their connected Theorem 2. Do not identify their inverse temperature parameter with the Wilson coupling.
- [Our prior native ordinary-cut result](2026-12-03-native-collective-electric-moment-ordinary-cuts.md) already gives the same order \(\sqrt\beta\) of label scale for the original finite-step Wilson transfer via Weyl characters and imaginary rotations with blank-budget guards. Hence neither the idea of electric exponential control nor this scale is new. In the present proof the short weighted heat slab, local pressure cost, unmodified complementary period and rank-independent band input are the relevant actual Hamiltonian extensions. No inference back to isotropic finite-step dynamics or to scientific priority is made.
- [Tong–Albert–McClean–Preskill–Su, Theorem 6](https://arxiv.org/pdf/2110.06942#page=25) addresses dynamics once the input cutoff is paid; the past [finite-dynamics audit](2026-12-18-wilson-local-finite-dynamics-readout.md) credits that mechanism. The new bound here pays a genuine Gibbs input and does not promote the paper on the basis of generic truncation.

Gapless Maxwell and correlated exterior-mean controls are unaffected by improved electric tails. Low labels with broad neutral and coherent curvature correlations are retained. The scientifically unpaid estimate is the complete original physically normalized low-positive-frequency response, not one more moment of the removed sector. No inverse-5/2 physical bound, universal threshold, or external priority finding. Readiness B unchanged.

[Independent fixture](verify-wilson-thermal-electric-label-exponential-2026-12-18.mjs) verifies 33,396 arithmetic checks on the capped multi-shift debit, Young comparison, finite weak log-majorization and tail tests. It does not simulate Wilson states or prove connected decay.
