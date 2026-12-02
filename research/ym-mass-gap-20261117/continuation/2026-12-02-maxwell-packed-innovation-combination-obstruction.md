# A neutral Maxwell mode prevents scale-free combination of packed-link innovations

**2026-12-02 | Research only | Parent 8493bb87d9deb76ba2220bf0bbe280d1c57218a5.** This directly tests the proposed step from [true Wilson packed innovation](2026-12-02-actual-distant-endpoint-innovation.md) to joint control of the inactive exterior. A fully gauge-quotiented Gaussian control has a unit-variance neutral variable whose **sum** of packed-tube innovations is only of order \(a^2\). The comparison is not a statement about the compact Wilson law.

## Same tubular observations on a genuine gauge quotient

On a fixed physical four-torus with mesh \(a\), use noncompact Maxwell links \(A\), the finite real vector space of one-forms modulo lattice gradients and constant harmonic one-forms. Use centered Gaussian density proportional to \(\exp[-\beta\|dA\|^2/2]\) on this quotient, represented by its orthogonal complement. This removes only the flat zero directions. There is no unphysical gauge-fixed longitudinal observable in the test below. For a fixed packing \(I\) of spatial links repeated through **every** normal slice, observe the inactive coordinates modulo the restrictions of the same gradient and harmonic space; call the observation \(H_I\). In each spatial plaquette at most one link is in \(I\). A finite partition into spatial packings is possible by bounded-degree coloring; there is no requirement to observe a nearby complete slice.

The kernel of the observation consists exactly of classes with representatives supported in \(I\): subtract the gradient-plus-harmonic vector that supplies the observed restriction. That representative is unique because on \(I\)
\[
        \|d_{\rm sp}A_I\|^2=4\|A_I\|^2
\]
(each spatial link belongs to four incident spatial faces and no face contains two distinct active terms). Hence the Gaussian conditional fiber has precision \(\beta d_I^*d_I\) on the full real space of those restricted variables. Its eigenvalues are between \(4\beta\) and \(C\beta\) by spatial incidence and bounded normal degree, independently of tube lengths, number, or boundary fields. No weak-correlation assumption is used for the marginal on different packings.

## Exact quadratic innovation of a normalized physical-scale mode

Take a real unit \(\ell^2\) Fourier test \(\phi\) polarized in spatial direction 2 with nonzero fixed physical momentum along axis 1 and zero in the other directions. Its pairing is transverse and orthogonal to the discarded flat space; equivalently it is a Fourier probe of the \(12\) curvature divided by a nonzero discrete momentum component. Set
\[
  \lambda=4\sin^2(ap_1/2)\asymp a^2,\qquad
  X=\sqrt{\beta\lambda}\langle A,\phi\rangle,\qquad Y=(X^2-1)/\sqrt2 .
\]
The true \(X\) is standard normal, and \(Y\) has norm one, mean zero, and is even in the field. The conditional variance \(v_I=\operatorname{Var}(X\mid H_I)\) is deterministic and
\[
     v_I=\lambda\langle \phi_I,(d_I^*d_I)^{-1}\phi_I\rangle
          \asymp\lambda\|\phi_I\|^2 .
\]
For a packing repeated through the entire normal period the restricted \(\phi_I\) is constant along each active tube, so the normal derivative cost vanishes on it and \(v_I=\lambda\|\phi_I\|^2/4\) exactly. The conditional mean of \(X\) is Gaussian of variance \(1-v_I\). Conditional Gaussian fourth moments give
\[
  \|(1-E_{H_I})Y\|^2=E\operatorname{Var}(Y\mid H_I)
                   =2v_I-v_I^2 .
\]
Summing over a fixed partition of spatial link slots gives total \(\Theta(a^2)\) because the \(\|\phi_I\|^2\) sum to one. Thus even a gauge-invariant neutral scalar requires a combining factor at least \(c a^{-2}\) in an inequality bounding its variance by the sum of local tube innovations. For the corresponding averaged conditional-expectation sampler the Rayleigh quotient is at most \(C a^2\). This statement is independent of the normalization of \(\beta\).

The same conclusion holds after adding a fixed positive Gaussian transverse mass: include the quotient-space quadratic form \(\beta a^2 m^2\|P_{\rm quot}A\|^2/2\) in the exponent, where \(P_{\rm quot}\) is orthogonal projection to the quotient representative. The full eigenvalue changes to \(\lambda+a^2m^2\) and the fiber precision still has the same uniform lower and upper bounds. The same neutral calculation therefore gives \(\Theta(a^2)\) for the **local sampler** even in this comparator with positive transverse mass. It is important that the mass is a quotient form, not a gauge-dependent raw link mass.

## What this rules out

The true Wilson \(O(aE_{\rm phys})\) packed-innovation estimates cannot be turned into a useful physical trace bound by assuming scale-free combination of these observations. Even for exactly quadratic gauge fields such a combining factor can cost two powers of the mesh, and its order alone does not distinguish massless and massive propagation. This is a different statement from the fixed-physical-box mixing criterion in [Bhattacharjee–Bhattacharya–Lockwood–Romanov](https://hexagonmath.org/pdf/2610.00341v5) and consistent with their single-line obstruction. A collective fixed-physical observation, a sharper source-weighted crossing estimate, or actual interaction-specific information is needed. The neutral test is a Maxwell comparator, not the pinned stress trace. Nothing is inferred about the compact Wilson gap or its missing moment.

Independent internal review checked the quotient fiber, exact radial conditional precision and the neutral Gaussian square variance. [56 Fourier and variance controls](2026-12-02-verify-maxwell-packed-combination.mjs) check normalization and the scale (the mass example checks its leading scaling, not an exact finite masked mass correction).
