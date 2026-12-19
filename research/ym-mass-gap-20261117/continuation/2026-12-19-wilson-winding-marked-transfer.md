# A native Wilson winding-sector estimate with marked thermal traces

December 19 UTC · Track A C/D1 · finite periodic compact SU(2) Wilson transfer only. The test is whether the full-lift center structure can be used in the native transfer itself, rather than in an equal-law conditional field comparison. The answer is yes for **nontrivial spatial center flux**, including its marked contributions at every original thermal period. It gives no estimate of the neutral term needed for the stress-trace moment. No priority claim.

## Transfer and the physical sector

Work on a periodic spatial rectangular torus of side lengths \(L_1,L_2,L_3\ge3\), with native time spacing \(h\), and set \(m_i=\prod_{j\ne i}L_j\). With normalized Haar, put \(u_e(U,V)=\operatorname{Re}\operatorname{tr}(U_e V_e^{-1})/2\), and use the actual unprojected one-step kernel
\[
 k(U,V)=M(U)M(V)c_\beta\exp\!\left(\beta_t\sum_e u_e(U,V)\right).
\]
Here \(M\) is the unchanged positive Wilson spatial half weight, and \(c_\beta>0\) may be chosen arbitrarily as an overall normalization. This is the transfer before the usual compact site-Gauss projector \(P\). For the underlying construction see [Lüscher, DESY 76/54, pp. 3–5](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf); interpret the winding characters in the established [electric-flux Fourier decomposition of ’t Hooft](https://www.sciencedirect.com/science/article/pii/0550321379905959).

For every \(i\) and \(t\in\mathbb Z/L_i\), let \(C_{i,t}\) multiply precisely the direction-\(i\) links starting at coordinate \(t\) by \(-I\). These involutions commute. Their support is disjoint, and each preserves every spatial plaquette because it is a closed center cochain. The product of two parallel representatives is a site-center gauge transformation on the intervening slab. Therefore on \(\operatorname{Ran}P\) all the representatives in one direction act identically. For \(\chi\in\{+1,-1\}^3\),
\[
 E_\chi=\prod_{i,t}(1+\chi_i C_{i,t})/2,\qquad
 T_\chi=T\,P E_\chi .
\]
Here \(T\) in the last expression is the unprojected operator with kernel \(k\). The \(PE_\chi\) are exactly the mutually orthogonal physical winding sector projectors. This repeated projection does not impose any extra physical restriction. All the projectors commute with \(T\); it is positive (positive SU(2) one-link character coefficients, conjugated by \(M\)). The full gauge-projected positive-integral kernel has its simple strictly positive top eigenfunction in \(\chi=(+,+,+)\): uniqueness and positivity forbid any sign under a center involution.

## Volume-local product estimate before Gauss integration

Set \(W_{i,t}=\beta_t\sum_{e\in C_{i,t}} u_e(U,V)\). The \(E_\chi\) convolution in the second argument of \(k\) turns each \(e^{W_{i,t}}\) into \(\cosh W_{i,t}\) for \(\chi_i=+1\), and into \(\sinh W_{i,t}\) for \(\chi_i=-1\). \(M(V)\) is unchanged. This follows by direct independent averaging over the disjoint sign variables; **no sign property of a magnetic matrix or conditioned background is assumed**. Since \(|W_{i,t}|\le\beta_t m_i\), define
\[
 R_\chi=\prod_{i:\chi_i=-1}\tanh(\beta_t m_i)^{L_i}.
\]
Pointwise modulus is bounded by \(R_\chi\) times the even projected kernel. The remaining Gauss projection is an average over actual site SU(2) matrices with positive Haar measure; use the triangle inequality *inside* that average to get \(|T_\chi(U,V)|\le R_\chi T_+(U,V)\). This reasoning admits all exterior fields, including coherent or frustrated configurations. A sharper endpoint-dependent product, \(\prod_{\chi_i=-1,t}|\tanh W_{i,t}(U,gV)|\), may be retained under neutral sign and gauge integration; here it is not estimated under the physical path measure.

For \(\lambda_0=\|T_+\|\), integration against \(|f|,|g|\) gives \(\|T_\chi\|\le R_\chi\lambda_0\). At any original integer period \(N\ge2\), cyclic kernel integration gives
\[
 0\le Z_\chi=\operatorname{Tr}T_\chi^N\le R_\chi^N Z_+ .
\]
The latter avoids a global excited-state heat-trace or multiplicity factor. Kernel compositions are legitimate on the compact product; the positive unmarked kernels define trace-class transfers (or use the Hilbert–Schmidt cyclic formula for \(N\ge2\)). In native physical energy this proves a sector floor \(-h^{-1}\log R_\chi\) relative to the actual vacuum, not relative to a bare kinetic eigenvalue.

## Original plaquette marks, including the signed packets

For a cyclic product with selected real plaquette insertions, insert their plaquette traces in the one-slab kernels before projection. Allocate spatial insertions to an adjacent slab consistently; they are separately invariant under every plane involution and bounded in modulus by one (times their explicit fixed coefficient). A temporal insertion on link \(e\) multiplies \(k\) by \(u_e\): under the sign at the one plane containing \(e\) it gains precisely that sign. In the Gauss-projected kernel the same formula uses \(gV\) and the original temporal plaquette holonomy, not a same-time proxy. The temporal kernels and spatial multipliers commute with all the **simultaneous** plane actions and the physical projections, so a trace in a winding sector may insert that sector projection on every slab.

On slab \(b\) let \(n_{i,t}(b)\) count the temporal factors on the plane, including repetitions. The exact ratio in the sign-averaging calculation uses \(\chi_i(-1)^{n_{i,t}(b)}\) instead of \(\chi_i\). A clean uniform absolute bound retains \(\tanh(\beta_t m_i)\) for **every** odd resulting parity. For an upper bound just using the original odd planes, one can keep all \(\chi_i=-1\) planes except those carrying an odd number of temporal marks. Spatial marks discard no factor. Integrating gives
\[
 \left|\operatorname{Tr}_{\chi}(\text{original cyclic marked product})\right|
 \le Z_+\left(\prod_b c_b\right)
 \prod_{i:\chi_i=-1}
 \tanh(\beta_t m_i)^{N L_i-D_i}.
\]
Here \(D_i\) counts slab/plane pairs with odd \(n_{i,t}\), and \(c_b\) bounds the product of insertion coefficients on that slab (for \(\beta_t u_e\), include \(\beta_t\) per factor). For the complete signed physically normalized sum, expand the signed coefficients and take their absolute values **only for this upper bound**, retaining the actual signs in the underlying expression. Centering a mark adds a constant term and is handled by the same expansion. In particular the result is valid even with common high thermal energies, without estimating individual physical Bohr frequencies. It is not a claimed frequency-window estimate; canceling signed finite-time stencils and taking low-energy limits may lose the bound.

## What this establishes and what it rules out

1. In a fixed-transverse-area tube at fixed lattice coupling, this pays a winding-sector physical penalty growing with longitudinal size and an independent thermal trace penalty, with no positivity assumption on the magnetic recoupling. It is not a continuum string-tension bound. For \(L_i\asymp a^{-1}\), \(h\asymp a\), \(\beta_t\asymp\log(1/a)\), the explicit floor itself tends to zero, of order at most \(a^{-2}e^{-c a^{-2}\log(1/a)}\). Near aligned links and before Gauss integration \(W_{i,t}\) can attain \(\beta_t m_i\); an improvement requires an estimate of the actual endpoint/gauge-weighted factor, not a smaller deterministic cap. No actual gaplessness is inferred.
2. Every local scalar Wilson stress mark is invariant under the spatial plane operations. Its vacuum spectral measure never leaves the even winding sector. Hence even an ideal sharpening of the bound for nontrivial flux is **not** an estimate of the surviving vacuum rest measure. A gapless neutral factor, such as the transverse Maxwell benchmark, can coexist with complete suppression in charged winding sectors, as can a gapped extensive neutral factor. In each tensor-product control a neutral mark on the factor has exactly its original neutral spectral weight after spectator thermal normalization. This also preserves a logarithmically softened divergent inverse-fifth example or a hidden neutral state. No ultraviolet, rare amplification or physical normalization obligation is bypassed.
3. The product estimate and marked parity are exact for any finite coupling but not sufficiently strong in the physical limit. A useful follow-on would have to exploit correlations of the **center-even retained magnetic kernel**, not optimize the odd cap. The projected local stress in the existing full-endpoint bridge preserves that even component and therefore remains a relevant target. The original inverse-\(5/2\) moment, subperiod frequencies, dense physical threshold and continuum construction are all open.

The companion exact integer fixture independently expands sign averages, mark repetitions, cancellations with negative overlaps, and cyclic marked comparisons. The finite fixture checks the algebra, not convergence, Wilson-law typicality, or independent peer review.
