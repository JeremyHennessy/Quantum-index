# Shared-edge Wilson propagation retains low joint colors that are rare in the input

December 13, 2026 UTC · Track A C/D1 · exact base b2257fedd30f246a79f955cdbdd588c98e031150 · finite-regulator research only.

**Result.** On the actual coupled Wilson graph of two spatial squares sharing an edge, the high plaquette-class inputs that supported the earlier independent-square argument cease to map anywhere near their product class sector. For bounded difference of their two large incident labels, the fraction of the actual magnetic transfer output in that sector is \(O((j+1)^{-1/2}(k+1)^{-1/2})\) in norm at fixed couplings. The result is uniform over coherent superpositions of the declared inputs. A fixed low window of the **joint shared-edge** Casimir, scarcely present in those incoming states, instead carries nearly the whole transfer output under the corresponding true magnetic whole-step comparison. This is a source-restricted relative propagation estimate and a reason not to transplant the separated hot-detuning spectrum to the coupled graph. It is not an estimate of the full calibrated stress or a identification of shared colors with true transfer energies.

## 1. The actual coupled operator and chosen source class

Use the open spatial graph consisting of two square faces sharing exactly one edge. Use every spatial and temporal Wilson face at fixed \(\gamma,\beta>0\) respectively, with optional equal coefficients \(\gamma=\beta\); there is no continuous-time approximation. Use probability Haar and the common finite original clock. Base both square holonomies at the same endpoint of the common edge, orienting their traversals in the same direction along that edge (inverting one full holonomy does not change its character or action). Write \(A=HP,\ B=HQ\) with common edge H and the exclusive length-three return paths P,Q. After bivalent Gauss reductions, the full physical space is \(L^2(SU(2)^2)^{\rm Ad}\) of simultaneous conjugation invariants. The true kinetic \(K\) is the product of independent central convolutions for the two exclusive three-edge paths, and the common central convolution acting by joint left translation of \(A,B\); equivalently use the opposite orientations with the dual representation on B. This is the [actual kinetic reduction](2026-12-06-isotropic-two-square-matched-full-log-score.md), consistent with the [raw shared-edge derivative](widened-hamiltonian-null-block/LOCAL-SHARED-EDGE-PHYSICAL-OPERATOR-AND-ANTIPODAL-SLICE.md), not a product of two independent four-edge circulations. Let \(\kappa_j=I_{j+1}(\beta)/I_1(\beta)\) be the single-link normalized eigenvalues. The complete transfer and bounded multipliers are
\[
 T=M K M,\qquad M(A,B)=\exp[\gamma(\Re A+\Re B)/2],\qquad
 e^{-\gamma}\le M\le e^\gamma .
\]
Any fixed vacuum normalization cancels in the relative norms below; no estimate requires changing the period or removing thermally populated states.

Let \(P_{\rm cl}\) be the orthogonal projection onto separate class functions on A and B. It maps the physical space into itself, since independent class **averaging** is a projection with range contained in the simultaneous-conjugation-invariant space. \(P_{\rm cl}\) commutes with both \(M\) and \(M^{-1}\), but **need not commute with \(K\)**. Put \(v_{jk}=\chi_j(A)\chi_k(B)\) and take a finite superposition \(v=\sum c_{jk}v_{jk}\) on the allowed labels below. The site input tested is the actual function \(f=M^{-1}v\). It is bounded/invariant at each fixed finite set of labels and has been defined to pay the magnetic half-weight at its right endpoint. These are admissible trial vectors, not the native normalized stress, a statement about every high-color source, or a new physical eigenbasis.

## 2. Exact shared-channel weights in the actual physical vectors

On the kinetic \((j,k)\) block let \(Q_l\) project onto common-edge carrier \(l\), where
\(\mathcal L_{jk}=\{|j-k|,|j-k|+2,\ldots,j+k\}\).
On that block the physical kinetic eigenvalue is \(\kappa_j^3\kappa_k^3\kappa_l\). The two bivalent exclusive chains fix their three link labels to j and k; the two trivalent endpoints enforce the indicated multiplicity-free Clebsch–Gordan rule on the common edge. This records all allowed l, not just a two-state approximation. For the specific physical vector \(v_{jk}\),
\[
      \|Q_l v_{jk}\|^2=\frac{l+1}{(j+1)(k+1)}.                   \tag{1}
\]
For a direct check, set \(D=(j+1)(k+1)\), \(R=\rho_j\otimes\rho_k\), and \(Z(P,Q)=\rho_j(P)\otimes\rho_k(Q)\). Then \(v_{jk}=\operatorname{Tr}[R(H)Z(P,Q)]\). The common-edge \(l\)-part is \(\operatorname{Tr}[\Pi_l R(H)Z(P,Q)]\), since the central Fourier projection on H selects precisely the irrep block \(\Pi_l\). P and Q are independent Haar in the **reference** measure conditional on H. Two applications of ordinary matrix-element orthogonality make its squared norm in P,Q equal to \(\|\Pi_l R(H)\|_{\mathrm{HS}}^2/D=(l+1)/D\). Cross l's vanish by the corresponding Hilbert–Schmidt pairing. This is an identity for functions on the physical graph (compatible with full Gauss projection), not independence in the interacting path law. The case j=k=1 recovers the previously checked weights 1/4 and 3/4; (1) controls the full high-label family.

Write \(A_s(j,k)=\sum_{l\in\mathcal L_{jk}}(l+1)\kappa_l^s\). Only a single vector from the \((j,k)\) block belongs to the separate class sector, namely \(v_{jk}\). Consequently
\[
 \frac{\|P_{\rm cl}K v_{jk}\|}{\|K v_{jk}\|}
   =\frac{A_1(j,k)}{\sqrt{D\,A_2(j,k)}}.                           \tag{2}
\]
The exclusive-chain factors cancel but their physical relative labels are unchanged. This formula is not the ratio of any two eigenvalues of \(T\).

## 3. An exact relative bound with positive magnetic weight and overlap retained

Let the label set of v satisfy \(\min(j,k)\ge n\) and \(|j-k|\le R_0\), for fixed \(R_0\). Define \(A_s^\infty(\beta)=\sum_{l\ge0}(l+1)\kappa_l^s\), finite since \(\kappa_{l+1}/\kappa_l \le \beta/[2(l+2)]\) by the [positive Bessel series](https://dlmf.nist.gov/10.25.E2). Put \(b=\min_{0\le l\le R_0}(l+1)\kappa_l^2>0\). Each \(A_2(j,k)\ge b\). The kinetic calculation is block orthogonal across j,k both before and after \(P_{\rm cl}\), so (2) bounds any such superposition, regardless of its coefficients. For the **original magnetic** output \(Tf=MKv\), commutation of \(P_{\rm cl}\) with M and the two-sided bounds on M give
\[
 \frac{\|P_{\rm cl}Tf\|}{\|Tf\|}
   \le \frac{e^{2\gamma}A_1^\infty(\beta)}{(n+1)\sqrt b}.           \tag{3}
\]
Thus even at fixed nonzero positive magnetic coupling no approximate reduction to separate class sectors is uniform in these high input labels. The remaining physical component is not a gauge artifact.

For a fixed cutoff \(h\ge R_0\), let \(Q_{\le h}\) be the full orthogonal projection onto common-edge labels \(l\le h\), and edit the actual temporal kinetic factor at that edge only. It commutes with K. The resulting whole-step site operator is \(T_{\le h}=M Q_{\le h}K M\), not \(Q_{\le h}TQ_{\le h}\) or an insertion at arbitrary site placement. From (1) and orthogonality across j,k,
\[
 \frac{\|(T-T_{\le h})f\|}{\|Tf\|}
 \le e^{2\gamma}\left[\frac{\sum_{l>h}(l+1)\kappa_l^2}{b}\right]^{1/2}. \tag{4}
\]
At fixed β,γ this tail is factorially small as \(h\to\infty\), uniformly in n and all specified superpositions. Yet the **right magnetic half-state** \(Mf=v\) has
\[
 \frac{\|Q_{\le h}v\|^2}{\|v\|^2}
 \le \frac{(h+1)(h+2)}{2(n+1)^2}.                                 \tag{5}
\]
The estimate pays the genuine same-step **relative output** and proves why it cannot be inferred from small incoming absolute weight: for large n and fixed sufficiently large h, deleting this small incoming sector loses almost all of the actual transfer output. No asserted sign of individual products of general noncommuting operators is used. The relevant l may be a complete Gauss singlet on the shared link even when both adjacent loops carry enormous labels.

For a single balanced j=k=n the constants in the bare ratio have an exact limit: \( (n+1)\|P_{\rm cl}K v_{nn}\|/\|K v_{nn}\|\to A_{1,\rm even}^\infty/\sqrt{A_{2,\rm even}^\infty}\), both strictly positive, by monotone convergence of the admitted even-l sums. With fixed nonzero γ, the matching lower comparison for the ratio in (3) follows by interchanging \(e^{\gamma}\) and \(e^{-\gamma}\), so the actual one-step \(1/n\) decay is sharp in order on that subfamily.

## 4. Falsification and next physical dependency

The proof of the [fixed magnetic two-square hot lines](2026-12-13-wilson-magnetic-hot-clock.md) used a reducing separate-class sector on vertex-joined squares, with exact additive energies there. Equations (1)–(5) show that the same separate-class surrogate loses a relative order-one part after one original magnetic step on the genuinely coupled graph. They neither show that the high-label shared-edge line persists at the same detuning nor that it disappears after a correct joint analysis. A legitimate remaining transfer calculation must keep the recoupled low l sector *and* price all other true source/support contributions. A small relative error on \(f\) in this theorem cannot be transferred to the complete \(a^{-4}b_{a,p}\) stress without an exact source representation/bound. \(f=M^{-1}v\) is chosen, not derived from that stress; the output ratios are not physical Bohr spectral estimates, and no time or coupling order is exchanged. Uniform control at varying β,γ or in bulk, the late original exterior covariance, the annular inverse-5/2 moment, physical null exclusion and dense-field threshold are all open. Keep Maxwell, log-soft/hidden state, coherent curvature and rare relative-amplification controls.

[Fixture](verify-wilson-shared-edge-relative-propagation.mjs) checks exact Clebsch dimensions and verifies both \(A_1,A_2\) using independent Haar quadratures of the native one- and two-step shared convolution, not just the recoupling sum. It also tests relative sharpness, full tail sums, and opposite input/output behavior. These are mathematical consistency checks, not a continuum calculation or external referee.
