# Volume-uniform radial large-field charges in the original interacting Wilson period

December 14, 2026 UTC · Track A C/D1 · exact base f1b19e3f56447067ec1273450892a2f271d97e92. Ordered compact SU(2) Wilson Hamiltonian, spatial cubic tori of side L divisible by four, L≥8. Small positive \(\beta=B\Delta\), original magnetic action \(z=Bg\) in a fixed bounded nonnegative interval. This is not a simultaneous physical continuum or normalized stress theorem.

**Result.** In the exact interacting periodic Gauss law, arbitrarily prescribed exceptional radial sites now cost a volume-uniform product, including polynomial source weights. Large radial clusters crossing lattice distance \(\ell\) have exponentially small probability when the threshold is sufficiently large. At fixed sufficiently small β, the same reflection estimate also proves long-distance alignment for the **center-odd** sign, even without \(\beta L^3\to0\); this is a control, not a gap result. At z=0 the free radial approximation for **all** radii improves from fixed size to \(\beta L^3\to0\) in total variation. None of these results pays the covariance of ordinary or moderate radial fields carrying the neutral magnetic response.

## 1. Reflection-positive radial marks without changing the time circle

Use the [positive heat bridge on the original B period](2026-12-14-wilson-periodic-center-neutral.md), with \(N=L^3\), \(E=3N\), and \(r_x=\min(\theta_x,\pi-\theta_x)/\sqrt\beta\) for the conjugacy angle of the auxiliary gauge holonomy at x. Denote the exact probability by \(\mu_{\beta,z}\).

For each positive integer M approximate the heat bridge by a lattice with M full-period time steps. On the full gauge-invariant spacetime lattice each temporal plaquette has central weight \(p_{\beta/M}\) and each spatial plaquette has weight \(\exp[(z/(2M))\chi_1]\), omitting a common scalar. The temporal gauge fixes all temporal links except the final ones a_x, and preserves the traced Polyakov line at x as the conjugacy class of a_x. This follows by the time-recursive gauge rotation with identity at the first slice; the final temporal links are the original ordered product and the Haar integration along the fixed tree has unit Jacobian. After that gauge fixing the finite-M expectation is the heat bridge's Riemann-sum potential weighting, so bounded measurable holonomy marks converge by dominated convergence as M→∞; the finite potential bound is independent of M. The Gauss projector is not replaced by a smaller admissible representation space.

At a spatial reflection through bond midpoints (two antipodal planes), split each crossing link H as \(L_0 R_0^{-1}\) with independent Haar split factors on the two halves. For an oriented crossing plaquette written \(A_L H_2 A_R^{-1}H_1^{-1}\), its character equals that of \(C_L C_R^{-1}\), where \(C_L=L_1^{-1}A_L L_2\) and \(C_R=R_1^{-1}A_R R_2\). For each SU(2) representation this character is the Hermitian Gram pairing of the half matrices. Both plaquette weights have nonnegative character coefficients: the heat weights by the exact representation sum and the spatial weights by tensor powers of \(\chi_1\) with nonnegative series coefficients for \(z\ge0\). The split links are independently Haar distributed after recomposition, the other action factors belong to partner halves, and any bounded function of holonomy conjugacy classes at sites on a half belongs to that half. Thus the ordinary reflected norm squares give link-reflection positivity for these observables, including their absolute or signed angle labels. Reflection invariance and positivity survive the M→∞ limit at fixed β and z. No conditioning on a fixed exterior or weak signed-transfer expansion enters this positivity statement.

The [chessboard inequality, Biskup Theorem 5.8](https://www.math.ucla.edu/~biskup/PDFs/private/2008-2010/Biskup-LNM08.pdf#page=50), applies to unit site blocks and contiguous \(2^3\)-site blocks (the tiling has even numbers of blocks in each direction). For unit site marks, this gives
\[
 E_{\mu_{\beta,z}}\prod_{x\in S} f_x(r_x)
 \le \prod_{x\in S}\left(E_{\mu_{\beta,z}}\prod_{y} f_x(r_y)\right)^{1/N}
                                                                    \tag{1}
\]
for nonnegative functions, by truncation if unbounded. In a size-two-side block the exponent is \(8/N\). We use spatial, not temporal, reflection. This is the standard [Osterwalder–Seiler positive-character mechanism](https://doi.org/10.1016/0003-4916(78)90039-8), not a priority assertion about reflection positivity.

## 2. Sharp common radial power up to an exponential pressure constant

Uniformly at sufficiently small β, the exact scaled angle weight has a lower partition bound \(e^{-C(1+z)N}\) and the upper envelope (3) of the [previous cycle](2026-12-14-wilson-periodic-center-neutral.md). The lower uses all angles in the same near-center box \(1\le r_x\le2\). The bounded exact potential gives the two exponential \(zN\) comparison factors; this does not require \(zN\) small. Use
\[
 r_x^2/(1+r_x)^6\le (1+r_x)^{-4},\qquad
 |\theta_x-\theta_y|/\sqrt\beta\ge |r_x-r_y|.
\]
After summing the center signs and bounding the original partition, the positive folded density is no greater than \(e^{C(1+z)N}\prod(1+r_x)^{-4}\exp[-c\sum(r_x-r_y)^2]\).

Fix \(p_*\!<4\), take \(N\ge2/(4-p_*)\), and choose \(0\le p\le p_*\). In the region all \(r_x\ge R\ge0\) multiply by \(\prod_x(1+r_x)^p\), choose the minimizing site x (at most N choices), and write \(u=r_x\). All polynomial factors are at most \((1+u)^{-(4-p)N}\). Retain a spanning-tree Gaussian, then extend the other coordinates from their constrained ranges to the real line. Each outward tree edge increment integrates independently, with unit determinant because the root is fixed; the cost is \(C^{N-1}\), not a power of the torus diameter. The one unconfined common coordinate costs
\[
 N\int_R^\infty(1+u)^{-(4-p)N}du
 =\frac{N}{(4-p)N-1}(1+R)^{-[(4-p)N-1]}.                          \tag{2}
\]
Combining (1) and (2), for every set of distinct sites, possibly different \(p_x,R_x\), and \(0\le z\le z_*\), one obtains
\[
 \boxed{\quad
 E_{\mu_{\beta,z}}\prod_{x\in S}
       (1+r_x)^{p_x}\mathbf 1_{\{r_x\ge R_x\}}
 \le \prod_{x\in S} C_{p_*,z_*}
           (1+R_x)^{-(4-p_x-1/N)} .\quad}                           \tag{3}
\]
If \(R_x=0\) a factor is an ordinary moment. This holds at the original finite parameters with magnetism, and also in the limiting joint law by bounded truncation and then monotone convergence; the limiting radial measure has no atom at a finite positive threshold. In the limiting law the power \(4N-1\) for the disseminated unweighted event cannot be improved at fixed N: constrain every other \(r_y\in[u,u+1]\) with one fixed root \(u\ge R\ge1\). The radial J product and the bounded magnetic reweighting give a lower integrand \(c^N e^{-2zP}(1+u)^{-4N}\), since all \(1-e^{-r_x r_y}\) are bounded below and every Gaussian edge has bounded cost. This gives the same R power with a finite pressure factor. The single-site estimate is an upper, not an optimal single-site tail claim.

In particular, for any self-avoiding lattice path with \(\ell\) edges, the probability that a fraction \(a>0\) of its distinct sites are ≥R is at most \(2^{\ell+1}[C(1+R)^{-4+1/N}]^{a(\ell+1)}\), using a ceiling on the requested number of sites. At a fixed starting neighborhood there are at most \(6\cdot5^{\ell-1}\) such paths per starting site. Choose R large and fixed to get exponential suppression in \(\ell\), uniformly in volume. The same proof retains finitely many distinct polynomial source weights by using the corresponding p_x factors in (3), so the conclusion does not rely on a uniform bound on every ancestor. This is a bound on rare high-radius paths, **not** a claim that all correlations between their complements are short-ranged.

## 3. Fixed-temperature center order, not neutral screening

Choose fixed \(0<\delta<\pi/4\). Call a site intermediate if \(r_x>\delta/\sqrt\beta\). Its many-site cost \(q_{\rm int}\) from (3) is ≤\(C_\delta\beta^{3/2}\) for the admitted N and small β. A hard bond has endpoints within δ of opposite centers, hence has squared angular difference at least \((\pi-2\delta)^2\). In a \(2^3\)-site block mark the event of at least one hard internal bond. When disseminated every block pays one such bond, all distinct, so the actual angular Gaussian envelope before folding charges at least \(cN(\pi-2\delta)^2/(8\beta)\). Integrating the remaining integrable one-site envelope and taking an \(8/N\) power gives
\[
 q_{\rm hard}\le C_{\delta,z_*}e^{-c_\delta/\beta}.
\]
No pointwise/conditional probability lower or independence has been used. Consider the two \(2^3\) tilings with origins differing by (1,1,1). Each nearest-neighbor edge is wholly inside a block in exactly one tiling, and a block contains twelve internal edges.

Write \(\sigma_x=\operatorname{sgn}\cos\theta_x\). For a specified m distinct edges, a sign mismatch on each forces either a specified endpoint intermediate or a hard bond. Union over the at most \(3^m\) choices. At least \(m/2\) edges use one of the two classes. If intermediate, degree six gives at least \(m/12\) distinct sites; if hard, choose the better of the two tilings and at least \(m/48\) distinct blocks. Thus the complete sign-wall event is bounded by \(\eta^m\), \(\eta=3\max(q_{\rm int}^{1/12},q_{\rm hard}^{1/48})\to0\). This charges a general specified wall, not just a flat interface (ceilings only strengthen the bound for small m).

For completeness, pass from the edge bound to two-point order using dual plaquette components joined across dual edges. Sign walls are closed mod 2 (every primal plaquette has an even number of disagreeing boundary edges), and each such component is closed mod 2 since all wall faces incident to a common dual edge belong to one component. If \(\sigma_x\ne\sigma_y\), a primal path from x to y crosses some component an odd number of times. For a component of size m<L/8, all its faces lift to a cube of diameter O(m) without winding: adjacency steps move coordinates by at most one and any simple adjacency cycle has length ≤m. Its closed cubical two-chain bounds a three-chain inside its lifted box (take a one-unit collar and use contractibility of the cubical box); the odd intersection means x or y lies in that box's filling. Consequently there are only O(m³) possible anchor faces for such a component. For components m≥L/8 use all 3N possible anchors without assuming contractibility. A connected m-face set through one anchor has at most \(D^{2m}\) choices by following a depth-first spanning-tree traversal on the bounded-degree dual face graph. Summing the two series gives
\[
 \mathbb P(\sigma_x\ne\sigma_y)
 \le C\sum_{m\ge1}m^3(D^2\eta)^m+
     C N\sum_{m\ge L/8}(D^2\eta)^m \le C'\eta                     \tag{4}
\]
for small η, uniformly in x,y and L. Here \(N=L^3\) and the latter sums' exponential tail starts at the integer ceiling. In this symmetric law \(E\cos\theta_x=0\); on good agreeing sites their product is ≥\(\cos^2\delta\), and on opposite sites it is ≥−1. The intermediate-site bound and (4) therefore give a strictly positive lower bound on \(E\cos\theta_x\cos\theta_y\) at all distances. This is center-odd order for the original temporal holonomy at the stated fixed regulator; any local weak subsequential limit preserves the continuous cosine inequality. It is not a massless physical state or a counterexample to center-even clustering.

## 4. Growing all-radial electric bridge

When z=0, compare the exact joint law of center bits and folded radii to the fair common bit times the **same-size** limiting radial J field. Under either law the event of an individual \(r_x>\delta/\sqrt\beta\) has probability ≤\(C\beta^{3/2}\) by (3), and \(E\sum_xr_x^2\le CN\). In the exact law the event of any hard edge costs at most \(CN e^{-c/\beta}\) by the block estimate and a union bound. Thus, if \(\beta N\to0\), except for \(O(N\beta^{3/2}+N e^{-c/\beta}+\sqrt{\beta N})\) probability in either law, all signs agree and \(\beta\sum_x r_x^2\le\sqrt{\beta N}\), with all radii in the δ neighborhood.

On this shared event compare the unnormalized angles under homogeneous signs. The exact Poisson images give the principal radial kernel \(J(r,s)\) times the ratio of scaled sine denominators, with each other image a uniform relative \(O(e^{-c/\beta})\), absorbing polynomial powers of β. For a justification including vanishing r,s: the other-image numerator is zero at either axis, so bound it by \(\theta\phi\) times a mixed derivative of the far images; the principal numerator is \(\exp[-(\theta-\phi)^2/4\beta](1-e^{-\theta\phi/\beta})\), and \(1-e^{-v}\ge v/(1+v)\). With δ sufficiently small the distance to every far image pays this quotient uniformly. Combining the sine denominators with Haar produces, up to a constant common to the two signs,
\[
 \prod_x\left[\frac{\sqrt\beta r_x}{\sin(\sqrt\beta r_x)}\right]^4
              \big(1+O(N e^{-c/\beta})\big).
\]
The log of the product is \(O(\beta\sum_x r_x^2)\). Restricted to the shared high-mass event, the density ratios therefore differ only by a scalar times \(1+O(\sqrt{\beta N}+N e^{-c/\beta})\). Dividing by the restricted partition and then charging the complements gives a total-variation difference \(O(\sqrt{\beta N}+N\beta^{3/2}+N e^{-c/\beta})\). This is a joint growing-volume result for all folded radial coordinates at z=0, not independence, not a replacement of the finite-z heat bridge, and not a fixed-physical-scale continuum limit.

## 5. Limits and next falsification

The [genuine radial magnetic coefficient](2026-12-14-wilson-periodic-center-neutral.md) is positive for separated plaquettes even without the common center bit. We have paid rare arbitrarily large radii and their joint coherent clusters, but neither split nor removed moderate radial fields. Bounded spins can order without a large-field tail; likewise, the absence of high-radius crossings alone neither pays connected neutral decay nor motivates identifying auxiliary sign order with the physical spectrum. A gapless Maxwell or hidden sector can coexist with no such large-field event, and the result is compatible with the logarithmically soft and normalization controls. No normalized stress insertion, inverse-5/2 moment or physical mass gap follows.

The key remaining bridge is either a contraction or other usable estimate for the moderate positive radial field and its \(R_p\) response, **or** a center-neutral physical source cancellation. To improve the interacting growing-radial approximation, test a bridge estimate that cancels the first pure gauge displacement of each magnetic plaquette instead of summing absolute \(\sqrt\beta\) link changes. Do not promote the unmarked singularity budget to a source estimate.

[Exact fixture](verify-wilson-radial-chessboard-2026-12-14.mjs): 512 crossing character word equalities, 1,152 temporal-gauge plaquette identities, 19,008 edge parity-tiling checks, 57,024 dual wall parity checks, and 60 independent root-tail integral checks. Reflection positivity, dissemination, cube filling, and all continuum cautions are analytic, not inferred from the fixtures.
