# Paper I: sequential compatible layers extend the native soft-color edit to overlapping stars

December 21 UTC · Track B1 · additive original-isotropic-period result. Within each layer one uses already-qualified separated stars. Adjacent stars and incompatible low-color tests in **different** layers can now occur in a single positive kinetic-midpoint edit. They are combined sequentially, not asserted to have a commuting global joint event or exact simultaneous survivor projection. This is a useful composition of the actual Wilson estimates with known projection geometry, not an originality certificate.

## 1. A positive defect for incompatible layers

On the original physical Wilson space take the positive native step \(T=R^*R/\Lambda\), polar midpoint \(A=RR^*/\Lambda\), and \(Z_N=\operatorname{Tr}T^N\). Let layers \(j=1,\dots,l\) each be a sufficient-distance packing for the [native low proper-cut density estimates](PAPER-I-SOFT-DENSITY-PRIORITY-2026-12-21.md). The choices can include several incompatible local tests averaged at each vertex as in that note. Let \(D_j\) be each layer's exact rejected projection (weighted soft-score threshold), \(P_j=I-D_j\), \(F=P_l\cdots P_1\), and \(E=I-F^*F\). Neither operators from different layers nor neighboring link stars are assumed to commute. All \(P_j\) still preserve Gauss invariance. Use the native positive edited step
\[
 \widetilde T=\Lambda^{-1} R^*F^*F R,\qquad
 0\le \widetilde T\le T,\quad T-\widetilde T=\Lambda^{-1}R^* E R .
\]
This is a palindromic product at one original midpoint, not new thermal steps.

The abstract estimates follow from [Gao, Theorem 1](https://arxiv.org/abs/1410.5688), with the usual geometry also in [O'Donnell–Venkateswaran, Theorems 1.1–1.3](https://arxiv.org/pdf/2103.07827):
\[
 0\le E\le4\sum_j D_j,\qquad (I-F)^*(I-F)\le \sum_j D_j.
\]
For an explicit check write \(u_j=P_j u_{j-1}\), \(v_j=u_{j-1}-u_j\), \(L=\sum\|v_j\|^2=\|u\|^2-\|Fu\|^2\), \(D=\sum\|D_j u\|^2\) and \(w=\sum v_j=u-Fu\). Since \(v_j=D_jv_j\), \((L+\|w\|^2)/2=\operatorname{Re}\langle u,w\rangle\le\sqrt{DL}\). This proves the first estimate and \(\|w\|^2\le2\sqrt{DL}-L\le D\) (also when \(L=0\)). The proof does not move a projector through a Wilson step or use any positivity of the edited coordinate kernel.

## 2. Same-period and full low-band consequences

For each eligible layer let \(r_j\) be its optimized positive subset-moment bound. At equal weights with \(\rho_j>p_j=\exp(-2c_j)\) it is \(\exp[-m_j\operatorname{KL}(\rho_j\|p_j)]\), where \(m_j\) counts that packed layer. Write \(r=\sum_j r_j\) and \(\Pi_u={\bf1}_{[e^{-u},1]}(A)\). By positive congruence, Schatten order, and the norm triangle on the original midpoint,
\[
 \begin{split}
 \|\Pi_u E\Pi_u\|&\le4(1+e^{u/2})^2 r,\\
 \|A^\ell E A^\ell\|_{S_{N/(2\ell)}}&\le16r Z_N^{2\ell/N},\quad 1\le\ell\le N/2,\\
 \|T-\widetilde T\|_{S_N}&\le16r Z_N^{1/N}.
 \end{split}
\]
These replace no partition normalization. There is also a square-root state norm estimate \(\|(I-F)\Pi_u\|\le(1+e^{u/2})\sqrt r\). All numbers use the original stated layer inequalities; cap each normalized positive defect by its trivial unedited bound when the displayed estimate exceeds it.

Let \(\epsilon=4(1+e^{u/2})^2r<1\). On the native spectral range \({\bf1}_{[e^{-u},1]}(T)\), \(R/\sqrt\Lambda=A^{1/2}\) times the polar isometry maps onto the same midpoint range. Hence there the form of \(\widetilde T\) is at least \((1-\epsilon)\) times that of \(T\). Min–max compares **all ordered levels** whose original eigenvalues are in that band:
\[
 (1-\epsilon)\lambda_n(T)\le\lambda_n(\widetilde T)\le\lambda_n(T).
\]
There is no isolated-level or internal splitting hypothesis. Original-period bounded signed words use the one-step difference in a telescoping expansion and Schatten Hölder, exactly on their previously paid placements and source norms. For example a word with \(N\) step slots, arbitrary bounded factors between the slots, and eligible unmarked edited slots \(b\), has absolute difference after division by **original** \(Z_N\) at most \(16\sum_b r^{(b)}\) times the product of the bounded factor norms. All unedited and positive edited step factors have \(S_N\) norm at most \(Z_N^{1/N}\). This example does not authorize treating the actual unbounded renormalized physical stress source as a bounded factor with uniform norm. Original source-specific subslot estimates still have to apply as already proved; no new allocation is asserted for them.

For a periodic cubic slice, if the original packing theorem needs separation at most a fixed integer \(b\), take a coordinate period \(s>b\) in the applicable distance and dimensions all divisible by \(s\). Residue coloring supplies \(s^3\) layers, each the same size \(V/s^3\), and covers every vertex, including adjacent vertices in different colors. Fixed layer parameters with \(\rho>p\) give \(r\le s^3 e^{-(V/s^3)\operatorname{KL}(\rho\|p)}\). On arbitrary allowed geometries one may use any packing decomposition and must keep its actual \(r\); a small layer can dominate. Using a fixed number of repeated sweeps at the same midpoint simply repeats the input sum. None of this invokes a detectability-lemma constraint gap or a physical mass threshold.

## 3. Why this is not exact joint hard deletion

On a two-dimensional space, take \(P_1\) onto \((1,0)\) and \(P_2\) onto the line \((n,1)\). The exact common intersection is zero, yet loss on the initial \((1,0)\) after one sweep is only \(1/(n^2+1)\). After \(k\) sweeps it is \(1-(n^2/(n^2+1))^{2k-1}\le(2k-1)/(n^2+1)\). This even allows between-layer overlap tending to certainty without recovering any nonzero exact hard survivor. Thus the composition is an approximate, positive sequential edit. Achieving the actual intersection would require separate quantitative subspace angles, not just original Wilson one-layer bounds.

## 4. Priority in relation to actual truncation work

[Gao](https://arxiv.org/abs/1410.5688) and [O'Donnell–Venkateswaran](https://arxiv.org/pdf/2103.07827) cover the abstract loss/geometry and are credited; [Anshu–Arad–Vidick, Theorem 1 and §III](https://arxiv.org/pdf/1602.01210) use sequential local products to compare to a different constraint gap. [Draper–Gupta, §§3.2–3.3, Eqs. (47c)–(54)](https://arxiv.org/html/2610.23681v1#S3) establish original site-seam occupation measurement geometry under their indicated transfer choices; the site weights do not yield the needed packed kinetic-midpoint subset bounds. [Tong et al., Theorems 6 and 12](https://arxiv.org/pdf/2110.06942) pay high-local-number real-time or isolated-energy-state truncation and do not supply the overlapping non-Abelian low-color **same-period** defect. Conversely this composition does not reproduce their state-norm real-time estimates. The direct use of the union bound and min–max is standard; the manuscript extension is a scoped application to an original isotropic kinetic-midpoint defect with its already qualified source costs. This leaves independent verification of the underlying interacting novelty unresolved, manuscript readiness B, and does not promote any gap statement.

[Exact replay](verify-paper-i-adjacent-layer-sequential-wilson-2026-12-21.mjs) checks 8,211 rational positivity and repeated-sweep inequalities with noncommuting projections; the abstract proof and the expressly inherited native Wilson estimates establish the operator claim, not that small fixture.
