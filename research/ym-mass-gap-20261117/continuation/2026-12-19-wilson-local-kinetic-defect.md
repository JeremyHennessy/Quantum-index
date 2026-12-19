# Local Wilson kinetic-defect replacement with no absolute-volume vacuum penalty
December 19 UTC · Track A C/D1 · original compact SU(2) Wilson transfer and the full regulated vacuum-relative band

The [all-spin kinetic-defect comparison](2026-12-19-wilson-kinetic-defect-vacuum-source.md) retained every label but its full-volume vacuum estimate had an absolute \(\lambda_0^{-1}\) debit. For a prescribed set of temporal links this debit cancels **exactly** against the norm of the genuine exterior transfer. The resulting placed-source error is \(O(h^2)\) on the entire bounded physical-energy band on the ordered Hamiltonian path, uniformly in the exterior volume at any fixed patch size. This is a comparison for the **actual** marked compact operator, not a clustering result or a bound for the remaining extensive scalar.

## 1. Exact patch versus exterior comparison

Take a nonempty finite set \(S\) of spatial links representing the affected temporal convolutions. Split the original spatial plaquette deficit \(W=W_{\not S}+W_S\), putting in \(W_S\) **each plaquette meeting a selected link exactly once**, regardless of how many links are selected. Define \(u=k\|W_S\|_\infty\), \(M_S=e^{-kW_S/2}\), and
\[
 H_{\not S}=e^{-k W_{\not S}/2}K_{\not S}e^{-k W_{\not S}/2},\qquad
 \mu=\|H_{\not S}\|,\qquad
 A=K_S\otimes(H_{\not S}/\mu).
\]
Then the original transfer on the full configuration Hilbert space is exactly \(T=\mu M_S A M_S\), with \(0<A\le I\); there is no factorization of the retained physical state. Indeed the spatial factor \(W_{\not S}\) is independent of the selected links and the temporal convolutions form their exact product. The spectral comparison is done on the full lattice Hilbert space, and then restricted to the physical Gauss subspace. All marked operators commute with gauge transformations. The full compact positive kernel has a simple top eigenvector, which is gauge invariant by uniqueness, so its top eigenvalue \(\lambda_0\) is the same physical vacuum eigenvalue. One need not assume a product-vector Rayleigh comparison stays in a tensorized Gauss space.

Since \(M_S\) is invertible at any finite \(u\) and \(e^{-u}I\le M_S^2\le I\), a Rayleigh test with \(M_S^{-1}\) times the unit top vector of \(A\) gives
\[
 e^{-u}\le a:=\lambda_0/\mu\le1 .
\]
If the tensor exterior space is trivial, take \(H_{\not S}=I\); the argument still applies. For a spatial cubic lattice with ordinary plaquette incidences \(u\le8k|S|\), but no bound is assumed on the remaining \(\|W_{\not S}\|\).

Let \(\Pi_L\) project on the whole physical vacuum-relative band \(x=-\log(T/\lambda_0)\in[0,L]\), and \(D_S=I-K_S\) acting trivially on the exterior. Since \(A\) commutes with \(K_S\) and \(A\le K_S\), the norm of \(D_S v\) is at most that of \((I-A)v\) for every \(v\). For every \(\psi\in\operatorname{Ran}\Pi_L\),
\[
 (I-A)M_S\psi=M_S^{-1}(M_S^2-T/\mu)\psi .
\]
Both \(M_S^2\) and \(a\) are in \([e^{-u},1]\), whereas \(T/\mu=a(T/\lambda_0)\). Thus set
\[
 b_L=e^{u/2}\big[(1-e^{-u})+(1-e^{-L})\big],\qquad
 \|D_S M_S\Pi_L\|\le b_L .
\]
This is an **operator-norm** estimate for the full subspace, including arbitrary linear combinations, not a claim about a sampled or isolated eigenstate. No absolute vacuum offset remains. For \(L=0\) the inequality applies directly to the exact vacuum; a high exterior spin spectrum has not been excluded.

## 2. True localized time-coupling source on the original band

Vary the log temporal coupling simultaneously on the links in \(S\) only, holding all exterior links and spatial weights fixed. The inserted temporal derivative is
\[
 R_S=M_S(\dot K_S\otimes H_{\not S})M_S .
\]
Let \(T_S^{\rm id}:=M_S(I\otimes H_{\not S})M_S\), which replaces only the selected temporal convolutions by the identity. It is a comparison operator, neither a new probability assumption nor a new admissible Wilson transfer for the experiment. The controlled difference is
\[
 R_S=(T_S^{\rm id}-T)+{\cal E}_S,\qquad
 {\cal E}_S=M_S\big[(\dot K_S-D_S)\otimes H_{\not S}\big]M_S .
\]
Apply the actual all-product one-link result on \(S\), with \(B_S=3D_S^2+(46/z)D_S\): \(\dot K_S-D_S=B_S^{1/2}C_S B_S^{1/2}\), \(\|C_S\|\le1\). There is no expansion in the field on \(S\). Since \(\|M_S\|\le1\), the estimate above and Cauchy–Schwarz give
\[
 \|\Pi_L M_S B_S M_S\Pi_L\|\le c_L:=3b_L^2+(46/z)b_L .
\]
Use the same bound separately on any two bands \(L_1,L_2\) and \(\|H_{\not S}\|=\mu\). The cross-block estimate is
\[
 \boxed{\quad
 \|\Pi_{L_1}{\cal E}_S\Pi_{L_2}\|/\lambda_0
       \le e^u \sqrt{c_{L_1}c_{L_2}} .
 \quad}
\]
Multiplication by or compression onto a low band does not commute with the local magnetic factor; the displayed argument used \(M_S\) exactly. In particular for the original centered two-step temporal mark with two-step weights divided out, the matrix of errors is \(\{T^{-1},{\cal E}_S\}/2\) on any finite-energy block. Its norm between the two bands is at most
\[
 \frac{e^{L_1}+e^{L_2}}2\, e^u\sqrt{c_{L_1}c_{L_2}} .
\]
This follows by bounding only the inverse on the two indicated projected ranges, where \(\lambda_0 T^{-1}\le e^{L_i}\). It preserves the original end placements. Raw temporal deficits have the opposite sign to the normalized \(R_S\), plus an exactly stationary scalar; either relative sign with the spatial mark inherits the same error bound. The comparison says nothing about the original-period transitions with unbounded common energies, where the factors \(e^{L_i}\) are not small.

On the ordered Hamiltonian path \(z=1/h,\ k=h\kappa,\ L_i=h B_i\) at fixed \(\kappa,B_i,|S|\), the original placed error is \(O(h^2)\) and the error after division by \(h\) is \(O(h)\), **with no total-volume constant**. This improves the previous full-volume fixed-regulator \(O(\sqrt h)\) rescaled error for the specified localized mark, and the leading operator differs: \(T_S^{\rm id}-T\) retains the complete exterior, and is not multiplication by the full-volume spatial exponential. On an isotropic path the local \(u\) can instead grow; this theorem does not give an isotropic physical scaling bound.

## 3. Why the inclusive rest source is not yet paid

Removing the absolute-volume factor from a prescribed patch is not removing the factor from the sum of all patches divided by \(\sqrt V\). Triangle estimates alone still lose \(\sqrt V\) for macroscopic counts. This is a real distinction: on a chain of \(V\) spin sites, let \(|+\rangle=(|0^V\rangle+|1^V\rangle)/\sqrt2\), \(|-\rangle=(|0^V\rangle-|1^V\rangle)/\sqrt2\), and choose the positive transfer \(\exp(-H)\), where \(H=J\sum_i(1-Z_iZ_{i+1})+\epsilon(1-\prod_i X_i)\), with \(J>\epsilon>0\). The nonlocal flip term is explicit in this comparator. The pair has energy separation \(2\epsilon\) and is the two-state low band; each strictly local \(Z_i\) has \(\langle -|Z_i|+\rangle=1\), so their normalized sum has amplitude \(\sqrt V\) on the same transition. This is not a Wilson counterexample; it falsifies independent-to-coherent summation based only on per-patch operator bounds. The free Maxwell scalar likewise still has its borderline spectral weight, and a truly gapped extensive system need not have small absolute vacuum partition data. The decisive missing work is actual connected control for the patch-object \(T_S^{\rm id}-T\) together with the exact spatial scalar and physically scaled sum, plus any residual cross terms, not optimizing an exterior norm already canceled here. Nothing here closes the missing inverse-\(5/2\) moment or a mass gap.

[Finite fixture](verify-wilson-local-kinetic-defect-2026-12-19.mjs) checks noncommuting patch and magnetic factors, computes and verifies the physical-band comparison on an independent four-state positive matrix comparator, and varies the absolute exterior prefactor while preserving the predicted relative bound. The compact Wilson estimate is analytic and does not infer results from that comparator.
