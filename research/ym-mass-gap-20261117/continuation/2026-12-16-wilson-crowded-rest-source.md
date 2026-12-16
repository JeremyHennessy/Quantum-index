# Combining crowded first-order slopes can retain the entire signed source

December 16 UTC · Track A C/D1 · base 2598aa4b911f0f45d65800bfd5d419f6f729178d. Actual Wilson upper estimate plus a separate finite comparator, not a mass-gap result.

**Result.** The exact signed rest source in a whole isolated bare Wilson shell satisfies a forward bound \(C g^4 k^2\operatorname{Tr}(\varrho_B P_E(g))/|\Lambda|\), without *any* first-order slope separation, if the original complex bare-cluster remainder is bounded by \(k\) in the precise sense below. The \(g^4\) bound cannot generically be improved even at frequencies of order \(g^4\), let alone by merging all slopes closer than \(O(g)\): a bounded affine comparison has at that frequency a true squared signed amplitude asymptotic to \(8g^4/17\), even with a separate uniformly gapped vacuum. Differentiating along the coalescence path instead of marking the original coupling would incorrectly erase this coefficient.

## 1. Whole bare Wilson shell, with the exact original period

Write \(H=K-gW\) on the complete Gauss space of a fixed compact periodic SU(2) lattice and \(S=2K-H=H-2gH'\). The [horizontal chart for the complete bare cluster](2026-12-16-wilson-intraslope-rest-source.md) gives the exact compressed \(H_E=E I+gF(g)\) and \(V_E^*V_E'=0\); in particular \(F(0)=-PWP\). Assume the declared holomorphic isolation radius \(g_0\) and \(\|F(z)-F(0)\|\le k |z|\) in that disk. These exist at any fixed box/bare eigenvalue by bounded Wilson multiplication. In the exact same horizontal chart
\[
 S_E=E I-gF(g)-2g^2 F'(g).
\]
Both the identity and \(F(g)\) have zero matrix element between every true pair of distinct energies in that cluster, including repeated eigenvalues elsewhere. By Cauchy's bound on the holomorphic quotient \((F(g)-F(0))/g\), \(\|F'(g)\|\le Ck\) for \(|g|\le g_0/2\). For any strictly positive frequency window below the true bare-cluster separation, a pair touching the cluster lies wholly in it. Summing squared matrix elements over the upper endpoint and then the unaltered Gibbs lower endpoint pays \(Cg^4 k^2\operatorname{Tr}(\varrho_B P_E(g))/|\Lambda|\) in forward weight and the same times \(\min(1,B\eta)\) in commutator weight for \(0<\omega\le\eta\). There is no inverse minimum slope separation, no extra common-energy cutoff within the selected shell, and no substitution of an auxiliary slope for a frequency. This uses ordinary analytic spectral transport and the exact derivative mark, not novelty for the block method; compare [Bravyi–DiVincenzo–Loss, §§2–3](https://arxiv.org/pdf/1105.0675). It does not bound all bare shells, make \(g_0,k\) uniform in volume, or acquire a forward power of \(\eta\) as \(\eta\downarrow0\).

## 2. Merging a crowd does not recover the isolated-slope gain

Use the four-state comparison with fixed bare \(K=0_2\oplus D\) and affine coupling
\[
 H(g,d)=
 \begin{pmatrix}gdZ&gC\\gC^*&D\end{pmatrix},
 \quad D=\operatorname{diag}(1,2),\quad Z=\operatorname{diag}(0,1),\quad
 C=\begin{pmatrix}1/\sqrt2&1\\1&-\sqrt2\end{pmatrix}.
\]
For each \(d>0\) the first slopes in the entire bare zero block are \(0,d\). The uniform perturbation family is bounded for \(0\le d\le1\), and the zero block is separated from the two upper states at small \(g\). Compare the actual Hamiltonians on the sequence \(d=g\) while retaining the **partial** \(g\)-mark at fixed \(d\).

The two low eigenvalues are roots of the Schur pencil
\[
 gdZ-\lambda I-g^2 C(D-\lambda I)^{-1}C^*.
\]
Here \(L=CD^{-1}C^*=I+Z\), so the order-\(g^2\) effective energy on this sequence is \(-g^2 I\), not a simple eigenvalue. Put
\[
 B_2=CD^{-2}C^*=\begin{pmatrix}3/4&\sqrt2/4\\\sqrt2/4&3/2\end{pmatrix}.
\]
At \(\lambda=-g^2+g^4 x\) the pencil divided by \(g^4\) is \(B_2-xI+O(g^2)\) uniformly on bounded \(x\), analytic in \(g^2\). Both roots of the limiting determinant are simple. The implicit function theorem and the reconstruction of the two-dimensional Schur eigenvectors therefore give
\[
 \omega=\lambda_+-\lambda_-=(\sqrt{17}/4)g^4+O(g^6),
\]
and normalized low components converging at rate \(O(g^2)\) to the two real unit eigenvectors \(u_-,u_+\) of \(B_2\), up to phases. Both are real full eigenstates by the exact high-component reconstruction.

The high component of a normalized eigenstate is \(-g(D-\lambda)^{-1}C^*u\) when \(u\) denotes its (near-unit) low component. Because \(S=2K-H\) and the Hamiltonian is diagonal between these true states,
\[
 |\langle\psi_+,S\psi_-\rangle|
 =2g^2 |\langle u_+,L u_-\rangle|+O(g^4)
 =2\sqrt{2/17}\,g^2+O(g^4).
\]
The last equality uses that \(L=I+Z\) and the off-diagonal of \(Z\) in the real eigenbasis of \(B_2\) has magnitude \(|(B_2)_{12}|/(\lambda_{\max}(B_2)-\lambda_{\min}(B_2))\). This is a real **positive frequency**, not a degenerate diagonal line. Add, if desired, an untouched orthogonal vacuum state of bare energy \(-1\). There is then a uniform positive *vacuum* gap of at least \(1/2\) for small \(g\), and the low pair contributes a forward mass of order \(g^4\) at every fixed finite \(B>0\); its normalized Gibbs lower weight tends to \(1/(e^B+2+e^{-B}+e^{-2B})\). The commutator mass is order \(g^8\) there. These are thermal lines, not low vacuum states. The exact comparator is affine for each external \(d\); it is a uniform-family counterexample, not a fixed-Wilson-volume lower bound and not a fixed-\(g\) limit argument.

## 3. A source calibration trap

If one differentiates \(g\mapsto H(g,g)\) rather than the original interaction at fixed \(d\), the putative mark equals \(S-2g^2(Z\oplus0)\). Its leading \(g^2\) off-diagonal cancels because \(L=I+Z\) and the limiting eigenvectors are orthogonal. This artificial cancellation changes the physical question rather than solving the source problem. In the Wilson setting a procedure comparing retimed couplings or grouping slopes must transport precisely the original signed source, not substitute the derivative of an adjusted composite path.

The analytic comparator is consistent with the [earlier fixed-\(d\) inverse-spacing witness](2026-12-16-wilson-intraslope-rest-source.md): once \(d\) is comparable to \(g\), \(g^3/d\) is already \(g^2\); here the **true** splitting has been pushed to fourth order while that size persists. [Separate four-state diagonalization](verify-wilson-crowded-rest-source-2026-12-16.mjs) checks 85 residual, scale and partial-versus-path source tests. The limiting coefficients and exact distinction come from the analytic derivation.

**Decision.** A grouping argument may avoid the inverse-spacing cost but cannot generically keep the gain. The next credible route is a Wilson-specific physical estimate on the original compressed near-resonant source (or a calibrated source-weighted local cooling comparison), not a third iteration of isolated analytic labels. The model makes no statement about whether the actual Wilson spectrum contains such coincidences, massless Maxwell exclusions, dense state coverage, or the needed physical inverse-5/2 moment. Frozen manuscript and Track B readiness remain unchanged.
