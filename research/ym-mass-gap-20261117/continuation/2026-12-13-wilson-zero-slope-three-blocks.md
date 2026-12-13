# Homogeneous Wilson monomers: finite second-order blocks and their thermal debit

December 13, 2026 UTC · Track A C/D1 · exact base 57b2c7dd387620791af2f199d2dab9878ffd2774 · original compact shared-edge two-square graph, ordered time-continuum, original Gibbs law.

**Result.** In every electric shell of the actual homogeneous two-square SU(2) graph, the remaining zero-first-order sector has a second-order virtual operator with blocks of size at most **three** after true face-reflection reduction. This is a full all-shell structural theorem, not an electric cutoff or a generic matrix substitute. The rational block structure gives a polynomial lower bound on separation of **distinct** second-order energies. With controlled exact spectral continuation, pairs crossing between these distinct levels contribute at most \(C_{B\Delta}\Delta^{-1/2}(g/\Delta)\) to the original signed rest source's inverse-\(5/2\) thermal weight on the admitted cold shells. True mixed-center-parity monomers at \(504\Delta\) split this way. Equivalent repeated roots, their native bulk counterparts, and arbitrary frequencies below the hot bound remain open.

## 1. Exact original operator on the zero-first-order shell

Use the [complete bivalent-contracted physical gauge basis](2026-12-13-wilson-homogeneous-quartic-rest.md). There is one vector per triangle/parity-compatible \((j,k,\ell)\), representing the two exclusive length-three chains and shared link. With \(c_r=r(r+2)\) put \(K_0=K/\Delta\), and use its exact electric shell number \(\lambda=3c_j+3c_k+c_\ell\). Set \(U=-(\chi_1(A)+\chi_1(B))/2\), \(x=g/\Delta>0\), and shift the full dimensionless Hamiltonian to \(L(x)=K_0+xU\). The scalar removed is \(2x\); it does not change the normalized Gibbs law. The complete physical signed ordered rest cell satisfies \(S_{mn}=-2gU_{mn}\) at unequal physical energies.

Let \(P\) be the whole shell at \(\lambda\), \(R=(1-P)(K_0-\lambda)^{-1}(1-P)\), and \(W=PURUP\), signed with both signs of the denominators. The [previous exact first-order classification](2026-12-13-wilson-resonance-dimer-inverse-frequency.md) gives disjoint resonant dimers and isolated original basis vectors (monomers); each dimer has two nonzero slopes. Thus \(P_0=\ker(PUP)\) is literally the monomer span. Face reflection commutes with the full Hamiltonian and the signed rest cell. The second-order matrix in the zero first-order sector is \(-W_0=-P_0WP_0\). One can see this by first using the exact full-shell polar frame to obtain \(A=\lambda P+xPUP-x^2W+O(x^3)\), including all virtual endpoints. Then reduce the analytic \((A-\lambda P)/x\) at the isolated zero eigenvalue of \(PUP\); derivatives of the new isometry against the zero scalar block cancel at first order. This gives \(-W_0\), not a second-order electric label. No assumption about isolation among the eigenvalues of \(W_0\) has been made.

## 2. All possible second-order off-diagonal moves and the three-state theorem

Order representatives by \(j\le k\), and write \(r=k-j\). A one-face fundamental insertion changes the corresponding exclusive label and the shared label by independently signed ones, and does not change the other exclusive label. Two insertions over an actual complementary intermediate state therefore have exactly the possible displacements considered below. Suppressing a dimer endpoint only removes terms or vertices.

**Both insertions on one face.** A nontrivial on-shell edge changes that exclusive label by \(\pm2\) and the shared one oppositely by \(\mp2\). All other displacements fail the strict increase of the single-link Casimir. The possible edges among ordered representatives are
\[
 \mathsf A_+:\ (j,k,\ell)\mapsto(j+2,k,\ell-2),\quad \ell=3j+6,
 \qquad
 \mathsf A_-:\ (j,k,\ell)\mapsto(j-2,k,\ell+2),\quad \ell=3j-2 .
\]
For \(\mathsf A_+\), admissibility forces \(r\ge j+6\), so there is no reordering. For \(\mathsf A_-\) the target triangle forces \(r\ge j+2\) and \(j\ge2\). A two-step move on the larger label is impossible: the upward one requires \(\ell=3k+6>j+k\); the downward one requires \(\ell'=3k\le j+k-2\), also impossible. These statements include the possible \(j=k\) equality.

**One insertion on each face.** The exclusive increments must have opposite signs. If both increase, the sole favorable shared displacement \(-2\) would need \(4\ell=6(j+k)+18\), beyond the triangle; two decrements are its reverse. For opposite increments another possibility is \(r=1,\ \Delta\ell=0\), precisely the reflected partner, becoming diagonal in a reflection sector. The only other edges are
\[
 \mathsf C_+:\ (j,k,\ell)\mapsto(j+1,k-1,\ell+2),\quad 2\ell=3r-7,
 \qquad
 \mathsf C_-:\ (j,k,\ell)\mapsto(j-1,k+1,\ell-2),\quad 2\ell=3r+3.
\]
The target and initial triangle ensure \(r\ge7\) for \(\mathsf C_+\) and \(r\ge5\) for \(\mathsf C_-\); thus the earlier representative ordering does not change. For the same-sign or remaining opposite-sign displacement choices, direct substitution in \(3c_j+3c_k+c_\ell\) gives nonzero detuning or an inadmissible endpoint. In particular the potentially formal \(\ell=0,r=1\) possibility for the wrong shared direction violates the triangle and parity.

Each vertex thus has at most one nontrivial \(\mathsf A\)-neighbor and at most one nontrivial \(\mathsf C\)-neighbor. By reducing the equations modulo three, a double vertex can be only
\[
 \mathsf A_+\ \&\ \mathsf C_-:\quad (j,3j+3,3j+6),\qquad
 \mathsf A_-\ \&\ \mathsf C_+:\quad (j,3j+1,3j-2).
\]
In the first case the two possible other endpoints are \((j+2,3j+3,3j+4)\) and \((j-1,3j+4,3j+4)\). The first fails both \(\mathsf C\) equations, the second fails both \(\mathsf A\) equations. In the second case the other endpoints are \((j-2,3j+1,3j)\) and \((j+1,3j,3j)\); substitution gives the same respective failures. Hence every two-valent vertex is the center of a path of length two, with no additional continuing arm. Reflection partners only change diagonal values in the reduced space, and projecting to monomers removes rather than adds edges. This proves block size at most three for the actual \(W_0\) in each exact reflection sector. It does not assume that every permitted amplitude is nonzero.

These shapes really occur. At \(\lambda=468\) the full shell consists of the three monomer pairs with representatives \((1,10,9),(3,10,7),(4,9,9)\). In a real diagonal similarity basis the two nonzero bonds in the reflection-even block have directed entries \((-1/20,-1/32)\) and \((1/178112,1/253000)\); the first-to-last entries are zero. Thus this is an actual coupled three-state virtual matrix, not just a possible graph. At \(\lambda=504\) the remaining even monomers \((6,8,10),(6,9,7),(8,8,4)\) have respective exact \(W_0\) diagonal entries \(-1/7140,-17207/68745600,-1/81600\), pairwise distinct. The first two carry opposite common-link center parity, so the earlier one-parity theorem was not enough. Their **physical** splittings next use analytic continuation, not the bare matrix alone.

## 3. A uniform algebraic separation for different second-order roots

For an original triple \(t\) put \(d(t)=(j+1)(k+1)(\ell+1)\). In the real endpoint pairing of the earlier [exact normalized fundamental fusion rule](2026-12-13-wilson-center-parity-quadratic-frequency.md#3-nonzero-four-step-virtual-coefficient-exact-and-independently-checked), any allowed \(U_{tv}\) is \(-N_{tv}/(2\sqrt{d(t)d(v)})\), where \(N_{tv}\) is an integer (the fusion numerator times spectator dimension). Thus under diagonal similarity with \(\operatorname{diag}(\sqrt{d(t)})\) one row of \(W\) has rational entries
\[
  \frac1{4d(t)}
     \sum_{\substack{v\sim t,\ v\sim u\\ E(v)\ne\lambda}}
       \frac{N_{tv}N_{vu}}{d(v)(E(v)-\lambda)}.
\]
Reflection preserves these dimensions. Use unnormalized reflection sums and differences, reading one representative row; combining columns preserves the row denominator. The matrix remains similar to the genuine self-adjoint reduced operator. One common row denominator is \(4d(t)\) times the product of \(d(v)|E(v)-\lambda|\) for the at most eight nonresonant intermediate neighbors of \(t\). By the fixed quadratic Casimir law the dimensions are \(O((1+\lambda)^{3/2})\) and the absolute detuning factors \(O((1+\lambda)^{1/2})\). So each row denominator is at most \(C(1+\lambda)^{18}\). Across any two tested blocks of size at most three, take product denominator \(D\le C'(1+\lambda)^{108}\).

If \(a\ne b\) are two distinct eigenvalues, \(Da,Db\) are algebraic integers of degree at most three each. All individual conjugates are real eigenvalues of one of the corresponding scaled blocks, bounded by \(D\|W\|\le4D\); use \(\|R\|\le1\) and \(\|U\|\le2\). The nonzero algebraic integer \(D(a-b)\) has degree at most nine. Its norm is a nonzero integer, whose other factors are bounded by \(8D\). Consequently
\[
         |a-b|\ge (8D)^{-8}/D \ge c(1+\lambda)^{-A},\qquad A=972.  \tag{1}
\]
This very coarse exponent is sufficient for thermal summability. It comes from bounded dimension and exact denominators, not from numerically clustering roots. Repeated equal roots, within or across blocks, are expressly **not** separated. The reflection decomposition also excludes cross-reflection readouts as before.

## 4. Continuing the second-order clusters and charging the true rest signal

Work in either exact reflection sector. The [first-order result](2026-12-13-wilson-resonance-dimer-inverse-frequency.md#2-arithmetic-spacing-before-perturbation-and-actual-energy-separation-after-it) gives separation \(\gamma_\lambda\gtrsim(1+\lambda)^{-1/2}\) from zero to all nonzero slopes; if there are none its continuation is the entire shell, and using that same lower bound is harmless. The full shell frame \(\Omega\) and \(D_1(x)=(A(x)-\lambda)/x\) are analytic with \(\|D_1(x)-PUP\|\le C|x|\). Construct an exact second polar frame \(\Omega_0(x)\) for the \(D_1\) spectral cluster near zero on a disk of radius \(c_0\gamma_\lambda\), using a circle of half the first-order spacing. Use the analytic left inverse as in the earlier full-shell proof; on the real line it is the ordinary adjoint. Then \(\|\Omega_0'\|\le C/\gamma_\lambda\) on a smaller disk, and 
\[
 A_0(x)=\Omega_0(x)^*D_1(x)\Omega_0(x),\qquad
 G(x)=A_0(x)/x,\qquad G(0)=-W_0 .
\]
Indeed \(A_0(0)=0\); the bounded Riesz integral with one power of the contour variable gives \(\|A_0\|\le C\gamma_\lambda\). Cauchy estimates therefore give \(\|G(x)-G(0)\|\le C|x|/\gamma_\lambda,\ \|G'(x)\|\le C/\gamma_\lambda\) on a smaller disk. All exact frames map into the original operator domain, since the first contour projection does so and the second acts inside it.

Set \(\eta_\lambda=c(1+\lambda)^{-A}\) from (1) for distinct roots. When \(x\le c_2\gamma_\lambda\eta_\lambda\), the exact spectral groups of \(G(x)\) around distinct roots of \(-W_0\) remain separated by \(\eta_\lambda/2\), with all multiplicities preserved. Thus distinct-root pairs have **true** physical detuning at least \(\Delta x^2\eta_\lambda/2\). This applies, for example, on all shells \(1+\lambda\le c_3x^{-1/(A+1)}\), for small \(x\) and appropriate fixed \(c_3\). When there is only one root there are no pairs in the present contribution. The change of basis to members within each group need not be differentiated: for its actual Riesz projector \(Q_j(x)\) one has \(\|Q_j'\|\le C/(\gamma_\lambda\eta_\lambda)\), and for a true eigenvector \(v_n\) in the group and \(v_m\) outside, \([G,Q_j]=0\) implies
\[
 \langle v_m,G'v_n\rangle=(\nu_n-\nu_m)\langle v_m,Q_j'v_n\rangle ,
\]
where \(\nu_m,\nu_n\) are the actual eigenvalues of \(G(x)\). This identity still works if there are repeated levels inside the group.

Write \(F=\Omega\Omega_0\) and \(C=F^*F'\); \(F^*L F=\lambda+x^2G\), \(\|C\|\le C_4/\gamma_\lambda\). Differentiate this exact frame equation. With the full rest identity \(S_{mn}=-2\Delta x U_{mn}\), any unequal-energy matrix element crossing these groups, divided by its own frequency, has absolute value \(2x|\langle v_m,(Q_j'+C)v_n\rangle|\). The diagonal \(2xG\) part cancels and the remaining physical frequency is \(\omega=\Delta x^2(\nu_m-\nu_n)\). Thus at most an inverse half-power further than the inverse square gives
\[
 \sum_{\substack{m\ {\rm in\ a\ different\ group}\\E_m>E_n}}
  \frac{|S_{mn}|^2}{(E_m-E_n)^{5/2}}
 \le C_5\Delta^{-1/2} x\,\gamma_\lambda^{-2}\eta_\lambda^{-5/2}.
 \tag{2}
\]
If the two groups carry distinct eigenvalues of the second-order matrix but several levels per group, summing all original endpoints remains valid by orthogonality. No within-group gap is assumed. Multiply by the original Gibbs input probability and sum **without changing the denominator**; by the exact shell min–max bound and polynomial shell multiplicity, the required polynomial \(\lambda\)-moment is uniformly finite as \(x\to0\) at fixed \(B\Delta>0\). This proves \(C_{B\Delta}\Delta^{-1/2}x\). An overall source multiplier (e.g. per-face density) is squared separately. The [unconditional quartic total bound](2026-12-13-wilson-rest-kinetic-cluster-selection.md) and a half-period thermal sum bound the hotter residual above a positive floor \(\varepsilon\) by \(C_{B\Delta}\Delta^2x^4\varepsilon^{-5/2}\exp(-c_6B\Delta x^{-1/(A+1)})\). That tends to zero faster than any power for polynomial \(\varepsilon/\Delta\) in \(x\). It does not bound a fixed-coupling inverse moment at arbitrarily small \(\varepsilon\).

## 5. Checks, provenance and next unresolved weight

The [portable fixture](verify-wilson-zero-slope-three-blocks.mjs) tests 3,013 occupied full shells through 10,440, 28,271 original monomers, and 115,492 allowed nonresonant intermediate path checks (runs from ordered representatives). It finds 13 actual possible three-vertex graph components and none larger; exact signed arithmetic and 50 independent Wigner products verify the whole declared \(468\) and \(504\) reduced matrices. The two bonds at \(468\) are truly nonzero, not an artifact of including a potential wire. Finite computations only challenge the all-shell derivation; they do not replace it. We credit ordinary compact gauge Hamiltonian recoupling and original plaquette chains ([Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395), [electric-basis plaquette-chain construction](https://www.nature.com/articles/s42005-025-02298-5), [DLMF Wigner rules](https://dlmf.nist.gov/34.2)) and analytic/direct-rotation methods ([Bravyi–DiVincenzo–Loss](https://arxiv.org/pdf/1105.0675)). Their general machinery does not determine this uncut two-face matching of virtual routes. No independent external clearance or priority is claimed.

The surviving exact problem here is repeated second-order roots and all softer weights inside their continued groups; distinct-root isolation must not be used within one of those groups. This bound is for a finite shared-edge spatial graph at weak magnetic ratio and fixed original period. It does not estimate connected ambient neutral propagation or the complete physically normalized moving-cone stress. Maxwell, log-soft, hidden-state, coherent-curvature, normalization and rare-field controls remain admissible. This is not the continuum inverse-\(5/2\) moment, null exclusion or a common mass gap. The next meaningful test is a repeated-root mechanism or a native connected comparison, not another isolated virtual coefficient.
