# The even kinetic-midpoint defect survives the true positive-frequency subtraction

December 9 UTC · Track A C/D1 · actual compact anisotropic countertest. The [one-step spatial comparison](2026-12-09-wilson-spatial-score-midpoint.md) gave an absolute midpoint replacement bound, but not a relative or physically normalized one. On the actual collapsing zero-momentum cubic-scalar Wilson bands, the even defect has a nonzero linear detuning coefficient; it can be **twice the original bare amplitude** in the sequential small-temporal-coupling limit. The replacement then reverses the signed coefficient in that matrix element. Exact exclusion of all equal-energy transitions does not remove this signal. This rules out a contact-only or uniformly relatively small interpretation on this compact family. It is not an isotropic logarithmic-running counterexample or a claim about the selected native stress.

## 1. The genuine step and two different spatial measurements

Use the [actual nonaliasing side-seven compact cluster](2026-12-08-full-wilson-force-collapsing-bohr-band.md) and the same finite-volume physical Hilbert space as the [zero-momentum scalar calculation](2026-12-09-wilson-symmetric-bare-detuning.md). The positive transfer is \(T_s=M_s K M_s\), \(M_s=e^{sV/2}\), with all spatial faces in \(V=\sum_p\operatorname{Re}\operatorname{tr}(U_p)/2\) and positive temporal Wilson coupling \(b\). The original scalar normalization and physical transfer are those of [Lüscher](https://bib-pubdb1.desy.de/record/396349). Keep \(b>0\) small and **fixed** first, spatial \(s>0\) variable, and the spatial lattice volume and time spacing \(a>0\) fixed. This is an interacting compact anisotropic model, not a Gaussian or an \(s=b\) limit.

Write \(r=k_1(b)\), \(y=k_2(b)\), \(k=r^8\); \(P\) is the **complete** eight-fundamental kinetic cluster at \(k\), \(Q=1-P\). All energies used below are energies of \(T_s/\|T_s\|\) once \(s>0\). Compare
\[
 B_s=\{V,T_s\}/2,\quad
 \widetilde B_s=M_s K^{1/2} V K^{1/2} M_s,\quad
 E_s=B_s-\widetilde B_s=M_s J M_s,\quad
 J=\{V,K\}/2-K^{1/2} V K^{1/2}.
\]
The first is the actual symmetric site spatial derivative, the second is at the established positive kinetic midpoint, and the third is precisely the **even** replacement defect, not the odd current. The identity uses \([V,M_s]=0\); the three bounded operators are analytic in \(s\) on the fixed finite lattice. Centering either measured operator in the original law only adds a multiple of \(T_s\), and is invisible on all strictly unequal energy pairs. No raw logarithm domain or bounded inverse of the full transfer is needed.

## 2. The signed return is a bounded reciprocal-odd multiplier

Use the prior analytic Kato identification \(U(s)\) of the whole isolated physical cluster, with \(\langle l,U'(0)p\rangle=(1+z)V_{lp}/[2(1-z)]\) on an outside kinetic eigenvalue \(l=kz\), \(p\in P\), no derivative within \(P\), and \(U(0)=1\). This follows directly by differentiating the norm-analytic Riesz projection. In this notation \(P J P=0\) and
\[
 J_{lp}=k\big[(1+z)/2-\sqrt z\big]V_{lp}.
\]
In the derivative of \(P U(s)^* E_s U(s)P\), the literal half-action derivative contributes the factor \(J_{pl}V_{lp}\) after allocating both halves across \(l\). The two changes of spectral coordinates contribute this factor multiplied by \(G(z)=(1+z)/(1-z)\) in total. Consequently
\[
 \begin{split}
  P U(s)^* E_s U(s) P &= ks\,S_H+O_b(s^2),\\
 S_H &= P VQ H(K_Q/k) QVP,\qquad
 H(z)=\frac{(1+z)-2\sqrt z}{1-z}
     =\frac{1-\sqrt z}{1+\sqrt z}.
 \end{split}
\]
The zero-resonance continuation is \(H(1)=0\); \(H\) is reciprocal-odd and bounded, but it is not obtained by multiplying the observed \(T_s\) matrix element by an energy difference. The square-root ratio appears **inside** a virtual return over the underlying kinetic block. The calculation is a finite-cluster matrix expansion of the actual operators, with \(\|E_s\|\) finite at fixed regulator. Independently it follows by computing the midpoint response coefficient \(2\sqrt z/(1-z)\) before the moving-band subtraction, subtracting it from the site response \(G(z)\), and combining. Direct or outside terms separately do not give the sign.

Let \(R_\pm(s)\) be the previously established **complete** moving first-order scalar bands associated to \(\pm1/8\). In the fixed \(P\) coordinates they are \(R_\pm(0)+O_b(s)\). Since \(PJP=0\) already on the entire kinetic cluster, the rotations of these two subprojections contribute only \(O_b(s^2)\) to the displayed defect. The separately analyzed bare insertion has nonzero zeroth-order diagonal within \(P\): its moving off-block is \(ks R_-(0) S_G R_+(0)/2+O_b(s^2)\), with \(S_G=P VQ G(K_Q/k) QVP\), by the [magnetic virtual-return comparison](2026-12-09-wilson-magnetic-virtual-detuning.md#2-why-the-direct-magnetic-term-is-small-and-where-its-slope-comes-from). Using the same \(R_\pm(s)\) for both is important.

## 3. Exact compact orbit coefficient, including subtraction

Take the actual unit orbit sums \(A_{\rm sym},B_{\rm sym}\) of the two end faces and the outside perimeter, with \(u_\pm=(A_{\rm sym}\pm B_{\rm sym})/\sqrt2\). The previously verified full parity enumeration gives six nontrivial A partners and two B partners. Their two ordered virtual paths use inverse ratios, with the same signed product of compact Haar amplitudes. Hence their contributions cancel for **any** reciprocal-odd scalar multiplier, in particular both \(H\) and \(G\). For diagonal local returns the Bessel ratios and the two squared recoupling weights are those of the [adjoint-return table](2026-12-09-wilson-electric-adjoint-return.md#2-the-compact-returns-can-be-compared-at-every-small-b). For clarity, with \(x=r^2\), the localized difference has two extra disjoint A returns, two fewer single-edge returns, and the two different end returns; the middle cancels. For a reciprocal-odd function \(f\) this gives
\[
\begin{split}
 d_f(b)={}&2\{ f(x^2)/4-f(x)/16-3f(xy)/16
             +f(x^{-2})/4+f(y^4/x^2)/4\\
           &\hspace{40pt}-f(x^{-1})/16-3f(y^3/x)/16\}\\
       ={}&\tfrac12 f(y^4/x^2)-\tfrac38[f(xy)+f(y^3/x)] .
\end{split}
\]
The same expression holds between the normalized scalar orbit sums: all orbit corrections cancel by reciprocal oddness, rather than being omitted or assumed positive. Real self-adjointness then gives \(\langle u_-,S_f u_+\rangle=d_f(b)/2\). With projected near-unit \(u_\pm(s)\) in the two moving physical scalar bands,
\[
 \langle u_-(s),E_s u_+(s)\rangle= ks\,d_H(b)/2+O_b(s^2),\qquad
 \langle u_-(s),B_s u_+(s)\rangle= ks\,d_G(b)/4+O_b(s^2).
\]
The same leading ratios hold on normalizing the vectors. These are supported band witnesses, not assumed simple eigenvectors or entrywise proportionality of whole operators.

The [positive Bessel series](https://dlmf.nist.gov/10.25.E2) gives \(r=b/4+O(b^3)\), \(y=b^2/24+O(b^4)\). All three arguments tend to zero with leading coefficients \(1/1296,1/384,1/864\) times \(b^4\), respectively. Thus \(d_G(b)=-1/4+O(b^4)\), and
\[
 d_H(b)=-1/4+\left(-1/36+5/(32\sqrt6)\right)b^2+O(b^4).
\]
In particular the defect is nonzero at every sufficiently small fixed \(b>0\) to first order in \(s\); the ratio of its signed amplitude to the original site amplitude tends to \(2d_H(b)/d_G(b)\) as \(s\downarrow0\), then to \(2\) as \(b\downarrow0\). So the midpoint replacement itself tends to **minus** the original coefficient in this order. This is an explicit nonvanishing relative error, not a sign of either whole covariance. Including the previously assessed bare electric log-coupling component with any fixed bounded coefficient leaves the same sequential reversal for the combined magnetic-plus-electric log score: the correction is proportional to \(b d_G'(b)=O(b^4)\); the temporal insertion is kept unchanged and cannot subtract this spatial replacement defect.

## 4. A positive Bohr witness on the unchanged even period

The two disjoint true bands have physical differences \(s/(4a)+O_b(s^2/a)>0\). No exact plateau subtraction (vacuum or excited) changes a single element of this band block. The expansion supplies a nonzero lower bound in Hilbert–Schmidt norm of the block, and a matching upper because the total cluster rank is finite on this torus. The true normalized eigenvalues in the selected bands are \(k(1+O_b(s))\). On an original even period \(N\) with \(4\le N=O(\log(1/s))\), both unmarked antipodal arcs total \(N-2\); their spectral weights there are uniformly comparable to \(k^{N-2}\), and \(1\le Z_N\le\operatorname{Tr}[(T_s/\|T_s\|)^2]\le C_b\) at fixed spatial volume. Normalizing the inserted operator by the top eigenvalue changes neither order nor signed ratio. Consequently the portion of the original positive band weight for the logarithmic difference \(sE_s\) is \(\Theta_b(s^4 k^N)\) at fixed \(a,b\). In particular choosing an even \(N\) growing as \(c\log(1/s)\), \(0<c<1/|\log k|\), yields a finite-\(b\) family with divergent inverse-fifth contribution for this bare difference, even though the inverse-fourth contribution from these bands tends to zero. No claim is made about the rest of its spectrum. Sending period to infinity before the collapse at fixed \(s\) is a different limit.

This directly excludes using exact contact subtraction, cubic scalar symmetry or an unchanged original partition to make the even replacement uniformly small on **this** actual nonzero compact family. It neither identifies the selected signed native stress with these bare plaquettes nor rejects a mechanism special to the true isotropic logarithmic continuum. A positive-frequency weight near collapsing excited differences is consistent with Maxwell, logarithmically improved gaplessness and hidden-state controls; no volume-small heat-trace assumption is used in the underlying notion of qualification. Coherent curvature, rare-relative amplification and perimeter scaling remain separate. Stop deriving generic bare seam replacements as substitutes for an undifferenced native estimate. The next mechanism should measure the complete retained two-source response (including its correlated exterior means) directly.

[Arithmetic](verify-wilson-even-midpoint-detuning.mjs): 26,820 exact signed coefficient comparisons, 26,820 exact reciprocal checks, 966 exact reduced-return calculations, 22,350 original clocks and 160 floating-point Bessel/leading-coefficient diagnostics. Actual finite geometry and Haar recoupling are inherited from the linked exact Wilson studies. Internal arithmetic and analytic proof, not an external referee, isotropic simulation or scientific priority claim.
