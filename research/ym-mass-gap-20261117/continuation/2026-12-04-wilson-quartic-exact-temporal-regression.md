# Exact temporal quartic regression with a volume-independent double kinetic defect

December 4, 2026 UTC · Track A C/D1 · calculation initiated from `da6ceb414a8c4dfbecb851f3b5eb4cf9b294b27b`, reconciled with concurrent `92f9fabc4eb2530bd77bcc73ef3b001b1a0d4cce` before commit. The [whole symmetric quartic noncontact test](2026-12-04-native-quartic-isotropic-vacuum-noncontact.md) gives a nonzero actual transfer signal on fixed graphs at generic beta. We now obtain an all-label upper estimate for its actual isotropic temporal component after subtracting a scalar and an exactly matched temporal coupling derivative. It uses no truncation or assumption of bounded electric labels, and the kinetic bound is independent of the spatial volume. Physical leakage, the spatial mark and full native normalization remain unpaid.

## 1. Exact single-link regression and a double defect

Use SU(2) probability Haar, x=Re U=cos theta, h=1-x, and the normalized one-link temporal Wilson law proportional to exp(beta x), beta>=1. Put g_j=chi_j/(j+1), J=j(j+2), r_j=E_beta g_j=I_(j+1)(beta)/I_1(beta), f=(1-x²)² and q_j=E_beta[f g_j]. All expectations in this section are for this one-link convolution kernel (not the marginal of an interacting spatial plaquette). Define the exact real coefficient and residual

    gamma=Cov_beta(f,x)/Var_beta(x),
    H=f-q_0-gamma(x-r_1),
    R_j=E_beta[H g_j]=q_j-q_0 r_j-gamma partial_beta r_j.

The variance is strictly positive. Differentiation of the normalized kernel gives partial_beta r_j=Cov(g_j,x). Since g_0=1 and g_1=x, R_0=R_1=0 **exactly at every finite beta**; equivalently E H=E(Hh)=0. This is an orthogonal projection in the actual kernel law, not a deletion of magnetic transfer eigenstates or a claim of a physical contact identity.

The h density is proportional to exp(-beta h) sqrt(h(2-h)), 0<=h<=2. Its normalizer is bounded above and below by constant multiples of beta^(-3/2) for beta>=1: use sqrt(2h) for the upper integral extended to infinity and restrict h<=1/beta for the lower. Thus E h^k<=C_k beta^(-k) for every fixed k. The rescaled h variable has positive probability in each of two disjoint fixed intervals within (0,1) uniformly in beta>=1, so Var(x)>=c beta^-2. Since f<=4h², |Cov(f,x)|<=E[f h]+E[f]E[h]<=C beta^-3. It follows that |gamma|<=C/beta, q_0<=C beta^-2,

    E|H|<=C beta^-2,    E(|H| h²)<=C beta^-4.

The normalized character is the average of cos(m theta) over m=-j,-j+2,...,j, with mean m²=J/3. Uniformly in theta in [0,pi] and j>=1,

    |g_j-1+(J/3)h| <= C J² h².

Indeed use the fourth-order cosine remainder, theta²<=C h, |theta²-2h|<=C h² (bounded quotients by continuity at zero), and J>=3. Orthogonality of H to constants and h, or just |g_j|<=1, gives

    |R_j| <= C beta^-2 min((J/beta)²,1).

The [previous all-label Wilson character bound](2026-12-04-wilson-matched-weak-temporal-derivative-cancellation.md#2-uniform-single-link-and-product-defect-bounds) gives 1-r_j>=c min(J/beta,1) at large beta. Extend to beta>=1 on compact beta intervals using same-parity Bessel monotonicity and the positive minima for 1-r_1 and 1-r_2. Therefore

    |R_j| <= C beta^-2 (1-r_j)²

with an absolute C, for all j>=0. The estimate needs no uniform Taylor expansion at unbounded label.

## 2. Sharp fixed-label asymptotic

For u=beta h, its density converges to Gamma(shape 3/2, rate 1) by dominated convergence in the above radial integral, including every fixed polynomial moment. Its first four moments are 3/2,15/4,105/8,945/16. Using f=h²(2-h)² gives beta³ Cov(f,x)->-30, beta² Var(x)->3/2, beta gamma->-20, beta² q_0->15. Thus beta² H has the moment limit 4u²-20u+15 (its pairings with 1,u vanish; with u² the limit is 30). For each fixed j the finite character polynomial expansion is

    g_j(1-h)=1-(J/3)h+[J(J-3)/30]h²+O_j(h³).

This follows directly from the recurrence chi_(j+1)=2x chi_j-chi_(j-1). After orthogonality removes the first two terms, the cubic error is O_j(beta^-5), by the above moment bound with h³. Hence

    beta^4 R_j -> J(J-3).

In particular j=2 gives 40, whereas j=0,1 vanish identically, and the double-defect order is sharp for fixed j>=2 (since beta(1-r_j)->J/2). This limiting formula is for kinetic labels, not physical energies.

## 3. Product estimate independent of the number of links

On any finite spatial graph let K be the product of the actual normalized temporal convolution factors, restricted to the physical gauge-invariant Hilbert space, and K_f the sum of kernels with exactly one temporal plaquette factor marked by f, as in the preceding [genuine two-step quartic packet](2026-12-04-native-quartic-isotropic-vacuum-noncontact.md). For m spatial links write

    K_f = m q_0 K + gamma partial_beta K + R_K.

The derivative is purely of the normalized temporal convolution, before differentiating any spatial factors. On a product Peter-Weyl label (j_e), let k=prod_e r_(j_e) and d_e=1-r_(j_e). The residual multiplier is sum_e R_(j_e) prod_(l!=e) r_(j_l). All factors lie in [0,1]. Regarding these numbers only as probabilities of independent auxiliary Bernoulli successes, sum_e d_e prod_(l!=e) r_(j_l)<=1-k because it is the probability of exactly one failure. Also max d_e<=1-k. Consequently

    |R_K(label)| <= C beta^-2 sum_e d_e² prod_(l!=e) r_(j_l)
                 <= C beta^-2 (1-k)².

Unlike a bound by m or by the square of the sum of all link defects, the constant is independent of m. This algebra does not assume statistical independence of spatial Wilson fields. Scalar diagonalization yields the exact bounded self-adjoint factorization

    R_K=(I-K) B_beta (I-K),    ||B_beta||<=C beta^-2,

with multiplier zero at k=1. Gauge restriction preserves it. The operator R_K annihilates the full kinetic subspace with every j_e in {0,1}, by the exact single-link zero. No such annihilation of the corresponding physical transfer subspace is inferred. For a fixed product label, beta^4 R_K(label)->sum_e J_e(J_e-3); a label-two contractible square in the physical singlet space gives a nonzero example (160). The fixed-label limit does not hold uniformly on growing graphs.

## 4. What this buys in the actual isotropic transfer

Use exactly the previous isotropic definitions S=sum spatial plaquette half-traces, F=sum spatial f marks (multiplication), M=exp(beta S/2), T=MKM, Lambda=||T||, A=T/Lambda, D=M K_f M. Put

    E=M R_K M/Lambda,
    D/Lambda=m q_0 A+gamma M(partial_beta K)M/Lambda+E.
    M(partial_beta K)M=partial_beta T_iso - (S T+T S)/2.

Here the second derivative is of the whole isotropic family including its spatial half-factors. This last identity is exact with no shift of the original period or alteration of the source normalization. In the whole time-centered two-step quartic mark P=4TFT+2(DT+TD), scalar m q_0 gives 4 m q_0 A² after dividing by Lambda² and has zero positive-frequency entries. Replacing D by the first two exact terms changes the normalized packet only by Delta=2(E A+A E). Both orientations and the spatial term are retained; we do not assert that the derivative contribution cancels that spatial term.

For arbitrary genuine physical spectral projections Pi,Pi' of A define the measurable-in-principle leakage budget

    L_Pi=||(I-K) M Pi|| / sqrt(Lambda)
        =|| M^(-1)(M²-T) Pi|| / sqrt(Lambda).

Then

    ||Pi E Pi'|| <= C beta^-2 L_Pi L_Pi',
    ||Pi Delta Pi'|| <= 4 C beta^-2 L_Pi L_Pi'.

This follows by bounded factorization and the actual A contraction (commuting with the projections). For a vacuum-to-band column there is no rank factor: its total squared amplitude is at most 16 C² beta^-4 L_Pi² L_vac². For the entire selected two-low band use ||Pi Delta Pi||_HS²<=rank(Pi) ||Pi Delta Pi||² when the rank is finite. Fixed genuine blank powers of A at both ends cannot increase the corresponding restricted Hilbert-Schmidt bound; on compatible finite-period pages the positive weights for nonzero frequency pairs have nonnegative powers of A divided by Z_N>=1. Hence the same estimate bounds the selected same-period squared packet error (with at most a factor two for a convention counting both orientations twice). In the positive four-frequency seminorm, one must still multiply by the actual kernel bound on the selected window and apply the triangle inequality at the square-root level. Near-zero frequency and excited common-energy control are not paid by the above estimate. This is a conditional physical-band error budget, not a smallness theorem.

In the sought isotropic regime M is not an operator-norm O(beta^-1) perturbation of I. No estimate of L_Pi uniform in the continuum sequence or regulator is provided; volume-independent kinetic control alone cannot bound Lambda, magnetic leakage, band rank, or physical running source factors. The fixed anisotropic family in the earlier matched-derivative report had such small leakage because its spatial coefficient shrank with the temporal inverse coupling. Importing that assertion here would be incorrect. Nor does the estimate eliminate the whole quartic direction, whose generic noncontact property was proved at a different endpoint. We cannot infer that fundamental-label annihilation implies vacuum or physical-energy annihilation.

## 5. Executed evidence and disposition

The [scalar fixture](verify-wilson-quartic-exact-temporal-regression.py) was actually executed: 4,774 exact rational checks (Gamma moments, the first two character coefficients through j=256, and 2,000 deterministic product tests with two inequalities each), and 140 scalar Bessel evaluations at 60 decimal digits (14 specified labels including j=0,1,2,3,4,5,8,13,21,34,55,89,144,233, on ten beta values from 1 through 1000). Executed fixture SHA-256: `1bad603801df28e0b942f6e125eeffc27e7d5e4f721b65a6460ff74616d6544b`. Selected output:

    beta    beta gamma         beta^4 R_2       beta^4 R_3      beta^4 R_4
    100     -18.919968304167   35.538419901969  154.3992640473  413.21776373838
    500     -19.780799749297   39.085555408001  174.65691346092 484.65352800639
    1000    -19.890199968706   39.541389426751  177.31425792255 494.24968745383
    limit   -20               40               180             504

The scalar calibration evaluates ratios, not rigorous interval bounds or a Wilson ensemble. In this grid the maximum measured scaled defect ratio beta²|R_j|/(1-r_j)² is 3.9225949369362 at beta=1000; this is NOT a certified universal constant. The uniform estimate follows from the analytic argument. Separately reproduced all ten prior one-square Galerkin runs from the preceding report (same equations with cached Bessel integrals at 80 digits); both cutoffs matched the published figures, largest absolute cutoff difference 7.0294e-27. No claim of independent referee or external priority.

This cycle makes the temporal quartic kinetic remainder explicit and sharply controlled on every representation and graph, but leaves the actual literal source, full spatial quartic contribution, isotropic magnetic leakage and normalized C/D1 inverse moment open. The concurrent [non-Haar endpoint parity bound](2026-12-04-wilson-nonhaar-endpoint-score-parity.md) is a distinct mechanism and remains preserved; its balanced even-sector gain does not pay the present full-source window. Next priority: pay an actual interacting leakage or complete signed-source estimate, not optimize more scalar coefficients without a physical bridge. Keep the frozen manuscript, approved main and existing Calvin receipt unchanged. No Phase 15, publication, external review or mass-gap claim.
