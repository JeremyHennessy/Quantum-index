# Magnetic-dressed temporal quartic residual: two-sided form and unbalanced all-energy original-period estimate

December 4, 2026 UTC · Track A C/D1 · calculation started at `82458b9335f1e43c0c254b189e4317a061c77412`; reconciled with `f226b14fb1ee84729ff9003b229c0c593cf53424`. A concurrent [rank-free thermal bound](2026-12-04-wilson-temporal-quartic-rank-free-thermal-bound.md) independently derived the same radial ODE identity and controlled the balanced thermal mass and selected resolved soft bins. The present supplement uses a two-sided operator form comparison and Schatten Hölder to pay the **unbalanced all-positive-frequency** error on the original compatible periods. It also sharpens the relative multiplier at low electric cost. Do not count the overlapping ODE or the balanced rank-free conclusion twice.

## 1. Relative multiplier

Keep the [exact temporal regression](2026-12-04-wilson-quartic-exact-temporal-regression.md): normalized SU(2) Wilson central law at beta>=1, x=Re U, f=(1-x^2)^2, J=j(j+2), g_j=chi_j/(j+1), r_j=E_beta g_j>0, q_j=E_beta(f g_j), gamma=Cov_beta(f,x)/Var_beta(x), R_j=q_j-q_0 r_j-gamma partial_beta r_j. Earlier estimates give |gamma|<=C/beta, q_0<=C/beta^2, exact R_0=R_1=0, and |R_j|<=C beta^-2(1-r_j)^2.

A_j=2 I_(j+1)(beta)/beta satisfies A_j''+(3/beta)A_j'-(1+J/beta^2)A_j=0. Put s_j=A_j'/A_j=j/beta+I_(j+2)/I_(j+1). By the Bessel ratio integral, 0<=s_j<=1+j/beta. Differentiating the original unnormalized coefficient four times, rather than a truncated asymptotic series, gives

    q_j/r_j = 15/beta^2 + J(J+27)/beta^4 -10(J+6)s_j/beta^3.

Classical inputs: [modified Bessel equation](https://dlmf.nist.gov/10.25) and [recurrences](https://dlmf.nist.gov/10.29). For u=s_j-s_0=partial_beta log r_j the difference of log-derivative equations is

    u'=J/beta^2-(s_j+s_0+3/beta)u.

For beta>=2 integrate from beta/2 to beta; s_0>=s_0(1)>0 on that interval, s_j>=0, initial magnitude <=2+2j/beta, forcing <=4J/beta^2. Exponential damping of the initial value and integration of the forcing give |u|<=C J/beta^2 for j>=1. For 1<=beta<=2 the slope bound directly pays this inequality. The j=0 case is exact. Thus

    R_j/r_j = J(J+27)/beta^4 -10J s_j/beta^3 -(60/beta^3+gamma)u.

For J>=epsilon beta with fixed epsilon>0 the terms are bounded by C_epsilon J^2/beta^4 using J j<=J^2. For small J/beta, the prior character cosine estimate yields 1-r_j<=C J/beta; choose epsilon small enough that r_j>=1/2. The previous absolute double defect then gives the same relative estimate, without an O(J/beta^3) remainder:

    |R_j/r_j| <= C J^2/beta^4       (all j>=0, beta>=1).

For d_j=J/(beta+j+1), the split j+1<=2 beta versus j+1>2 beta (where d_j>=c(j+1)) gives J/beta<=C d_j(1+d_j/beta). In particular |R_j/r_j|<=C beta^-2 d_j^2(1+d_j/beta)^2<=C beta^-2(1+d_j)^4. The relative multiplier itself is not bounded as j tends to infinity.

## 2. Pay the magnetic sandwich by two-sided operator form, not magnetic leakage

Fix delta=1/4 and beta_+=(1+delta)beta. For c_j(beta)=2 exp(-beta) I_(j+1)(beta)/beta, the [proved unnormalized strengthened-action comparison](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md#an-operator-priced-selected-electric-tail) gives c_j(beta)/c_j(beta_+)<=exp(C delta-c delta d_j). Since r_j=c_j(beta)/c_0(beta), polynomial times exponential is bounded:

    |R_j| <= C_delta beta^-2 c_j(beta_+)/c_0(beta).

Restricting the error to d_j>B gains exp(-c_delta B) with a possibly reduced positive c_delta. The part d_j<=B has the direct relative bound C beta^-2 B^2(1+B/beta)^2 against r_j. These are electric cost restrictions, not physical energy cutoffs.

On any actual finite spatial slice use probability Haar, gauge restriction, the normalized original tensor convolution K, actual spatial Wilson half-factor M, T=M K M, Lambda=||T||, A=T/Lambda. For deterministic real temporal edge weights w_e let W=sum |w_e| and let R_w be the diagonal multiplier sum_e w_e R_(j_e) prod_(l!=e) r_(j_l). Let E=M R_w M/Lambda. For each e, T_(+,e) strengthens only that genuine temporal price coefficient and retains the original scalar normalization c_0(beta) on that edge. It is positive semidefinite with nonnegative gauge-averaged position kernel pointwise <=T, not necessarily <=T in operator order. This follows before gauge averaging from the original nonnegative price 1-x and from the positivity of the strengthened Fourier coefficients. Define Q=sum |w_e| T_(+,e)/Lambda. Q is positive semidefinite with nonnegative kernel pointwise <=W A. The relative multiplier estimate, product factors, gauge restriction and magnetic congruence give

    -C beta^-2 Q <= E <= C beta^-2 Q.

The absolute-value quadratic form argument with positive kernels gives ||Q||<=W; hence ||E||<=C beta^-2 W on the whole physical Hilbert space. No small ||M||, inverse of K, physical-band rank or unpriced magnetic leakage norm is needed. For the high-cost portion the same estimate gains the exponential factor above. Constants are volume-uniform apart from the explicit l^1 weight budget W, which is extensive for the full unweighted slice.

## 3. Unbalanced all-energy comparison at the actual original period

The two-sided form factorizes E=C beta^-2 Q^(1/2) B Q^(1/2) with self-adjoint contraction B: the bounded form on ran Q^(1/2) extends to its closure and by zero on the complement. At integer original period N>=2 put Z_N=Tr(A^N). Schatten Holder and positive cyclic kernel domination give

    ||E||_(S_N) <= C beta^-2 ||Q||_(S_N)
                <= C beta^-2 W Z_N^(1/N).

Indeed Tr(Q^N)<=W^N Tr(A^N), with the original period and original normalization; kernels are smooth at a fixed finite regulator. This does not change the thermal state to a strengthened-action Gibbs state.

In the whole symmetric quartic packet keep the actual spatial term; replace each temporal insertion only by its scalar and exact temporal derivative as previously defined. For identical weights on the two intervals the two-step error is Delta=2(E A+A E). With equal genuine blank pads g>=1, let h=2+2g and P_err=A^g Delta A^g. Take compatible N=M_period h, M_period>=9. Assign every one-step factor Schatten exponent N:

    ||P_err||_(S_(N/h)) <= 4 C beta^-2 W Z_N^(h/N).

For the [original-period four-frequency measure](2026-12-04-native-four-frequency-inverse-seven-certificate.md#2-exact-positive-four-frequency-filter), the weight for a positive-frequency pair includes the lower-endpoint factor lambda_j^(N-2h) multiplying the two orientation squares, divided by Z_N. Its total positive-frequency mass is bounded by

    [Tr(A^(N-2h) P_err^* P_err)+Tr(A^(N-2h) P_err P_err^*)]/Z_N
      <= 2 ||A||_(S_N)^(N-2h) ||P_err||_(S_(N/h))^2/Z_N
      <= C beta^-4 W^2.

This avoids a conversion from balanced to unbalanced weights and its exponential frequency cost. It includes **all** genuine common energies and positive Bohr frequencies, not only the resolved near-zero bin paid by the concurrent balanced estimate.

The exact four-lowest-node nonnegative scalar kernel has global upper bound C L^7, L=Na, b=ah. For x=b omega<=1, r=exp(-x), q_l>=c/M_period^2, each denominator (1-r)^2+r q_l>=c(x^2+M_period^-2), while the numerator without b^7 is <=2x. Hence b^7 x/(x^2+M_period^-2)^4<=C b^7 M_period^7=C L^7. For x>=1 the denominator is uniformly bounded below and numerator bounded above. Consequently

    I(P_err) <= C L^7 beta^-4 W^2,
    |sqrt(I(P_full))-sqrt(I(P_replaced))| <= C L^(7/2) beta^-2 W.

The latter is the reverse triangle in the actual frequency seminorm. Applying the same form and Schatten comparison to the high-cost error gives extra exponential suppression in B. No cancellation between the retained derivative and spatial term is claimed.

## 4. Evidence and decision

The [fixture](verify-wilson-quartic-magnetic-dressed-remainder.py) was executed locally, with Git blob `2addf9890ac6226814a1079cca7fb243ab6caa85`: 3,096 exact rational Leibniz-rule ODE identities, and 170 60-digit cases using independent SU(2) character fusion to check the radial expression, with ten beta values (1 through 1000) and 17 labels (0 through 987). The largest sampled beta^4|R_j/r_j|/J^2 for j>=2 was 0.994114348156932; the sampled strengthened form ratio beta^2|R_j/r_j| c_j(beta)/c_j(beta_+) reached 1689.76629580655 at beta=1,j=21. These are not certified uniform constants or Wilson ensemble samples. The scalar checks do not verify the full operator argument; that is an analytic candidate awaiting independent review.

The new substantive difference from the concurrent result is the unbalanced all-energy estimate via two-sided form order and Schatten, not an extra independent discovery of the ODE. The l^1 spatial budget, period power, running native normalization, spatial angular residue, temporal derivative and full signed interacting covariance remain unpaid. No additional low-frequency vanishing power is obtained. In particular inverse-log beta suppression cannot alone pay a negative mesh power. Do not promote this to an inverse moment, continuum limit, physical gap or novelty claim. Preserve the current concurrent receipt and frozen manuscript; research branch only. Next investigate the surviving spatial/temporal response with the actual source normalization, rather than repeat this now-controlled temporal multiplier calculation.
