# The moving Wilson neutral pressure carries an actual current

December 14, 2026 UTC · Track A C/D1 · exact base bd8003d16ae52f2170806d3e6be137316f2b3777. Original compact homogeneous SU(2) Hamiltonian after the ordered time limit, fixed spatial spacing, finite periodic cubes and the unchanged full Gibbs period.

**Finding.** The previous exact neutral rest cancellation extends to the magnetic part at nonzero momentum only after retaining two spatial currents. Both are finite-range bounded operators and carry an explicit lattice-gradient factor. A new upper bound pays their full Gibbs positive frequency-shell weight, including arbitrarily high common energies; the complete signed cell still contains the actual kinetic energy current. This is not technical caution only: in the full homogeneous compact cubic theory a genuine Wilson transition inside kinetic energy \(96\Delta\) already makes the first-order moving energy current nonzero. The \(g^3\) rest weight cannot be claimed at every nonzero momentum.

## 1. Weighted exact charge algebra on the physical Hilbert space

Use the Hamiltonian and notation \(K=\Delta\sum_e(-\Delta_e),\ H=K+gW,\ W=\sum_p h_p,\ h_p=1-\chi_1(U_p)/2\) of the [rest shell theorem](2026-12-14-wilson-volume-uniform-rest-shell.md). On the original physical Gauss space the spectrum of \(K/\Delta\) is integral. The same on-link average \(\mathsf E\) and bounded sawtooth primitive \(\mathsf I\) satisfy \([K,\mathsf I A]=A-\mathsf E A\) on \(D(K)\), preserve every local support, and cost at most \(\pi/(2\Delta)\) for the primitive. All brackets below use this bounded domain identity, not a kinetic cutoff.

Write \(W_0=\mathsf E W, W_1=W-W_0, L=\mathsf I W\). Subscript \(q\) on each of \(W,W_0,W_1,L\) weights the summands of its face decomposition by the **native** \(\bar f_q(p)\), where \(f_q(x)=|\Lambda|^{-1/2}e^{iq\cdot x}\) and the bar averages the four corners. In particular \(W_q=W(f_q)\) exactly, not a sublattice or site-center replacement. The global unweighted quantities in the brackets below are not divided by \(|\Lambda|\). Put
\[
 \begin{aligned}
 M_q&=[L,W_{0q}],& D&=\mathsf E[W_1,L],& D_q&=\mathsf E[W_1,L_q],\\
 Q_{1q}&=-M_q-D_q/2,& Q_{2q}&=-\mathsf I[W,Q_{1q}],&
 Q_q&=W_{0q}+g Q_{1q}+g^2 Q_{2q}.
 \end{aligned}
\]
No self-adjointness at one fixed \(q\ne0\) is needed (the adjoint belongs to \(-q\)). The exact identities are
\[
 [H,Q_q]=gJ_{0q}+g^2 J_{1q}+g^3 R_q,\quad
 J_{0q}=[W_0,W_{0q}],\quad
 J_{1q}=\tfrac12([W_{0q},D]-[W_0,D_q]),\quad R_q=[W,Q_{2q}].       \tag{1}
\]
Indeed \([K,Q_{1q}]=-[W_1,W_{0q}]\) and \([K,Q_{2q}]=-[W,Q_{1q}]+\mathsf E[W,Q_{1q}]\). As in the rest proof, the kinetic derivative of \([L,[L,W_{0q}]]\) has zero average while the Jacobi difference of its two terms is \([[W_1,L],W_{0q}]\). So \(\mathsf E[W,[L,W_{0q}]]=[D,W_{0q}]/2\), proving \(J_{1q}\) with exactly the displayed sign. No weighted continuity equation was assumed.

The two currents in (1) are small in the **local coefficients**:
- \(J_{0q}\) is a sum of \((\bar f_q(p)-\bar f_q(r))[W_{0r},W_{0p}]/2\) over overlapping faces.
- In \(J_{1q}\) each connected triple contributes \((\bar f_q(x)-\bar f_q(r))[W_{0x},\mathsf E[W_{1p},L_r]]/2\). Connectedness follows from the two overlapping support brackets. Distances between all anchors are bounded in lattice units; the absolute phase differences are at most \(C|\Lambda|^{-1/2}d(q)\), \(d(q)^2=\sum_i|1-e^{iq_i}|^2\).

Thus after extracting \(|\Lambda|^{-1/2}\) the norm per anchor is \(C d(q)\) for \(J_{0q}\) and \(C d(q)/\Delta\) for \(J_{1q}\). They vanish exactly at rest, not in general at small nonzero \(q\). Let \(U_q=[W,L_q]+Q_{1q}+gQ_{2q}\). The local budgets with the same Fourier factor extracted are \(C/\Delta\) for \(L_q,U_q\) (use \(g\le\Delta\)) and \(C/\Delta^2\) for \(R_q\). This uses only the overlapping support count and bounded primitives. Now for **actual** \(H\) differences \(\omega\ne0\), from \(W_{1q}=[H,L_q]-g[W,L_q]\) and (1),
\[
 (W_q)_{mn}=\omega(L_q)_{mn}-g(U_q)_{mn}
          +\frac{g(J_{0q})_{mn}+g^2(J_{1q})_{mn}+g^3(R_q)_{mn}}{\omega}.
                                                                    \tag{2}
\]
Neither the actual Hamiltonian nor the original source is replaced by its kinetic diagonal.

## 2. Original-period moving shell bound, including the native signed cell

For the same positive shell \(I_\eta=[\eta,2\eta]\) use the rest theorem's original normalized lower-Gibbs endpoint weight \(\mu_A(I_\eta)\). The balanced weight is smaller there. The bounded-operator test (5) of that theorem works at each \(q\) after taking absolute values of the phases and the same finite local norm budget: it uses an interacting commutator and the full state, not a decomposition into momentum eigenstates of the free law. With \(P=(1+g/\eta)^3/(1-e^{-B\eta})\) one obtains the pointwise-in-\(q\) bound
\[
 \mu_{gW_q}(I_\eta)\le Cg^2P
  \left[(\eta/\Delta)^2+(g/\Delta)^2+(g\,d(q)/\eta)^2
          +(g^3/(\eta\Delta^2))^2\right].                      \tag{3}
\]
The \(J_{1q}\) term is absorbed by \(J_{0q}\)'s bound when \(g\le\Delta\), not dropped from the identity. Equation (3) retains the magnetic part of the original stress at small nonzero momentum with precisely the rest scaling for \(d(q)\lesssim\eta/\Delta\). It does **not** bound the full stress at that same size.

For the full signed cell \(S_q=K(f_q)-gW_q\), the **unchanged** exact current identity gives \(S_q=H(f_q)-2gW_q\). Use the opposite-edge current from the [earlier actual identity](2026-12-12-wilson-opposite-edge-thermal-current.md), including the exact Fourier coefficients and ordinary momentum Parseval; its strong-magnetic moment guard is not assumed. At weak magnetic coupling an independent budget suffices. If \(\tau=B\Delta\), convexity of \(\log Z_B\) and \(H\ge K\ge0\) give
\[
 \frac{\langle K\rangle_B}{|\Lambda|}
 \le\frac{2}{B|\Lambda|}(\log Z_{B/2}-\log Z_B)
 \le\frac{6}{B}\log\!\left[\sum_{j\ge0}(j+1)^2 e^{-\tau j(j+2)/2}\right]+6g.
\]
For the upper trace bound use min–max with \(K\) then enlarge the physical kinetic trace to the ordinary link tensor heat trace; for the lower use the original constant vector with magnetic expectation \(3g|\Lambda|\) and scalar Jensen. There is no smallness assumption on either partition. On the smooth eigenvectors the exact opposite-edge current \(g[K_e-K_{e'},h_p]\) has no zeroth-order contact and squared norm bounded by \(C g^2\Delta\) times the quadratic form of \(K_e+K_{e'}\), from \(|\nabla h_p|\le1\). The same bound holds for the thermal norm after summing over actual inputs. The sum over all oriented pairs is bounded by a geometric multiple of \(g^2\Delta\langle K\rangle_B\).

For a set \(\mathcal Q\) of grid momenta put \(\nu_{\mathcal Q}=|\mathcal Q|/|\Lambda|\), \(d_*=\sup_{q\in\mathcal Q}d(q)\), and let \(M_S=|\Lambda|^{-1}\sum_{q\in\mathcal Q}\mu_{S_q}(I_\eta)\). Weighted shell Cauchy–Schwarz, conservation divided by the actual \(\omega\ge\eta\) and Plancherel for the two opposite-edge currents now give
\[
 \begin{split}
 M_S\le &\, C\nu_{\mathcal Q} g^2P
       \left[(\eta/\Delta)^2+(g/\Delta)^2+(g d_*/\eta)^2
                            +(g^3/(\eta\Delta^2))^2\right]\\
        &+ C_\tau\,g^2\Delta^2\,d_*^2/\eta^2 .               \tag{4}
 \end{split}
\]
Here \(C_\tau\) is finite at every fixed positive \(\tau\); the second line is a **momentum average**, not a pointwise bound and not proportional to \(\nu_{\mathcal Q}\). We have kept both signed parts of the actual source with the same normalization and have stated where the price worsens. The rest improvement does not pass to a near-cone band merely by setting \(d_*=O(\eta/\Delta)\). Even (3)–(4) do not control an arbitrarily thin positive timelike near-null shell, any physical source multiplier, the simultaneous continuum limit, or the inverse-5/2 moment.

## 3. Actual compact cubic obstruction, without a surrogate effective source

Take two neighboring unit spatial squares \(A,B\) sharing an edge \(e\) and use the whole homogeneous Wilson cube or nonaliasing periodic torus. Put all other link colors zero. With ordinary compact Gauss contraction these two-face spin networks have three ordinary labels \(j,k,\ell\): the three-edge A chain, three-edge B chain and shared edge. The trivalent endpoints admit exactly the usual SU(2) triangle with parity; internal bivalent vertices supply unit contractions. The electric energy is
\[
 \Delta\{3j(j+2)+3k(k+2)+\ell(\ell+2)\}.
\]
Use the two normalized invariant states \(a=(0,4,4)\), \(b=(1,4,3)\), both with energy \(96\Delta\). The ground of neither link nor physical Hamiltonian is being substituted for this shell. They are connected by multiplication by the **actual** \(h_A\) with \(|\langle b,h_A a\rangle|=\tfrac12\sqrt{2/5}\). To see this directly, \(a\) is the character-4 loop of \(B\); multiplying by \(\chi_1(A)\) yields the product of two characters. Orient the two boundaries alike on the shared link (reverse a whole face if necessary; real characters are unchanged). Integrate the two disjoint open-chain holonomies in probability Haar. The coefficient matrices on \(V_1\otimes V_4\) have exact entry covariance \(1/(2\cdot5)\) before decomposing the shared link. On its \(V_\ell\) block the trace inner product has \((\ell+1)^2/(2\cdot5)\), then the shared-link Haar integral contributes \(1/(\ell+1)\). The \(\ell=3\) component thus has norm squared \(4/(2\cdot5)=2/5\) and multiplicity one. No other actual plaquette can join these two vectors: each changes a proper set of four links; to match the two labelings it must change the same four A edges. Every other cluster state and face remains present in the physical Hamiltonian.

Take \(q=(\theta,0,0)\) along the axis transverse to \(e\) in the \(A\) plane, with \(e\) on the right border of \(A\). The three exclusive A edges gain \(3\Delta\) each and the shared edge loses \(9\Delta\). The left vertical edge has phase one, the horizontals have average \((1+e^{i\theta})/2\), and the shared right edge has phase \(e^{i\theta}\), with an irrelevant common phase if the origin is translated. Consequently their **true** electric-source eigenvalues differ by \(6\Delta(1-e^{i\theta})/\sqrt{|\Lambda|}\). If \(P_{96}\) is the **entire** electric shell, it follows that
\[
  |\langle b,[P_{96}WP_{96},P_{96}K(f_q)P_{96}]a\rangle|
       =3\Delta\sqrt{2/5}\,|1-e^{i\theta}|/\sqrt{|\Lambda|}>0 .          \tag{5}
\]
In particular one cannot assume that the native first-order energy current has no kinetic-grade-zero component; (5) is the surviving grade restricted to this shell. At fixed finite torus, the whole spectral cluster continues by the resolvent proof of the [earlier weak-magnetic cluster result](2026-12-13-wilson-rest-kinetic-cluster-selection.md); its first-order split is exactly \(P_{96}WP_{96}\) on that full space. A nonzero (5) forces a nonzero matrix block of \(K(f_q)\) across two **different** eigenvalues of that split. As \(g\downarrow0\) at fixed torus, their actual frequency difference is \(g(\nu_j-\nu_i)+O(g^2)\), and the squared projected signed source tends to the strictly positive squared norm of that electric block. For the domain use \(K\) on the continued shell through \(K P(g)=H P(g)-g W P(g)\) and \(\|\sqrt{|\Lambda|}K(f_q)v\|\le\|Kv\|\), not an operator-norm Taylor expansion of the unbounded mark. If the orientation is reversed, use \(S_q^*=S_{-q}\) to get a positive-frequency block at the opposite momentum. At fixed \(B\) the actual Gibbs factor on both groups tends to the nonzero factor at \(96\Delta\), under the bounded finite-volume perturbation. This establishes genuine moving thermal weight which is not \(O(g^3)\) at fixed nonzero \(q\); the lines in this limiting test are **spacelike**, not a counterexample to the desired timelike bound. It asserts no volume-uniform lower bound on this selected shell.

**Verification and strategy.** Ordinary Gauss/Peter–Weyl labels follow [Kogut–Susskind](https://doi.org/10.1103/PhysRevD.11.395) and compact character orthogonality (see [Oeckl–Pfeiffer](https://arxiv.org/abs/hep-th/0008095)); the bounded graded and commutator steps used the cited rest proof and [Nachtergaele–Sims–Young, Thm. 3.3](https://arxiv.org/pdf/1810.02428#page=25). The new gradient and obstruction here concern the **actual** native four-corner and opposite-edge stencil. No massless comparator is excluded: a vacuum gap can coexist with the selected thermal lines, zero-transfer cancellation is compatible with Maxwell, and an actual connected bound for the complete near-null current and calibrated source is still missing. Stop trying to erase the current by charge algebra; use interacting signed propagation of the surviving resonant block, or a noncircular estimate expressly restricted to the *timelike* region.

[Reproducible arithmetic](./verify-wilson-moving-neutral-current-2026-12-14.mjs) tested 13,420 exact weighted operator entries, including direct pair/triple phase-difference sums, the energy-multiplied source identity, and 44 nonzero weighted neutral-current fixtures. It separately checked the actual 96Δ charge/triangle, shared-link character weight, and 16 literal edge phase cases. These verify the arithmetic, not simulated Wilson energies. The shell continuation and existence of an actual spectral block use the analytic argument of §3.
