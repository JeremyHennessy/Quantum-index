# A true sub-magnetic Wilson rest window through the eight-link electric shell

December 14, 2026 UTC · Track A C/D1 · exact research base 312d6206f0632b93e49468ddcffb588006876f3f. Ordered time-continuum compact SU(2), homogeneous fully filled even cubic spatial tori, fixed spatial spacing. Research only.

**Result.** For a fixed \(c_*>0\), the **actual signed** positive Bohr weight at external momentum zero and \(0<\omega<c_*g\), contributed by the genuine physical continuations of kinetic energies \(0,6,9,12\), satisfies
\[
 \mathcal M_{\le12}(0,c_*g)
 \ \le\ \frac{C_r e^{C_rBg}}{Z_B^*}
     \left[g^8e^{-6B}+g^6 e^{-9B}+g^6(1+V)e^{-12B}\right].       \tag{1}
\]
The same original Gibbs period \(B>0\) and full partition are used, with a common scalar shift in \(Z_B^*\) specified below. There is **no lower frequency edge** and no singular divisor in \(\omega\) in (1). The bound holds on every specified algebraic path \(g=L^{-\eta}\), \(\eta>0\), by choosing a fixed finite normal-form order depending on \(\eta\); it does not require a small total magnetic norm. The improvement is from exact source cancellation within the same first magnetic slope, plus a finite genuine first-order magnetic spectrum at eight occupied links. This is not an estimate on all common hot energies or a physical continuum mass-gap theorem.

## 1. Regulator, true spectrum and actual source

Let \(V=L^3\) with even \(L\ge20\), independent positive-direction link Haar measures, and \(\mathscr H_{\mathrm{phys}}\) the actual simultaneous Gauss-invariant subspace. Set
\[
 K=-\tfrac12\sum_e\Delta_e,\quad F=-W,\quad W=\sum_p\tfrac12\chi_1(U_p),
 \quad H'=K+gF,\quad S_0=V^{-1/2}(K-gF)+\text{scalar}.
\]
The one-link kinetic weight on highest weight \(j\) is \(j(j+2)/2\). \(H'\) differs from the original \(H\) only by the scalar \(3gV\). This is the same literal, original normalized signed rest cell as in the [six-loop timelike lower](2026-12-14-wilson-six-loop-opposite-slope-rest.md), with \(S_0=V^{-1/2}(2K-H')\) modulo a scalar. At each finite spatial lattice take the established ordered time limit **first**. We will replace neither the full transfer energies nor the original thermal rates by bare kinetic labels.

For fixed integer \(r\ge4\) require \(0<g\le g_r\), \(g^{r-2}V^2\le1\), with \(g_r\) sufficiently small depending on \(r\). For any fixed \(\eta>0\), taking \(r\ge 2+6/\eta\) yields the hypothesis eventually for \(g=L^{-\eta}\); there is no \(gV\ll1\) condition. In particular \(gV\) may diverge. This is not a simultaneous physical spatial refinement limit.

## 2. A finite linked normal form, with its actual error paid

For a bounded supported operator use \(\mathcal E\) for the exact zero kinetic grade and \(\Gamma\) for the periodic sawtooth inverse on its other grades. The kinetic gap unit in the adjoint rotation is \(1/2\). Both preserve local support and Gauss invariance upstairs, have bounded local operator cost, and satisfy \([K,\Gamma C]=C-\mathcal E C\) on the graph domain. For Hermitian \(C\), \(\Gamma C\) is skew-adjoint. See the [proved graph-domain construction](2026-12-14-wilson-volume-uniform-rest-shell.md#2-bounded-local-kinetic-grade-corrections) without assuming a differentiable raw magnetic operator in norm.

Construct \(\mathcal A(g)=\sum_{j=1}^r g^j A_j\) inductively. Before choosing \(A_j\), let \(C_j\) be the order-\(j\) coefficient of \(e^{-\mathcal A}H'e^\mathcal A\) from the earlier generators. Set \(A_j=-\Gamma C_j,\ D_j=\mathcal E C_j\). The only new contribution at order \(j\) is \([K,A_j]\). At every fixed order, \(A_j,D_j,[K,A_j]\) are finite sums of bounded terms with fixed support diameter and bounded anchored density. Indeed all nested commutators begin with \([K,A_k]\) or \(F\), and every later commutator keeps only overlapping supports. Strong grade projection and inverse preserve support. The construction is performed upstairs, and all operators respect the Gauss subspace.

For real \(g\), \(U=e^{\mathcal A}\) is unitary and preserves \(D(K)\). This follows by boundedness of \([K,\mathcal A]\), and using the exponential series in the graph norm at finite volume. Expand the exact real integral formula for \(e^{-t\mathcal A}Ke^{t\mathcal A}\) through order \(r\) in commutators; its \((r+1)\)-bracket remainder has norm \(\le C_r g^{r+1}V\), because linked anchored density at that fixed order is \(O(V)\) and the conjugating factors are unitary. For \(gF\) use one fewer bracket. Terms of degree above \(r\) in the finite expansions satisfy the same bound. No analyticity disc of radius \(1/V\) is used. Thus
\[
 U^*H'U=K+\sum_{j=1}^r g^jD_j+\mathcal R,\qquad
 U^*KU=K+\sum_{j=1}^r g^jG_j+\mathcal R_K,\qquad
 \|\mathcal R\|+\|\mathcal R_K\|\le C_r g^{r+1}V.                  \tag{2}
\]
The \(G_j\) are likewise finite sums of local terms. Also \(\|U^*KU-K\|\le C_r gV\), by the first integral. The \(D_j\) commute with \(K\); in a kinetic compression only \(F_j=\mathcal E G_j\) contributes. Two crucial exact identities are \(F_1=0,\ F_2=-D_2\). For the latter, \(A_1=-\Gamma F\), \([K,A_1]=-F_\ne\), and
\[
 D_2=\mathcal E([F,A_1]+\tfrac12[[K,A_1],A_1])
     =\tfrac12\mathcal E[F_\ne,A_1],\qquad
 F_2=\tfrac12\mathcal E[[K,A_1],A_1].
\]
The \([K,A_2]\) term has no zero grade; \(\mathcal E[F_0,A_1]=0\). Thus it is the actual correlated source and Hamiltonian together, not arbitrary magnetic matrix elements, that cancel.

For every local zero-grade term \(B_X\), \([B_X,K_X]=0\) because it acts only on \(X\). Its local zero kinetic eigenspace is one-dimensional, including upstairs. Subtract its scalar \(b_X\) on the **entire** local space. The residual satisfies \(\pm(B_X-b_X I)\le C(1-P^X_0)\le C'K_X\) as forms, by the one-link \(3/2\) excitation. Summing finitely many embeddings per link, write \(D_j=b_j I+\bar D_j\), \(F_j=f_j I+\bar F_j\), with 
\[
 \pm\bar D_j\le C_r K,\qquad \pm\bar F_j\le C_r K.               \tag{3}
\]
The scalar choices agree with their exact full kinetic-vacuum expectation; for example \(b_1=0,\ \bar F_2=-\bar D_2,\ f_2=-b_2\). This controls each low kinetic block by \(C_r\lambda\) without applying \(\|F\|=O(V)\) to it.

This finite construction uses standard linked normal-form ideas, not a new general perturbation theorem. [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) is the Hamiltonian precedent; [Bravyi–DiVincenzo–Loss, §4.4](https://arxiv.org/pdf/1105.0675), and [Abanin et al., §3.2](https://arxiv.org/pdf/1509.05386#page=9) give linked/rotating-frame methods. The bounded-rotor graph-domain argument, the exact signed source coefficient, and the actual low-shell test below are explicitly charged here.

## 3. Compare the physical low bands without removing other links from the Gibbs state

Set \(\mathcal E_r(g)=\sum_{j=1}^r g^j b_j\), \(H^*=H'-\mathcal E_r I\), \(Z_B^*=\operatorname{Tr}_{\rm phys}e^{-BH^*}\), and \(H_d=K+\sum_jg^j\bar D_j\). Then \(U^*H^*U=H_d+\mathcal R\), where \(\epsilon=\|\mathcal R\|=O_r(g^{r+1}V)=O_r(g^4)\). By (3),
\[
 (1-C_rg)K-\epsilon\ \le\ U^*H^*U\ \le\ (1+C_rg)K+\epsilon .
                                                                    \tag{4}
\]
On \(P_\lambda\), \(H_d\) is within \(C_rg\lambda\) of \(\lambda\). For \(\lambda=0,6,9,12\), take circles of radius \(1/8\) about each \(\lambda\). By the true half-integer kinetic grid, (3), and the monotone lower bound at energies \(\ge12+1/2\), each such circle separates its exact \(H_d\) block from all the others for small \(g_r\). Riesz perturbation **by \(\mathcal R\)**, not by \(gF\), gives exact true projectors \(\tilde P^g_\lambda\) in these circles with \(\|\tilde P^g_\lambda-P_\lambda\|\le C_r\epsilon\), correct ranks, and uniform separation from all other true states. The separation applies throughout the path from 0 to g at fixed L, so these are genuine continuations. In each exact block the real energies of \(H^*\) are \(\lambda+O_r(g)\). Although other kinetic bands may overlap at high energy, no such overlap is assumed absent.

Use the canonical polar isometry \(J_\lambda:P_\lambda\to\tilde P^g_\lambda\). If \(Q=1-P_\lambda\) and \(D=J_\lambda^*U^*H^*UJ_\lambda\), then
\[
 (H_d-\lambda)QJ_\lambda
   =QJ_\lambda(D-\lambda)-Q\mathcal R J_\lambda .
\]
The bounded operator \((K-\lambda)(H_d-\lambda)^{-1}Q\) has uniformly bounded norm by (3) and the separated low contour, including at arbitrarily high kinetic energies. This yields \(\|(K-\lambda)QJ_\lambda\|=O_r(\epsilon)\) and the compressed kinetic error \(O_r(\epsilon^2)\). In addition \(P_\lambda J_\lambda-I=O_r(\epsilon^2)\). Therefore
\[
\begin{split}
 D&=\lambda I+gD_{1,\lambda}+g^2\bar D_{2,\lambda}+g^3\bar D_{3,\lambda}
                            +O_r(g^4),\\
 Z&=J_\lambda^*U^*KUJ_\lambda
     =(\lambda+g^2 f_2+g^3 f_3+\ldots+g^r f_r)I
         -g^2\bar D_{2,\lambda}+g^3\bar F_{3,\lambda}+O_r(g^4).
\end{split}                                                       \tag{5}
\]
Indeed the error caused by replacing \(J_\lambda\) by the inclusion in the **bounded** \(U^*KU-K\) term is \(O_r(gV\,\epsilon)\le C_rg^4\). The retained higher coefficients after subtracting their scalar cost \(O_r(g^4\lambda)\); the last unbounded \(K\) estimate was the exact block equation, not insertion into a norm remainder. When \(g=L^{-\eta}\) and \(B=\alpha\log L+b\) with fixed \(\alpha\ge1/2\), (4) also compares \(Z_B^*\) to the full product of Gauss heat-polymers at \(B(1\pm C_rg)\), up to \(e^{\pm B\epsilon}\). The [existing heat count](2026-12-14-wilson-first-shell-spacelike-stress-weight.md#4-exact-full-thermal-normalization-and-the-extensive-patch) gives the same dilute limit \(\exp(3e^{-6b})\) at \(\alpha=1/2\) and \(1\) above it. Estimate (1) itself needs no limiting partition and \(B\) is never changed in the readout.

## 4. True magnetic slopes at eight occupied links

The only occupied energies below 12 are the known fundamental square and six-cycle. An edge of label at least 2 either spends too much by seven occupied links, or sits on a square/six-cycle where the bivalent Gauss condition forces equal labels and exceeds this budget. Minimal-degree bipartite occupied sets with five links are impossible, while a nonsimple minimum-degree six-link set would require two cubic-grid vertices with three common neighbors. A uniform fundamental support with seven edges cannot be an even subgraph of this bipartite lattice. At \(\lambda=12\) all links in the support must be fundamental. To see this, doubled weights of labels \(1,2,3,4\) are \(3,8,15,24\), respectively. A physical occupied support cannot have degree-one vertices, so has at least four edges. A label 4 already spends the full budget. With a label 3 and at least four edges, the only choice is a square with three labels 1 and one label 3; the bivalent Gauss constraints rule it out. With labels 1 and 2 alone the equation \(3n_1+8n_2=24\) gives \(n_2=0\) or three links of label 2 only, the latter also excluded. Eight fundamental links have even occupied degree at every vertex by center invariance. Their support is either connected (possibly two squares meeting at one vertex) or a pair of vertex-disjoint elementary squares. The connected support has an eight-step Euler trail and a nonwinding lift at \(L\ge20\). Its degree-four intertwiner is retained, not replaced by a chosen product of traces.

By exact fundamental Clebsch–Gordan, a matrix element of \(D_{1,12}=P_{12}FP_{12}\) changes all four face labels by one. Write \(a,b,c\) for \(1\to0,1\to2,0\to1\); \(a+b+c=4\) and the doubled energy change is \(-3a+5b+3c\). The only zero move is \(a=2,b=0,c=2\). Thus every possible resonance removes two previously occupied edges and adds the other two of the face. For **opposite** removed sides all face corners were already present and remain present. For **adjacent** removed sides the only possible disappearing vertex is their common corner. Each of its coordinate extrema is retained by a side endpoint, and the added opposite corner is inside the old coordinate box. Thus these moves preserve the exact lifted bounding box, before any signs or intertwiner cancellations. If a pair of squares is separated, a resonant face must touch both: a different elementary face cannot touch one square in more than one edge, and the coincident face has four, not two. The union of such an active pair and its witness face is connected, nonwinding and lies in a box of coordinate span at most six (bounded path length inside the two squares and face). Far-separated squares are strictly zero columns, and no nonzero resonance connects to them. By reversibility a new support after a move is in the same active box; the lift of its coordinate box is unique modulo a common translation since its span stays below \(L/2\).

Thus \(D_{1,12}\) is an exact direct sum of finite boxes with bounded size and fixed local link and intertwiner types, and a zero block. Translation only repeats the same finitely many matrices: the magnetic term preserves the actual box location, not merely its shape, and no plaquette outside the lifted box can supply another resonant witness. Up to translating a box the set of matrix types is independent of \(L\). Its distinct eigenvalues have a strictly positive minimum separation \(\kappa_{12}\) (include zero if present; set the separation to one in a singleton case). No approximation by an entrywise-positive transfer or assertion about spectral positivity of the local \(D_{1,12}\) matrix enters this claim. The same finite-slope property for \(\lambda=9\) follows from its [known exact five slopes](2026-11-30-full-six-loop-first-order-spectrum.md), and \(D_{1,6}=D_{1,0}=0\). For all tori choose \(c_*\) smaller than one third of the least distinct slope separation across these shell tests (a different shell is excluded independently by the kinetic contours). No numerical value of \(\kappa_{12}\) is needed, and no magnetic gap claim is made for heavier occupation patterns.

## 5. Sub-slope source cancellation and the thermal conclusion

On an actual block with \(\lambda=9\) or 12, physical lines with \(0<\omega<c_*g\) lie inside a true subspace \(Q_s(g)\) with the same first slope \(s\). From (5) after dividing \(D-\lambda\) by \(g\), its norm distance from \(P_s(D_{1,\lambda})\) is \(O_r(g)\). This shift is made after the common scalar subtraction. Since \(D_{1,\lambda}-s\) kills \(P_s\) on both sides, 
\[
 \|Q_s(D_{1,\lambda}-s)Q_s\|
 \le \|D_{1,\lambda}-s\|\,\|(1-P_s)Q_s\|^2=O_r(g^2).
\]
For unequal energies the compressed signed source is \(2Z/\sqrt V\). One may add \(D\) to \(Z\) and subtract all identity terms without changing those entries. In \(Z+D\) the quadratic coefficient cancels exactly. The remaining \(g(D_{1,\lambda}-s)\) has norm \(O_r(g^3)\) on that same-slope block, and the cubic coefficients have \(O_r(g^3)\) norm. Thus the complete selected squared **column** sum is at most \(C_rg^6/V\), not an entrywise bound multiplied by the thermal multiplicity twice.

At \(\lambda=6\) there is an extra exact cancellation. The periodic center substitution \(z_{x,i}=(-1)^{\sum_{\nu<i}x_\nu}\) flips every plaquette while preserving \(K\), hence sends \(F\mapsto-F\). The inductive operators in (2) have parity \((-1)^j\) at order \(j\), and the whole one-plaquette kinetic space has center character \(-1\). Therefore every odd grade-zero coefficient vanishes on that space, including \(\bar F_3,\bar D_3\). Equation (5) after adding \(D\) gives a squared column sum at most \(C_rg^8/V\) on its whole actual rest shell; no claim of similarly small weight at nonzero momentum. The vacuum block has dimension one and no distinct pair.

Use the exact same-period factor \(e^{-B(E_i^*+E_j^*)/2}\le e^{-B\lambda+C_rBg}\) on each actual low cluster. The ranks are \(3V\), \(O(V)\), and \(O(V+V^2)\) respectively at 6, 9, 12. Indeed bounded connected supports carry fixed finite intertwiner multiplicity and two far squares use distinct vertices and cost the pair count. This proves (1). On the more restrictive previous path \(g\le cL^{-7}\) the [exact one-plaquette symmetry/spacing exclusion](2026-12-14-wilson-even-torus-rest-window.md) still removes the entire first term on \(0<\omega<g^2/(1050L^2)\). The present bound works on other algebraic paths and includes the next two shells; it does not infer that the smaller window is empty there. Conversely the [opposite-slope timelike six-loop lower](2026-12-14-wilson-six-loop-opposite-slope-rest.md) at \(\omega\sim\sqrt3g\) is deliberately outside the new window, and its quartic weight is consistent with the sixth-order bound here.

## 6. Checks and scope

The [independent fixture](verify-wilson-submagnetic-low-shells-2026-12-14.mjs) implements the full rational commutator series through order five, checks 1,500 exact coefficient entries and 756 center-parity zeros, and independently enumerates the translated eight-link geometric supports. The 237 connected supports and 45 disconnected supports with a possible shared resonant face give 924 reversible candidate parity moves; every moved support keeps precisely its coordinate box. Those are geometric witnesses, not claims of nonzero interacting entries for every orientation or intertwiner. The proof uses finite geometry, not an eigenvalue fit. A four-state abstract comparator with a repeated bare kinetic eigenvalue has distinct quadratic eigenvalues \(-1/2,-1/3\) and a nonzero cubic signed coefficient \(-1/3\) in the unnormalized source between their true continuations. Its \(K+H\) cubic coefficient is \(-1/6\); compressing and diagonalizing the leading quadratic matrix gives the asserted source coefficient because the quadratic contribution to \(K+H\) vanishes, and the order-one internal embedding derivative is harmless there. This is a control on extending cancellation from the algebra alone, not an interacting Wilson lower bound at \(g^2\).

The [volume-uniform all-hot positive shell result](2026-12-14-wilson-volume-uniform-rest-shell.md) is different: it assumes no algebraically vanishing \(g\), but its KMS ratio deteriorates as its lower shell edge tends to zero. Neither proof bounds the physical renormalized source at fixed spatial separation. The new result pays only the stated common low kinetic continuations; **all other states remain in the partition and their source weight is unpaid**, not discarded from the target. It supplies no positive-frequency decay rate inside the window, so it cannot be integrated against \(\omega^{-5}\) or substituted for the vacuum inverse-5/2 condition. Maxwell or any gapless model with a conserved or nearly conserved rest component can share a source-specific cancellation, and hidden low-energy states, rare/source-normalization failure, and connected neutral transmission remain possible. Excluding exactly static entries is not a physical null-exclusion theorem; the true continuum and dense-state thresholds remain open. No originality or outside-review claim.

**Next decisive investigation:** separate true sub-\(g\) weight from thermally common energies beyond 12 without assuming all their first-slope clusters have separated finite spectra, or connect an actual fixed-spatial-scale source inequality to the calibrated continuum. Do not repeat the six-loop order-\(g\) thermal window or infer an infrared gap from vanishing absolute regulated weights.
