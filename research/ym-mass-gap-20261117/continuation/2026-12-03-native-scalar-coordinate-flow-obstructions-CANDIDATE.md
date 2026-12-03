# Two exact tests of the scalar-to-coordinate-flow identification

December 3, 2026 • Track A / C,D1 • **Additive candidate falsification note; separate adversarial review pending.** Developed at 47343bc2992243be6998f6e6629128937a70f200; reconciled with the current branch at e6108cea4814c5191ea6e794decc5b4e97161689. The goal is to decide whether the recently bounded Haar coordinate-flow insertion can replace the full native stress trace. Preserve the positive restricted estimate and distinguish raw pointwise, thermal L², and off-diagonal operator assertions. No continuum gap, proof-register promotion, or novelty assertion.

## 1. The actual periodic Wilson action has nonflat stationary configurations at fixed physical curvature

Use a nonaliasing rectangular periodic four-dimensional SU(2) lattice, side lengths N_i, physical mesh a, full isotropic Wilson action S=beta sum_p(1-Re U_p), beta>0. Embed a single Cartan circle C(t)=diag(exp(it),exp(-it)). Choose integer m and theta=2 pi m/(N_1 N_2). At integer coordinates 0<=x_i<N_i define the links

    U_2(x)=C(theta x_1),
    U_1(x)=C(-theta N_1 x_2) if x_1=N_1-1, otherwise 1,
    U_3=U_4=1.

All links are bona fide periodic variables. On every elementary plaquette in the 12 plane the ordered product is C(theta), including the seam and corner: the corner's angle differs from theta by -theta N_1 N_2=-2 pi m. All other plaquettes are flat. These standard seam-corrected Abelian flux links are not a new construction; compare [Magnetic catalysis in the (2+1)-dimensional Gross-Neveu model, section II.B, Eq. (19)](https://doi.org/10.1103/PhysRevD.107.094505) for the classical quantized Abelian flux geometry, embedded here in SU(2).

The full first derivative of S vanishes at this configuration, not only the derivative in the Cartan subspace. Vary a single oriented link by exp(tX)U_e with arbitrary X in su(2). In an incident positive plaquette derivative, cyclically bring X to the beginning; all unchanged Cartan factors commute and the product is still the plaquette's C(theta_{ij}). The derivative of its scalar part is Re Tr(X C(theta_{ij}))/2 times the incidence sign. This also holds for the inverse-link occurrence, with minus sign. In every plane through the selected link there is one positive and one negative occurrence, with exactly the same plaquette holonomy. The two derivatives cancel for every X. Summing the three planes proves dS=0. Flat links are stationary as well. No gauge-fixing, integration, restriction of the tangent variation, or weak-coupling approximation entered this fact.

In a fixed nonwrapping lifted stencil, the ratio to the local Landau chart U_2(z)=C(theta z_1), other U_i=1, is a flat Cartan connection. Integrating that difference along a tree gives a gauge transformation throughout the contractible chart, including across the coordinate seams. The local Landau chart is gauge equivalent to the symmetric radial gauge for constant curvature. This realizes the actual fixed [native scalar section](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md), using its previously qualified Taylor symbol E=sum_{i<j}|F_ij|², not a replacement of the section with a chosen clover. On this chart its value Psi(theta) is independent of the translated anchor by gauge invariance. Its leading nonconstant coefficient is positive, namely

    Psi(theta)-Psi(0)=c_E theta²+O(theta⁴), c_E>0.

The leading coefficient follows from the pinned radial-jet agreement through weight four along theta=a² B; the odd powers vanish because conjugation by a fixed SU(2) matrix sends every Cartan angle to its negative. Analyticity here is for the fixed polynomial on this explicit finite stencil only. This uses the existing native scalar normalization and does not identify its noncomputably chosen individual polynomial coefficients.

On fixed physical periods ell_i=a N_i with a->0 on compatible meshes, theta=a² B with B=2 pi m/(ell_1 ell_2). For fixed nonzero m, the flat-subtracted, unit-volume-averaged native bare scalar divided by a⁴ is

    F_a(U) = a^(-4) (1/V) sum_x [Psi_x(U)-Psi(1)],
    F_a(U_flux)-F_a(U_flat)=c_E B²+O(a⁴).

The physical trace has the extra common real nonzero page multiplier b_(N,p); all claims about the displayed positive difference are in its relative units, without a lower bound on that multiplier.

## 2. What this actually falsifies

For an arbitrary smooth vector field X on the full finite link manifold, X S is zero at both stationary configurations. Every exact periodic lattice divergence sums to zero. Consequently F_a cannot equal a field-independent constant plus any finite sum of such action variations plus the spatial-and-temporal average of a periodic divergence. The coefficients of the variations may even depend smoothly on the field: dS=0 at both configurations. If a residual R_a is included, its supremum norm in the displayed relative units obeys

    ||R_a||_infty >= (1/2)|F_a(U_flux)-F_a(U_flat)|
                   -> c_E B²/2 > 0.

For continuous ingredients the equality cannot hold merely almost surely either: the actual finite Wilson density is strictly positive everywhere relative to full-support Haar. This is a deterministic obstruction, not a probability lower bound on flux neighborhoods, not an L² estimate for F_a, and not evidence of a physical low-energy excitation.

For the special Haar-preserving flow class there is also a separate exact thermal orthogonality. Let D be a divergence-free smooth vector field for reference Haar. For any continuous scalar function f on the compact action range, choose G with G'(s)=f(s)e^(-s). Haar integration of D G(S) is zero, hence E_W[f(S) D S]=0. Thus the linear span (and L² closure) of these scores is perpendicular to every square-integrable function of S. In particular the centered total *bare action* cannot be approximated in L² by any such score combination with error smaller than its own standard deviation. This does not assert a quantitative nonzero conditional expectation of the distinct native scalar onto S.

A one-strip insertion [D,A]/a obtained from a slice unitary conjugation is exactly a density derivative at its two endpoints before integrating the temporal links. Summing those endpoint variations consistently through the period produces an action variation, not a change of the physical coupling. The raw obstruction therefore rules out a general identity of the unfiltered bulk native insertion with those variations plus an exact divergence and constant at the configuration level. It does NOT rule out identities only after temporal integration, conditional-contact subtractions, or signed smearing of net mass zero (both uniform configurations then cancel). Allowing a Jacobian term changes the issue. [Lüscher, Trivializing maps, the Wilson flow and the HMC algorithm, Commun. Math. Phys. 293 (2010), DOI 10.1007/s00220-009-0953-7](https://arxiv.org/abs/0907.5491) is established prior work on nontrivial-Jacobian field transformations, not evidence that the present Haar-preserving score class represents an arbitrary physical source. This is a classical on-shell/coordinate-redefinition obstruction applied to the specific scalar symbol; no originality assertion.

## 3. Separate off-diagonal obstruction using the actual finite Wilson spectral benchmark

To test the possibility that plateau deletion avoids the first obstruction, use the [previous internally reviewed no-wrap cubic scalar transition](2026-12-03-no-wrap-cubic-scalar-positive-bohr.md) as an input, not as a new independent reproduction of Münster's dispersion coefficients. Fix an even spatial torus of side L>176 and a nonzero diagonal momentum p=(k,k,k) with 0<|k|<pi, and keep a>0 fixed. Let b denote the small positive isotropic Wilson coupling in that strong-lattice-coupling benchmark. Write A_b=T_b/Lambda_b, where T_b=M_b K_b M_b, K_b is normalized by its trivial one-link factor and M_b=exp(b F/2) contains the full spatial plaquette sum F. Its kinetic multiplier on a gauge-invariant spin-network sector of total electric-label grade r=sum_e n_e is product_e I_(n_e+1)(b)/I_1(b).

On the even-total-grade invariant sector at this fixed graph, the only grade zero is constant and the next nonzero grade is at least four. M_b preserves the sector by the all-link center symmetry. Choose the standard round-SU(2) link derivatives, so the sum of their squared Haar gradient norms on this sector is governed by the Casimir sum sum_e n_e(n_e+2). From the positive Bessel power series, comparing terms with the same summation index,

    I_(n+1)(b)/I_1(b) <= (b/2)^n/(n+1)!    (n>=0,b>0).

Indeed the quotient of factorial coefficients is (j+1)!/(j+n+1)!<=1/(n+1)!. Hence for 0<b<=1,

    ||nabla K_b||_(even invariant -> direct-sum link L²)
       <= sup_{r>=4} sqrt(r(r+2)) (b/2)^r
       <= sqrt(24)(b/2)^4.

The constant grade is killed by the gradient. This is a uniform *kinetic* operator bound in the stated sector, not the bound on the full spectrum. For any unit grade-four-band eigenvector psi_j of the actual T_b, its eigenvalue t_j=Lambda_b lambda_j is comparable to b⁴ on the fixed graph by the reviewed grade isolation. The eigen-equation gives

    nabla psi_j = (nabla log M_b) psi_j + (M_b/t_j) nabla K_b (M_b psi_j).

The fixed graph bounds ||M_b||_infty and ||nabla log M_b||_infty=O_L(b), and t_j>=c_L b⁴ for small b. Thus ||nabla psi_j||_2<=C_L. This estimates the actual eigenvectors in Haar Sobolev norm without differentiating moving eigenvectors in b or assuming their locality.

Let D be any gauge-compatible coordinate-flow generator of the prior form with pointwise coefficient norms bounded by |w_e|/sqrt(b), allowing b-dependent real weights; put W=sum_e w_e². The old analytic flow bound required beta>=1, but the following geometric matrix-element inequality holds for its algebraic class for all b>0:

    ||D psi_j||_2 <= sqrt(W/b) ||nabla psi_j||_2 <= C_L sqrt(W/b).

Use the true centered local cubic spatial marker F_* (average of the twelve incident spatial plaquettes) and the symmetric strip insertion B_*=(F_* A_b+A_b F_*)/2. This is the actual derivative of the corresponding local symmetric magnetic sandwich, not the complete temporal-spatial trace. For the two A_1 band eigenvectors at zero momentum and p, the reviewed input gives

    |(F_*)_0p| = c_(L,p) b + O_(L,p)(b³), c_(L,p)=cos²(k/2)/(12 L³)>0,
    omega_p = log(lambda_0/lambda_p)
            = 12 sin²(k/2) [I_2(b)/I_1(b)]⁴+O_(L,p)(b⁶)>0.

Here lambda_0 denotes the zero-momentum EXCITED band eigenvalue, not the vacuum. Thus omega_p is comparable to b⁴ at fixed L,p. Scalar centering and deletion of equal-energy blocks cannot change this matrix element. Suppose B_* were represented off-diagonally by [D,A_b]/a for these two states. Exactly,

    |D_0p| = (a/2) coth(omega_p/2) |(F_*)_0p| >= c_(L,p) a b^(-3).

Combining with the genuine gradient estimate forces

    W >= c_(L,p) a² b^(-5)

as b decreases at fixed graph and fixed a. In particular no uniformly bounded square-weight family of such generators can represent even this single unequal-eigenvalue pair along that small-b limit. The conclusion also applies to a sum of flows with the indicated bound on its *combined* pointwise vector coefficient array; it does not impose that bound on arbitrary sums with unbounded total weights.

This is a nonidentification test within the actual interacting Wilson transfer, conditional on the earlier verified strong-coupling expansion. It is not a new dispersion proof, no lower bound for the complete native scalar (its magnetic and temporal contributions could cancel), and emphatically not a contradiction to the beta>=1 complex-half-flow estimate or a no-go as beta->infinity. No fixed-volume small-b remainder is used uniformly in L or a. The nonzero unequal spectral pair, rather than a diagonal expectation, is the distinction from the simple trace-of-commutator identity.

## 4. Decision and handoff

Keep the [improved complex-half-flow result](2026-12-03-actual-wilson-complex-half-flow-tail.md), independently reviewed on this branch, in its qualified coordinate-source scope. This note rules out the proposed unconditional raw scalar replacement and shows a concrete coefficient-cost problem for a genuine unequal-energy magnetic marker in a different regulator regime. It does not rule out a bounded nontrivial component, a local Jacobian/contact identity, or a genuine source-local mechanism for the full stress trace. Do not spend additional research cycles merely improving the auxiliary logarithmic prefactor. The unresolved primary target is the actual physically normalized low-frequency source with common excited energies and retained neutral dynamics. A useful next test is a local, physically normalized estimate for an identified remainder that keeps its full temporal/spatial stencil and does not use global Gibbs tightness or an artificial spectral division.

Run the exact fixture [verify-native-scalar-coordinate-flow-obstructions.mjs](verify-native-scalar-coordinate-flow-obstructions.mjs). Actual execution result:

```json
{
  "torusFixtures": 25,
  "exactPlaquettePhaseChecks": 53040,
  "exactLinkStationarityChecks": 35360,
  "localChartChecks": 690,
  "localGaugeEdgeChecks": 8280,
  "besselCoefficientChecks": 1312,
  "casimirTailChecks": 4093,
  "rationalScalingFixtures": 168
}
```

Plaquette phases are computed exactly as integer exponents modulo N_1 N_2, and the link-stationarity fixtures check cancellation by phase and incidence, which is sufficient for arbitrary Lie directions by the trace argument. The local-chart checks include both seams on small rectangular tori. The factorial and grade inequalities check the elementary coefficient algebra. The two-state rational scaling fixtures illustrate the exponents only; they are NOT simulated Wilson eigenvalues. No actual thermal probability of the coherent configurations, actual native coefficient evaluation, new formal proof replay, or independent referee for this note was produced. The frozen manuscript, the latest receipt and register, operating guide, approved application, and schedules are unchanged.