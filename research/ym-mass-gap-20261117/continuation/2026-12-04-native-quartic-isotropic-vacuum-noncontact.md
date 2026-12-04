# The complete symmetric quartic ambiguity is not generically an exact transfer contact on a fixed isotropic Wilson regulator

December 4, 2026 UTC · Track A C/D1 · base `301122fcb33f027b0a6fc3f363f23399c0893d2a`. The [quartic section ambiguity](2026-12-04-native-quartic-section-thermal-ambiguity.md) has an actual local thermal variance, but its private-link innovation can disappear from separated measurements. We now test the **whole orientation-symmetric quartic correction**, summed over spatial anchors at a fixed time, not just a spatial piece or a local conditional variance. A strong-coupling calculation on the original compact isotropic Wilson transfer proves a nonzero vacuum-to-excited transition for sufficiently small positive beta on a fixed spatial regulator. Analyticity then gives the same qualitative nonvanishing except at an isolated set of positive beta for that regulator. This is not a quantitative weak-coupling/physical-distance result, nor an identification of the native chosen section.

## 1. The exact two-step packet

Use a fixed three-dimensional periodic cubic spatial graph with side lengths at least five and m links, probability Haar, SU(2) physical (gauge-invariant) Hilbert space. Use the isotropic temporal and spatial beta>0 with the original periodic time count N, large enough for a nonoverlapping two-step insertion and blank pads. Write x=Re U, f(U)=(1-x^2)^2, and

    S = sum_spatial plaquettes Re U_p,
    F = sum_spatial plaquettes f(U_p)    (multiplication),
    M = exp(beta S/2), T = M K M.

Here K is the product of normalized one-link temporal convolutions with exp(beta x)/Z_beta, restricted to gauge invariants; T is the usual Wilson transfer up to a common scalar. Let K_f be the sum of product convolutions in which one edge's kernel is multiplied by f (do not renormalize each perturbation), and D=M K_f M. Thus D is the genuine one-step insertion of the sum of f on temporal plaquettes, after temporal gauge integration and Gauss projection. Both T and D are self-adjoint. The character eigenvalues of K on every product label are products of r_j=I_(j+1)(beta)/I_1(beta)>0; no finite beta null band is inserted. Positive kernel on the full spatial link group and gauge invariance give a simple strictly positive normalized top eigenvector psi, with eigenvalue Lambda>0. It lies in the physical space. T and D are compact analytic bounded-operator families locally in beta, including beta=0.

Take Q at a lattice site to be the sum of f over all 24 elementary squares with that site as a corner, as in the preceding ambiguity. Sum it over spatial anchors at time t. Each spatial plaquette of the slice occurs four times, and each temporal plaquette on either neighboring interval occurs twice. Consequently the actual path mark at t is

    Q_t = 4 F_t + 2 G_(t-1,t) + 2 G_(t,t+1),

where G sums the temporal marks on a single interval. Its exact two-step kernel is

    P = 4 T F T + 2 (D T + T D).

This includes the actual half-slice action weights at both external endpoints and the full middle spatial weight. No time redistribution or replacement by an anisotropic derivative is made. Centering on any original-period mean subtracts a scalar multiple of T^2 and does not affect the vacuum-to-excited matrix elements. The question is whether P psi is proportional to psi.

## 2. A fixed physical spin-network test

Set phi=M psi, so K phi=Lambda M^(-2) phi. For one elementary spatial square p take u=chi_2(U_p), with chi_j the unnormalized SU(2) character of dimension j+1. The four distinct edges of p carry label 2, the other edges label zero. Thus u is a unit physical vector, orthogonal to the constant, and

    K u=k u,       k=r_2^4,
    K_f u=k_f u,   k_f/k=4 q_2/r_2+(m-4) q_0,
    q_j = integral f(U) chi_j(U) exp(beta x) dHaar / ((j+1) Z_beta).

The exact character identity f=(10 chi_0-5 chi_2+chi_4)/16 follows from chi_2=4x^2-1 and chi_4=16x^4-12x^2+1. By orthogonality q_2(0)=-5/48. The usual Bessel power series (or Haar moments E x^2=1/4, E x^4=1/8) gives r_2=beta^2/24+O(beta^4). Hence beta^2 k_f/k tends to -10, with the spectator term bounded on this fixed graph.

At beta=0 T is the rank-one projection onto the constant. Norm analyticity and simplicity give Lambda->1, psi->1 and phi->1 as beta decreases to zero. The norm of the one-link normalized convolution on the nonconstant subspace is O(beta) uniformly across labels, since its kernel differs uniformly from 1 by O(beta). Any nontrivial gauge-invariant product-label subspace has support containing a cycle: a single nontrivial irreducible edge at a vertex cannot supply an invariant tensor. With no loops, doubled edges, or triangles on this graph, at least four edges are nontrivial. Thus K on the physical constant complement has norm O(beta^4). The eigen-equation gives

    phi = c_beta M^2 + O_{L^2}(beta^4),
    c_beta = <1,phi>/Lambda -> 1.

All constants here may depend on the fixed graph. Expand M^2=exp(beta S)=1+beta S+beta^2 S^2/2+O(beta^3) in operator/sup norm. The first order pairing with u vanishes. In S^2, each edge of p must receive two label-1 factors to contribute to label 2. Since two distinct elementary squares do not share all four edges, only the product of the fundamental trace of p with itself contributes; chi_1^2=chi_0+chi_2. Consequently

    <u,phi>/beta^2 -> 1/8,
    <u,F phi> -> -5/16.

The second equality follows from the character identity and the private edge in any other square. These are ordinary Haar spin-network calculations at the strong-coupling endpoint, not a finite-label approximation to the weak-coupling transfer.

## 3. Actual noncontact vacuum residue

Let c=<psi,P psi> and R=(P-c I)psi. Direct substitution of the true eigen-equation into the packet yields the exact identity for beta>0:

    k^(-1)<u,M^(-1) R>
      = 4 Lambda <u,F phi>
        + 2 Lambda (k_f/k)<u,phi>
        + 2 <u,M^2 K_f phi>
        - (c/Lambda)<u,phi>.

Indeed M^(-1)T F T psi=Lambda K F phi, M^(-1)D T psi=Lambda K_f phi, and M^(-1)T D psi=K M^2 K_f phi. Also M^(-1)psi=K phi/Lambda. The last two terms tend to zero: K_f at beta=0 maps the constant to a constant, and c remains bounded at fixed volume. The first term tends to -5/4; the second to -5/2. Therefore

    lim_(beta down to 0) k^(-1)<u,M^(-1) R> = -15/4.

This is a nonzero coefficient of the **complete** spatially summed symmetric quartic mark, including both genuine temporal terms. No comparison of its classical density on stationary saddles is needed. Since k~beta^8/24^4 and M^(-1) is bounded uniformly near zero at fixed graph, the vacuum excitation norm ||R|| is at least a graph-dependent positive constant times beta^8 for small positive beta (squared norm at least order beta^16). R is orthogonal to psi by definition. The claim is a lower bound, not a matching upper bound.

On (0,infinity) the normalized positive vacuum can be chosen real-analytically locally, with a consistent positive sign, by simple isolated eigenvalue perturbation of the compact analytic transfer; the positive top eigenvalue never crosses another eigenvalue at finite beta. Thus the scalar <u,M^(-1) R> is real analytic on this interval. The nonzero endpoint coefficient proves it is not identically zero. Its zeros are isolated; for every beta outside this graph-dependent discrete exceptional set the original P has a nonzero vacuum-to-excited component. This sufficient test does not classify P at the exceptional beta.

Because T is injective for beta>0, any fixed genuine positive blank powers preserve a nonzero component. In the original-period spectral pairing, the vacuum-excited terms have strictly positive weight, with actual positive physical frequencies -a^(-1)log(lambda_i/Lambda). With compatible block count M_period>=9, the [positive four-frequency filter](2026-12-04-native-four-frequency-inverse-seven-certificate.md) of this padded self-adjoint packet is strictly positive: each nonzero frequency has strictly positive kernel, and the vacuum weight is divided by the genuine positive period trace. This is a finite-page result, with no lower bound uniform in physical frequency, beta, spatial volume or time period. In particular it excludes interpreting the entire quartic direction as a pure exact zero-kernel contact (up to a scalar) in this representation at generic beta, even though its private-link innovations separately cancel. It does not exclude other source cancellations or deterministic time differences in a qualified full native source.

## 4. Checks and precise limits

The analytic proof uses classical Haar character orthogonality, Clebsch-Gordan multiplication, the Bessel series and simple eigenvalue analyticity. No claim of novelty. The accompanying [one-square Galerkin check](verify-native-quartic-isotropic-vacuum-noncontact.py) was executed at 80 decimal digits, with j cutoffs 0..9 and 0..11, on a separate one-cycle four-link graph. In this calibration the exact gauge-invariant class-function transfer has kinetic eigenvalues r_j^4. The normalized residual coefficient at the larger cutoff was:

    beta       residual/k                 <u,phi>/beta^2
    0.2        -3.793232607396112         0.1250017276064538
    0.1        -3.760787948501399         0.1250001087794106
    0.05       -3.752695730732381         0.1250000068113665
    0.025      -3.750673854257889         0.1250000004259085
    0.0125     -3.750168458664452         0.1250000000266224

The absolute cutoff change in the residual coefficient is below 8e-27 in every run. These are numerical calibrations of the leading coefficient, not rigorous truncation certificates, simulations on the full cubic lattice, or independent mathematical review. The fixed-graph derivation above does not rely on them.

**Blocker:** beta down to zero is the strong-gauge-coupling endpoint, not the physical asymptotically free scaling beta->infinity. Real analyticity does not bound how small the nonzero residue can become, prevent exceptional beta along a changing graph sequence, or locate its weight in a fixed low physical-energy interval. The full literal chosen native scalar and physical normalization remain unidentified. The only implication for the prior section-contract witnesses is that this particular admissible quartic difference can carry a genuine separated transfer signal; the actual native scalar may cancel it. The original interacting C/D1 inverse moment remains open. Next seek a quantified beta->infinity estimate on this or another source-specific retained spectral contribution, or a cancellation proven for the complete chosen source rather than from its bare quadratic symbol. No frozen manuscript, upstream, main or Calvin receipt changes; independent referee pending.
