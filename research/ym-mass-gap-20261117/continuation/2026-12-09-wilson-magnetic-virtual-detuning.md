# A virtual magnetic return fixes the linear detuning of the bare Wilson action

December 9 UTC · Track A C/D1. The [force obstruction](2026-12-08-full-wilson-force-collapsing-bohr-band.md) exhibited an undifferenced scalar force between two physical transfer sectors whose separation shrinks to zero. The **bare magnetic action on those same sectors** behaves differently. It has a linear and genuinely nonzero small-detuning coefficient. The responsible process is a virtual transition outside the leading kinetic cluster, not a parity rule or a time difference imposed on the source. This is on a fixed genuinely compact anisotropic positive Wilson torus at small temporal coupling, not a physically normalized native stress estimate at logarithmic isotropic running.

## 1. A complete physical cluster and the exact transfer source

Use that original nonaliasing three-dimensional spatial cubic torus of side seven and the physical product-Haar gauge-invariant Hilbert space. Put V=Σ_x Re U_x for all spatial plaquettes and T(s)=exp(sV/2)K_b exp(sV/2) with original temporal price b>0. All plaquettes remain present in the model at s>0; s is the common spatial price. Positive transfer is as in [Lüscher](https://bib-pubdb1.desy.de/record/396349). Fix b sufficiently small for the isolated kinetic eigenvalue k=k_1(b)^8 in the previous proof, with K_b one-link eigenvalues \(k_j(b)=I_{j+1}(b)/I_1(b)\) in the standard highest-weight convention. P is the **full** spectral projection at k, Q=1−P, and K_Q means the restriction to Q. In this convention \(r=k_1(b)\sim b/4\) and \(h=k_2(b)\sim b^2/24\). No other kinetic spectral label is equated with a physical energy at s>0.

The local bounded multiplication V acts on the whole physical Hilbert space. The full one-step mark for a magnetic variation is exactly \(T'(s)=\{V,T(s)\}/2\), with the top normalization applied only after insertion, so its off-diagonal elements are \((\lambda_i+\lambda_j)V_{ij}/2\), not a commutator. Differentiating the normalization, if done, only adds a multiple of the unmarked transfer and does not alter unequal-energy entries.

Let \(V_P=PVP\) on P and introduce the bounded, real, self-adjoint return operator on this fixed cluster
\[
 S=P VQ (k+K_Q)(k-K_Q)^{-1} QVP .
\]
The inverse exists at fixed b by the separated eigenvalue. The point is to estimate its *cross-sector* piece; replacing S by a positive quadratic form would in general get the sign wrong because it contains both higher and lower kinetic eigenvalues.

## 2. Why the direct magnetic term is small, and where its slope comes from

Use the analytic real Kato identification U(s) of the isolated full cluster, U(0)=I, with no first-order generator inside P or inside Q. It can be obtained from the norm-analytic Riesz projection and the usual projection unitary. Off P its first derivative is determined by removing the off-diagonal part of U(s)^*T(s)U(s). For a kinetic state q in Q of eigenvalue l,
\[
 \langle q,U'(0)p\rangle=\frac{k+l}{2(k-l)}V_{qp}\quad(p\in P).
\]
This gives the following two **different** operator expansions in the fixed cluster:
\[
\begin{split}
 T_{\mathrm{eff}}(s)&=k[I+sV_P+\tfrac{s^2}{2}(V_P^2+S)]+O_b(s^3),\\
 V_{\mathrm{eff}}(s)&=P U(s)^* V U(s)P=V_P+sS+O_b(s^2).
\end{split}
\]
To check the first, the direct second coefficient of T is \((V^2K+KV^2)/8+VKV/4\). On the intermediate spectrum l in Q, its coefficient plus the virtual return from \(T'(0)Q(k-K_Q)^{-1}QT'(0)\) is
\[
 \frac{k+l}{4}+\frac{(k+l)^2}{4(k-l)}
      = \frac{k}{2}\frac{k+l}{k-l}.
\]
The intermediate P term is \(k V_P^2/2\). The second expansion follows independently from both blocks of the skew \(U'(0)\); each contributes half of S. The argument uses only bounded-operator analytic perturbation in an isolated finite rank cluster, not uniform regularity for an infinite-volume vacuum tangent.

Let R_± be the complete spectral projections of V_P at the isolated finite-dimensional eigenvalues ±1/8 from the [three-face strip](2026-12-08-full-wilson-force-collapsing-bohr-band.md). Let R_±(s) denote their moving counterparts, spectral projections of \((T_{\mathrm{eff}}(s)-k)/(sk)\). They converge to R_± in norm with O_b(s). Different moving spectral subspaces make the off-block of that operator exactly zero. Subtract it from \(V_{\mathrm{eff}}(s)\). The contribution \(s R_-(s)V_P^2 R_+(s)\) is \(O_b(s^2)\) since \(R_-V_P^2R_+=0\). Thus
\[
 R_-(s)V_{\mathrm{eff}}(s)R_+(s)
       =\frac{s}{2}R_- S R_+ +O_b(s^2).
\]
There is no split-eigenvector differentiability premise inside either first-order eigenspace; complete possibly degenerate subspaces are used. This already bounds the weight between the two bands by \(O_b(s^2)\) at each fixed original period and a.

## 3. The exact compact strip gives a nonzero coefficient

Use the unit orthogonal Gauss singlets A (product of two fundamental unit characters on the separated end faces p and q) and B (one fundamental character on the eight-edge outside boundary of p,r,q). From the exact kinetic parity calculation, \(V_P A=B/8\) and \(V_P B=A/8\) in the full eigenspace. Write \(u_\pm=(A\pm B)/\sqrt2\). This part of the argument uses the actual localized representatives, not their translation/cubic averages. It makes no claim of a nonzero zero-momentum scalar matrix element.

To compute the leading difference \(S_{AA}-S_{BB}\), no cancellation between different \(x\) is missed: \(r_x=\operatorname{Re} U_x\) changes exactly the center parity of \(\partial x\); distinct faces give distinct center parities for a fixed representative. Q and the kinetic ratio preserve those parities. Thus each diagonal is a sum of individual plaquette contributions. On the size-seven torus both have one face with exactly two occupied edges, the middle r; the two end faces are the only other faces meeting either support in at least two edges. Every other face has at most one occupied edge. With m occupied edges, the possible highest-weight degree after multiplication is \(12-2m+2j\) with j shared edges in representation 2; a shared fundamental pair is in 0 or 2. If m≤1 all intermediate degrees exceed 8, their kinetic ratios tend to zero relative to k as b decreases, the S multiplier tends to +1, and the total norm is exactly 1/4 because each face has an unoccupied edge where Haar averages its square. The number of such faces agrees for A and B. For the middle face, projecting onto P gives the squared overlap 1/64, equally for A and B, by the original exact 1/8 matrix element. The remaining possibilities have total degree ≥10 so each side contributes \(15/64+O(b^2)\).

On an end face of A the product is \((1+\chi_2(U_p))/2\) times the other fundamental loop; the free intermediate momentum labels are either all trivial or all adjoint on that face. Each branch has squared norm 1/4. In the trivial branch the degree is 4 and the S multiplier tends to −1; in the adjoint branch the degree is 12 and it tends to +1. Thus each end face contributes \(0+O(b^2)\). On an end face of B the three shared edges are one uninterrupted subpath, with exactly two occupied edges at each interior vertex of that subpath. Gauge invariance forbids different representation labels 0 and 2 at those vertices. The three labels are all 0 or all 2, with resulting degrees 6 and 12 respectively. Integrating the common subpath holonomy U over Haar in the trivial sector leaves \(\chi_1(CD^{-1})/4\) for the two independent remaining paths C,D: use \(\chi_1(U C)=2\operatorname{Re}(UC)\) and the quaternion second moment \(\int U_i U_j=\delta_{ij}/4\). That surviving norm squared is 1/16, with the other 3/16 by the total norm 1/4. The respective kinetic weights tend to −1 and +1, so each end face contributes \(1/8+O(b^2)\). In these end calculations no omitted degree-eight mixed channel can contribute: equality of the labels follows from the degree-two vertices on the entire shared path, or from the one-loop character product for A. The B estimates can also be read from the ratios \(r^{-2}\) and \(h^3r^{-2}\), and those of A from \(r^{-4}\) and \(h^4r^{-4}\). The coefficients at all other finite allowed degrees obey the Bessel asymptotics, so the reported rate is sufficient.

Summing gives \(S_{AA}-S_{BB}=-1/4+O(b^2)\). Real self-adjointness cancels the cross terms between A and B in \(\langle u_-,S u_+\rangle=(S_{AA}-S_{BB})/2\). Consequently the bare magnetic amplitude between the projected moving representatives has slope \(-1/16+O(b^2)\):
\[
 \langle R_-(s)u_-, V_{\mathrm{eff}}(s)R_+(s)u_+\rangle
   =s[-1/16+O(b^2)]+O_b(s^2).
\]
Normalizing those near-unit vectors does not change this leading coefficient. Physical energies in the two bands differ by \(s/(4a)+O_b(s^2/a)\) as \(s\downarrow0\) at fixed a,b, after division of T by its actual top eigenvalue. The derivative mark retains a nonzero slope after its additional positive transfer prefactor. Thus the original finite-period positive forward weight restricted to the complete pair of bands has order \(s^2\) (upper projection-rank bound and lower single matrix element, with positive weight at the initial energy). The constants need not be uniform in b, volume, a, or period.

## 4. What changes, and what cannot be inferred

For this actual compact test, the separate force score can have an order-one off-diagonal entry while the total magnetic-action mark has a genuinely linear detuning zero. It follows from magnetic virtual dynamics; the leading compressed term alone would instead artificially predict identically zero. This rules out using the force-only obstruction as a proxy for the bare action, and gives a concrete “outside return” to audit under stronger hypotheses. It does **not** establish a universal detuning zero, remove common excited energies in the full physical trace, identify the native magnetic label with V, or pay the inverse-5/2 task. The comparison is anisotropic at strong temporal disorder and fixed volume; low-energy or neutral structure at isotropic logarithmic running is not determined by it. No Maxwell, logarithmic-gapless, rare-relative, hidden-state, perimeter or coherent-field control is evaded by a two-band result. No physical mass gap, originality claim or change to the manuscript.

[Arithmetic verification](verify-wilson-magnetic-virtual-detuning.mjs): 333,396 exact face incidences, 648 incidence assertions in 162 wrapped strip placements, 11,155 second-order virtual coefficient identities, and 256 compact quaternion moment contractions. The operator estimates and conclusions rely on the analytic argument, not numerical eigenvalues. Separate mathematical referee pending.
