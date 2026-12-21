# A weak imbalance lights the slow Wilson center orbit under both native signed scores

December 21 UTC · Track A C/D1 · exact finite spatial isotropic Wilson law and its original time step. This is a falsifier of a **uniform conditional signed cancellation**, not a physical spectral lower bound.

## Original contour and actual marks

Retain the quotient in the [native strip-orbit analysis](2026-12-20-wilson-near-degenerate-orbit-chain.md): flip a fixed nonempty spatial link strip independently at each original time slice, fixing all temporal links and the entire orbit. Exact Haar disintegration yields the nearest-neighbor sign chain on that actual orbit. On the time-constant family its parameters are \(\ell=\beta\sum_{p\in\partial S}W_p\) and \(J=\beta\sum_{e\in S}W_{{\rm temporal},e}\), with \(\beta\) the original coupling and \(W=\operatorname{tr}/2\). Write \(\ell\) for the field, to distinguish it from the original time spacing \(a_t\). The conditional transfer is
\[
 T_{uv}=\exp[Juv+\ell(u+v)/2],\qquad u,v\in\{1,-1\}.
\]
The two actually changing original action marks on a step, up to constants, are the split magnetic site mark \(\ell(u+v)/2\) and the temporal plaquette mark \(Juv\). The half-site allocation is the ordinary derivative of the native time-homogeneous transfer with respect to a change of magnetic coupling localized to that step's two half actions. For \(\alpha,\gamma\in\{1,-1\}\), use the signed contrast \(M=\alpha\ell\,\partial_\ell T+\gamma J\,\partial_J T\); an overall minus only changes the orbit-independent offset or the sign convention. This includes uniform action and the relative spatial/temporal sign. No equation identifies this bare conditional contrast with the complete renormalized physical trace.

Use \(q=e^{-2J}\), \(c=\cosh\ell\), \(s=\sinh\ell\), \(D=\sqrt{s^2+q^2}\). The familiar eigenvalues \(\lambda_\pm=e^J(c\pm D)\) (see [Brian P. Dolan, equations (1)–(4)](https://link.aps.org/pdf/10.1103/PhysRevE.52.4512#page=3); only the transfer calculation is used here) are both positive for \(J>0\). To measure a marked step at its polar midpoint, use \(A=T^{-1/2} M T^{-1/2}\). This preserves the exact original-period two-mark trace: for disjoint marked steps it is the cyclic identity using \(M=T^{1/2}AT^{1/2}\). Adjacent nonoverlapping steps also have the required two half factors; this says nothing about two insertions on the same time step. Orbit-constant additions become identity and do not affect positive transitions.

## Exact conditional transition and a two-sided soft scale

In the real eigenbasis with \(\langle+|Z|-\rangle=-q/D\), \(\langle+|X|-\rangle=s/D\), the traceless part of \(e^{-J}T\) is \(sZ+qX\). Compute
\[
 e^{-J}\partial_\ell T=sI+cZ,\qquad
 \partial_JT=T-2e^J q X,\qquad
 A_{+-}=-\frac{q}{D\sqrt{1-q^2}}\,[\alpha\ell c+2\gamma J s].
\]
In particular darkness at exactly zero field is real. But along \(s=\lambda q\), with \(\lambda\) in any fixed compact subinterval of \((0,\infty)\) and \(J\to\infty\), the conditional gap in original log-step units is
\[
 a_t\omega=2\operatorname{atanh}(D/c)\asymp q,
 \qquad |A_{+-}|\asymp Jq .
\]
The first claim follows since \(D=q\sqrt{1+\lambda^2}\) and \(c=1+O(q^2)\). For the second, the site term in brackets is \(O(q)\) but the bond term is \(2\gamma J\lambda q\), uniformly separated from cancellation for either sign. Even the magnetic site mark *alone* has amplitude comparable to \(q\), not \(q^2\); it also does not retain the exact zero-field darkness at this scale.

This is a genuine family of compact nonflat representative configurations, not an arbitrary two-level operator inserted into Wilson dynamics. On the fixed strip of the earlier note, keep all temporal links at identity and the spatial fields static, so \(J=\beta|S|\). Assign the two boundary walls half-traces \(r+\ell/(2\beta L^2)\) and \(-r+\ell/(2\beta L^2)\) with fixed \(0<r<1\). On every temporal slice they are attainable by the same diagonal subgroup construction; at large \(\beta\) both remain strictly inside \((-1,1)\). Then \(\beta L^2\) times their sum is exactly \(\ell\), including the family \(\ell=\operatorname{arsinh}(\lambda q)\). Holding the spatial box and \(a_t\) fixed separates this test from a continuum assertion. For each fixed parameter and finite periodic observation window positive-measure invariant neighborhoods approximate the finite trace values by continuity, but their mass is not bounded uniformly.

## Why this rules out a proposed shortcut

For a fixed original positive period \(B=Na_t\) the original conditional weights are \(w_\pm=\lambda_\pm^N/{\rm Tr}(T^N)\); \(w_+-w_-=\tanh(B\omega/2)\). The genuine conditional dissipative line of this source, before any average of retained data, has the weight
\[
 (w_+-w_-)|A_{+-}|^2\asymp B J^2 q^3/a_t .
\]
With fixed \(a_t,B\), dividing that line by \(\omega^5\) costs order \(J^2/q^2\). Even the isolated site part pays order \(1/q^2\). A fixed spatial volume normalization multiplies by a fixed constant. Therefore boundedness, exact cancellation at zero field, or even a bounded conditional density of \(\ell\) is not an adequate **upper-bound argument**: the width of the dangerous interval is order \(q\), and merely pricing it by that width leaves a possible \(J^2/q\) in an absolute conditional inverse-moment estimate. A density upper bound does not imply any lower bound. This scale calculation pinpoints the extra cost a successful positive source-weighted domination would have to pay (or the contribution that must be removed by a justified signed ambient argument). It does not supply the actual Wilson probabilities.

The conditional transfer eigenvalues are not eigenvalues of the original physical Hamiltonian. Integrating a positive conditional line is not a proved comparison to the physical spectral measure; conditioned mean correlations and time-inhomogeneous orbit statistics remain unpaid. In particular this cannot establish physical gaplessness or contradict a gapped comparator. It rules out a uniform pointwise cancellation on the actual quotient and explains why the exact dark fiber did not solve the retained neutral problem. Stop trying to close the moment by static-strip pointwise cancellation. The next meaningful test is a native estimate on the weighted probability of exponentially small imbalance **jointly** with large coherent temporal coupling, or a physical-source bound that does not disintegrate into these sign fibers.

[Verification replay](verify-wilson-bright-near-neutral-orbit-2026-12-21.mjs) checks 270,750 exact integer identities for the commutators and determinants of the marked transfer and 1,208 floating-point checks of the signed amplitudes and sharp scale. Analytical derivations and the original Wilson embedding are separate. Internal verification only.
