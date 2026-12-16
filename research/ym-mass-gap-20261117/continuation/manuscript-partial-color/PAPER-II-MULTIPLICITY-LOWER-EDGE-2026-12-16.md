# Paper II: linearly many small positive eigenvalues of the actual eleven-cut frame

December 16 UTC · Track B internal mathematical audit and scoped extension · base ebf6414adf3defb4843f2aa9cb6e54170fea89ca. Frozen manuscript unchanged; no external priority or physical-energy claim.

**Theorem.** On the actual literal-quarter six-carrier singlet, \(q=\lfloor n/8\rfloor\), with degrees \((X,Y,a,b,c,d)=(n,n,n+2\delta,n,n,n+2\varepsilon)\) and \(0\le\delta,\varepsilon\le q\), the full eleven-cut projection sum has at least \(c n\) **strictly positive** eigenvalues, counted with multiplicity, in each \((X\leftrightarrow Y=\pm1,b\leftrightarrow c=-1)\) isotype below
\[
 C f_{q+1},\qquad f_j=\frac{(n!)^2}{(n-j)!(n+j)!}.
\]
The constants and large-\(n\) threshold are uniform over both raises. This both upgrades the prior one-eigenvalue result to a multiplicity bound and removes its \(n^{3/2}\) loss in the upper endpoint. It does not give a matching lower endpoint or asymptotic density. The positive spectral multiplicity bound also survives arbitrary positive scalar weights after scaling the frame by its largest weight, now without an isotype claim.

## 1. Two independent shape variables with compact uniform controls

Retain \(X\) up and identical \(b,c\) down. Take independent \(t,s\in[1/3-1/64,1/3+1/64]\). Give \(Y,a,d\) weighted axial contributions \(nt,ns,n(1-t-s)\). Given the respective degrees \(N_i\), their dimensionless transverse lengths are \(\ell_i=\sqrt{(N_i/n)^2-\alpha_i^2}\), with \(\alpha=(t,s,1-t-s)\). Each is at least \(\sqrt{1-(1/3+1/32)^2}>0.93\) and at most \(5/4\). They close a uniformly nondegenerate planar triangle by fixing \(Y\)'s transverse direction and using the positive-sine branch for \(a\); the last vector closes it. In particular \(\sum_i N_i v_i=0\) and \(|v_X\cdot v_Y|\le1/3+1/64\). The same uniformly nondegenerate Haar saddle as in the [unequal full-frame proof](PAPER-II-UNEQUAL-FULL-FRAME-2026-12-16.md) gives \(b_{t,s}=\|\Pi u_{t,s}\|\ge c n^{-3/4}\): the total degree is even, the two group poles have the same sign, the linear phase cancels by closure, and the \(X,Y\) rays give a compact uniform lower quadratic form. Here \(u\) is the normalized spinor tensor upstairs, and \(\psi_{t,s}=\Pi u_{t,s}/b_{t,s}\).

The old exact repair-coordinate description still applies. At \(e=Xb\), \((\ker D)_e\subset K_e=\sum_{f\in\{Ya,Yc,Yd,ac\}}U_e\cap U_f\), using the actual literal-quarter degree-one exactness, not formal compatibility alone. For these four masks the mean axial spin has magnitude at least \(5n/16\): \(Ya\) uses \((t+s)n/2\), \(Yd\) uses \((1-s)n/2\), and \(Yc,ac\) use \((t-1)n/2,(s-1)n/2\). The margin over \(q\) is at least \(3n/16\); total Bernoulli count is at most \(5n/2\). Hoeffding before Gauss averaging, the commuting union of masks, and \(P_{K_e}\Pi=P_{K_e}\) therefore give
\[
 \|P_{K_e}\psi_{t,s}\|\le C n^{3/4}e^{-9n/640}.
\]
This is a bound on the whole repair coordinate space, not a bound on an angle between partner ranges.

## 2. Integrate the off-diagonal coherent kernel, including the rejected part

Let \(\theta=(t,s)\) and \(\theta'=(t',s')\), and let \(R\) denote the rotation of \(g\in\mathrm{SU}(2)\). The absolute local coherent overlap of degree \(N_i\) is at most \(\exp(-N_i|v_i(\theta)-Rv_i(\theta')|^2/8)\), from the normalized spinor overlap identity. There are two useful independent properties of this sum of mismatches:

1. A **shape cost**: comparing scalar products of \(X\) with \(Y,a\), which no rotation changes, bounds \(|\theta-\theta'|^2\) by a constant times the sum of squared mismatches of these three rays. For the \(a\) scalar product, divide \(s-s'\) by \(N_a/n\le5/4\) before making the comparison. The same cost is available with either fixed downward ray \(b\) or \(c\) as reference rather than \(X\). This uses only one reference ray plus \(Y,a\).
2. A **rotation-volume cost**: for the reference ray and \(Y\), the sublevel set of their summed squared mismatch below \(v^2\) has Haar measure \(\le C v^3\) for \(0<v\le1\). If the sublevel set is nonempty, compare any rotation in it to one chosen member. Their relative rotation moves two uniformly nonparallel input rays by at most \(2v\) each. The displacement of their cross product is also \(O(v)\); the three form a uniformly invertible frame and hence the rotations lie in one metric ball of radius \(C v\) in \(\mathrm{SO}(3)\). Haar pushforward from \(\mathrm{SU}(2)\) is the same rotation measure. Integrating the Gaussian mismatch against this sublevel estimate gives \(C n^{-3/2}\), even if the minimum mismatch is strictly positive.

Reserve half the exponent for each cost. Divide the integrated overlap by \(b_\theta b_{\theta'}\ge c n^{-3/2}\). The resulting normalized Gram matrix satisfies
\[
 |\langle\psi_\theta,\psi_{\theta'}\rangle|\le C e^{-c n|\theta-\theta'|^2}.
\]

Now take \(Q=1-P_{Xb}\) **upstairs**, acting only on the \(X,b\) tensor. It commutes with Haar averaging. In \(\langle Q u_\theta,\Pi Q u_{\theta'}\rangle\) its two-carrier factor has absolute value at most \(f_{q+1}\), by Cauchy–Schwarz and the exact antipodal rejection probability. All four other rays are still ordinary coherent tensor factors. The unchanged \(c\) ray plus \(Y,a\) pay the complete shape cost and \(c,Y\) pay the complete rotation-volume cost. Therefore
\[
 |\langle Q\psi_\theta,Q\psi_{\theta'}\rangle|
 \le C f_{q+1} e^{-c n|\theta-\theta'|^2}.
\]
The proof for \(1-P_{Xc}\) uses the unchanged \(b\) reference. Taking \(f_{q+1}\) outside the integral and then using the remaining rays' rotation volume, rather than throwing away all rotation information, is what removes the old polynomial loss. In particular the rejected-vector Gram matrix, not just its diagonal, is controlled.

## 3. Min–max after the genuine null space is removed

Use a square grid of spacing \(A/\sqrt n\) in the allowed rectangle, with \(A\) a sufficiently large fixed constant. There are \(M\ge c_A n\) parameter points for large \(n\). The off-diagonal row sum bound \(C\sum_{m\in\mathbb Z^2\setminus0}e^{-cA^2|m|^2}\) is below \(1/4\). Thus for \(\Psi=\sum_i d_i\psi_{\theta_i}\) the Gram lower bound is \(\|\Psi\|^2\ge(3/4)\sum|d_i|^2\). The corresponding rejected Gram estimates give \(\|Q\Psi\|\le C\sqrt{f_{q+1}}\|d\|_{\ell^2}\) for both pair projectors, with no factor \(M\). The old repair estimate costs only \(C\sqrt M n^{3/4}e^{-9n/640}\|d\|\), which tends to zero uniformly.

Let \(w(\Psi)\) have coordinates \((P_{Xb}\Psi,-P_{Xc}\Psi)\) and be zero otherwise. It is odd under \(b\leftrightarrow c\). In the two characters form \(w_\pm=w\pm\sigma w\) with \(\sigma=(X\,Y)\) acting by carrier and coordinate relabeling. The \(\sigma w\) contribution to coordinate \(Xb\) is zero. Thus after removing the orthogonal projection onto \(\ker D\), the norm of \(w_\pm\) is at least
\[
 \|(1-P_{K_e})P_{Xb}\Psi\|\ge \|\Psi\|-\|Q\Psi\|-\|P_{K_e}\Psi\|\ge c\|d\|_{\ell^2}.
\]
On the other hand \(\|Dw_\pm\|\le4C\sqrt{f_{q+1}}\|d\|\). The kernel-complement map from the coefficient space is injective and its image has dimension \(M\). Apply min–max there, separately in each isotype, then use the exact positive singular value transfer \(D^*D\leftrightarrow DD^*\). This also checks that the extra test vectors do not merely inflate an exact null space. With arbitrary positive weights \(w_e\), the common kernel is the same, and \((\sum w_eP_e)/\max w_e\preceq\sum P_e\). Min–max on the full common kernel complement retains the combined lower bound on small positive spectral multiplicity, but no longer on each character separately.

## 4. Prior comparison, reproducibility and scope

[Livine–Speziale, Eqs. (11), (15) and §§3.1–3.2](https://arxiv.org/pdf/0705.0674) provide the coherent overlaps, group averaging, and shape-saddle setup. This result uses those standard ingredients, but the two-parameter packing, Gaussian rejected Gram with its untouched-ray integration, and all-cut repair elimination yield a different conclusion (a count of strictly positive eigenvalues at a shrinking endpoint). [Casazza–Kutyniok, §3](https://arxiv.org/pdf/math/0311384) give the projection synthesis and weighted frame framework; its general lower-frame machinery contains neither this count nor a guarantee that the bound remains positive after actual null relations are removed. The exact matching relations come from the existing literal-quarter manuscript, not from a new assertion of general subspace distributivity.

The [29,729-check fixture](verify-paper-ii-multiplicity-lower-edge-2026-12-16.mjs) checks actual graph partners, uniform axial margins and triangle closure, rotation/shape inequalities, and the Gaussian grid summation. The analytic sublevel and rejected Gram arguments establish the count, not dense diagonalization. Classification: nontrivial scoped extension, literature priority still unresolved; readiness B. No extrapolation to enlarged cutoffs, dense physical propagation or the Yang–Mills mass gap. Next Track B: independently challenge the exactness dependency and standard coherent kernel precedents before consolidation; keep Track A primary.
