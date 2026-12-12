# Uniform local thermal stress suppression from exact compact Wilson time bridges

December 12, 2026 UTC · Track A D1/C · base d60a2e5ab8f2344d292778eb05cbb8517d70c767 · branch-only research.

**Result.** On finite three-dimensional cubic spatial tori in the actual time-refined compact SU(2) Wilson Hamiltonian, at the explicit strong-coupling bound \(\kappa\gamma\le10^{-7}\), the complete centered **signed electric-plus-magnetic local Hamiltonian source** has original-period balanced spectral weight at most \(C\kappa^{-2}e^{-cB/\kappa}\), uniformly in spatial volume, in every spatial momentum, for \(B\ge48\kappa\). The result bounds the entire midpoint weight, not merely the tested low Bohr band. No excited energy leg, diagonal plateau, exterior mean or thermal normalization is removed. It uses the full interacting path, including the Gauss closure, and a local square-integrable path score for the true unbounded electric Laplacian. This is a fixed-spatial-spacing, narrow strong-coupling result after time refinement. It does **not** establish the homogeneous four-dimensional continuum stress bound, its normalization, the missing inverse moment, or the Millennium mass gap.

## 1. Model, source, period, and actual Wilson bridges

Use a finite cubic torus with side lengths at least four and oriented nearest-neighbor link variables \(U_e\in\mathrm{SU}(2)\). A spatial edge occurs in at most four spatial plaquettes; site gauge transformations act at its two endpoints. The Wilson Hamiltonian on the invariant Hilbert space is the restriction of
\[
 H=\frac{1}{2\kappa}\sum_e(-\Delta_e)+\gamma\sum_p(1-w_p),\qquad
 w_p=\Re U_p,\quad \kappa>0,\;\gamma\ge0.
\]
Use the unit quaternion metric on each link, with Casimir \(n(n+2)\) on highest weight \(n\). This is the fixed-volume [Kogut–Susskind Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395) and the native time continuum of the [actual Wilson transfer](2026-11-27-wilson-bridge-hamiltonian-limit.md) in the convention of the [native signed mark](2026-12-12-wilson-electric-guard-light-front.md#3-identify-the-original-signed-one-step-source). Take that time limit at fixed spatial graph and parameters before all estimates below; there is no simultaneous isotropic limit in this proof. At the stated normalization the two original orientations of an electric or magnetic part may enter with any fixed real coefficient.

Let \(S_x\) translate a fixed finite supported sum of electric terms \((-\Delta_e)/(2\kappa)\) and magnetic terms \(\gamma(1-w_p)\); coefficients are arbitrary real, so the complete opposite-sign local Hamiltonian mark is included. Constants depend only on the source support and coefficients, not on volume, period, or couplings in the stated range after extracting the dimensional \(\kappa^{-1}\). Each individual electric term has a positive self-adjoint realization on the compact rotor; the real signed diagonal electric sum is self-adjoint on its spectral multiplication domain and the magnetic part is bounded. At finite graph positive heat pieces smooth every insertion.

Write \(B=M\ell\) with \(M=2\lfloor B/(24\kappa)\rfloor\), so \(M\ge4\) and \(12\kappa\le\ell\le24\kappa\). This is an exact partition of the original period, not a replacement temperature. More generally any even \(M\) and such an \(\ell\) work. Omit the magnetic scalar \(\gamma\,\#p\), which cancels in normalized traces. The compact product Feynman–Kac representation of \(\operatorname{Tr}(\Pi e^{-BH})\), with \(\Pi=\int dg\,R_g\) the exact site Gauss projector, draws the path from its initial slice to the gauge-rotated final slice. On each coarse time block \(j\) let \(Q_{e,j}\) be its starting link and let \(\xi_{e,j}\) be one independent uniform seed representing a free Brownian bridge on that link with the exact 2 endpoints. A standard Borel randomization of the bridge kernels suffices; it is only a disintegration of the original measure and contributes no dynamics to the physical Markov generator or energy. For the final block the right endpoints are the appropriate \(g\)-rotated initial links. Each \(g_v\) itself is a product-Haar variable and is integrated, not fixed. The product reference on all \(Q,\xi,g\) is thus **independent**. Its exact physical probability density, normalized by the true path partition, is proportional to the product of:
\[
 k_\ell(Q_{e,j},Q_{e,j+1}^{(g)})\quad(e,j),\qquad
 \exp\{\gamma\int_{j\ell}^{(j+1)\ell} w_p(U(t))\,dt\}\quad(p,j).
 \tag{1}
\]
Here \(k_t\) is the free heat kernel with generator \(\Delta/(2\kappa)\); the superscript \(g\) matters only at the final seam. There are no signed probability factors in (1). This product includes the **true** interacting bridge likelihood, not a Gaussian replacement of the compact Wilson field and not a path given an assumed independent exterior.

## 2. Include the Gauss seam in the weak interaction graph

The normalized Haar heat kernel satisfies
\[
 \sup_{x,y}|k_t(x,y)-1|\le\sum_{n\ge1}(n+1)^2 e^{-tn(n+2)/(2\kappa)}
 \le 5 e^{-3t/(2\kappa)}\quad(t\ge6\kappa).
\]
The second bound follows from \(n(n+2)\ge3n\) and the geometric-polynomial sum, since \(e^{-9}<1/300\); the exact constant is inessential. For \(t\ge12\kappa\) the oscillation of \(\log k_t\) is \(<10^{-5}\). Each magnetic factor's log oscillation is \(\le 2\gamma\ell\le48\kappa\gamma<10^{-5}\) in the declared regime. Both bounds include all coarse endpoint and bridge choices. There is no appeal to pointwise small curvature.

A normal kinetic factor has 2 variables; at the seam it can also include its 2 endpoint gauge variables. A magnetic factor has at most 8 link anchors and 4 bridge seeds; the seam can add up to 4 vertex gauges. Each link anchor appears in at most 2 kinetic and 8 magnetic factors, each seed in 4 magnetic factors, and each \(g_v\) in at most 6 kinetic and 12 magnetic factors. Counting an upper bound of 32 for every incidence gives a simple common estimate. Assign an anchor to its own coarse time, a bridge seed to its starting block, and \(g_v\) to the last block; assign spatial coordinates by link tail or site. Every factor then links nodes at circular time distance at most one and periodic spatial lattice distance at most four. The seam is not a shortcut across the middle of the thermal circle.

For the true product-reference Gibbs mixture, let \(C_{ij}\) bound the total variation change of the conditional of variable \(i\) when only \(j\) is changed. Normalizing a conditional density whose log changes by a function of oscillation at most \(2s_{ij}\) gives \(C_{ij}\le e^{2s_{ij}}-1\), where \(s_{ij}\) is the sum of oscillations of log factors containing both \(i,j\) and vanishes off that graph. Since \(s_{ij}\le32\,10^{-5}\), its right side is \(\le3s_{ij}\), yielding
\[
 \|C\|_\infty\le3\cdot32\cdot15\cdot10^{-5}=0.0144<q=1/8.
 \tag{2}
\]
This includes the \(g_v\) variables, hence correlated gauge/exterior conditional means are not deleted. For bounded \(F,G\) on supports \(I,J\) at graph distance \(d\ge1\),
\[
 |\operatorname{Cov}(F,G)|\le
 4\|F\|_\infty\|G\|_\infty |I|\,q^d/(1-q). \tag{3}
\]
For precision this comparison holds also on the continuous seed spaces: freeze any two values of the variables in \(J\). Couple random-scan heat baths on the finite complement using maximal couplings of the one-site conditional densities; their marginals can start in the two exact conditional laws and stay stationary. The discrepancy vector obeys the asynchronous contraction recurrence with inhomogeneous term \(C_{J^c,J}\mathbf 1\). Iteration and (2) bound its limiting coordinate upper by the sum of all \(C\)-paths to \(J\); all paths from \(I\) to \(J\) have length at least \(d\), and every row of \(C^r\) sums to at most \(q^r\). A single-coordinate telescoping bound then controls the oscillation of \(\mathbb E[F\mid J]\). Multiplication by centered \(G\) gives (3). This is the finite product [Dobrushin comparison method](https://arxiv.org/abs/1308.4117) applied to the entire exact path representation. It does not just bound conditional fluctuations in a prescribed exterior.

## 3. The true electric Laplacian has a bounded-moment local score

A magnetic multiplication insertion at the start of a block is already a bounded function of its anchors. To represent the electric insertion exactly, first translate one link by a real group angle \(\theta\) in one unit imaginary quaternion direction \(X\): \(R_\theta f(U)=f(e^{\theta X}U_e,U_{\ne e})\). Fix \(h=\ell/2\) and \(f(t)=1-t/h\) on the first half of the block, zero thereafter. In the path starting at the marked anchor replace the selected link on \([0,h]\) by \(\widetilde U_e(t)=e^{\theta f(t)X}U_e(t)\). The shifted start is exactly the argument of \(R_\theta e^{-\ell H}\); the path at \(h\) and at every subsequent boundary is unaltered. For fixed unconditioned start write \(dU_e\,U_e^{-1}=\kappa^{-1/2}\sum_i X_i\circ dW_i\) in right Maurer–Cartan coordinates. The shifted noise is rotated by the deterministic orthogonal adjoint action of \(e^{\theta fX}\), with its \(X\)-component unchanged, and the new drift is \(\theta f'X\). The one-dimensional Girsanov likelihood to remove that drift is exactly
\[
 \exp\{\theta L-\tfrac12\theta^2\kappa/h\},\qquad
 L=-\sqrt\kappa\int_0^h f'(t)\,dW^X_t .
\]
This identity can first be paired with any endpoint test and then disintegrated using the positive heat densities; no change of diffusion coefficient or conditional bridge Jacobian is assumed. For background compare [Driver's compact-group heat-path quasi-invariance](https://mathweb.ucsd.edu/~bdriver/DRIVER/Papers/Drivers_Papers/A19a-Loop-IBP.pdf); here the necessary deterministic-direction formula is the direct noise rotation above.

The magnetic path weight changes by \(\exp(\mathcal M(\theta))\) with
\[
 \mathcal M(\theta)=\gamma\int_0^h
 \sum_{p\ni e}[w_p(\widetilde U(t))-w_p(U(t))]\,dt.
\]
Every adjacent plaquette uses the link or inverse once, so \(|\mathcal M^{(j)}(0)|\le4\gamma h\) for \(j=1,2\) in unit directions. Differentiating the **whole** exact likelihood twice at zero shows that a translation's second derivative is represented by
\[
 (L+\mathcal M'(0))^2-\kappa/h+\mathcal M''(0). \tag{4}
\]
Consequently the local score for the true electric energy is \(-1/(2\kappa)\) times the sum of (4) over the three orthonormal directions. The factors \(1/\kappa\), the sign and the contact subtraction \(-\kappa/h\) follow from \(-\Delta/(2\kappa)\), not from a configuration proxy. The marker depends only on the selected link and its incident plaquette link paths in the same block. Individual translations need not preserve Gauss; the sum of second derivatives is the gauge-invariant Casimir, which does. In the path proof there is one unchanged exact Gauss average at the closure throughout.

There is a volume- and \(B\)-uniform fourth-moment bound for the electric score. Under the original free Brownian motion from any start, \(L\) is a centered Gaussian of variance \(\kappa/h\). Conditioning the link path on the end of its **full** coarse block multiplies the law of its first half by the density \(k_{\ell-h}(U_e(h),y)/k_\ell(x,y)\), bounded above by 2 by the heat estimates in §2. Given all anchors and other seeds, the exact Gibbs law for this seed reweights only the at most four magnetic factors incident to the link in the block. Their product reweighting divided by its expectation is at most \(e^{8\gamma\ell}\). Therefore \(L\)'s moments through order eight and its exponential moments in a neighborhood of zero are uniformly controlled under (1). This bound is pointwise in every exterior anchor/seed assignment and handles nonflat fields; no record is dropped. Equations (4) and the magnetic deterministic derivative bounds imply \(\|\kappa F_x\|_4\le C_S\) for the sum of all scores and magnetic multiplication defining \(S_x\).

At distinct separated block starts, the two half-block shifts are disjoint in time. Their joint density likelihood is the product of their separate likelihoods, since the kinetic changes and magnetic integrals have disjoint temporal supports and the common endpoints are not changed. Thus expectation of the product of the two local scores is **exactly** the two-point Gibbs insertion for the complete signed source. One-point expectations also agree. Differentiations are legitimate: first at a fixed finite volume use smooth compact heat kernels on the positive separating intervals, or use the uniform local Gaussian exponential moments to differentiate the explicit likelihood near zero. For products in two blocks, Hölder applies before differentiation. Linearity then includes arbitrary finite signed sums. This proves equality of connected covariances without deleting the heat normalization, replacing the thermal readout by a component, or inserting an artificial localized spectrum.

## 4. All physical energy legs, volume-uniform momentum estimate

Apply (3) to the clipped dimensionless variables \(\operatorname{clip}_{[-R,R]}(\kappa F_x)\). The L4 bounds give \(\|Y-\operatorname{clip}_R Y\|_2\le\|Y\|_4^2/R\), with an L2 bound on the remaining factors. The covariance error is thus \(O(R^{-1})\), uniform in volume and all phases. Choosing \(R=q^{-d/3}\) pays both the errors and \(R^2 q^d\), proving
\[
 |\operatorname{Cov}(F_x,F_y\text{ at block }b)|\le C_S\kappa^{-2}q^{d/3}. \tag{5}
\]
If supports touch, the same inequality for \(d=0\) follows directly from the L2 moments. The distance \(d\) is at least both \(d_t=(\min(b,M-b)-1)_+\) and \((d_{\rm sp}(x,y)-2R_S)_+/4\) for a fixed spatial support radius \(R_S\). Combining the two lower bounds with \(\max(a,b)\ge(a+b)/2\) and summing the spatial factor yields, uniformly in the torus,
\[
 \sum_y |\operatorname{Cov}(S_x(0),S_y(b\ell))|
 \le C_S\kappa^{-2}\, q^{d_t/6}, \tag{6}
\]
where the covariance denotes the Euclidean thermal trace, identified above, not a purported joint distribution of quantum measurements. For \(b=M/2\), the right side is \(\le C_S'\kappa^{-2}\exp[-(\log8)B/(144\kappa)]\). Renaming the constant absorbs the floor and support constants. This uses a local/path covariance budget and never the size of the global heat trace at the original period.

For a normalized lattice Fourier source
\(S_p=|\Lambda|^{-1/2}\sum_x e^{ipx}(S_x-\langle S_x\rangle_B)\), spatial translation invariance of the exact law and (6) give
\[
 \frac{\operatorname{Tr}_{\rm phys}(e^{-BH/2} S_p^* e^{-BH/2}S_p)}
      {\operatorname{Tr}_{\rm phys}e^{-BH}}
 =\sum_{i,j}\frac{e^{-B(E_i+E_j)/2}}{Z_B}|(S_p)_{ji}|^2
 \le C_S'\kappa^{-2}e^{-cB/\kappa}.
 \tag{7}
\]
This is the full nonnegative balanced measure. Every test restricting physical differences \(E_j-E_i\) only lowers it, including a positive near-zero shell with all common hot energies. Equation (7) allows diagonal thermal fluctuations; it does not claim the plateau is identically zero. Bound (6) also works at fixed separation \(b\ell\) while the original period grows along even multiples of fixed \(\ell\). In fixed finite volume the unique gauge-invariant vacuum follows from strict positivity of the compact heat; passing \(B\to\infty\) there gives vacuum-source time decay at these times: a positive fixed heat interval makes the insertions Hilbert–Schmidt after heat smoothing, and the remaining vacuum-normalized heat tends to the vacuum projector in trace norm at fixed volume. By positivity of that source's vacuum spectral measure the same bound excludes energies below the indicated positive fixed-mesh source rate. This last observation is for the controlled strong-coupling source, not a uniform statement for a prescribed four-dimensional continuum limit or all physical states.

## 5. Independent checks, adversarial scope and next dependency

The [reproduction fixture](verify-wilson-thermal-bridge-regeneration.mjs) enumerates 43,740 exact factors over nine spatial/temporal graphs (including the four-site gauge incidence of each seam plaquette). It checks 3,688,740 adjacent coordinate pairs, maximum arity 16 and actual maximal incidence 18, confirming the conservative 32 in (2). It also checks the compact Haar-mixing envelope and clipping exponent. Independently the unwrapped Gaussian bridge and wrapped \(U(1)\) group heat kernels match the exact second-derivative clock after the \(\kappa/h\) debit in 135 conditional and 45 wrapped checks. The free physical SU(2) one-square case retains the strictly positive heated Gauss-singlet diagonal variance and its \(e^{-6B/\kappa}\) leading decay. These checks support the group/path reasoning, not substitute for the analytic proof or external review.

- The [same-period two-square avoided-crossing control](2026-12-12-wilson-signed-hot-detuning.md) does not contradict (7). Small positive frequency at fixed \(B\) can carry nonzero mass, and the bound does not improve as that frequency tends to zero at fixed \(B\). Actual cooling plus a joint local interaction budget, not spectral detuning or a vacuum gap alone, is what (7) uses.
- For noncompact massless Maxwell there is no uniform link \(k_\ell\) close to independent probability Haar, and neutral physical modes can transmit long-range information. The weak compact-graph comparison hypothesis fails in that comparator. Gapless logarithmic spectra and hidden arbitrarily low weights are not ruled out without a bound like (6) with the correct normalization and uniform limits. Sparse small absolute action, raw perimeter attenuation and rare-event replacement do not provide (2). The proof keeps actual rare fields and all terms of the covariance, but it needs the **uniform** bounded oscillations of the magnetic blocks.
- The \(u=\kappa\gamma\) hypothesis is far from the intended weak-coupling isotropic regime. At coarse time long enough for bare Haar regeneration, the log magnetic factor grows like \(u\); using more short blocks destroys the required kinetic mixing. Both inequalities are used at once. Do not advertise this as control of a nonflat weak-coupling compact Wilson field or of its complete \(a^{-4}b_{a,p}\) normalization. The spatial support radius is fixed in lattice cells.
- The useful structural step is the exact bounded-moment full electric score in the ambient path, including the original Gauss seam. A next attempt should keep this score but replace worst-case bare compact regeneration by an actual interacting, source-weighted block contraction at physical scale. If a reasonable qualified local block cannot supply sufficiently small influence at the logarithmic clock, identify the surviving neutral covariance rather than modifying the source. The inverse \(5/2\) scalar moment, annular null exclusion and dense-family common threshold remain open.

Strong-coupling decay itself is classical; see the foundational [Osterwalder–Seiler lattice gauge construction](https://doi.org/10.1016/0003-4916(78)90039-8) and [Lüscher's positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349). The scoped verification here is for this explicit all-energy local signed source and Gauss-closed Hamiltonian path comparison, not a priority claim.
