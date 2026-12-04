# Global symmetry seams are prior art; the local Wilson partial-color seam is genuinely nonreducing

Base e52047408a8c98b18ace7c73c492f33590065f48. Additive Track B audit for frozen Theorem 2. Readiness B (mathematically promising, originality unresolved). No modification to the manuscript.

## Primary-paper comparison

- **Della Morte–Giusti (2009), [arXiv:0806.2601v2 §3, PDF pp. 6–7, (3.3)–(3.12)](https://arxiv.org/pdf/0806.2601v2#page=6).** Their parity action is an exact symmetry of the actual compact Wilson transfer, with projected kernels obtained by even/odd linear combinations of the native kernel. The composition in (3.7)–(3.10) eliminates opposite parities and permits replacing multiple same-parity insertions by one. Equation (3.12) gives an original-period projected path integral. This is direct prior art for projected Wilson seams, ratios and original-period sector decomposition, not an error estimate for deleting a nonreducing projection.
- **Della Morte–Giusti (2011), [arXiv:1012.2562v1 §3, PDF pp. 4–7, (3.6)–(3.18)](https://arxiv.org/pdf/1012.2562v1#page=4).** Generic symmetry-sector matrices have the projective multiplication in (3.7), projected same-period partition traces in (3.8), thick-slice composition in (3.11) and ordinary observables linking different symmetry multiplets in (3.17)–(3.18). This is **also prior art for signed/group-weighted source insertions and thick-slice factorization themselves**, not for a uniform quantitative difference between the original trace and traces with noncommuting partial-color deletions. The ordinary source need not commute; the *projectors* used to propagate the intermediate bands commute with the native transfer by the symmetry hypothesis.
- **Lüscher–Weisz (2001), [arXiv:hep-lat/0108014 §4, PDF pp. 7–8, (4.1)–(4.2)](https://arxiv.org/pdf/hep-lat/0108014#page=7).** The hierarchical equality and variance/effort gain concern estimating the same Polyakov-loop correlation, with the error reduction analysis invoking decay in the slices. These results are not deterministic bounds on the shift of the original-period signed observable when editing its transfer. Do not turn estimation error into compression error.
- **Draper–Gupta** remains the closer cutoff comparator already identified in the [literature register](LITERATURE.md): irrep/site projectors can make genuinely edited transfer seams. Noncommutation by itself does not distinguish all projection-truncation prior art.

## Actual one-mark noncommutation on the invariant midpoint

On a nonaliasing cubic spatial slice (periods at least five suffice) take the frozen theorem's positive normalized midpoint
\[
A=RR^*/\Lambda,\quad R=C^{1/2}\Pi M,\quad
M^2=e^{-\beta S_s},\quad S_s=\sum_{p\ {\rm spatial}}(1-\tfrac12\Re\operatorname{tr}U_p).
\]
Restrict to gauge-invariant \(L^2\) on normalized slice Haar. Here \(A=C^{1/2}M^2 C^{1/2}/\Lambda\), as \(C,M\) commute with the full gauge projector \(\Pi\). For one marked vertex take any nonempty proper subset of the six outgoing carriers and its local diagonal left-spin cutoff \(P=P_J\) onto highest weights at most a finite integer \(J\ge0\); let \(Q=1-P\). This projection commutes with full gauges: at the center the full gauge action conjugates the left diagonal representation and leaves its central spectral projector invariant, and opposite endpoint gauge actions commute with the left actions. The individual subset rotations need not act within the invariant Hilbert space. Product central convolution commutes with these individual rotations and their spectral projectors and is injective for \(\beta>0\): all its link character eigenvalues are strictly positive from the positive Bessel coefficients. The constant function is in \(\operatorname{ran}P\) and is a positive-eigenvalue eigenvector of \(C^{1/2}\).

Write the selected outward variables as \(g\) (one pivot) and \(gZ_e\) (all others); this is a product-Haar change of variables, and the subset rotation acts only on \(g\). Set the relatives and unselected links to identity. A plaquette through the mark comprises either two selected carriers, two unselected carriers, or one of each. Only the last type contributes a nonidentity trace, \(\frac12\Re\operatorname{tr}g=\cos\theta\). Each nonparallel pair of outgoing directions specifies exactly one quadrant; their graph is \(K_{2,2,2}\), connected. Thus the crossing count \(k\) is positive for every allowed subset. All faces not through the mark are unchanged. The restriction of \(M^2\) to this pivot fiber equals \(e^{-t}e^{t\cos\theta}\), \(t=\beta k>0\).

The spin-\(\ell/2\) character coefficient there is \(e^{-t}(I_\ell(t)-I_{\ell+2}(t))=e^{-t}\,2(\ell+1)I_{\ell+1}(t)/t>0\) (SU(2) Weyl integration and the [ordinary Bessel recurrence and integral](https://dlmf.nist.gov/10.29)). Take \(\ell=J+1\). Integrating against that character is continuous in the frozen relative and inactive variables. It stays nonzero on a positive-product-Haar neighborhood, proving \(QM^2\mathbf1\ne0\) in \(L^2\), not just at an exceptional configuration. Since \(Q\) and \(M^2\) preserve the invariant space, this vector is invariant. Consequently
\[
QA\mathbf1=\Lambda^{-1}C^{1/2}QM^2 C^{1/2}\mathbf1\ne0,\qquad [A,P]\ne0 .
\]

The abstract two-step identity
\[
PA^2P-(PAP)^2=PAQAP=(QAP)^*(QAP)
\]
is nonzero positive; the same statement with \(P,Q\) exchanged holds since \(PAQ=(QAP)^*\ne0\). On finite slices these compact transfer operators are trace class. For each integer \(N\ge2\), one even has \(\operatorname{Tr}(PA^NP)>\operatorname{Tr}((PAP)^N)\): in an eigenbasis of \(PAP\) on \(\operatorname{ran}P\), apply strict scalar Jensen for \(x^N\) to each vector's spectral measure for \(A\). At least one such vector \(v\) satisfies \(QAv\ne0\), because \(QAP\ne0\); its spectral measure is not a point mass. The same argument exchanges \(P,Q\). This only compares the unmarked single-end-seamed and repeated-compression traces; it does not say all signed traces differ or supply a lower or an upper estimate for the physically relevant error. The key distinction from commuting global symmetry traces is exact for original Wilson at one admitted mark, every finite cutoff and positive coupling.

## Decision

Projected kernels and symmetry-source formulas are established prior art; so are the abstract return identity and Jensen/minmax machinery. The **quantitative** capped proper-subset angle of the actual interacting transfer and the matched-period error for genuinely edited signed windows remain potential originality candidates. Neither the commutation-dependent papers nor the calculation here settles priority for those estimates. Keep attribution explicit, frozen manuscript and readiness unchanged. The next Track B comparison should test whether the marked rarity plus source clearances follows from a noncommuting transfer truncation result, not simply another exact-symmetry projection. No C/D1 advance or publication claim.

Independent internal referee checked the product-Haar fiber, nonzero character component after restricting to invariant states, positive kinetic eigenvalues, and return identity. [Fixture](verify-symmetry-seam-noncommutation.mjs): 32570 exact star and return checks, including all 62 proper subsets; the finite integer matrices cross-check the abstract return and strict trace facts, not the Wilson spectral numerics.
