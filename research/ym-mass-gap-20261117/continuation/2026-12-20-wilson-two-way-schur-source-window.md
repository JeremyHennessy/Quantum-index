# Two-way physical source-window comparison through the actual Wilson Schur graph

Track A C/D1 · base `4b61733668ef89d500ef2f820064d8e25d8add2b` · actual compact SU(2) continuous-time ordered Hamiltonian at fixed spatial regulator. This transports the **unchanged** normalized vacuum vector between the original model and a genuine interacting reduction without assuming it is hard in the linear clock. The new ingredient is a reverse factorial estimate on the whole lifted *reduced* band. This removes one compression error, not the need for a genuinely interacting reduced source estimate.

## Exact graph and its residual

Use the notation and local patch hypotheses of [actual quadratic clock leakage](2026-12-20-wilson-factorial-quadratic-clock-leakage.md): K=H−E₀, Q=Q_n for maximum patch spin label ≥n, P=I−Q, blocks A,B,D, d=a n(n+2)−J>0, ||B||≤J, S=A−B*D⁻¹B, G=I+B*D⁻²B, M=G⁻¹ᐟ² S G⁻¹ᐟ². Let J_g=P−D⁻¹B be the graph inclusion (the second summand sits in Q), U=J_g G⁻¹ᐟ² its isometry, C=D⁻¹B G⁻¹ᐟ², and E=Q+P B*D⁻¹ as an inclusion from the discarded space. Direct block multiplication gives

    KU = P G¹ᐟ² M,  QU = −C,  KU−UM = E C M.

Here plain P in an inclusion formula denotes inclusion into the full space. The identities are on the M domain, to which closed-form definition extends the graph map. Also ||E||≤sqrt(1+(J/d)²)=c; take d≥J so c≤2. The map sends the M vacuum exactly to the physical Wilson vacuum: S restricts the K kernel via triangular decomposition with positive D. With the unique finite-volume vacuum, a physical centered w therefore has centered U*w.

## Reverse factorial control

Take X=U 1_[0,b](M) as an isometry from the indicated full reduced band, with H_M=M restricted to that band. No assumption of bounded rank or of a positive gap within the band. Set y=||Q_n X||. Then KX−XH_M=−E Q_n X H_M, a norm error ≤c b y. For each m≤n, project to Q_m, and use the same actual one-shell Wilson jump and exterior vacuum offset as the [original factorial tail](2026-12-19-wilson-factorial-local-spin-tail.md). The projected Sylvester equation has a separated left energy with gap d_m=a m(m+2)−J−b against H_M. Its right side is the one-shell coupling of norm ≤J ||Q_(m−1)X|| plus the projected residual of norm ≤c b y. Since Q_n≤Q_m, one can absorb c b y≤c b ||Q_m X|| to obtain

    ||Q_m X|| ≤ J ||Q_(m−1)X||/[a m(m+2)−J−(1+c)b].

If 0<b≤1 in the fixed energy unit and a N(N+2)≥3J+3, this ratio is at most 1/2 for all N≤m≤n, J>0. Thus y≤2^{−(n−N+1)} independently of volume and band dimension. When J=0 the exact coupling vanishes and so does y. This is not a bare electric spectral approximation: the estimate uses the magnetic one-shell structure, the vacuum-relative exterior offset and the exact graph residual.

## Two spectral inequalities for the same source

Write F_b=1_[0,b](K) and L_b=1_[0,b](M); put t=t_n(b) for the original tail and t'=2^{−(n−N+1)} for the reverse tail. Both may use the displayed geometric bound. For original band inclusion, T=P|F_b, Y=Q|F_b and H_b=K|F_b, the graph distance is at most ||Y+D⁻¹BT||=||D⁻¹YH_b||≤bt/d. The retimed overlap differs from V=G¹ᐟ²T by exactly −G⁻¹ᐟ²B*D⁻²YH_b. Applying the prior quadratic-clock separated estimate with g=2b gives ||(1−L_(2b))U*F_b||≤2Jbt/d². For the reverse, apply the separated Sylvester bound directly to (1−F_(2b)) X and the graph residual −E Q_n X H_M. The spectral separation is at least b, so ||(1−F_(2b)) U L_b||≤c t'. Decompose and take adjoints to get, for every unchanged full vector w,

    ||F_b w|| ≤ ||L_(2b) U*w|| + (bt/d+2Jbt/d²)||w||,
    ||L_b U*w|| ≤ ||F_(2b) w|| + c t' ||w||.

Endpoint conventions can keep the boundary in the larger band; no interior spacing is used. To bound a true cumulative window by a reduced one and conversely using the same cutoff, use the same displayed n on both bands and choose N for b≤1. Choosing n(b)=N+ceil(3 log₂(1/b)) yields t,t'≤b³ and summable squared error under the exact dyadic inverse-fifth weights b⁻⁵. More explicitly, enlarge the windows by factor two and use the two inequalities with cutoff n(b) at both window endpoints. The sufficient reduced certificate uses L_(2b) at n(b); the necessary reduced consequence uses L_b at n(b). This distinction avoids silently shifting between different M operators. The constants in both estimates are independent of volume for a fixed patch and regulator, with the original ||w|| left explicit. A volume-dependent rest norm or refinement still has to be paid separately. For centered w, the zero line is absent on each side. The inverse moment can be tested via dyadic cumulative windows by summing a geometric series against the positive spectral measure.

## Scope

This reduces the genuine scalar obstruction to a quantitative low-window estimate for the same centered source in the gauge-invariant **interacting** Schur graph, with an explicit cost both ways. The retained exterior and every coupling in S=A−B*D⁻¹B remain; it is not a local kernel bound or permission to use the bare S clock, omit W interactions, treat source normalization as free, or discard neutral states. A full reduced-window estimate has not been proved. Maxwell and logarithmically soft comparators are not suppressed by the transport; true soft source weight must survive in the reduced windows up to the explicit errors. The native fixed-period thermal, isotropic, continuum and dense-state gap obligations remain open.

[Exact replay](verify-wilson-two-way-schur-source-window-2026-12-20.mjs): 28,560 rational checks on 357 noncommuting finite blocks audit the graph residual, projection and forward norm identities. The reverse cutoff estimate is analytic; the fixtures are internal algebra verification, not compact Wilson simulation or an external review.
