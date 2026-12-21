# A fixed physical block supplies an exact-state readout of the full Wilson thermal source

December 21 UTC · Track A C/D1 · actual compact continuous-time Wilson Hamiltonian. This transfers the **dynamics** of a full signed thermal local stress diagnostic to a fixed physical block with a volume-independent error. The reduced *two-copy* state still comes from the entire original Gibbs state. The result specifies the precise data the interacting inside-cone test needs; it neither assumes that block Gibbs supplies those data nor bounds the remaining infrared signal.

## 1. Truncate boundary interactions, not states or electric labels

Use \(H=aK+\kappa W\), \(a=(2\kappa)^{-1}\), in the same Gauss Gibbs state \(\rho_B\) and period \(B\ge B_0\) as the [volume-uniform local-moment cone](2026-12-21-wilson-full-source-local-moment-retarded-cone.md). Use the signed local density \(J_x\) assigning each electric link to its endpoints and each magnetic plaquette to its corners; no electric contribution is omitted. For a block of lattice radius \(R\) around \(x=0\) delete **only** the magnetic terms crossing its boundary from the evolution generator \(H_R\). Keep the original kinetic terms and both regions' internal magnetic terms; the cut evolution inside the block is autonomous. Each term respects the same gauge actions. Work with the original full-space link tensor product to define the cut, and with the original \(\rho_B\) extended by zero outside its physical subspace when taking the two-copy trace.

For the unbounded \(P_e=\sqrt a L_e\) at a link in the fixed \(J_0\) stencil, the bounded force equation gives, for a remote crossing plaquette \(q\),
\[
 [\tau_t(P_e),w_q]= i\sqrt a\,\kappa\int_0^t [\tau_s(F_e),w_q]\,ds
\]
with sign depending on the generator convention, immaterial here. The initial commutator vanishes on disjoint supports. \(F_e\) is a bounded fixed polynomial in the local quaternion coordinates. Apply the earlier all-spin force cone to each factor and use its fixed support/product rule; the bound is \(C_\mu a^{3/2}\kappa |t|^2e^{-\mu d(e,q)+v|t|}\), \(v=C_\mu\sqrt{a\kappa}\). Compare \(H,H_R\) by bounded-perturbation Duhamel using this **original** dynamics in the integrand, or first do so on the smooth Sobolev core and pass to the bounded difference. The magnetic coordinate uses the direct force cone. Uniformly for \(|t|\le T_0\),
\[
 \delta_P:=\|\tau_t(P_e)-\tau_t^R(P_e)\|
  \le C_\mu a^{3/2}\kappa^2 T_0^3(1+R)^3 e^{-\mu R+vT_0},
 \quad
 \delta_w:=\|\tau_t(w_p)-\tau_t^R(w_p)\|
  \le C_\mu a\kappa T_0^2(1+R)^3 e^{-\mu R+vT_0}.
\]
Boundary cardinality and the fixed stencil radius are absorbed. A block covering the torus has zero error. These are true differences, not a bound on either unbounded electric operator individually. This uses standard local Duhamel comparison (the general interacting operator framework appears in [Nachtergaele–Sims–Young §3.2](https://arxiv.org/pdf/1810.02428#page=24)), with the original rotor force cone supplying the uniform velocity rather than a larger interaction-norm speed. Finite-box elliptic graph equivalence preserves the smooth domains under both dynamics.

For the quadratic endpoint, put \(P=\tau_t(P_e)\), \(Q=\tau_t^R(P_e)\). The local fourth moment in \(\rho_B\) gives \(\|P\rho_B^{1/4}\|_4\le C_{B_0}\) and hence \(\|Q\rho_B^{1/4}\|_4\le C_{B_0}+\delta_P\). The first inequality follows by squaring the positive compressed quadratic and using \(\sqrt{p_i p_j}\le(p_i+p_j)/2\) as in the [midpoint charged budget](2026-12-21-wilson-thermal-charged-midpoint-resonance-debit.md). No stationarity of \(\rho_B\) under \(H_R\) is needed. Expand the exact difference \(P^2-Q^2=P(P-Q)+(P-Q)Q\). Sandwiched with \(\rho_B^{1/4}\), Schatten \(4,4\) Hölder bounds this Hilbert–Schmidt error by \((2C_{B_0}+\delta_P)\delta_P\). Component by component,
\[
 \|\rho_B^{1/4}(\tau_t J_0-\tau_t^R J_0)\rho_B^{1/4}\|_2
 \le D_R:=C[\delta_P(1+\delta_P)+\kappa\delta_w].
\]
The original local second moment bounds \(\|\rho_B^{1/4}J_0\rho_B^{1/4}\|_2\le C(1+\kappa)\). Consequently the **same-state** midpoint two-point function \(\operatorname{Tr}(\rho_B^{1/2}\tau_t(J_0)\rho_B^{1/2}J_0)\) differs from the cut-evolution one by at most \(C(1+\kappa)D_R\).

## 2. Pay the outer signed spectral window using the inside block

Take \(h_\eta(\omega)=(\omega/\eta)\operatorname{sinc}(\omega/(4m\eta))^{2m}\), \(m\ge5\), and its even companion \(f_\eta(\omega)=(\omega/\eta)h_\eta(\omega)\). The inverse Fourier kernel for \(f_\eta\) is the scaled second derivative of a compact interval convolution, supported through \(T_0=1/(2\eta)\) with uniform integral norm. At original Gibbs weights, \(p_i-p_j=2\sinh(B\omega/2)\sqrt{p_i p_j}\) for \(E_j-E_i=\omega>0\). For \(0<\omega\le1/B\), the ratio of the two filtered coefficients after canceling the common sinc factor is \((2\eta/\omega)\sinh(B\omega/2)\le C B\eta\). For \(\omega>1/B\) and \(B\eta\le1\), \(|h_\eta(\omega)|\le C_m(B\eta)^{2m-1}\); the remaining incoming weight is bounded by the full local \(\operatorname{Tr}\rho_B J_0^2\le C(1+\kappa)^2\). This is an *energy-difference* split in the multiplier, no common-energy cutoff or temperature change.

Define \(Q_{\eta,R}\) by testing the **cut-evolved** same-state midpoint function against the even kernel \(f_\eta\). The original uncut midpoint Fourier response is a positive weighted spectral sum, whereas the cut-evolved number need not be nonnegative because \(\rho_B\) need not commute with \(H_R\). Using the rigorous error above, the original local \(h_\eta\) diagonal commutator response satisfies
\[
 d_\eta\le C B\eta\,[\max(0,\Re Q_{\eta,R})+(1+\kappa)D_R]
          +C_m(1+\kappa)^2(B\eta)^{2m-1}.
\]
Apply the already-paid exterior rest cone on the original full signed \(J_x\) independently: for any causal cutoff radius \(L\), the exact positive rest shell is bounded by
\(C_m[(1+L)^3 d_\eta+\mathrm{Tail}_\eta(L)]\), with the previous **volume-independent** \(\mathrm{Tail}_\eta\). This maintains the full original thermal weights, all signed spatial terms, and exact source normalization. Here \(R\) is the **local evolution radius**, while \(L\) is the **spatial summation radius**; they need not coincide.

On the logarithmic path \(\eta=\ell\epsilon\) at fixed positive physical resolution, choose \(R=\lceil R_{\rm phys}/\ell\rceil\) with \(\mu R_{\rm phys}>v/(2\epsilon)\) by a fixed margin. The dynamical localization error then beats every fixed polynomial source/time calibration uniformly in enclosing volume. The high-\(\omega\) tail and size \(B\eta\) must still be carried explicitly, and a bound on \(Q_{\eta,R}\) is not yet established. There is no setting \(B\to\infty\) inside a fixed-\(B\) identity, and no finite-step isotropic rate is inferred.

## 3. The exact missing object is a two-copy block state

The cut dynamics and the probe both act in the same physical-size block, but the midpoint trace is **not** determined by the ordinary one-copy reduced Gibbs state on that block. It is determined by the reduction on that block in both copies of the canonical purification \(|\sqrt{\rho_B}\rangle\rangle\) in the full link tensor coordinates. This is the elementary vectorization identity for the product of one local operator in each copy (the second is conjugated in those coordinates), not a modeling choice about purification. It keeps all correlation with the inactive exterior and both halves of the original thermal density.

A strictly positive diagonal two-bit example shows the loss exactly. The independent distribution has probabilities \(1/4\), and a correlated distribution has diagonal cells \(2/5\), off-diagonal cells \(1/10\). Both one-copy marginals are uniform at each site. On the first bit the Pauli flip \(X\) gives \(\operatorname{Tr}\sqrt\rho\,X\sqrt\rho\,X=1\) in the independent state but \(4/5\) in the correlated state. Thus even exact ordinary local density concordance cannot pay this midpoint observable. This is an information-control example, not a compact Wilson model or gap statement.

**Decision.** The actual finite-block readout can now be estimated without simulating unbounded global real-time dynamics, but it still needs the source-weighted two-copy reduction. The next interacting mechanism must give that correlation in the true original state, or directly pay the unchanged rest spectral measure; substituting a block Gibbs state or a one-copy marginal does not satisfy the requirement. The continuum gap, inverse moment and inside-cone signal remain open.

[Replay](verify-wilson-full-stress-fixed-block-purified-readout-2026-12-21.mjs) checks 6,169 integer product and scalar multiplier/purification assertions. Finite slots are exact arithmetic except the indicated scalar hyperbolic sanity check; the analytic norm and thermal arguments give the stated bounds.
