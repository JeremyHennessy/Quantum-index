# An inverse-coupling spatial budget for the actual retained Wilson magnetic mean

December 14, 2026 UTC · Track A C/D1 · base 46a28bc50ff9c7e2a8ead35bb3fd63e25e8418f6. Filled periodic cubic SU(2), \(4\mid L,\ L\ge8\). Original period, time refinement and then hot electric limit at each fixed spatial lattice. All expectations are in the original hot theory at the stated coupling, without replacing the true radial marginal. Spatial limits below first keep physical circumference fixed.

**Result.** At sufficiently weak magnetic strength \(z\), the full rest susceptibility of the **retained radial magnetic mean**, divided by \(z\), has a uniform integral down to \(z=0\). The conditional angular contact term would make the same inverse-coupling integral of the **total** magnetic susceptibility diverge. Exact subtraction of that contact term and of its cubical share deficit gives the new weighted bound on smooth spatial probes. With a reflection-symmetric packet this also bounds the inverse-coupling integral of its separated absolute covariance by a constant divided by the spatial clearance. This is genuine ambient magnetic control, averaged in coupling; it is not the missing inverse **spectral** moment or a bound at every fixed \(z\).

## 1. The even radial pressure is conjugate to the retained score

Use the [actual ordered hot law](2026-12-14-wilson-periodic-center-neutral.md) with auxiliary radii \(r\) and compact links, \(F_p=\tfrac12\operatorname{tr}U_p,\ W_p=1-F_p,\ W=\sum_pW_p\) on \(N=L^3\) sites. Given \(r\) at zero tilt the link law is the true axially tilted product. The actual radial probability at \(z\) is obtained by weighting the zero-tilt radial probability by \(Z_r(z)=E_{0,r}\exp(z\sum_pF_p)\), up to a common scalar. The all-face center flip preserves the zero-tilt reference, so the analytic logarithm of \(Z_r(z)\) is even on the fixed small complex disk supplied by the [conditional linked estimate](2026-12-14-wilson-hot-radial-regression.md). The whole-face activities have modulus bounded by \((e^{|\zeta|}-1)^{|\gamma|}\) and the positive cluster-size budget in [Ueltschi's rooted estimate](https://arxiv.org/pdf/math-ph/0304003#page=2) gives a uniform \(CN\) bound on a smaller disk. Hence \(V_r(w)=\log Z_r(\sqrt w)\) is single-valued and analytic in \(w=z^2\) near zero, with \(|V_r'(w)|+|V_r''(w)|\le CN\) on a fixed real interval by Cauchy. No fine-tuning of \(r\) or of the period is used.

Write \(p_L(w)=N^{-1}\log E_{r,0}e^{V_r(w)}\). Differentiation of the actual normalized law gives
\[
 p_L''(w)=\frac{E_z V_r''(w)+\operatorname{Var}_z V_r'(w)}{N},\qquad
 E_z[W\mid r]=3N-2z V_r'(z^2).
\]
Uniform bounds justify both differentiations at each \(L\), and the resulting constants are volume-free. Thus, for
\(D_L(z)=N^{-1}\operatorname{Var}_z(E_z[W\mid r])\),
\[
 \int_0^{z_0} D_L(z)\frac{dz}{z}
   =2\int_0^{z_0^2}\frac{\operatorname{Var}_{\sqrt w} V_r'(w)}{N}\,dw
   \le C.                                                        \tag{1}
\]
Use the bounds on \(p_L'\) and on \(E V_r''/N\), not pointwise convexity of the conditional action. Unlike the previous \(\int\chi_L\,dz\) estimate, (1) actually uses the even tilt and takes the original conditional angular contribution out of the susceptibility.

## 2. Subtract the contact without changing the stress source's face weights

Given the complete radii let \(\Gamma_r(z)\) be the conditional covariance matrix of the \(W_p\). At zero tilt it is diagonal with entries \(s_p(r)=(1+R_p(r))/4\), by the exact center and axial calculation in the [same hot law](2026-12-14-wilson-hot-radial-profile-floor.md). Its entries are even in \(z\). The linked expansion with two rooted source derivatives gives
\[
 |\Gamma_{r,pq}(z)-\delta_{pq}s_p(r)|\le C z^2 e^{-c d(p,q)},          \tag{2}
\]
with torus face graph distance (shifting equivalent stencils changes constants). Indeed in a complex common-coupling disk, only clusters connecting the two marked faces contribute to the off-diagonal, and on the diagonal one root gives a uniform bound. Cauchy on the even series and the exact value at zero give (2) on the smaller real interval. The estimate is uniform in \(r\). In the actual \(z\)-dependent radial probability, symmetry makes \(E_z s_p(r)=s_L(z)\) common for the three orientations. Row and column summation of (2) gives the operator error \(E_z\Gamma_r(z)=s_L(z)I+O_{\mathrm{op}}(z^2)\).

Use cubes with their literal face shares, \(W(f)=\sum_c f_c\sum_{p\subset\partial c}W_p/2\). Its face coefficients are \(b_p=(f_c+f_{c'})/2\) for the two neighboring cubes, and exactly
\[
 \sum_p b_p^2=3\|f\|_2^2-\tfrac14\|\nabla f\|_2^2 .
\]
There is no loss of a constant pressure term in this identity. The pure magnetic version of the [cubical pressure inequality](2026-12-14-wilson-localized-ambient-signed-pressure.md) is \(\operatorname{Var}_z W(f)\le\chi_L(z)\|f\|_2^2\), where \(\chi_L=N^{-1}\operatorname{Var}W\). For clarity its transfer proof tilts only the shared compact Wilson plaquette coefficients from \(z\) to \(z-\epsilon b_p\), with \(|\epsilon|\|f\|_\infty<z\). Gaussian coefficients stay fixed, and positive transfer sandwiches and successive Schatten Hölder copies apply in all axes exactly as in that cubical proof. Differentiate at zero; the copied first derivatives agree by translation invariance. One may temporarily retain the positive auxiliary mass regulator and then remove it by the original finite-torus integrability. This argument does not require an inhomogeneously tilted radial law to mix.

Define the centered retained mark \(M_f=E_z[W(f)\mid r]-E_z W(f)\). Total variance, (2), and \(\chi_L(z)=D_L(z)+3s_L(z)+O(z^2)\) yield
\[
 \operatorname{Var}_z M_f
 \le (D_L(z)+Cz^2)\|f\|_2^2+C\|\nabla f\|_2^2 .                    \tag{3}
\]
This is an actual coupling-specific comparison with the retained rest budget, not a comparison to the total susceptibility. Also \(\|M_f\|_2\le C z\|f\|_1\) since each conditional magnetic mean differs from one by \(O(z)\) pointwise by the rooted odd series.

For a fixed physical torus and a smooth packet \(f_c=a^{3/2}\phi(ax_c)\), \(\|\nabla f\|_2^2=O(a^2)\), \(N=O(a^{-3})\). Integrate (3) on \([a^2,z_0]\) against \(dz/z\), and use the last pointwise bound below \(a^2\). The extra terms are \(O(a^2|\log a|)\) and \(O(a)\), respectively, so
\[
 \limsup_{a\downarrow0}\int_0^{z_0}\operatorname{Var}_z M_f\,\frac{dz}{z}
   \le C\|\phi\|_{L^2}^2.                                         \tag{4}
\]
At fixed \(a\) the proof likewise bounds a specified \(f\) by \(C\|f\|_2^2+C|\log\alpha|\|\nabla f\|_2^2+C\alpha^2\|f\|_1^2\), for \(0<\alpha<z_0\), with fixed \(z_0\). The infinite logarithm was not paid by declaring the contact invisible.

## 3. A separated shift bound for the actual radial response

For this part take a real smooth packet even about a longitudinal lattice reflection, with longitudinal support of diameter \(\ell\) in physical units. Sample along cubic meshes aligned with that reflection. Write \(\tau_d\) for the longitudinal translation by \(d\) lattice steps and \(K_d=\operatorname{Cov}_z(M_f,M_{\tau_d f})\). Let \(C_d\) be the same full \(W(f)\) covariance and \(A_d=E_z\operatorname{Cov}_z(W(f),W(\tau_d f)\mid r)\). Exactly \(C_d=K_d+A_d\). Choose \(m\) to include the width of the marked slab plus two guard steps, so \(am\to\ell\).

The palindromic insertion for the real reflected packet is self-adjoint: it is the derivative of the ordered product of spatial transfer steps whose copied transverse patterns read the same backward. In finite volume, center that derivative by the original mean times the unmarked transfer product on the same slab. At disjoint translates the covariance \(C_d\) is then a trace pairing of this insertion with itself, and in the spatial transfer eigenbasis has nonnegative symmetric summands \(|J_{ij}|^2\lambda_i^{d-w_s}\lambda_j^{L-d-w_s}/\operatorname{Tr}T^L\), where the slab has \(w_s\le m\) steps. Pairing \(i,j\) with \(j,i\) shows \(C_d\ge0\) and nonincreasing toward \(L/2\) for \(d_*=\min(d,L-d)>m\), first with the positive auxiliary regulator and then after its removal. This transfer compares spatial marks, not physical time.

By (2) the separated angular part obeys \(|A_d|\le C z^2 e^{-c(d_*-m)}\|f\|_2^2\) for \(d_*>m\), by restricting the matrix to these separated supports and summing its rows and columns. There is no longer a \(z^0\) long-distance contact. The radial row sum is exactly
\[
 \sum_{d=0}^{L-1}K_d=L^{-1}\operatorname{Var}_z M_{\sum_i\tau_i f}.
\]
Thus sum \(C_d=K_d+A_d\) only over disjoint translates, bounding any removed radial entries by \(\operatorname{Var}M_f\) at each of at most \(2m+1\) overlapping shifts. It follows for \(m<d_*\le L/2\) that
\[
 |K_d|
 \le \frac{L^{-1}\operatorname{Var}_z M_{\sum_i\tau_i f}
             +(2m+1)\operatorname{Var}_z M_f+C z^2\|f\|_2^2}{d_*-m}
       + C z^2 e^{-c(d_*-m)}\|f\|_2^2.                              \tag{5}
\]
This proof needs **no positivity assertion for the radial covariance itself**.

The profile \(\sum_i\tau_i f\) is constant along the transfer axis with transverse vector \(\sum_i f_i\). Apply the cutoff proof of (4) to its \(L^{-1/2}\) normalization. Upon multiplying its bound by \(a\), Riemann sums give \(C\|\int\phi(x_1,\cdot)\,dx_1\|_2^2\), since the transverse gradient term tends to zero and the small-\(z\) term is again bounded by \(CN a^4\) times the squared lattice norm. Now take \(ad_*\to R>\ell\) at fixed physical circumference. Integrating (5) gives
\[
 \limsup_{a\downarrow0}\int_0^{z_0}
      |\operatorname{Cov}_z(M_f,M_{\tau_d f})|\,\frac{dz}{z}
 \le \frac{C}{R-\ell}
       \left(\left\|\int\phi(x_1,\cdot)\,dx_1\right\|_2^2
                         +\ell\|\phi\|_2^2\right).                 \tag{6}
\]
After the mesh limit this bound allows larger circumference at fixed packet. The native vertex profile places the same affine centroid weight on a face as the cubic shares, with difference \(O(a^{7/2})\) per face. For the radial-centered mark, each face's \(O(z)\) rooted bound makes the error \(Cz a^{1/2}\) in \(L^2\). Cauchy against (4) in \(dz/z\) shows that the native *magnetic position* mark inherits (4) and (6). This does not add the unprojected momentum term, and extending the squared-mean estimate to an absolute covariance of arbitrary nonsymmetric probes would require a separate pairing argument.

## 4. Controls and limits

The weighted coupling bound permits large fixed-\(z\) pressure spikes on narrow sets. For example two coherent sectors with conditional analytic log weights \(V_\pm(w)=\pm Nw\), whose prior odds are equalized at a chosen \(w_*>0\), have \(\operatorname{Var}(V')/N=N\operatorname{sech}^2(N(w-w_*))\). Their integral stays bounded while the pointwise peak grows. This is a pressure countermodel, not evidence the true Wilson radial law has such a peak. Independent gapped local systems can obey (4)–(6), and derivative observables of a massless Gaussian can have stronger spatial decay than (6). No exclusion of log-soft spectra, hidden states, or transfer of auxiliary spatial eigenvalues to Hamiltonian Bohr energies follows. The next decisive debt is fixed-coupling control and a physical-time comparison on the complete normalized signed source.

[Checks](verify-wilson-hot-radial-weighted-pressure-2026-12-14.mjs) verify 48 independent face-share identities, 423 separated covariance-row inequalities on synthetic positive transfer kernels with contact, and 45 numerical integrations of the exact two-sector score. These are checks of the geometry and analytic reductions, not measurements of the interacting radial law.
