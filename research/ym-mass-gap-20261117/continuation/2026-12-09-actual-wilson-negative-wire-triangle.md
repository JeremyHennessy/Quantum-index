# Negative consecutive-wire triangle in the actual compact Wilson law

December 9 UTC · Track A C/D1 · a new actual-law sign estimate in a fixed physical corridor. The [full pair-law counterexample](2026-12-09-wire-pair-law-signed-triangle-obstruction.md) showed with abstract positive frames that signed triangles matter. Here a particular negative three-seam coefficient exists in the **actual isotropic SU(2) Wilson transfer** and has a nonzero, uniform relative limit after explicitly separating the original Taylor tag weights. The remaining unmarked arc may have any length. This does not assert sizeable total probability for these tags or identify their contribution to the chosen stress-trace source.

## 1. Three genuine tags

Use the spatial 3-torus and the actual original [compact Wilson positive frame](2026-12-09-positive-ambient-wilson-wires.md), \(A=T/\|T\|\), \(B_u=b_u|F_u\rangle\langle F_u|\), \(F_u=M O_u\), with \(b_u>0\). The underlying physical transfer is [Lüscher's](https://doi.org/10.1007/BF01614090). Let \(M^2=\exp(\beta\sum_{\text{spatial }p}\Re U_p)\), with an immaterial scalar if using the action convention. Let \(\gamma\) be a simple contractible spatial rectangle containing a straight segment of fixed positive physical length. In its interior choose \(k\gtrsim a^{-1}\) marked links, none sharing a spatial or temporal plaquette. For a straight nonwrapping segment the collinear links themselves are allowed, since a plaquette has at most one edge on that straight segment.

Allow any fixed frame-word filler \(O_\tau\), provided it avoids these particular links; all its other dependencies may overlap the remaining parts of \(\gamma\) and may have arbitrary degrees. Use **two copies** of its circuits so \(H=O_\tau^2\ge0\). Put \(x=\Re U_\gamma\) and select the three actual tag words
\[
 O_i=H,\qquad O_j=H p(x),\qquad O_k=H q(x),
 \qquad p(x)=2x^2-1,\quad q(x)=x^4 .
\]
The middle factor is the normalized trace of a **single** circuit traversing \(\gamma\) twice consecutively; it is not two independent copies. The final factor has four separate traversals as four strand circuits. Each word is realized by appending separate labeled strands and pairing their ends in the prescribed order, exactly as in the physical frame construction. Even filler circuits and contractible extras leave all three tags in the same neutral winding class. The empty filler is allowed. Their actual coefficients \(b_i,b_j,b_k\) need not be equal and are never replaced by artificial sign weights.

At original \(N\ge4\), expand three consecutive temporal seams, leave \(s=N-3\) actual steps unexpanded, and keep \(Z=\Tr A^N\). The exact signed coefficient and its positive baseline are
\[
 D_{ijk}=\frac{b_i b_j b_k}{Z}\langle F_i,F_j\rangle\langle F_j,F_k\rangle
                         \langle F_k,A^s F_i\rangle,\qquad
 D_{iii}=\frac{b_i^3}{Z}\langle F_i,F_i\rangle^2\langle F_i,A^sF_i\rangle .
\]
The baseline is positive: \(H\) is nonnegative and nonzero near identity, and the genuine integration kernel at a positive clock is positive. Only genuine blank clock powers enter; no approximation by projection on the vacuum. These are coefficients of the expansion, not assumed probabilities.

## 2. Pay the sign in the original relative normalization

There are three factors in the stripped ratio
\[
 R=\frac{b_i^2}{b_j b_k}\frac{D_{ijk}}{D_{iii}}
   =E_{\mu_{\rm sl}}p(x)\ E_{\mu_{\rm sl}}[p(x)q(x)]\ E_{\mu_{\rm arc}}q(x).
\]
Here \(\mu_{\rm sl}\) is the spatial magnetic slice law reweighted by \(H^2\), and \(\mu_{\rm arc}\) is the actual open \(s\)-step Wilson arc with original nonnegative \(F_i\) factors on both ends. The last expectation inserts \(q(x)\) in the endpoint that reads \(F_k\). In particular it is **not** replaced by the corresponding one-slice expectation or an independent time endpoint.

Condition on everything except the selected links on the tested slice. In the slice law these links occur in at most four spatial plaquettes each; the filler \(H^2\) is part of the retained exterior. In the arc law (with actual integrating temporal links restored), the endpoint magnetic factors combine to \(M^2\); the marked links occur in the four spatial faces and in the adjacent temporal layer with its original half-space boundary. The other endpoint's \(H\) is independent of the selected variables because it is a different slice. The same endpoint filler avoids the marks. In both laws the conditional factors are independent one-link von Mises–Fisher densities with staple strength ≤\(6\beta\), the full four-dimensional bound, irrespective of rough fields and except on zero-weight retained exteriors. Spatial half weights cannot increase that bound. No plaquette contains two selected links in either conditioning.

The [original relative corridor estimate](2026-12-08-wilson-macroscopic-corridor-singlet-replacement.md#1-actual-conditional-holonomy-law) uses the exact SU(2) ratios \(I_{n+1}(\kappa)/I_1(\kappa)\) (see [DLMF §10.32](https://dlmf.nist.gov/10.32.E2)). Its proof applies directly to these two conditional laws: the path holonomy through the marked links is a deterministic left/right shift of a product of independent central factors. Multiplying by the fixed retained path closing \(\gamma\) preserves the density distance to Haar. With the same conservative bound in the two laws, the resulting conditional density differs uniformly from Haar by at most
\[
 \epsilon=\sum_{n\ge1}(n+1)^2\exp[-c n k/(1+6\beta)] .
\]
The same inequality remains true after integrating each law's actual, different correlated exterior marginal. There is no replacement of a small raw loop average by a coarse magnetization and no volume factor. The statement is uniform in \(N\), \(H\) satisfying its stated exclusion, and arbitrary retained fields.

For Haar, \(x\) is a coordinate on \(S^3\); \(E x^2=1/4,E x^4=1/8,E x^6=5/64\). Therefore \(E p=-1/2,\ E pq=1/32,\ E q=1/8\). The conditional density bound gives absolute errors at most \(\epsilon,\epsilon/8,\epsilon/8\), respectively, since \(|p|\le1,\ q\ge0\). For \(\epsilon<1/4\) all three signs are fixed, so \(D_{ijk}<0\) on the original compact law. More precisely,
\[
 (1-2\epsilon)(1-4\epsilon)(1-\epsilon)
 \le \frac{R}{-1/512}
 \le (1+2\epsilon)(1+4\epsilon)(1+\epsilon).
\]
On refined pages with \(k\gtrsim a^{-1}\) and \(\beta=O(\log(1/a))\), \(\epsilon\) is smaller than every mesh power. Thus the signed coefficient relative to the stated baseline and *known* Taylor factors approaches \(-1/512\) uniformly, without assuming small Wilson coupling or short unmarked time. It cannot be made positive by rephasing a frame vector: its sign occurs twice in the cyclic product. A blindly nonnegative Markov extension of the exact antipodal two-tag law to these three consecutive tags fails in the real Wilson geometry.

## 3. What remains unpaid

This is a sign and **relative coefficient** theorem, not a lower bound on a typical event probability, since the baseline and specified tag weights may be small with the physical perimeter. Filler avoids the chosen free corridor and is even-doubled; no assertion on arbitrary interfering overlaps or the exact selected normalized local tensor follows. All unmarked phases and actual clock powers remain available and may yet give cancellation for the native source. An alternative positive representation using different variables is not ruled out. The surviving signed multi-mark covariance, original physical source normalization, first inverse-5/2 moment and mass gap remain open. The Maxwell, logarithmically soft, hidden-state, perimeter and rare-relative controls remain in force.

The [verification fixture](verify-actual-wilson-negative-wire-triangle.mjs) checks 48 exact no-shared-face geometries, 204,282 plaquette incidences including the extra endpoint time layer, analytic Haar moments independent of a sampling grid, and 19,305 controlled density perturbations of the three signs and ratio inequality. These checks do not simulate the full compact law. Internal analytic result; separate referee pending. No manuscript, phase gate, production or mass-gap status change.
