# Exact all-grade last-jet closure for a single Plücker exchange

December 7, 2026 UTC · Track B · additive computer-assisted certificate. This closes the specific last-jet problem left by [the certified-pure reduction](PURE-CERTIFIED-LAST-JET-REDUCTION-2026-12-07.md). It is not a new physical estimate, a full mixed-rank theorem, or a scientific-priority determination.

## Statement and scope

Retain the notation and hypotheses of the preceding reduction: six equal labels n≥4, quarter cutoff K=floor(n/4), k=floor(n/8), T=n−k, quartet a<b<c<d, residual edge multiplicities g_ij≥0 with degree δ=n−m on the quartet and n on its two outsiders, m≥1. Set A=[ac][bd], B=[ad][bc], C=[ab][cd]. In the opposing-tail, already-certified-pure case, choose a maximizing A-pair and a maximizing B-pair with multiplicities p and q, and a C-pair of multiplicity w. Then p,q,w≥δ−k and the last jet has r=p+q−2(δ−k)+1, with 0≤r≤m. Under these hypotheses the opening vector of QC^r B^(m−r) always admits a forward reservation of T edges between some pair of vertices.

The proof does not put an upper bound on n. It proves that the system expressing failure of every one of the fifteen pair reservations is infeasible for every permitted integer n. By the preceding monotonicity lemma, the same pair certifies the earlier jets. Together with the already established neutral-cut, single-tail and uncertified-pure cases, this closes the single fixed-residual-family leading-opening search within the specified quarter-cutoff setting. Combining different residual families remains a different problem.

## Exact certificate construction

There are 18 integer unknowns: the fifteen residual edge multiplicities, n, k and δ. All restrictions are affine inequalities with integer coefficients, including 8k≤n≤8k+7, n≥4, n−δ≥1, the residual degree equalities (each imposed in both directions), p,q,w≥δ−k, maximality of p and q, and 0≤r≤m. The root cases comprise all fifteen quartets and all eight choices of A, B and C pair witnesses.

For each root construct the opening o_i of the forward graph QC^r B^(m−r). Put d_i=n−o_i and M_v=sum_(i<v)(2o_i−n)−d_v. A pair i<j is feasible precisely if o_i≥T, d_j≥T and all M_v≥T for i<v<j. The graph has nonnegative multiplicities and the prescribed degrees. To reserve T edges, subtract the reserved edges from its opening and demand lists, then match available openings to each successive demand. The stated inequalities are exactly the additional feasibility conditions at the affected endpoints and between them; they preserve the total counts. Since every quantity is integral, failure of any condition x≥T implies T−1−x≥0.

An internal proof-tree node chooses one pair and branches on **every** way it can fail, appending one of these affine inequalities. At a leaf, nonnegative integer multipliers combine the root and branch inequalities into a negative constant with all 18 variable coefficients exactly zero. This is an explicit contradiction to simultaneous nonnegativity. Thus neither a floating-point infeasibility result nor a finite-size search is used as proof. Linear optimization was used only to propose contradiction witnesses and search-tree branches; the accepted certificates are integer identities.

## Reproduction and verification

Save [certificates.b64](certificates.b64) and [verify_last_jet.py](verify_last_jet.py) together and execute `python verify_last_jet.py` (not with optimization flags disabling assertions). The data are zlib-compressed JSON, base64 encoded. The separate checker reconstructs the affine conditions, validates root coverage and each branch's completeness, and validates every contradiction by exact Python integer arithmetic; it has no optimization-library dependency.

Executed result:

    PASS: 120 exhaustive root cases, 917 exact integer contradiction leaves

The checker also rejected a deliberately altered leaf multiplier and an omitted root. Git blob identities were compared after upload:
- certificate data: 5b5d6bed8fd90a18603996f681e7764ad7073fca
- verifier: 6f99d4a0fa23f48deda800664c67e8abb145fc68

This is a reproducible exact computer-assisted proof of the stated affine-infeasibility lemma, relying on the previous algebraic reduction for its mathematical application. The separate verifier is an implementation cross-check, not an external mathematical referee. No new full survivor interval, originality certification, mass-gap statement, or change to the frozen manuscript follows. Next prioritize genuinely coupled exchanges across residual families or structural invariant-sector rank relations, rather than further finite-grade last-jet tests.
