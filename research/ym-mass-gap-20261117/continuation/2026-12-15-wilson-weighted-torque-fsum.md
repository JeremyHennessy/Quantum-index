# A volume-uniform oscillator-strength upper bound for the actual Wilson magnetic torque

December 15, 2026 UTC · Track A C/D1 · exact base d11ce0f71f7dc52c912a02ad247dccf70c854ca3. Ordered time continuum at fixed spatial regulator, in cell units. Research only.

**Theorem.** In the admitted original Gibbs regime of the [magnetic endpoint law](2026-12-12-wilson-magnetic-endpoint-bridge.md), put \(H=-(2b)^{-1}\sum_e\Delta_e+bP\) and let \(R_\nu(f)\) be the magnetic multiplication commutator of the actual Wilson current weighted by any real site test \(f\):
\[
 R_\nu(f)=b\sum_{x,i,j} f_x
    \left\langle (D_j^*F_{ij})(x), (1+T_\nu^{-1})F_{i\nu}(x)\right\rangle.
\]
Here the link-current coefficient is weighted at the starting site \(x\); this defines the packet and does not identify an arbitrary nonzero-\(k\) stress tensor with this packet. For its actual positive-frequency commutator measure \(\mu_f\), at the unchanged period,
\[
 \int_{(0,\infty)}\omega\,\mu_f(d\omega)
 \le C\left(b^{-1}\|f\|_2^2+\sum_j\|\partial_j f\|_2^2\right),\qquad
 \mu_f([\eta,2\eta])\le \frac C\eta
   \left(b^{-1}\|f\|_2^2+\sum_j\|\partial_j f\|_2^2\right).
\]
Here \(\partial_j f(x)= f_{x+\hat j}-f_x\). Constants are uniform in admitted volume and period (in particular bounded \(\log b/L\)). The homogeneous normalized packet \(f=V^{-1/2}\) costs \(C/b\) in the first moment, not an extensive moment bound. For a real standing wave its squared gradient costs \(O(|k|^2)\) times the squared norm. All hot common energies are retained in the actual Hamiltonian and Gibbs state. Only the **observable** is the magnetic torque; this is not a bound on the whole signed stress or the whole time derivative of the current.

## 1. Pay the derivative on the spatial packet exactly

Use the compact notation and the genuine additive residual \(E_{ij}\) of the [cubic defect theorem](2026-12-15-wilson-covariant-cubic-torque.md). Before dropping the homogeneous divergence, move \(D_j\) onto \(fSF_{i\nu}\) with \(S=1+T_\nu^{-1}\). The exact product expansion is
\[
 D_j(fSF)(x)=f_x D_j(SF)(x)-\partial_j f(x)T_j(SF)(x).
\]
For each \(i<j\) antisymmetrize the first term and commute \(S\) through \(D_i,D_j\). This gives the former cubic representative with coefficient \(f_x\), and a remaining paired term
\[
 \sum_x f_x\langle F_{ij},(T_\nu^{-1}-T_\nu)F_{ij}\rangle
 =\sum_x\partial_\nu f(x)\langle F_{ij},T_\nu F_{ij}\rangle .
\]
It gives three additional quadratic contractions for each \(i<j\):
\[
 \partial_\nu f\,\langle F_{ij},T_\nu F_{ij}\rangle
 -\partial_j f\,\langle F_{ij},T_j S F_{i\nu}\rangle
 +\partial_i f\,\langle F_{ij},T_i S F_{j\nu}\rangle .
\]
In particular it is wrong to treat every term of the nonhomogeneous packet as cubic. No current modification or improved tensor is assumed; these are exact redistributions of the unmodified magnetic commutator with the specified link weights.

## 2. Differentiate the factorization, not the pointwise inequality

The homogeneous site representative divided by \(b\) is a finite sum of contractions of at least **three** local plaquette deviations \(U_p-1\) or their bounded transported conjugates, and bounded smooth link products. This follows by expanding the two cube products about identity before taking imaginary parts, and writing the difference of adjoint transporters using \(gvg^{-1}-v=(g-1)vg^{-1}+v(g^{-1}-1)\) where \(g\) is the based elementary loop. Each extra inverse deviation is bounded by the corresponding \(\delta_p=\sqrt{2h_p}\); its link derivatives, like those of every bounded transport factor, have a uniform bound. Differentiating the **exact** expression once loses at most one deviation. Consequently any nonzero link gradient of a cubic summand divided by \(b\) is bounded by a fixed sum of products of at least two local \(\delta\)'s, and any gradient of one of the three quadratic contractions by a fixed sum of at least one. There is no differentiation of an absolute-value bound.

The original endpoint estimates give \(\mathbb E_\rho\delta_p^2\le C/b\) and \(\mathbb E_\rho\delta_p^4\le C/b^2\) for every involved plaquette. This is unchanged positive Gauss Gibbs sampling at the fixed cell period. Cauchy–Schwarz gives the needed \(\mathbb E_\rho(\delta_p^2\delta_q^2)\) even for maximally correlated faces. Higher bounded factors use \(\delta\le2\); no independence, conditioned exterior deletion or negligible exceptional-event assumption. Thus each actual cubic density times \(b\) has \(\mathbb E|\nabla_e(\cdot)|^2\le C\), and each quadratic one times \(b\) has \(\le Cb\). By finite overlap of the stencils, Cauchy–Schwarz at each link and bounded re-counting over links give
\[
 \sum_e\big\langle |\nabla_e R_\nu(f)|^2\big\rangle_\rho
       \le C\left(\sum_x |f_x|^2+b\sum_{j,x}|\partial_j f(x)|^2\right).
\]
This step uses site-to-link locality of derivatives, not a clustering estimate between distant densities.

## 3. Transfer to true physical Bohr pairs

For smooth real multiplication \(M\), \( [M,[H,M]]=b^{-1}\sum_e|\nabla_e M|^2\) by the compact Laplacian product rule; the magnetic Hamiltonian commutes with \(M\). The exact compact Hamiltonian conventions are those of the [canonical Wilson oscillator-strength identity](2026-12-12-wilson-collective-magnetic-fsum.md), following [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395). On the invariant physical space at finite regulator, with \(p_i=Z^{-1}e^{-\mathcal B E_i}\),
\[
 \mu_f=\sum_{E_j>E_i}(p_i-p_j)|R_\nu(f)_{ji}|^2\delta_{E_j-E_i},
 \quad 2\int\omega\,d\mu_f=\langle[M,[H,M]]\rangle_\rho .
\]
A bounded smooth multiplier preserves the form domain and each positive-period heat-state energy moment is finite on the compact regulator. Expand on each eigenstate first; the symmetric form is absolutely integrable by bounded \(\nabla M\) and finite Gibbs energy, so pairing the orientations is valid. Equal-energy blocks simply have zero weight in this identity. The right hand side is the true interacting endpoint; there is no stochastic or electric substitution for \(E_j-E_i\). At finite volume a subsequent vacuum limit follows by spectral positivity and Fatou; no continuum/volume swap is claimed. For the forward measure only shells with \(\mathcal B\eta\ge c>0\) inherit the bound with constant \(1/(1-e^{-c})\).

The estimate removes a volume-size loss for this moment and covers rare fields under the actual Gibbs law. It still loses as \(\eta^{-1}\), and the first odd moment cannot bound the negative moment. An independent array of two-level cells with gap \(\epsilon\) and local off-diagonal multiplier amplitude \(b^{-1/2}\) has normalized shell weight \(b^{-1}\tanh(\mathcal B\epsilon/2)\), therefore passes the same first-moment budget and in the subsequent vacuum violates any uniform positive power of \(\epsilon\) at fixed \(b\). This is not a Wilson counterexample; it rules out promoting the f-sum alone. Maxwell, coherent neutral transmission, hidden low-energy weight, amplified physical normalization and the kinetic commutator remain separate. A new negative-moment mechanism is needed rather than a higher positive moment of the same multiplier.

**Verification.** The [weighted compact fixture](verify-wilson-weighted-torque-fsum-2026-12-15.mjs) independently constructs literal link tangent forces and all shifted plaquette contractions, verifying 120 nonconstant packet comparisons and 259,488 scalar identities in 40 fields at four periodic sizes, including gauge transforms and rough center fields. The analytic derivative and double-commutator identities, not this finite fixture, pay the original Gibbs Bohr estimate.
