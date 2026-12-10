# Full-clock Wilson crossings pay a sharp bond mismatch cost

December 10 UTC · Track A C/D1 · one genuinely interacting spatial crossing face with both original temporal connector paths. The face is active at the **full Wilson strength at every time**, including the cyclic return. For arbitrary retained sided link histories with identity temporal wraps, there is a volume-independent normalized bound that pays the mismatch of the two transported link angles at each bond. For alternating center histories its leading exponential rate is sharp, and a two-side determinant proves persistent nonseparability under full-time activation. This is a conditional separator result, not an estimate of the ambient physically normalized stress correlation on the intact lattice.

The [December 5 two-pulse character kernel](2026-12-05-wilson-full-strength-two-pulse-neutral-seam.md) already contains the core positive character series for two pulses separated from a bare arc. The [later short-return calculation](2026-12-10-wilson-magnetic-interface-return.md) recovers its conditional kernel with a trace remainder and adds an independent weak all-clock bound; the two-pulse series itself should not be counted as new. The existing [multi-pulse Gram construction](2026-12-05-wilson-single-face-multipulse-gram.md) retains all its amplitudes but also uses a bare complementary arc and does not control the dense-clock normalized size. No arc is opened here.

## 1. Actual crossing transfer with all pulses present

On a finite compact SU(2) Wilson subcomplex, keep arbitrary internal Wilson actions on both sides of one crossing elementary spatial face. The only spatial face incident to the two selected crossing links \(u\) and \(v\) is this face. On each of their full time paths, both temporal plaquette couplings are the original \(\beta\), and the crossing spatial face also has coupling \(\beta\) at **each** of the \(N\) times. We condition on the external retained paths and require identity temporal wraps at the crossing endpoints for this calculation. Open-chain temporal tree gauge fixes the other connectors; no temporal Wilson bond is deleted. Under this convention the two retained spatial edge frames are arbitrary sequences \(L_t,R_t\in SU(2)\) with cyclic indices. In non-tree coordinates their successive angle comparisons include the appropriate retained temporal transports. This is a statement about the exact conditional factors of the [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349), not an assumption that an ambient Wilson field normally has trivial wraps.

The spatial mark is \(\operatorname{Re}(u_t R_t v_t^{-1}L_t^{-1})\). At each time use Haar-preserving change \(u_t=L_t x_t R_t^{-1}\), \(v_t=y_t\). The mark becomes \(x_t\cdot y_t\) in the unit quaternion Euclidean scalar product. Across the time bond \(t\to t+1\), the kinetic mark on the first link becomes \(x_t\cdot\mathcal R_t x_{t+1}\), where
\[
 \mathcal R_t z=A_t zB_t,\qquad A_t=L_t^{-1}L_{t+1},\quad B_t=R_{t+1}^{-1}R_t ,
\]
and the second remains \(y_t\cdot y_{t+1}\). Thus the actual spatial potential is identical at every time in the changed coordinates; the sided histories enter through actual link transports, not a difference of independently averaged plaquettes.

Let \(\zeta_\beta=\int e^{-\beta(1-\operatorname{Re}g)}\,dg\), let \(K_\beta\) be the product of the two probability-normalized one-link convolutions, and on their \(L^2\) space write \(M_\beta=e^{-\beta(1-x\cdot y)}\). Define the one-step kernel
\[
 X_{\beta,\mathcal R}=M_\beta^{1/2}K_\beta U_{\mathcal R} M_\beta^{1/2},\qquad
 S_\beta=X_{\beta,I},
\]
where the first-coordinate unitary convention is chosen so that \(K_\beta U_{\mathcal R}\) inserts \(x\cdot\mathcal R x'\). The unitary commutes with \(K_\beta\) by centrality. The conditional integration equals \(J(L,R)=\operatorname{Tr}\prod_{t=0}^{N-1} X_{\beta,\mathcal R_t}\) in the time order from the cyclic path integral. The scalar \(\zeta_\beta^{2N}\) omitted here is common to all exterior paths. In the aligned reference \(L_t=R_t=1\) one has \(J_+=\operatorname{Tr}S_\beta^N\). Individual \(X_{\beta,\mathcal R}\) need not be self-adjoint or order-positive, but their kernels and the exact original path integrand are nonnegative. In particular no sign assumption in a spin-network expansion is used.

## 2. Exact full-strength bond cost for any pair of retained transports

The kernel is \(\zeta_\beta^{-2}e^{-\beta E_{\mathcal R}}\), with
\[
 E_{\mathcal R}(u,v,u',v')=3-\big(\tfrac12 u\cdot v+ v\cdot v'
                         +\tfrac12 u'\cdot v'+u\cdot\mathcal R u'\big).
\]
Put \(\theta(A)=\arccos\operatorname{Re}A\in[0,\pi]\) and
\[
 \delta=|\theta(A)-\theta(B)|,\qquad
 \Phi(\delta)=3-\sqrt{5+4\cos(\delta/2)} .
\]
Then the minimum of \(E_\mathcal R\) over four actual unit quaternions is **exactly** \(\Phi(\delta)\). To see this, for fixed \(u,v'\) optimize the two other unit vectors separately. The maximum of the parenthesis becomes
\[
 \sqrt{5/4+u\cdot v'}+\sqrt{5/4+\mathcal R^{\mathsf T}u\cdot v'} .
\]
For fixed \(u\), concavity bounds this by \(2\sqrt{5/4+\sqrt{(1+u\cdot\mathcal R^{\mathsf T}u)/2}}\); the normalized bisector of \(u,\mathcal R^{\mathsf T}u\) attains it. If the two are antipodal, use a perpendicular \(v'\). Finally,
\(\max_u u\cdot \mathcal R^{\mathsf T}u=\max_u\operatorname{Re}(u^{-1} A u B)=\cos(\theta(A)-\theta(B))\):
one may rotate the imaginary direction of \(A\) to oppose that of \(B\), and the scalar part cannot exceed the resulting cosine. This proves both the inequality and the actual attainment. In particular \(\Phi(\pi)=3-\sqrt5\), and \(\Phi(\delta)\sim\delta^2/12\) as \(\delta\downarrow0\). It is a price of the **mismatch** of two angles, not a uniform price for two matched noncentral histories or a physical excitation energy.

## 3. Period-uniform product bound, including a thermal-scale version

Use the same trace period \(N\ge2\) on both sides of the estimate. For \(\beta\ge2\) there are numerical constants \(c_*,C\) independent of \(N,\beta\) and of the retained histories such that
\[
 \|S_\beta\|_N\ge\|S_\beta\|\ge c_*>0,\qquad
 \|X_{\beta,\mathcal R}\|_N\le C\beta^3 e^{-\beta\Phi(\delta)} .
\]
The second follows from the pointwise minimum and the Hilbert–Schmidt norm on the probability-Haar product; Schatten norms decrease with exponent \(N\ge2\). Here \(\zeta_\beta\asymp\beta^{-3/2}\), from the \(SU(2)\) radial Haar integral with \(\sin^2\theta\) and quadratic bounds on \(1-\cos\theta\). For the first bound take the trial function proportional to the indicator of \(|u-v|\le\beta^{-1/2}\). For each initial state in this set, choose \(v'\) in a chord cap of radius \(\beta^{-1/2}/4\) around \(v\) and choose \(u'\) in the same size cap around \(v'\). The final state is in the trial set and both kinetic chord costs are \(O(1/\beta)\); the two magnetic half-costs are also \(O(1/\beta)\). The selected Haar mass is at least \(c\beta^{-3}\) and the normalized integrand at least \(c'\beta^3\). Integrating proves the positive uniform Rayleigh lower bound without any outside-volume partition ratio.

There is also the exact contraction \(\|X_{\beta,\mathcal R}\|_N\le\|S_\beta\|_N\): take \(D=M_\beta^{1/2}K_\beta^{1/2}\), so \(X=D U_{\mathcal R}D^*\) and \(S=DD^*\). Ordinary Schatten Hölder gives the assertion. It does not depend on entrywise positivity of \(U_{\mathcal R}\). Applying trace Hölder to the entire ordered product now yields
\[
 0<J(L,R)/J_+\le \prod_t \min\{1,C\beta^3 e^{-\beta\Phi(\delta_t)}\}.  \tag{1}
\]
This treats all activated times and rotations together and never multiplies unrelated two-pulse covariance claims.

For **even** \(N\ge\beta\) an additional factor bound removes the polynomial prefactor at the thermal-size scale:
\[
 \boxed{\displaystyle
 {J(L,R)\over J_+} \le
 \prod_t\min\{1,C_1 e^{-\beta\Phi(\delta_t)/2},
                   C\beta^3 e^{-\beta\Phi(\delta_t)}\}.}              \tag{2}
\]
Indeed compare one kernel at \(\beta\) with the **same twisted bond** at \(\beta/2\). Pointwise it is bounded by \((\zeta_{\beta/2}/\zeta_\beta)^2 e^{-\beta\Phi/2}\) times the latter kernel. For even \(N\), Schatten \(\|X\|_N^N=\operatorname{Tr}(XX^*)^{N/2}\) is an integral of products of the nonnegative kernels on alternating orientations, so the pointwise comparison is also a norm comparison. The normalization constant ratio is bounded. At \(\beta/2\), Schatten Hölder and the product Bessel estimate give
\[
 \|X_{\beta/2,\mathcal R}\|_N\le\|S_{\beta/2}\|_N
 \le (\operatorname{Tr}K_{\beta/2}^N)^{1/N}\le C_2 .
\]
In the middle use \(D D^*\) unitarily equivalent away from zero to \(D^*D=K_{\beta/2}^{1/2}M_{\beta/2}K_{\beta/2}^{1/2}\le K_{\beta/2}\) and the min–max principle (the order \(S_{\beta/2}\le K_{\beta/2}\) was not assumed). In the last, \(k_j(\beta/2)\le(1+3/\beta)^{-j}\) by the [earlier Wilson Bessel estimate](2026-12-10-wilson-bare-interface-screen.md); \(N\ge\beta\) bounds each one-link sum \(\sum_{j\ge0}(j+1)^2 k_j^N\) by a universal constant. Together with the earlier Rayleigh lower bound, this proves (2) without a factor growing in \(\beta\). When \(\sqrt\beta\delta_t\) exceeds a sufficiently large **fixed** constant this yields a genuine penalty; it does not claim decay when the mismatch is much smaller or the angles agree. The even-period restriction is only for this norm comparison.

## 4. Sharp all-time center comparator and true nonseparability

For \(L_t=\ell_t I,R_t=r_t I\) with signs \(\ell_t,r_t\in\{1,-1\}\), a transport is \(-I\) on the first quaternion exactly when the relative sign \(\ell_t r_t\) changes across the bond. The other bonds are aligned. With \(m\) such walls, (1) has just \(m\) nontrivial center factors \(C\beta^3 e^{-\beta(3-\sqrt5)}\), independent of the full period. Moreover positivity of the path kernels gives \(J(L,R)/J_+\ge e^{-2\beta m}\), because the switched kinetic factor on a single link differs pointwise by \(e^{-2\beta u\cdot u'}\ge e^{-2\beta}\). A constant relative center sign, including a constant minus sign, has exactly the same integral as the aligned history.

For even \(N\), take the relative sign alternating at **every** time, so the true integral is \(\operatorname{Tr}X_{\beta,-I}^N\) with a single repeated, symmetric kernel. Choose two pair states attaining the optimum in Section 2. They are distinct: coincident pair states at this center twist have first-link kinetic price 2. Take two disjoint chord-product caps of radius \(1/\beta\) around them; each has Haar mass at least \(c\beta^{-6}\). Smoothness of the exact action bounds the change in bond cost on the two respective caps by \(C/\beta\). A positive normalized trial function supported equally on the two caps has Rayleigh quotient at least \(c\beta^{-3}e^{-\beta\Phi(\pi)}\). Since \(X_{\beta,-I}\) is compact symmetric, its even trace contains at least the \(N\)-th power of that lower bound for its maximal eigenvalue, without requiring all eigenvalues positive. Also \(\operatorname{Tr}S_\beta^N\le\operatorname{Tr}K_\beta\le C\beta^3\), by the same singular-factor min–max and the normalized two-link diagonal integral. Therefore
\[
 { (c\beta^{-3}e^{-\beta\Phi(\pi)})^N\over C\beta^3}
   \le {J_{\rm alternating}\over J_+}
   \le (C\beta^3e^{-\beta\Phi(\pi)})^N .
\]
The exact limiting free-energy cost per active time in this conditional comparator is \(\Phi(\pi)=3-\sqrt5\), with \(O(\log\beta/\beta)\) error **uniformly over even \(N\ge2\)**. It is not the energy of a state in the physical Yang–Mills Hamiltonian. For a simpler nonseparability test, let each side choose the all-plus history or the same history with a single sign flipped. The two matching choices are aligned, the two mismatches have two walls. The normalized \(2\times2\) table has determinant at least \(1-(C\beta^3e^{-\beta\Phi(\pi)})^4\). Thus the conditional interaction cannot be a product of one-sided weights, even when every spatial crossing pulse is present and the full period is arbitrarily long. This is not a lower bound on the **ambient** weight of such retained histories.

## 5. Scope and next physical dependency

The bounds pay an actual full-strength local magnetic mechanism nonperturbatively rather than counting activity or assuming label conservation. All internal side histories enter their exact, potentially strongly interacting law; only a conditional likelihood ratio to the aligned history has been proved. An actual complete stress estimate would need control of the marginalized denominator and of the signed low-mismatch and noncentral phases, with true retained exterior probabilities and physical source normalization. Center-wall examples can have large original sidelink temporal costs and may be very rare. Do not promote their pointwise determinant to a source-weighted lower or upper bound; no heat-trace conclusion about the full physical spectrum follows. The geometry is one face, not several interacting crossings sharing links, and the wrap restriction must not be dropped silently. Maxwell, coherent non-Abelian curvature, hidden soft states, magnetic sign cycles and the rare relative-error control remain necessary. The inverse-5/2 moment and mass gap remain open.

The [verification script](verify-wilson-full-clock-crossing-mismatch.mjs) checks the quaternion extremizers and arbitrary retained link frame identities, and separately verifies the periodic sign-wall transformation in exact finite center-track arithmetic. The finite arithmetic is a fixture for the transformation, not an SU(2) Gibbs simulation. This is internal proof work; a separate proof referee is pending. A decisive next investigation is a source-weighted **near-alignment** bound for the actual typical exterior histories, or its controlled extension to a junction of shared active faces, not more center examples.
