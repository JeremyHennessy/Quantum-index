# A local Wilson contact audit for the first higher scalar Hessian

**2026-12-02 | Research-only | Parent 7b4e7fae12c3223b1bb1108a623f489e52adffdb.** This addresses the rough–rough limitation of the [actual smeared adjoint estimate](2026-12-02-native-source-smeared-rough-direction.md). It supplies a concrete necessary on-shell coefficient test for the exact chosen native stencil and an actual Wilson contact obstruction for an explicit compatible correction. It does not evaluate the unknown coefficient or give a physical correlation upper.

## What a local Wilson score would have to satisfy

Write the unscaled Wilson action \(S=\sum_p(1-\operatorname{Re}U_p)\). On any finite nonwrapping placement, let \(X_\beta\) be a real gauge-covariant right-link vector field on a **uniformly fixed** finite stencil, transported with the anchor. For the usual Haar divergence let
\[
  \mathcal N_\beta X_\beta=DS\cdot X_\beta-\beta^{-1}\operatorname{div}_{\rm Haar} X_\beta .
\]
Haar integration against the actual Wilson weight gives \(E[(\mathcal N_\beta X_\beta)G]=\beta^{-1}E[X_\beta\cdot DG]\), so this is truly contact against disjoint probes. We ask only whether a fixed scalar cutoff defect can **equal** a score of this bounded local type, up to a constant and a finitely supported lattice divergence (or errors tending to zero in its quadratic symbol). Mere equality of two different observables in some separated correlators is not assumed to be such an identity.

Both \(DS\) and \(X_\beta\) vanish at the all-flat field, the latter by gauge covariance under global conjugation. Thus the quadratic part of \(DS\cdot X_\beta\) there is exactly the product of the Wilson linearized force and the linear jet of \(X_\beta\); nonlinear frame changes only affect higher orders. At zero total momentum, in Laurent Fourier variables \(z=(z_0,\ldots,z_3)\), this Hessian has the form
\[
 M(z)B_\beta(z)+B_\beta(z^{-1})^{\mathsf T}M(z),
\]
up to placement of arguments under the pairing and an immaterial normalization of the Hessian. Here \(M\) is the true linear curl-action matrix from nearest-neighbor Wilson plaquettes. Equivalently in the bilinear evaluation on \(v z^x,u z^{-x}\), each term contains the Wilson force on one of these inputs. There is no Hermitian conjugation of complex \(z\) in this algebraic test. Therefore it vanishes if both test polarizations solve the complexified linear Wilson equation at their reciprocal momenta. A lattice divergence vanishes identically at total momentum zero. If the local \(X_\beta\) are uniformly bounded through three derivatives at the flat chart, the remaining divergence Hessian evaluated at any fixed \(z\in(\mathbb C^\times)^4\) has size at most \(C_z/\beta\). This also gives an explicit necessary growth alternative: a fixed nonzero on-shell test cannot be accounted for by such fixed-stencil scores with sublinear local third-derivative budgets in \(\beta\). This restriction does not cover arbitrary scaling with \(\beta\), genuinely growing support, or nonlocal contact equivalences.

## First higher homogeneous Hessian of the actual scalar defect

Let \(R=\Psi-L-\mathrm{const}\) as in the prior note. In edge-centered Fourier coordinates at zero total momentum, its color-diagonal Hessian is real/symmetric to homogeneous order four. At flat, zero first differential and gauge invariance make the quadratic form factor through finite local linear curls. Constant-curvature matching makes that curl quadratic zero on two constant curvature arrays, so its homogeneous degree-two link symbol vanishes. Inversion kills the odd degrees. For the first possible homogeneous link symbol \(H_4(k)\) the exact gauge identity has leading form \(H_4(k)k=0\), since the edge-centered lattice gradient symbol has leading vector \(k\).

Under signed permutations every diagonal entry has the form
\[
 A k_i^4+B k_i^2\sum_{j\ne i}k_j^2+C\sum_{j\ne i}k_j^4
   +D\sum_{\substack{j<l\\j,l\ne i}}k_j^2k_l^2,
\]
and every off-diagonal \(H_{ij}\) has form
\[
 k_i k_j\bigl[E(k_i^2+k_j^2)+F\sum_{l\ne i,j}k_l^2\bigr].
\]
Comparing \(H_4(k)k=0\) gives \(A=0,\ B=C=-E,\ D=-2F\). The space is two-dimensional. The one combination proportional to \(k^2(k^2 I-kk^{\mathsf T})\) is the leading local drift term (choose the Wilson linear force as linear field correction, since its square has this symbol). It is characterized exactly by \(2C-D=0\). The other direction is detected by \(k=(1,i,0,0)\), polarization \(v=e_2\): the component \(v^{\mathsf T}H_4(k)v=2C-D\) need not vanish. A nonzero value falsifies local Wilson-force removability at this first order; zero only qualifies the leading symbol, not the exact lattice stencil or full nonlinear source. There is a direct way to use this on an actual finite representative: extract the \(e_2\)-polarized, degree-four coefficients along coordinate directions 0 and 1 and test their null combination. The pinned [actual constructor](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Next/FOUNDATIONS/Primary.lean#L97-L107) uses a chosen section; its smooth projection and equivariance guarantees used here do not determine the higher coefficient. No value for the actual chosen \(2C-D\) is asserted.

## An exact finite-lattice on-shell countertest

Use the signed average \(R_*\) of rectangle minus four times the unit square from the preceding note. Put \(\lambda_i=2-z_i-z_i^{-1}\). At quadratic order elongation along \(i\) multiplies the corresponding squared elementary curl by \((1+z_i)(1+z_i^{-1})=4-\lambda_i\). Thus, up to common positive orbit factors, the averaged defect in plane \(ij\) has multiplier \(-(\lambda_i+\lambda_j)\) on its squared curl. At \(z=(-1,3+2\sqrt2,1,1)\), \(\lambda_0=4,\lambda_1=-4,\lambda_2=\lambda_3=0\). The transverse polarization \(v=e_2\) solves the Wilson curl-action equation at both reciprocal momenta: the discrete divergence of \(v\) is zero and \(\sum_i\lambda_i=0\). The defect on this pair is proportional to \(-\lambda_0^2-\lambda_1^2=-32\), strictly nonzero. This algebraic witness is independent of \(\beta\); it is not a growing real field substituted into a Wilson probability law. Thus the explicit signed smooth-null correction cannot be absorbed by the uniformly controlled true local Wilson scores above. Even the exact signed smooth matching plus gauge symmetry and exact first-variation improvement do not supply a local contact cancellation of the remaining rough Hessian. The classical relation to redundant and nonredundant on-shell lattice artifacts is already central in [Lüscher–Weisz](https://bib-pubdb1.desy.de/record/324111); no literature-priority claim is made.

## Effect and limitations

There is an exact test for one proposed path from the full native local stencil to a physically usable proxy; the generic contact-removal shortcut is falsified with actual Wilson Haar IBP, not just a formal smooth jet. A bounded local score that passes this test would still require exact nonlinear matching and control of signed source-weighted remainder. The actual native coefficient and normalized Wilson propagation remain unknown. The argument takes place at the level of local identities and is fully compatible with transverse Maxwell, full-volume precision failure, and hidden low-energy support. No physical-distance decay or inverse moment follows. Shift mechanism to a real stochastic estimate for the surviving rough contribution rather than assuming a removable term.

Independent internal review checked the gauge constraints, exact complex reciprocal-mode contraction and the true contact-score derivative budget. [978 arithmetic checks](2026-12-02-verify-native-source-onshell-audit.mjs) check the polynomial constraints, local drift shape, and exact-null example; not a native coefficient evaluation.
