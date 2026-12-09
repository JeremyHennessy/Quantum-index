# Finite Wilson endpoint changes: a screened linear part and a nonlinear return

December 9 UTC · Track A C/D1. A reflection-even infinitesimal coordinate score has a proved Bohr-frequency gain. A genuine finite change of both ends of an actual Wilson slab is not just that score. This note gives a nonperturbative bound on the original-period signed response to an arbitrary gauge-equivariant slice diffeomorphism (including composed, correlated changes), separates the term with a low-frequency gain from the precise nonlinear term without it, and gives an exact compact Wilson product control showing the difference matters. No identification with the complete native scalar stress is made.

## 1. Actual original-period probability pays the finite endpoint displacement

Use a finite compact isotropic SU(2) Wilson torus of even original length N=2n. As in the [physical transfer construction](https://bib-pubdb1.desy.de/record/396349), take the symmetric physical \(A=T/\|T\|\), \(Z=\operatorname{Tr} A^{2n}\), time spacing \(a>0\), and integer slab length \(1\le d<n\). The physical transfer on slice product Haar is understood to be extended by gauge projection, with its nonnegative symmetric gauge-integrated kernel. Let \(\mu\) be the genuine full original Wilson measure. The two complete antipodal slices have density \(A^n(x,y)^2/Z\) relative to product slice Haar. Use exactly these slices and period, with no low-energy compression or substitute local law.

For a smooth gauge-equivariant diffeomorphism \(\Phi\) of the whole first slice, \(U g(x)=\sqrt{j_\Phi(x)}\,g(\Phi(x))\) is real unitary, including its positive Haar Jacobian, and preserves the gauge-invariant space. Denote by \(\mu_\Phi\) the pullback of the original measure by \(\Phi\) acting only on that slice and leaving all other paths fixed. Define \(D=U-I\), \(J=(U-U^*)/2\), \(W=DD^*=D^*D=2I-U-U^*\) and the dimensionless finite costs
\[
 h=Z^{-1}\|D A^n\|_2^2,\qquad
 e=Z^{-1}\|W A^n\|_2^2 .
\]
Here subscripts on operator norms are Schatten exponents. In the convention \(H^2(P,Q)=\int(\sqrt{p}-\sqrt{q})^2\), \(h\) is exactly \(H^2\) of the unshifted and pulled-back two-slice densities. Indeed the pulled-back positive square root is the same \(U\)-changed kernel divided by \(\sqrt Z\); null extensions of the physical space do not add terms. Marginalization can only decrease \(H^2\) by conditional Cauchy–Schwarz on the Hellinger affinity, hence
\[
 h\le H^2(\mu,\mu_\Phi),\qquad e\le4h,\qquad
 Z^{-1}\|J A^n\|_2^2\le h .
\]
The first operator inequality uses \(0\le W\le4I\) and the second follows from \(\sin^2\theta\le |e^{i\theta}-1|^2\). If the finite transformation is the identity off a declared measurable invariant set \(E\) (on the complete slice, modulo null boundaries), then \(h\le2\mu(E)\). On its complement the densities coincide; the two masses on \(E\) agree since \(\Phi^{-1}E=E\), and \((\sqrt p-\sqrt q)^2\le p+q\). This is a genuine exceptional-set cost on the original interacting law, with no bound on the local likelihood ratio or need for all ancestral motions to be small. A finite composition enters as **one exact** \(\Phi\); its actual \(h,e\) must still be paid, and this is not a statement about arbitrary blocking of both spacetime outputs.

## 2. Exact nonlinear signed packet and original-period resolved upper

The literal finite endpoint deformation \(U A^d U^*\) is the true blank Wilson slab pulled back on both endpoint coordinates, with half-Jacobians at both ends. Keep **ordinary unshifted propagation** on the two complementary arcs; the signed difference is \(B=U A^d U^*-A^d\), taking the slab difference with fixed original unmarked \(Z\). The exact decomposition is
\[
 B=C+R,\quad
 C=[J,A^d],\quad R=D A^dD^*-\tfrac12(WA^d+A^dW).
\]
Expand \(UA^dU^*\) and use \(D=J-W/2\). The nonnegative operator \(D A^d D^*\) and the sign-adjusted loss need not cancel separately. Crucially their joint \(ij\) matrix entry is
\[
 R_{ij}=\sum_k D_{ik}\overline{D_{jk}}
      \left(\lambda_k^d-\tfrac12(\lambda_i^d+\lambda_j^d)\right).
\]
The intermediate physical transfer energies, not only the energy difference of the measured endpoints, appear even when the endpoints coincide in energy.

For a self-adjoint packet \(F\), let \(\nu_F\) be its original balanced positive Bohr measure, with weight \((\lambda_i\lambda_j)^{n-d}|F_{ij}|^2/Z\) on \(\omega=|-\log(\lambda_i/\lambda_j)|/a\). Blank powers remove any null extension, and we count both ordered orientations. For \(C\), exact division by \(2\sinh(da\omega/2)\) leaves \((\lambda_i\lambda_j)^n |J_{ij}|^2/Z\). Symmetry of \(|J_{ij}|^2\) and the arithmetic–geometric mean upper-bounds its sum by \(\|J A^n\|_2^2/Z\). Equal energies vanish exactly. Consequently
\[
 \nu_C((0,\epsilon])^{1/2}\le 2\sinh(da\epsilon/2)\sqrt h .
\]

The nonlinear remainder is paid by the **second displacement** \(e\), not by the first derivative or a bath heat tail. Put \(p=(n-d)/2\) for a norm factor only. The gain satisfies
\[
 \|A^p D A^d D^*A^p\|_2=\|A^{d/2}D^* A^p\|_4^2
 \le \|D^* A^{n/2}\|_4^2
 \le \|W A^n\|_2.
\]
The middle inequality follows by Schatten three-lines for \(A^{nz/2}D^* A^{n(1-z)/2}\), because the endpoint norms \(\|D^* A^{n/2}\|_4\) and \(\|A^{n/2}D^*\|_4=\|D A^{n/2}\|_4\) are identical by \(D^*D=DD^*\). This can first be applied using finite spectral compressions; projected endpoints are contractions of the original Schatten operators, then finite-dimensional blocks tend to the target by norm lower semicontinuity. For the last inequality expand its fourth power as \(\sum_{ij}(\lambda_i\lambda_j)^n |W_{ij}|^2\) and use the same arithmetic–geometric mean. For the symmetrized loss each term is a positive-power split \(A^p W A^{p+d}\) or its adjoint, with \(2p+d=n\); three-lines in \(S_2\) bounds each norm by \(\|W A^n\|_2\). The fractional powers here allocate only norms, not new Wilson path times. Therefore
\[
 \nu_R([0,\infty))^{1/2}\le2\sqrt e,\qquad
 \nu_B((0,\epsilon])^{1/2}\le
       2\sinh(da\epsilon/2)\sqrt h+2\sqrt e .
\]
There is no deterioration with absolute common energies, lattice volume or the period at fixed \(da\) except through the measured original-law \(h,e\). The same bound applies after exact zero-plateau removal to the tent-filtered window. No denominator or surface-law tilt has been replaced. Positivity of the two full kernels is used to pay \(h\), not to assert that the signed interaction \(R_{ij}\) is positive. Hellinger of the unmarked law is not enough to pay an arbitrarily amplified native source; an external multiplier scales the amplitude on both terms.

For a one-parameter unitary \(U_t\) with skew generator \(L\) and \(L^2 A^n\) Hilbert–Schmidt, the exact centered second-difference integral bounds \(e\le t^4\|L^2 A^n\|_2^2/Z\) and \(h\le t^2\|L A^n\|_2^2/Z\). The existing [actual non-Haar endpoint score](2026-12-04-wilson-nonhaar-endpoint-score-parity.md) pays the latter for its admitted local class, and [the complex half-path result](2026-12-03-actual-wilson-complex-half-flow-tail.md) pays both for the specified frozen-Haar vector fields, by \(O(t^2\sum w_e^2)\) and \(O(t^4(\sum w_e^2)^2)\). The current split is finite, includes the compensating loss, and at fixed nonzero \(t\) has an \(O(t^4)\) remainder mass, not a gain in \(\epsilon\) for it.

## 3. A genuine compact neutral control for the part without a frequency gain

Consider **two disjoint** finite 1+1 compact Wilson cylinders with the same fixed spatial circumference \(m\ge3\), independent path measures, and two positive temporal couplings \(b_1,b_2\). This is an exact interacting-measure product control, not a connected four-dimensional isotropic example. The physical Hilbert space of each spatial slice is the character space of the holonomy. As in the [existing compact endpoint control](2026-12-04-wilson-nonhaar-endpoint-score-parity.md#3-a-genuine-compact-wilson-endpoint-odd-control), the physical vacuum and fundamental characters \(1,\chi_1\) have eigenvalues \(1,\lambda(b)=[I_2(b)/I_1(b)]^m\); this follows from expanding the one-plaquette central weight and composing the \(m\) convolutions. The leading pair of states in the product is \((1,0),(0,1)\), with common positive energy when \(b_1=b_2\) (the indices are highest weights). The ratio \(I_2/I_1\) is the mean of the unit quaternion scalar under \(e^{b x}\) Haar and is strictly increasing by differentiation (nonzero variance). Thus unequal nearby \(b_1,b_2\) give a genuine arbitrarily small **nonzero** energy difference of two physical singlets. The original periods, volume and spacing are fixed in this comparison.

On each circle vary one link along the Haar gradient of \(\chi_1\) of that circle's holonomy; keep the other links fixed. This is gauge equivariant, and use its exact half-density flow at small real \(t\). On the vacuum \(L1=(-3/2)\chi_1\) for the unit round \(S^3\) metric. Consequently the fundamental-to-vacuum matrix element of the conjugated actual \(d\)-step transfer on that circle is \(-3t(1-\lambda(b)^d)/2+o_b(t)\), real with the same value in the reverse order. This is an ordinary strong derivative on smooth characters; no analytic expansion in the coupling is needed. In the product, the conjugated slab is the tensor product of the two changed slabs. Between \((1,0)\) and \((0,1)\) its entry is the product of these off-diagonal elements. The unshifted slab and the entire coherent term \([J,A^d]\) have zero entry here at equal couplings; at unequal couplings the latter is bounded in magnitude by \(|\lambda(b_1)^d-\lambda(b_2)^d|\). The product entry at equality is strictly nonzero for every sufficiently small fixed nonzero \(t\), since its leading coefficient is \(9(1-\lambda(b)^d)^2/4\). Coupling continuity at \(b>0\) follows, for example, from the uniformly convergent central-character series on compact coupling intervals, including for the finite original-period denominator. Thus as \(b_2\to b_1\) through unequal values, \(R\) carries a weight bounded below by a positive constant (of order \(t^4\) for small fixed \(t\)) inside a shrinking positive-frequency shell. Set the tent cutoff at twice the selected difference to retain half of this mass. Subtracting the full exact zero-frequency plateau at each unequal regulator does not remove it. The same second-order obstruction survives even-in-\(t\) averaging. It is not an approximation by a finite toy transfer, though it is only a two-component lower-dimensional comparator.

## Disposition

The **finite** equal-endpoint mechanism pays a genuine original-period nonlinear remainder in source-independent slab units, but only the explicit commutator has a detuning gain. In an actual Wilson control the remaining neutral intermediate return saturates the small-deformation order without decaying at small positive Bohr difference. Do not substitute finite full-path conjugation or restoration of normalization for an infrared estimate. The next genuine opportunity is to show, for the **selected native** terminal readout, a source-weighted cancellation or higher-order bound on the real intermediate return at fixed physical scales, or pivot to directly interacting magnetic propagation. The argument also does not infer a threshold from a finite inverse moment, from a spectral plateau, or from tests shared by Maxwell / logarithmically soft comparators. It makes no claims about dense state coverage, arbitrary terminal refinement or the complete native inverse-5/2 moment.

[Exact fixture](verify-wilson-finite-endpoint-drift.mjs): 120 orthogonal rational transfer blocks and split identities, 600 norm-bound checks, 1,620 intermediate-channel identities, 600 exact equal-energy cancellations, and 30 independent polynomial character-generator checks. Fixtures are not simulations of a Wilson spectrum or an external referee review.
