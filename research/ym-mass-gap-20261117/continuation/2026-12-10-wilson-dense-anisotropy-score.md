# An exact dense Wilson link elimination and a source-weighted anisotropy score

December 10 UTC · Track A C/D1 · base c3d113ab52d6087e877bc65846f5519c607fc974.

**Result.** In four dimensions a fixed parity mask lets the exact Wilson conditional law integrate one quarter of all raw links at once, with **every plaquette** incident to precisely one eliminated link on even pages. On all pages with a nonwrapping buffer the same identity applies after keeping the geometric seam. The complete exterior action is explicit. For any literal local affine anisotropy score, including mixed spatial/temporal signed weights, its retained mean is an explicit weighted six-staple loop score with a removable constant and \(O(\beta^{-3})\) bare error per star. When paired against a spatially or temporally separated, physically normalized native source, reflection positivity pays the error by a separated native anchor, not by a coincident ultraviolet norm. This is an interacting source-weighted reduction at a fixed physical separation, not a bound on propagation in the retained action.

## 1. A disjoint conditional integration that hits every Wilson term

For a raw link \((x,i)\) let its four parity bits be the vertices \(v,v\oplus2^i\) of the unit four-cube. Select the link exactly when the unoriented parity edge lies in
\[
 \mathcal M=\{01,\ 2{:}6,\ 3{:}11,\ 4{:}12,\ 5{:}7,\ 8{:}10,\ 9{:}13,\ 14{:}15\},
\]
where \(01\) means the pair \(0,1\), and direction \(i\) uses binary weight \(2^i\), \(i=0,1,2,3\). The pairs form a perfect matching, and each of the 24 square faces of the four-cube contains precisely one listed edge. To check the face claim, no face contains two of them: the endpoints of different matched edges are disjoint, and parallel matched edges in each fixed direction have transverse three-bit strings differing in all three coordinates. Thus no two matched edges are opposite in a two-face; the eight edges each touch three faces, exhausting all 24. On an even-sided torus every lifted plaquette therefore contains exactly one selected raw link (assume each side at least four so raw incidence does not alias). Exactly one positive edge is selected at each parity vertex, hence one quarter of the raw links, not just a vanishing line or collar.

On odd sides choose a coordinate seam and do not eliminate any raw link in a seam-crossing plaquette. This only changes the selection, never the Wilson action. Crossing plaquettes then have zero selected links, all other plaquettes have at most one, and every buffered interior plaquette still has one. The unhit action terms stay in the retained marginal. All estimates below concern the full six-plaquette stars of selected links, and a fixed physical marked region fitting in a nonwrapping buffer can stay away from the seam. This extension does not require that the entire lattice or period be even.

Given all retained links \(B\), the selected variables \(U_e\in S^3\cong SU(2)\) are conditionally independent under the **unmodified** Wilson law. For a selected star choose its six unit quaternions \(v_i=v_i(B)\) oriented so that the normalized real plaquette trace is \(U_e\cdot v_i\). This is just cyclicity and the symmetry \(\Re g^{-1}=\Re g\); \(v_i\) is the signed three-edge staple oriented like \(U_e\). Set \(K=\sum_i v_i,\ R=|K|,\ n=K/R\) when \(R>0\). Then
\[
 \rho(B)\propto
 e^{\beta\sum_{\mathrm{unhit}\ p}w_p(B)}
 \prod_{e\ {\rm selected}} z(\beta R_e),\qquad
 z(x)=\int_{S^3}e^{x u_0}\,du .
\]
Haar is normalized on each sphere and on the retained links. Every original Wilson plaquette occurs once in the displayed formula. The effective exterior is not product Haar and the staple vectors of different stars are not independent. The local heat-bath distribution is classical (compare [Creutz, Phys. Rev. D 21, 2308](https://doi.org/10.1103/PhysRevD.21.2308)); here the exact plaquette partition fixes **which complete exterior model and signed score** are being used.

## 2. Exact gauge-invariant score and its uniformly small thermal correction

Let \(a_p\) be arbitrary real deterministic weights in an affine perturbation of the original action (for example different temporal and spatial coefficients and a spatial test). For one selected star write \(a=(a_1,\ldots,a_6),\ \bar a=\frac16\sum_i a_i,\ a_i^0=a_i-\bar a,\ A=\sum_i a_i v_i\). Define the literal raw score \(W_a=\sum_i a_i(1-U_e\cdot v_i)\). With \(m(x)=z'(x)/z(x)\), the exact projected contribution is
\[
 H_a(B)=E[W_a\mid B]=\sum_i a_i-m(\beta R)\,A\cdot n .
\]
Define \(D_{ij}=|v_i-v_j|^2=2(1-\Re(v_i v_j^{-1}))\) and \(d=6-R\). These are gauge-invariant functions of the retained links; \(v_i v_j^{-1}\) is a closed path of at most six edges at the staple endpoint. The exact algebra gives
\[
 d=\frac{\sum_{i<j}D_{ij}}{6+R},\qquad
 V_{a^0}:=-\sum_i a_i^0 v_i\cdot n
     =\frac{1}{2R}\sum_{i<j}(a_i^0+a_j^0)D_{ij}.
\]
Indeed \(K\cdot v_i=6-\tfrac12\sum_jD_{ij}\) and the balanced coefficients sum to zero. At \(R=0\) set \(V_{a^0}=0\) as a bounded convention; \(m(0)=0\) makes the formula for \(H_a\) exact there. Thus with \(G_\beta(R)=R[1-m(\beta R)]\),
\[
 H_a=\bar a[d+G_\beta(R)]+m(\beta R)V_{a^0}.
\]
The entire coupled conditional expectation survives. Neither signed anisotropy nor aligned uniform curvature is assumed averaged away.

Write the exterior-only comparison
\[
 \widetilde H_a=\bar a\,d+m(6\beta)V_{a^0}.
\]
For any fixed \(1\le p<\infty\), uniformly in eligible original bare volumes and in the deterministic weights,
\[
 \big\|H_a-\bar a\,G_\beta(6)-\widetilde H_a\big\|_{L^p(P_B)}
          \le C_p \|a\|_\infty\,\beta^{-3}.
\]
To obtain it use the true [joint scaled Wilson face moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md), retaining the original marginal \(P_B\). For every value of the selected link \(U_e\),
\[
 D_{ij}\le2(|v_i-U_e|^2+|v_j-U_e|^2)
        =4[(1-U_e\cdot v_i)+(1-U_e\cdot v_j)].
\]
So \(d\le C\sum_i h_i\) pointwise in the full law, giving \(\|d\|_p\le C_p/\beta\) and \(P_B(R<3)\le Ce^{-c\beta}\); this is not a bound under an independent staple law. On \(3\le R\le6\), \(|V_{a^0}|\le C\|a\|_\infty d\). For the exact radial density let \(Y=x(1-u_0)\); it has density proportional to \(y^{1/2}e^{-y}(1-y/(2x))^{1/2}\) on \([0,2x]\). Expansion on \(y\le x\) with exponential remainder on \(y>x\) yields \(E Y=3/2+O(x^{-1})\), \(\operatorname{Var}Y=3/2+O(x^{-1})\); retaining the next term gives \(E Y=3/2-3/(8x)+O(x^{-2})\), \(\operatorname{Var}Y=3/2-3/(4x)+O(x^{-2})\). These follow by tilting the gamma integrals by \(1-y/(4x)+O(y^2/x^2)\) and dividing by the tilted normalizer. Therefore \(m'(x)=\operatorname{Var}Y/x^2=O(x^{-2})\) and
\[
 G_\beta'(R)=1-m(\beta R)-\beta R m'(\beta R)
   =\frac{3}{8\beta^2R^2}+O(\beta^{-3})
\]
on this compact radius range. The uniform-direction projected correction differs from its \(R=6\) constant by \(O(\|a\|_\infty\beta^{-2} d)\); the balanced-direction correction is \(O(\|a\|_\infty\beta^{-1}d^2)\). Both have the \(L^p\) estimate stated. On \(R<3\) use bounded compact observables, \(|V_{a^0}|\le\sum|a_i^0|\), and the exact exponential probability. No high-pass deletion of the retained \(d\) or \(V_{a^0}\) occurs. In a deterministic exterior with \(R=6-c/\beta\) (five unchanged staples and one turned slightly), the uniform \(G_\beta(R)-G_\beta(6)\sim -c/(96\beta^3)\), so the pointwise leading correction at this thermal scale is real. This is not an actual-law lower bound for remote response.

There is also a sharp conditional mixed check. For a signed balanced direction \(a^0\) and a uniform direction, the conditional covariance of the **thermal** scores is
\[
 \operatorname{Cov}(\beta W_{\boldsymbol1},\beta W_{a^0}\mid B)
       =-\beta^2 R\,m'(\beta R)\,V_{a^0}.
\]
This follows directly from the radial covariance of \(U_e\), or from the mixed derivative of \(\log z(\|\beta K+\beta s K+\beta t A^0\|)\) at zero. It has ambient \(L^p\) norm \(O_p(\|a\|_\infty/\beta)\): the uniform score tests only the radial \(m'\) and the signed radial overlap is itself \(O(\|a\|_\infty d)\). Distinct selected stars have exactly zero conditional covariance; one must keep their exterior-mean covariance. This estimate uses affine perturbations, not log paths adding an unaccounted second derivative of the couplings.

## 3. Remote native-source pairing, without a coincident thermal norm

Choose a coordinate site reflection \(\vartheta\) with nonzero physical clearance on the already reflection-positive compatible pages; the conditional incidence identity alone does not require this choice. Let \(F\) be the full fixed real normalized native scalar trace or an even diagonal component, supported entirely in the negative half. Positive cut stencils must include **all** links of the relevant stars in the opposite half; only such stars are used. Hold the token and its running normalization at the original chosen page when varying the action. Write the actual remote Wilson score \(W=\sum_e W_{a_e}\) and \(\widetilde W=\sum_e\widetilde H_{a_e}\). If unhit plaquettes are needed, include their original contributions in both \(W\) and \(\widetilde W\); below they are already retained. The original product conditional independence gives
\[
 \operatorname{Cov}(F,W)=\operatorname{Cov}\!\left(E[F\mid B],\sum_e H_{a_e}\right).
\]
For a retained function the conditional expectation on the first leg is only a bookkeeping step: \(\operatorname{Cov}(E[F\mid B],D(B))=\operatorname{Cov}(F,D(B))\). Thus no independent or flat exterior is substituted. Center \(F\) and the local residual \(D=\sum_e(H_{a_e}-\bar a_e G_\beta(6)-\widetilde H_{a_e})\) in the actual law. They lie in opposite half algebras. By original Wilson reflection positivity and the previous \(L^2\) estimate,
\[
 \big|\operatorname{Cov}(F,W)-\operatorname{Cov}(F,\widetilde W)\big|
 \le \sqrt{\operatorname{Cov}(F,\vartheta F)}\,\|D-ED\|_2
 \le C\beta^{-3}\sqrt{\operatorname{Cov}(F,\vartheta F)}
                  \sum_e\|a_e\|_\infty .
\]
The reflection of the original marginal may move the mask; no separate reflection positivity, translation invariance, or source normalization of a new exterior law is assumed. The cost is the full separated normalized anchor, including its actual mean subtraction, not \(E[F^2]\). The same equation applies to a product of fixed mutually separated native marks on the negative side, whose reflected anchor is a genuine separated four- or multi-source test. This is also a bound on the error in a first action derivative of these mark expectations (with frozen marks) in the original law. The exact derivative sign depends on whether the score is inserted as an action cost or exponent.

For a thermal comparison use \(a_p=\beta a_{\rm mesh}^4 f(a_{\rm mesh}p)\times\) a bounded orientation weight. At fixed compact physical support the sum of star maxima is \(O(\beta)\); thus the error in pairing with a normalized native endpoint is \(O(\beta^{-2})\) given its separated anchor. This survives arbitrary refinement within compatible logarithmic-coupling pages, with no growing volume factor beyond the physical weight sum. A bare estimate is not proof at *both* physical stress ends: replacing this action coefficient by a literal grade-four multiplier of order \(a_{\rm mesh}^{-4+o(1)}\), or replacing the chosen section by an unproved bare score, is not justified. The bound compares actual retained linear responses; it does not claim pairwise transfer-matrix cancellation for all frequencies.

## Scope and verified control

The full original dense quotient is now explicit and has a small remotely source-weighted correction for an actual action-variation source. Its leading two terms are still genuine retained loop differences in a coupled, generally wide-support exterior. A massless Abelian analogue integrates linear variables to an exact effective quadratic form but retains long-range propagation. Coherent non-Abelian curvature need not make \(d\) small compared with \(\beta^{-1}\); the bound deliberately leaves it. No physical low-energy weight, complete normalized stress identification, common gap, numerical Wilson ensemble or external review is claimed.

The [fixture](verify-wilson-dense-anisotropy-score.mjs) checked 56,262 exact assertions on even/odd periodic face incidence, the seam mask, quaternion staple geometry and the weighted sign identity; 120 floating checks test the radial derivatives and sharp calibrated scale against direct gamma-density quadrature. No mutation of a stored configuration or production setting occurred. Next attack the covariance of the **actual retained loops** from the displayed explicit marginal, including marks that couple different retained stars, or identify the controlled native component of this score before trying to charge the original mixed forward spectral shell.
