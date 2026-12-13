# The leading original-period inverse-5/2 weight of distinct zero-slope Wilson roots

December 13, 2026 UTC · Track A, C/D1 · exact base 4dcd6591a6a068a6c218ab16cf61a8bde3bb1c72. Genuine homogeneous compact shared-edge SU(2) two-square graph in its ordered time limit; original Gibbs law and signed rest source.

**Result.** The \(O(x)\) weak-magnetic bound previously established for distinct second-order monomer roots has a strictly positive, convergent leading coefficient, where \(x=g/\Delta\). It comes from opposite common-link center parities. For two same-parity pure second-order groups, the corresponding admitted cold-shell bound improves from \(O(x)\) to \(O(x^3)\). The exact catalogue finds no repeated second-order eigenvalue in either true face-reflection sector across the first 7,792 occupied electric shells, through \(\lambda=25{,}944\). This does not rule out ties at larger labels or estimate the native bulk continuum.

## 1. Exact compressed third coefficient, with the dimer debit included

Use the actual operator and notation of the [three-block proof](2026-12-13-wilson-zero-slope-three-blocks.md): \(L(x)=K_0+xU\), \(K_0=K/\Delta\), \(U=-(\chi_1(A)+\chi_1(B))/2\). At unequal physical energies the complete signed rest mark is \(S_{mn}=-2\Delta x\,U_{mn}\). This identity is for the real rest source, not an auxiliary electric observable. On the original electric shell at \(\lambda\), let \(P\) be its projection, \(R=(1-P)(K_0-\lambda)^{-1}(1-P)\), \(V=PUP\), \(W=PURUP\), \(B_2=PUR^2UP\) and \(T=PURURUP\).

One way to verify the exact third coefficient is to use the graph \(P+Y(x)\) of the continued full shell. The off-shell Riccati equation gives \(Y_1=-RUP\) and \(Y_2=RURUP-R^2UPV\). The intermediate nonsymmetric effective matrix is \(\lambda P+xV+xPUY(x)\). Passing to the actual polar isometry with the metric \(P+Y^*Y=P+x^2 B_2+O(x^3)\) therefore gives
\[
 A(x)=\lambda P+xV-x^2 W+x^3\big(T-\tfrac12(B_2V+VB_2)\big)+O(x^4).
\]
The polar normalization, not a formal Feshbach coordinate by itself, is needed here. The standard direct-rotation expansion is consistent with [Bravyi–DiVincenzo–Loss, §3.2, (3.15)–(3.19)](https://arxiv.org/pdf/1105.0675#page=18).

Now take the exact second polar frame isolating \(P_0=\ker V\), the genuine zero-slope vectors, inside \((A(x)-\lambda P)/x\). Set \(Q_d=P-P_0\) and let \(V_d^{-1}\) mean its inverse **only on** the nonzero dimer block. With the combined isometry \(F(x)\), write
\[
 F^*L F=\lambda P_0+x^2 G(x),\qquad
 G(0)=-P_0WP_0,\qquad
 G'(0)=H_1=P_0\big(T-WQ_d V_d^{-1}Q_d W\big)P_0.
\]
Indeed the \(\{B_2,V\}\) term vanishes when compressed to \(P_0\), and the ordinary second virtual term in \(V-xW+\cdots\) has a negative sign and two factors of \(-W\). The full dimer-mediated term is retained; it is not generally zero. Both polar frames have derivatives between their original and complementary subspaces at zero, so \(C(0)=0\) for \(C(x)=F^*F'\).

The exact differentiated frame equation gives, off-diagonal in true eigenvectors of \(G(x)\),
\[
 \langle v_m,F^*UFv_n\rangle
 =x^2\langle v_m,\mathcal B(x)v_n\rangle,\qquad
 \mathcal B(x)=G'(x)+[C(x),G(x)] .
\]
This follows by differentiating \(F^*LF\), using the exact reducing property and \(F'^*F=-F^*F'\). Hence \(\mathcal B(0)=H_1\). Thermal weights below use the same original period and physical frequency \(\Delta x^2(\nu_m(x)-\nu_n(x))\).

## 2. The all-admitted-shell leading coefficient and same-parity suppression

Let \(P_{\lambda,R,\nu}\) denote the spectral projection of \(G(0)\) on a second-order root \(\nu\), in a true face-reflection sector \(R\). In the cold shell range of the [polynomial separation proof](2026-12-13-wilson-zero-slope-three-blocks.md#4-continuing-the-second-order-clusters-and-charging-the-true-rest-signal), include all true unequal transitions from a lower to a higher **distinct** second-order group in the signed rest inverse-5/2 sum \(I_{\rm sep}(x)\). One may use an appropriately small \(\lambda+1\le c x^{-1/(A+1)}\), \(A=972\). No alteration to the Gibbs denominator or centering is made; subtracting a scalar does not affect the nonzero Bohr mark. Let \(Z_0=\operatorname{Tr}(e^{-B\Delta K_0})\). Then
\[
 \lim_{x\downarrow0}\frac{I_{\rm sep}(x)}{\Delta^{-1/2}x}
 =\frac{4}{Z_0}
 \sum_{\lambda,R} e^{-B\Delta\lambda}
 \sum_{\nu<\nu'}
 \frac{\big\|P_{\lambda,R,\nu'}H_1P_{\lambda,R,\nu}\big\|_{\rm HS}^2}
 {(\nu'-\nu)^{5/2}} .
 \tag{1}
\]
At each fixed shell, continuity of the exact spectral projections suffices. Even if either root contains several true levels, summing over its complete endpoints gives the Hilbert–Schmidt norm when the frequency denominator tends to the common limiting difference. The factor \(4\) comes from the actual signed source \(-2\Delta x U\). The earlier polynomial bound (2) dominates the scaled terms uniformly on the admitted cold shells by a polynomial in \(\lambda+1\) times the original-period thermal factor. Min–max for the bounded perturbation gives uniform Gibbs comparability and convergence of the partition function. Thus dominated convergence applies to the exact expanding subset. There is no claim that the complement of this subset is negligible at all positive frequencies.

For the selection rule let \(J\) act as \((-1)^\ell\) on the true shared-link label, so \(JL(x)J=L(-x)\). The exact two polar frames respect this covariance. Because \(D_1(x)=(A(x)-\lambda P)/x\) changes sign under this conjugation and reversal, its symmetric zero-slope cluster is preserved, and \(JG(x)J=G(-x)\) on \(P_0\). In particular \(H_1\) is \(J\)-odd. Two pure second-order groups of the same \(J\)-parity have no term in (1). Quantitatively their continued blocks of \(\mathcal B(x)\) vanish at zero. On the admitted reduced analytic disks, \(\|\mathcal B(z)\|\lesssim\gamma_\lambda^{-1}\), with \(\gamma_\lambda\) the first-order separation and \(\eta_\lambda\) the second-order spacing. This uses the two-frame derivative bounds and the bounded \(G(z)\). Between exact Riesz groups on a disk of radius \(c\gamma_\lambda\eta_\lambda\) the projections are uniformly bounded. Cauchy's estimate on a smaller disk gives the continued off-block bound \(C x\gamma_\lambda^{-2}\eta_\lambda^{-1}\); extending the adjoints uses the same analytic left inverses as in the earlier proof. With the actual Bohr denominator this yields \(C\Delta^{-1/2}x^3\gamma_\lambda^{-4}\eta_\lambda^{-9/2}\) per pair. Sum the polynomial shell multiplicities against the original Gibbs law. This proves \(O(\Delta^{-1/2}x^3)\) for the total separated same-parity cold contribution at fixed \(B\Delta\). Groups with ambiguous or mixed \(J\)-parity are not assigned this improvement.

## 3. A genuine positive term, not a generic analytic possibility

At \(\lambda=504\), use the even reflection monomers \(t=(6,8,10),u=(6,9,7),v=(8,8,4)\) in that order. The exact \(W_0\) diagonals are \(-1/7140,-17207/68745600,-1/81600\). In the same rational row-similarity basis as the [prior proof](2026-12-13-wilson-zero-slope-three-blocks.md#3-a-uniform-algebraic-separation-for-different-second-order-roots), the **entire** third compressed matrix is
\[
 H_1\ \sim\
 \begin{pmatrix}
 0&169/2430648000&0\\
 169/1964160000&0&-1/17059840\\
 0&-1/6168960&0
 \end{pmatrix}.
\]
The dimer term is zero for this exact three-by-three instance, verified through both orientations of both actual reflected dimers. For \(t,u\), nine signed original complementary three-hop products contribute and none reach the reflected \(u\) from \(t\). They include both denominator signs and have exact sum \(169/2430648000\). The reversed row is different because the diagonal basis is not orthonormal; the product of opposite off-diagonal entries is the true normalized squared matrix element, \(28561/4774181575680000000\). The physical limiting second-order difference is \(128839/1168675200>0\) in the coefficient of \(\Delta x^2\). Thus (1) is strictly positive at each fixed \(B\Delta>0\), which gives an actual \(\Theta(\Delta^{-1/2}x)\) for the whole admitted distinct-root contribution. This positive lower also applies to the full positive rest inverse moment whenever it exists, but not as an upper bound on any extra weight. The opposite parities are genuine, so the same-parity improvement cannot be applied indiscriminately.

## 4. Repeated-root control and limits

The [verifier](verify-wilson-zero-slope-leading-weight-2026-12-13.mjs) reconstructs all triangle/parity-allowed original triples on every electric shell up to 25,944, and all 111,355 original monomer dimensions in the two physical reflection sectors. It builds the exact rational blocks and their degree-one, two or three characteristic polynomials. There are 613,964 exact scalar comparisons and 20,731 modular polynomial comparisons, with two modular collisions rejected in exact rational arithmetic. Each in-block multiplicity test compares with the derivative. A zero resultant over \(\mathbb Q\) stays zero after reduction because each rational denominator is a unit at 65,521 and the polynomial leading degrees are preserved. Thus the modular filter cannot omit a true tie. No repeated root survives the scoped test. The signed witness is separately checked by nine direct [Wigner sums](https://dlmf.nist.gov/34.2) and exact rational arithmetic; original compact lattice Hamiltonian and representation rules are credited to [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) and the prior recoupling derivation.

The cutoff catalogue is not an all-label root theorem. Contributions within an actual repeated-root group, the ultrasoft hot remainder at fixed coupling, and dense/connected neutral propagation remain unbounded here. The actual two-square result is not a bound on the continuum calibrated moving-cone stress, the original native spatial covariance, or the common mass gap. Maxwell, logarithmically soft and hidden-sector tests remain appropriate; none is overcome by a finite-graph weak magnetic selection rule. After the large exact catalogue yielded no genuine ties, a repeated isolated low-order coefficient is not the next priority. A connected or volume-moving source estimate must address the surviving near-neutral correlations directly.
