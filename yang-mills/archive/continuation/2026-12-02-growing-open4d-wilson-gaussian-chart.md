# A growing isolated compact 4D Wilson box admits a uniform Gaussian chart comparison

2026-12-02 UTC. This is an actual bare compact SU(2) Wilson probability law with all plaquettes of an **isolated open** four-dimensional cube retained. It is not the law of a window cut out of the periodic construction and not its stopped effective measure.

## Exact axial reference and two tails

Take the integer cube \([0,H]^4\), with all vertices, links and elementary faces wholly in the cube, and bare action \(S(U)=\sum_p(1-\frac12\operatorname{Tr}U_p)\). Gauge-fix the spanning tree of the corner-to-site coordinate-ordered paths. For each noncorner vertex its parent removes one step of its highest-index positive coordinate, so these paths form a tree with \((H+1)^4-1\) links. Product probability Haar on the original links descends exactly to independent Haar on the q remaining links, by the triangular change of variables successively along the tree and left/right Haar invariance on the remaining links. The Wilson energy is unchanged. There are \(4H(H+1)^3\) links and \(6H^2(H+1)^2\) plaquettes, all retained in the action.

Write \(A_e=\log U_e\) in this gauge, principal SU(2) angle, with tree entries zero. Comparing the ordered path to the tail of a positive link followed by that link with the ordered path to its head requires at most \(3H\) elementary commutations of adjacent orthogonal steps. Each yields a conjugate face. Consequently every tree-gauge non-tree link chord is at most \(3H\) times the maximum plaquette chord, globally by compact bi-invariance and the chord triangle inequality. In particular the identity tree field is the only zero-action configuration on this chart and also on the full tree-gauged group. Use the chart \(\max_e|A_e|\le r=\beta^{-2/5}\). Outside it, principal angle and chord are comparable on [0,π], so \(\beta S\ge c\beta r^2/H^2=c\beta^{1/5}/H^2\).

A lower bound for the Wilson partition comes from all chord logs \(|A_e|\le c_0/\sqrt{\beta}\): the action times β is at most C times the number of faces, and product Haar mass is at least \(\exp[-C H^4\log(2+\beta)]\). Thus
\[
 \Pr_W(\text{outside chart})
 \le \exp[-c \beta^{1/5}/H^2+C H^4\log(2+\beta)] .
\]
For \(H\le C_0(\log\beta)^K\), fixed \(C_0,K\), this is eventually exponentially small in \(\beta^{1/5}/H^2\).

For comparison let G be the real Gaussian on all **tree-zero link log coordinates** with density proportional to \(\exp[-\frac\beta2\|dA\|^2]\), independently for three real components. Here d is the full open-box oriented coboundary. It is injective on the tree-zero coordinates: the linear version of the same swap proof writes each such edge field as a sum of at most \(3H\) signed curl components. Moreover its image is the full exact-curvature space: any edge vector can be made tree-zero by subtracting its discrete gradient, preserving d. Hence \(dA\) has covariance \(\beta^{-1}P_{\operatorname{im}d}\), as in the [shared-field Gaussian control](2026-12-02-gaussian-shared-flux-and-chart-tail.md), now with open boundary. Each individual edge coordinate has variance at most \(C H^2/\beta\) by the linear swap relation. A union of Gaussian tails gives a chart failure bound \(C H^4\exp[-c\beta^{1/5}/H^2]\).

## Relative density inside the chart

With all four logs small, the face holonomy logarithm is its linear oriented sum plus \(O(r^2)\), uniformly in the face. Using \(1-\cos s=s^2/2+O(s^4)\), the face discrepancy from \(\frac12 |(dA)_p|^2\) is \(O(r^3)\). The unnormalized action error times β is thus \(O(\beta H^4 r^3)=O(H^4\beta^{-1/5})\). Haar in exponential coordinates has density \(j_0(\sin|A|/|A|)^2\) on the injective local chart, so after removing \(j_0^q\) the log Jacobian error is \(O(H^4 r^2)\). Denote the combined bound by \(\Delta=C H^4\beta^{-1/5}\).

The unnormalized densities compare within \(e^{\pm\Delta}\) after removing the constant. Normalization on the chart only adds another such factor, so their **chart-conditioned** normalized densities compare within \(e^{\pm 2\Delta}\). The two just-proved outside-chart probabilities then compare unconditioned event probabilities by factors \(e^{O(\Delta)}\) on the chart plus the explicit additive exceptions. This is a statement about normalized measures; it does not approximate the non-small angles by a Gaussian or exchange limits in an extensive volume.

## Transfer of the local joint screen in this actual compact control

For plaquettes in the small chart, compact chord differs from \(\|(dA)_q\|\) by \(O(r^2)\). For the [common-root transported log circulation](2026-12-02-intrinsic-calm-chart-circulation.md) of a smaller \(L\times L\) patch inside the cube, the error from \(\langle \zeta_p,dA\rangle\) is \(O(H^2 r^2)\): the loop length and transport length are both O(H), and the two BCH/conjugation errors are quadratic in r. The same estimate holds for its actual close-to-flat predicted chord compared to the linear circulation norm when the patch and connector stencils fit inside the box. The scale clock used in the prior conditional calculation permits \(H\lesssim JL\) with \(L\le\log\widehat\beta\), \(J^2=O(\log L)\), so \(H\) is polylogarithmic in a bare β comparable to that hatted value. At the chart and circulation target thresholds from the Gaussian note these errors are negligible.

Concretely for M disjoint padded boxes contained in this one open cube, comparison and the exact curvature projection imply a bound of the form
\[
 \Pr_W(\text{a compact small-chart warning or a circulation failure in every box})
 \le e^{O(\Delta)}
     [C(H+1)^4e^{-c\beta\epsilon^2}+6e^{-c\beta J^2u^2}]^M
     +O(e^{-c\beta^{1/5}/H^2}),
\]
when the two pointwise comparison errors are below fixed fractions of the respective thresholds \(\epsilon,u\). The probability concerns the isolated compact cube only. The Gaussian joint step uses the open curvature projection, no periodic Fourier lower bound and no independence of its fields across boxes. The chart exceptional term is for the containing cube and does not multiply over boxes.

The [exact cube-accounting and quaternion swap fixture](2026-12-02-open4d-axial-chart-fixture.mjs) checks four four-dimensional boxes; independent review checked the two tails, measure normalization and scope. The missing physical input is a local comparison for the actual volume-conditioned or blocked law with its exterior. A blanket open-boundary replacement would erase genuine neutral connections. This compact benchmark does not produce a forced-gas ratio, a common trace decay estimate or a mass gap.
