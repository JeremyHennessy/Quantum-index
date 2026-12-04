# Actual Wilson auxiliary adjoint determinant: uniform finite mixed-response locality

December 4, 2026 UTC. Track A / C. Base `c3e1ba22fd91c82a1cdd7347dbc91c37adf87d37`. This follows [actual adjoint Green screening](2026-12-04-actual-wilson-adjoint-covariant-green-screening.md) and [growing-spin screening](2026-12-04-actual-wilson-growing-spin-green-screening.md). Rather than extend the color cutoff again, we test a concrete gauge-invariant consequence of the adjoint estimate: the finite mixed response of an auxiliary Gaussian determinant to arbitrary changes in two separated collections of original link variables. The result uses the original Wilson ensemble for all expectations and works without an auxiliary mass regulator. The determinant is an auxiliary observable, NOT the original Wilson free energy, the physical transfer Hamiltonian, or the native scalar source. The proof uses elementary determinant differentiation, Gaussian Wick contraction, the previously established actual-law frame bound and finite-range operator approximation. No claim of scientific priority or independent mathematical review of this new note.

## 1. Model and finite response

Use the original homogeneous compact SU(2) Wilson law on the nonaliasing compatible four-dimensional periodic pages of the [joint curvature-frame theorem](2026-12-04-wilson-connector-frame-joint-small-ball.md), with beta>=1 and bounded log(2+beta)/N. The physical box and time period are bounded above and below by positive constants; the mesh is a and beta<=C_beta log(1/a). No coupling is changed in the probability measure used below.

Consider either a full spatial slice (dimension d=3) or the full four-dimensional lattice (d=4). With counting measure and real adjoint fields, the dimensionless connection Laplacian L_U is defined by

    <v,L_U v> = sum_(x,i) |v_x - Ad_(U_(x,i)) v_(x+i)|²,
    0 <= L_U <= M I,  M=4d.

For mu>=0 define G_mu(U)=(L_U+mu I)^(-1) and D_mu(U)=log det(L_U+mu I), wherever they exist. At mu=0 the previous theorem establishes almost-sure invertibility; section 3 below handles this uniformly even after the specified local modifications.

Let A,B be two deterministic nonempty collections of edges in the chosen domain, with disjoint endpoint sets X_A,X_B. Let K=|A|+|B|, allowing K<=C[1+log(1/a)]^b for any fixed b>=0. Require that the minimum graph distance ell between X_A and X_B is at least delta/a for fixed delta>0. Replace each selected edge by an arbitrary SU(2) element, writing U^A, U^B, U^(AB) for the separate and joint replacements. In the joint replacement use exactly the same replacement values as in the separate ones. There are no changes outside A union B. Define the finite mixed response

    Delta_AB D_mu(U) =
      D_mu(U^(AB)) - D_mu(U^A) - D_mu(U^B) + D_mu(U).

The quantity of interest is the supremum over all chosen replacement values and mu>=0 of its absolute value. This is gauge invariant because gauge transformation conjugates L_U by sitewise adjoint rotations, and acts bijectively on the allowed replacement values. It is measurable by continuity on the event of uniform positive definiteness proved below, using countable dense parameter sets; exceptional zero-measure configurations can be assigned value zero. Crucially, the replaced fields are evaluation arguments, not resampled Wilson fields; we cannot assume any actual-law estimate for them without proving robustness.

## 2. Deterministic robustness of the adjoint floor

For each root x let m_x be the least eigenvalue of the sum of three spatial curvature-frame matrices, with the three positive spatial plaquettes based at x in the common frame:

    m_x = min_(|n|=1) sum_j |Im A_(x,j) cross n|².

Use the existing joint small-ball theorem for edge-disjoint root packets. Fix t>0 sufficiently small that C_B t²<=1/2, t<=1. A root is good when beta m_x>t. On the original field, the good event Good_R says every forward R-run along one fixed spatial direction contains at least one good root. The earlier adjoint argument gives

    Pr_W(Good_R^c) <= V4 exp(-cR),   c=(log 2)/3,

using every third root in a prescribed run and the true joint frame estimate. V4 is the number of sites of the ORIGINAL four-dimensional page. We take R=ceil(C_R log(1/a)) eventually less than the direction's period minus two. We can make the failure probability smaller than any prescribed fixed mesh power by increasing C_R.

A replacement of K edges can affect the frame at at most 4K roots: each spatial edge belongs to at most four of the spatial plaquettes, and a temporal edge belongs to none of these spatial plaquettes. Mark all such roots as potentially lost, even if their new frame happens to be good. At all other roots the original good frame remains unchanged. On Good_R, any run of

    R'=(4K+1) R

contains 4K+1 disjoint R-runs, each having a distinct original good root. At most 4K of them can be lost. Eventually R' fits within the relevant periodic side length (polylogarithmic versus order a^(-1)). Thus every root can reach a still-good root within a forward R'-run for EVERY assignment of replacement values, including intermediate configurations along arbitrary replacement paths.

Apply the exact loop and directed-path argument of the adjoint Green report to each such modified field. For a good root the curvature telescope controls its norm by its covariant gradient on the three actual based plaquettes. For an arbitrary vertex transport the field to its first remaining good root along the forward run. Each good root has at most R' assigned vertices, and each longitudinal edge lies in at most R' such paths of length at most R'. The modified transports remain orthogonal; they do not need to match the original transports on these paths. Summing yields, uniformly over every modified configuration U',

    L_(U') >= gamma I,    gamma=(8 beta R'/t + 2 R'^2)^(-1).  (1)

The proof also covers all intermediate replacements simultaneously on the same Good_R event. Since K is polylogarithmic, gamma^(-1) is polylogarithmic; specifically O(log^(2b+2)(1/a)) for the specified upper bound on K. This is a dimensionless auxiliary floor, not a physical energy.

## 3. An original-law inverse bound uniform over replacements on the exceptional event

Fix p>=1. Choose k>2p deterministic edge-disjoint reference packets of the same three spatial faces, all avoiding the K selected edges, in the chosen domain. This is possible for sufficiently fine pages because each excluded edge rules out at most a bounded number of potential roots, each chosen root excludes a bounded number of further overlapping packets, and K is polylogarithmic while the number of spatial sites grows polynomially. For any specific domain these choices are deterministic functions of the page and modification supports, not of U.

Let m_* be the maximum of their frame minima. All these frames remain unchanged by every replacement. The actual joint estimate gives

    Pr_W(beta m_* <= z) <= min(1,C_B^k z^(2k)), 0<z<=1.

In particular m_*>0 almost surely, and E[(beta m_*)^(-4p)] is bounded by a constant depending on k,p,B but not mesh or the selected deterministic support. This follows by integrating the tail since 2k>4p. For each modified field, choose the root attaining m_* and telescope from all vertices to it along paths of length at most the graph diameter D. The single-root deterministic bound from the adjoint report gives

    sup_(U',mu>=0) ||G_mu(U')||op
         <= 8 V/m_* + 2VD =: H(U),

where V is the number of sites of the chosen domain. This proves uniform invertibility of the entire replacement family at mu=0 almost surely. Moreover

    ||H||_(4p) <= C_p V(beta+D) = O(a^(-5))

on the fixed-physical logarithmic-coupling pages, since V<=C a^(-4), D<=C/a. This bound is intentionally crude: it prices every possible replacement on the exceptional event without requiring modified fields to have the Wilson distribution. No measure has been reweighted by the determinant.

## 4. Exact supported Hessian and finite difference

For each fixed choice of final replacement values, choose a shortest SU(2) geodesic per edge. Simultaneously interpolate the edges of A with parameter s in [0,1] and those of B with parameter u in [0,1]; leave all other edges fixed. Denote the configuration U(s,u) and the matrices L(s,u), G=(L(s,u)+mu I)^(-1). A shortest quaternion geodesic has generator norm at most pi, so its adjoint rotation has derivative norm at most 2 pi. Constant paths and antipodal choices are harmless; any shortest path has the same bound. There is no need to choose a gauge-equivariant geodesic since the final mixed determinant is path independent.

Let M_A=partial_s L, M_B=partial_u L. The link form is additive in its edge terms. Consequently partial_s partial_u L=0, even before using separation, M_A and M_B are supported on X_A and X_B respectively, and their operator norms are at most 2 pi K (a sum of edge derivative blocks). The diagonal degree terms are constant. By the exact derivative identity for a positive definite matrix,

    partial_s partial_u D_mu(U(s,u))
       = -Tr(G M_A G M_B)
       = -Tr_(X_A)(M_A G_(A,B) M_B G_(B,A)).               (2)

In the last expression M_A,M_B mean their compressed matrices and G_(A,B) is the rectangular block between their endpoint supports. This identity is exact for arbitrary original background and finite replacement paths, not a series expansion in beta. With rank at most 6K and G_(B,A)=G_(A,B)^T, the absolute trace is bounded by

    C K³ ||G_(A,B)||op².

The mixed finite difference equals the integral of (2) over the unit parameter square. All matrices there are positive definite on the almost-sure reference event, so ordinary differentiation and the fundamental theorem of calculus apply at mu=0 as well as positive mu.

On Good_R, use (1), the spectral upper bound M=4d and the Chebyshev inverse expansion from the growing-spin report. In detail, on [gamma+mu,M+mu] the inverse has a convergent Chebyshev series with ratio r=(sqrt(M+mu)-sqrt(gamma+mu))/(sqrt(M+mu)+sqrt(gamma+mu)). Terms of degree less than the graph distance have zero corresponding off-diagonal blocks. Summing the uniform tail gives

    sup_(s,u,mu) ||G(x,y)||op
       <= 2 gamma^(-1) exp[-2 dist(x,y) sqrt(gamma/M)].

There is no loss from taking mu down to zero because the bound uses the minimum gamma. The block norm between the full endpoint sets is at most sqrt(|X_A||X_B|) times the maximum site-block norm, hence at most 2K times that maximum. Inserting into (2) and integrating gives on the same original Good_R event, uniformly over all replacements and mu,

    |Delta_AB D_mu|
       <= C K^5 gamma^(-2) exp[-4 ell sqrt(gamma/M)].      (3)

For any exceptional configuration for which H is finite, use the direct support trace estimate and ||G||<=H instead:

    sup_(replacements,mu) |Delta_AB D_mu| <= C K³ H².

Taking its L^p(W) norm restricted to Good_R^c, Holder and section 3 give

    || C K³ H² 1_(Good_R^c) ||_p
       <= C K³ ||H||_(4p)² Pr_W(Good_R^c)^(1/(2p))
       <= C K³ a^(-10) (V4 exp(-cR))^(1/(2p)).            (4)

Choose C_R sufficiently large as a function of p, desired q>0, and the page constants to make (4) O(a^q); any fixed log power of K can be absorbed by increasing C_R. The first term (3) is superpolynomial at ell>=delta/a since gamma^(-1) is only polylogarithmic. Thus the conclusion in the actual original Wilson law is

    || sup_(all replacements, mu>=0) |Delta_AB log det(L_U+mu I)| ||_p
       <= C_(p,q,delta,b) a^q                              (5)

for every fixed p>=1, q>0 on the specified pages, sufficiently fine a. The notation in (5) means the four-configuration finite difference defined in section 1, not the difference of two independently sampled determinants. This is a finite mixed response locality result for two separated polylogarithmic-size modifications. It is stronger than an infinitesimal Hessian bound at a typical original U. It handles arbitrary finite replacements, including deliberately unfavorable ones, and requires no positive mass regulator.

For a single-spatial-slice determinant, the supremum observable is real gauge invariant and supported in that slice. A real centered gauge-invariant signed source F in the opposite open temporal reflection half can be paired using |E_W[F J]|<=sqrt(E_W[F theta F])||J||_2, for J the supremum in (5). If that actual reflected source budget grows at most polynomially in a^(-1), (5) gives arbitrary mesh-power suppression of this particular mixed-response test. Do not apply this reflection-half argument to a full four-dimensional determinant that crosses the reflection plane.

## 5. Scalar meaning and the exact limit of the argument

At fixed U(s,u), consider an auxiliary centered real Gaussian field phi with covariance G. Normalize this conditional Gaussian independently for every U, so that the marginal distribution of U stays EXACTLY the original Wilson distribution when one considers this enlarged probability experiment. Let O_A=phi^T M_A phi/2 and O_B=phi^T M_B phi/2. These are scalar quadratic insertions. Wick gives the conditional identities

    E[O_A|U]=Tr(M_A G)/2,
    Cov(O_A,O_B|U)=Tr(M_A G M_B G)/2.

The last expression equals minus one half of (2), so it is the connected conditional response associated to the auxiliary Gaussian partition function proportional to det(L+mu I)^(-1/2). No scalar sign or positivity of M_A or M_B is assumed. The determinant is gauge invariant; the fixed path tangent matrices transform covariantly if the corresponding varied links are transformed along with the base configuration. This is a concrete scalar consequence of nontrivial color transport. For the original actual U (s=u=0), the same estimates bound the original-law expectation and L^p norm of the conditional connected quadratic response for such local variation matrices with bounded linkwise tangent generators.

But the full covariance in the enlarged probability experiment is

    Cov(O_A,O_B)
      = E_W Cov(O_A,O_B|U)
          + Cov_W(Tr(M_A G)/2, Tr(M_B G)/2).

Only the first term is bounded by the new mechanism. The conditional trace means are still functions of the correlated original Wilson field; local dependence of those functions or near additivity of their mixed variations does not bound their ambient covariance. Even a conditional Gaussian product with a common random variance illustrates this: take a Bernoulli S with probabilities 1/2 and independent centered Gaussian variables given S, both with variance 1+S. Their conditional square covariance is exactly zero but the ambient covariance of their squares is Var(S)=1/4. This is an elementary negative control, not a claimed Wilson realization.

Further, introducing the determinant as a new factor in the Wilson weight would change the ensemble, and (5) is not a proof of locality of the physical Wilson free-energy response to changing its couplings. There is no established representation of the actual retained rectangle or the native normalized stress as these auxiliary Gaussian connected insertions without the remaining trace means. The earlier exact spin-zero covariant Laplacian remains unaltered. We should not reinterpret auxiliary scalar free energy locality as an interacting physical neutral gap.

## 6. Executed verification

Run `OPENBLAS_NUM_THREADS=1 python verify-wilson-adjoint-determinant-finite-response.py`. Python 3.13.5, NumPy 2.3.5, SciPy 1.17.0, SymPy 1.14.0. The [fixture](verify-wilson-adjoint-determinant-finite-response.py) was executed in the working container. Its exact matrix checks independently extract mixed coefficients by determinant column multilinearity and compare them with the inverse trace formula. It verifies the modified-root incidence and robustness of forward runs after arbitrary loss of up to 4K good roots. The numerical tests construct the actual adjoint connection form on a periodic 5^3 graph with six prescribed quaternion configurations, some with a deliberately flat slice, and compare supported Hessians with central finite differences of independently factored determinants. An independent 6-by-6 positive Gauss-Legendre quadrature of the Hessian is compared with the four-corner determinant difference, both at mu=0 and mu=.01. This is not a sample from the Wilson probability measure, a rigorous floating-point determinant interval, or a physical limit calculation. The analytic estimates do not depend on the observed numerical values.

Actual execution output:

    configuration 0 mu 0.0 distance 5 mixed logdet -8.33824743e-09 quadrature discrepancy 7.61e-14
    configuration 0 mu 0.01 distance 5 mixed logdet -8.05107447e-09 quadrature discrepancy 1.66e-13
    configuration 1 mu 0.0 distance 5 mixed logdet 1.52987241e-08 quadrature discrepancy 8.03e-14
    configuration 1 mu 0.01 distance 5 mixed logdet 1.47808805e-08 quadrature discrepancy 6.82e-14
    configuration 2 mu 0.0 distance 5 mixed logdet 1.38720679e-09 quadrature discrepancy 4.4e-14
    configuration 2 mu 0.01 distance 5 mixed logdet 1.33672984e-09 quadrature discrepancy 2.02e-13
    configuration 3 mu 0.0 distance 5 mixed logdet -1.80766619e-08 quadrature discrepancy 1.42e-13
    configuration 3 mu 0.01 distance 5 mixed logdet -1.74585466e-08 quadrature discrepancy 8.32e-14
    configuration 4 mu 0.0 distance 5 mixed logdet -5.40615019e-09 quadrature discrepancy 1.22e-13
    configuration 4 mu 0.01 distance 5 mixed logdet -5.22391019e-09 quadrature discrepancy 5.79e-14
    configuration 5 mu 0.0 distance 5 mixed logdet 1.70363137e-08 quadrature discrepancy 5.75e-14
    configuration 5 mu 0.01 distance 5 mixed logdet 1.64465064e-08 quadrature discrepancy 3.49e-14
    versions 3.13.5 2.3.5 1.17.0 1.14.0
    exact determinant mixed derivative 24
    exact first derivatives 48
    exact mixed support trace 24
    exact modified-root incidence 400
    exact robust run comparisons 300
    numerical mixed Hessian checks 36
    numerical supported trace envelope 36
    numerical Green envelope 36
    numerical finite rectangle integral 12
    exact total 796 numerical total 120

The finite tests support the algebra and implementation; they do not independently establish the original-law probability hypotheses or the asymptotic conclusion. The numerical eigenvalues used in the Chebyshev comparison are consistency checks on these prescribed finite graphs, not certified spectral floors. The exact Gaussian conditional formula is derived analytically, not by a sampled auxiliary Gaussian. Independent review remains outstanding.

## Disposition

A restricted actual-law gauge-invariant finite determinant-response estimate follows from non-Abelian adjoint screening, robust to arbitrary local link replacements and their intermediate paths, including the zero auxiliary mass. This controls a specific connected scalar response, not the complete scalar correlation: its background conditional trace means are unpaid. The original Wilson law remains unchanged. The next decisive test must use the actual native source, not treat an auxiliary determinant as the physical action. No C/D1 closure, critical inverse moment, physical threshold, continuum construction, or mass gap. Preserve the concurrent Calvin receipt, previous register, frozen manuscript, approved UI, main and existing scheduler. No Phase 15, publication or outreach.
