# Actual four-dimensional Wilson monopole currents: a sharp local cost and a same-magnitude obstruction

December 11, 2026 UTC · Track A C/D1 · exact base f2c4fb44ea1fc2e56425342e7d6d2c64b4cd3246 · research only.

**Result.** In the genuine isotropic compact SU(2) Wilson ensemble, the cube sign frustration left by projecting to SO(3) has a sharp local Wilson energy infimum \(b_*=1+5(1-\cos(\pi/10))\). The actual Wilson law suppresses *macroscopic connected monopole currents* at \(\beta\gtrsim\log(1/a)\), even against sources with polynomial growth in a suitable separated norm. Nevertheless knowing **every plaquette magnitude**, and not just the marginal sign response, is insufficient to approximate the retained quotient density uniformly: two explicit, genuine periodic link fields have exactly the same full plaquette-magnitude array and different quotient log densities by \(\beta V\sqrt3/2+O(V)\), with sharp leading coefficient. A local current bound and a magnitude-only closure are therefore distinct claims. No estimate of mass generation, the native stress, or the remaining continuous quotient covariance follows.

## 1. Exact variables, orientation, and the sharp cube cost

Use the entire isotropic nearest-neighbor Wilson lattice with probability Haar links and density proportional to
\[
             \exp[-\beta\textstyle\sum_p(1-t_p)],\qquad
             t_p=\tfrac12\operatorname{ReTr}U_p.
\]
The four-dimensional torus has \(V\) sites and every forward plaquette is counted once. The pointwise construction below needs only even sides at least four. Set \(r_p=|t_p|\) and \(I_p=1_{\{t_p<0\}}\); null trace values are immaterial for the probability statements. A cube \(c\) is a **projective monopole** when \((dI)_c=1\) modulo two, i.e. the physical trace signs of its six faces have negative product. Flipping link-center representatives adds an exact plaquette coboundary and leaves \(dI\) unchanged. This is the classical Wilson \(SO(3)\times\mathbb Z_2\) current, not an additional field or an Abelian gauge-fixed observable; compare [Tomboulis, *Dynamical Monopoles and Confinement*, pp. 2–5](https://lss.fnal.gov/archive/other/ucla-92-tep-28.pdf) and [Alexandru–Haymaker, *Simulations in SO(3) × Z(2) lattice gauge theory*](https://arxiv.org/abs/hep-lat/0009010).

Transport each of the six oriented face holonomies to a common vertex in the exact elementary nonabelian Bianchi relation. Such a product equal to \(I\) follows by peeling five faces of the cube as a disk and closing with the inverse remaining face boundary; conjugations and reversing a face orientation preserve its trace. Replace each holonomy by the central sign that makes its trace nonnegative. The resulting six transported holonomies multiply to \(-I\) on the event \(dI=1\). In SU(2) with the unit-quaternion round metric let \(\theta_p=\arccos r_p\in[0,\pi/2]\). The group triangle inequality now gives
\(\sum_{p\subset\partial c}\theta_p\ge\pi\). Hence
\[
 \sum_{p\subset\partial c}(1-r_p)\ge6(1-\cos(\pi/6)).
\]
More importantly, on actual Wilson faces the negative sign costs \(1+\cos\theta_p\), not \(1-\cos\theta_p\). Three or more negative faces cost at least three. With exactly one negative face of angle \(\theta\), the other five cost at least \(5(1-\cos((\pi-\theta)/5))\), by convexity on the allowed angular interval. The resulting lower bound
\(1+\cos\theta+5(1-\cos((\pi-\theta)/5))\) decreases for \(0\le\theta\le\pi/2\), so
\[
         \sum_{p\subset\partial c}(1-t_p)
             \ge b_*:=1+5(1-\cos(\pi/10)).                        \tag{1}
\]
This is the sharp local infimum. In one common Abelian subgroup, assign the six consistently oriented raw plaquette angles \(\theta-\pi,(\pi-\theta)/5,\ldots,(\pi-\theta)/5\) with \(0<\theta<\pi/2\). Their sum is zero, hence they are realized by real link angles on the cube boundary (the only sphere cohomology constraint on a real two-cochain is its total integral). Its actual Wilson cost approaches \(b_*\) as \(\theta\uparrow\pi/2\) and all relevant signs before the limit are definite. Choosing \(\theta=\pi/6\) instead attains the magnitude-deficit lower bound, not the Wilson-cost infimum. The bound holds for arbitrary noncommuting faces; Abelian fields are used only for sharpness. No claim of a Boltzmann asymptotic at the sharp exponent is made.

## 2. Actual-law bound for long **connected** current components

Assume the side lengths are divisible by four, so side-two link cubes tile the torus with an even number of tiles along each coordinate. The [actual bare Wilson reflected slab operator proof](2026-12-02-bare-periodic-joint-circulation-chessboard.md#even-count-dissemination-directly-for-the-wilson-kernel) gives the joint chessboard product for bounded nonnegative factors on strictly internal plaquettes in these tiles, by successive Schatten Hölder along the four directions. A marked elementary three-cube with lower corner at that tile lower corner has all six faces inside it. Reflection preserves its sign product. The full dissemination of each such event therefore forces energy at least \(b_*\) per tile by (1), with no shared marked faces among the tiles.

For clarity the partition lower bound is elementary: restrict every link to a geodesic \(\beta^{-1/2}\) cap at the identity, of Haar mass at least \(c_0\beta^{-3/2}\), for \(\beta\ge1\) (reduce the absolute \(c_0>0\) if necessary). Every plaquette then costs at most \(8/\beta\). With \(4V\) links and \(6V\) plaquettes this gives \(Z_\beta\ge \exp[-V(48+6\log\beta-4\log c_0)]\). Taking the chessboard root on the marked cube, one obtains a per-tile bound
\[
           q_\beta=\min(1,C\beta^{96}e^{-b_*\beta}).
\]
Here \(96=16\cdot6\) uses the fixed side-two tile, not the growing volume. For any \(m\) specified distinct three-cubes, there are at least \(m/4\) distinct lower corners; retain one cube per corner and choose the largest parity class of the four coordinates. There are at most 16 such classes, and one class defines a shifted disjoint tiling. The probability that all \(m\) specified cubes are marked is at most \(q_\beta^{m/64}\), using only the actual Wilson law with its full exterior. Unit-cube and layout constants are deliberately nonoptimal.

On the dual lattice the support of \(dI\) is an edge current with even vertex degree because \(d^2I=0\). No independent-bond assumption follows from conservation. The graph on dual edges sharing a vertex has degree at most 14. The number of connected \(m\)-element edge sets through a given root is at most \(14^{2(m-1)}\): a deterministic rooted spanning-tree depth-first traversal of length \(2(m-1)\) visits all vertices and determines the set. Any component of size at least \(m\) has such a subset through any chosen root. Combining the enumeration and actual joint bound at most \(4V\) possible roots yields
\[
        \Pr_\beta\{\text{some connected current component has size }\ge m\}
            \le \min(1,\,4V\,196^{m-1}q_\beta^{m/64}).             \tag{2}
\]
The estimate counts actual monopole **currents**, not the premise that signs of two replicas agree or that vortices with zero current are absent. A component reaching fixed positive periodic metric distance has at least order \(1/a\) edges. At fixed physical volume and \(\beta\gtrsim\log(1/a)\) equation (2) is smaller than every fixed power of \(a\) for such events. Hölder then pays its contribution against any actual source product with a fixed \(L^p,\ p>1\), bound growing only polynomially in \(1/a\): use \(\|FG\|_p\Pr(E)^{1-1/p}\). This is an estimate for that specified source-weighted event, not a proof of the needed physical bound for a source whose norm is unverified. It does not show every **small** monopole loop or global center flux is absent at these scalings. Earlier [periodic conditional sign switching](2026-12-01-periodic-center-replica-cancellation.md) concerns the different disagreement current of two lifts and a more general rough-face witness. Here (1) uses the sharper actual orientation-invariant single-cube charge and (2) treats the projective current itself.

## 3. Two periodic fields with exactly the same full magnitude array

There is a separate deterministic obstruction, even when **all** \(r_p\) are retained rather than a small statistic. Work in a fixed Abelian subgroup; SU(2) link angles are in units of \(\pi/6\), so integer link phases modulo 6 determine the corresponding projected SO(3) links. Let \(x=(x_1,x_2,x_3,x_4)\), \(\epsilon(x)=(-1)^{x_1+x_2+x_3}\), and use forward difference \(d\ell_{ij}=\Delta_i\ell_j-\Delta_j\ell_i\). All formulae are genuinely periodic on even sides.

* **Unfrustrated field \(Q_0\).** For \(j\le3\) use the integer link phases \(\ell_j^0(x)=\sum_{i<j}(x_i\bmod2)\) and \(\ell_4^0=0\). On each spatial \(ij\) plaquette \(d\ell^0_{ij}=(-1)^{x_i}\) and every temporal plaquette is zero. Thus every spatial Wilson trace is \(r:=\cos(\pi/6)=\sqrt3/2>0\), and every temporal trace is one, in an actual center lift.

* **Frustrated field \(Q_1\).** For \(j\le3\) choose the unique link phase modulo 6 with the same mod-2 value as \(\ell_j^0\) and mod-3 value \((j-1)\epsilon(x)\); set \(\ell_4=0\). The Chinese remainder theorem gives these actual link variables, not fictitious assignments of arbitrary plaquette scalars. Their projected spatial plaquette coordinates modulo 6 have representatives \(f_{12}=\epsilon,\ f_{13}=-\epsilon,\ f_{23}=\epsilon\), with \(f_{i4}=0\): mod 2 this follows from \(\ell^0\), and mod 3 by \(d\ell_{ij}=2((i-1)-(j-1))\epsilon\). Therefore \(Q_1\) has **exactly the same** spatial magnitudes \(r\) and temporal magnitudes one as \(Q_0\). But \(df_{123}=-6\epsilon\) on every spatial cube. Since the actual integer link phases have \(d^2\ell=0\), their physical sign two-cochain
\[
                      I_1=(d\ell-f)/6\pmod2
\]
has \(d I_1=1\) on every 123 cube and zero on all cubes with time direction. No local change of a link lift affects these charges. By periodicity the oriented sums of \(d\ell\) on each fundamental plane are zero, as are the sums of \(f\) by its alternating tangential signs. Thus \(I_1\) has zero plane parity on all six coordinate two-tori, even though it is not itself closed.

Every actual lift of \(Q_1\) requires at least one negative spatial face on each of its \(V\) unit 123 cubes, and each spatial face is incident to exactly two such cubes, so has at least \(V/2\) negatives. The bound is attainable **simultaneously on the whole torus**. Prescribe \(I^\star_{23}(x)=x_1\bmod2\) and all other \(I^\star=0\). Then each 123 cube has exactly one negative face; time-containing cube charges are zero. Its plane parities are zero because the plane has even side lengths. Thus \(I_1+I^\star\) is a closed mod-two two-cochain with all six periods zero and is exact on the cubical torus. This last criterion follows from the product circle cellular cohomology (or the coordinate-flux argument in the [periodic center analysis](2026-12-01-periodic-center-replica-cancellation.md)). Consequently an actual center link change realizes \(I^\star\), with exactly \(V/2\) negative spatial faces and no temporal negatives. Independent finite binary linear solves below also verify this construction.

## 4. Sharp leading difference of actual retained quotient densities

For fixed projected links \(Q\), let
\[
          W_\beta(Q)=2^{-4V}\sum_{z\in\{\pm1\}^{4V}}
                         \exp(\beta\textstyle\sum_p t_p(z\cdot U(Q))).
\]
This is the smooth marginal weight relative to product \(SO(3)\) Haar, up to a common constant; it is precisely the sum over real Wilson lifts. Any maximal lift contributes its weight with at least \(2^{-4V}\) factor. Write \(M=\sum_p r_p=(3r+3)V\) for **both** fields. In the denominator \(Q_0\) the maximum exponent is \(\beta M\), since one all-positive lift exists. In the numerator \(Q_1\) it is \(\beta(M-rV)\), since each of the exactly \(V/2\) necessary negative spatial faces loses \(2r\) relative to that same magnitude sum and the optimum is attained. Therefore
\[
 \left|\log\frac{W_\beta(Q_1)}{W_\beta(Q_0)}+\beta r V\right|
                               \le4V\log2.                        \tag{3}
\]
The per-site leading coefficient \(r\) is fixed uniformly over these volumes; pointwise normalization constants cancel. In particular any proposed approximation depending only on the *complete* magnitude array (even a nonlocal function of that array, not just a linear sum) gives identical weights to \(Q_0,Q_1\). Its uniform log-error at one of them is at least \(\tfrac12(\beta r-4\log 2)V\) when positive after any common normalization. The counterexample is pointwise in the exact actual model, not a claim that a dense frustrated configuration is typical or a lower bound on its probability. Equation (2) in fact gives a separate strong physical-scale rarity result for long current components, compatible with failure of a global relative approximation.

## 5. Scientific interpretation, comparisons and exact controls

This pays a real class of connected projective defects in the **full** four-dimensional law without inferring a tree or ignoring boundary sign constraints. It also rules out a uniform replacement of the continuous retained action by magnitude data alone. These are not opposites: the remaining magnitude/holonomy correlations of the projected fields may propagate even when long monopole currents are rare. Closed center-flux sheets with zero current are not controlled by (2). Free smooth transverse Maxwell fields do not need such monopoles to be gapless; their curvature correlations and rare-source relative amplification remain distinct controls. No claim about a common Hamiltonian threshold, calibrated scalar stress, physical decay of the remaining quotient, or the inverse-5/2 moment follows. The next consequential step is a **source-relative approximation on the actual typical quotient**, paying small local current clusters, closed flux and continuous gauge-invariant holonomies, not a return to a uniform magnitude-only replacement.

Credit classical cube charges, flux and center decomposition to the cited primary work; the fixed local variational bound, exact same-magnitude density comparison and actual joint current bound are the specific results proved here. Tomboulis discusses confinement criteria involving monopole-current distributions, not a deduction of the continuum spectral mass gap from (1)–(3). Earlier [actual quotient Hessian](2026-12-01-actual-quotient-effective-hessian.md) controls an annealed off-diagonal derivative and explicitly did not justify a global weight replacement. This result adds the sharp separation of two such weight inputs and a genuine defect current estimate, not a priority claim.

[Internal verifier](verify-wilson-projective-monopole-barrier.mjs) checks 8,448 exact CRT and same-magnitude plaquettes, 5,632 cube charges, 456 coordinate fluxes, 8,448 independent binary lift-consistency constraints across four complete periodic tori and 959 angular minimization sanity checks in the Abelian family. The local variational proof, exact cohomology and Wilson partition estimate, not floating-point arithmetic or an external referee, establish the general claims.
