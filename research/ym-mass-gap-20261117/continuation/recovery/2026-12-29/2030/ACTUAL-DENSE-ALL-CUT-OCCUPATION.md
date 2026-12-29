# Actual all-proper-cut empirical occupation suppression on complete physical low band

20:30 UTC cycle, base 94ee15e562b54fbceb3b8f3f770ed286cfa2b42b. Original compact periodic SU(2) continuous-native-time Wilson Hκ, true vacuum D=Hκ−E0, P_b=1_[0,b](D). Cut projections from actual site partial-color actions; earlier private-face estimate from 20:15. All local cuts included, no joint measurement of noncommuting operators within one site.

At site x let C_x be all 62 nonempty proper subsets of its six incident half-links. For cutoff n≤K let Π_{x,c} be corresponding central low-color projection. Define positive normalized site penalty B_x=62^-1 Σ_{c∈C_x} Π_{x,c}, 0≤B_x≤I; all B_x commute ACROSS distinct sites (opposite endpoint left/right group actions commute), each commutes with full Gauss projection and original kinetic T (bi-invariant Casimirs). No assumed commutation among cuts at the same site. Sum B=Σ_x B_x is translation/cubic invariant, complement duplication harmless.

Any nonempty proper cut crosses a perpendicular pair of half-links because the six-direction perpendicular graph is connected K_{2,2,2}. Choose elementary marked plaquette through that pair. If anchor sites pairwise graph-distance≥3, no other chosen action touches a vertex of each selected face. Greedy color distance-2 graph using Ccol≤25 (6 distance-one+18 distance-two neighbors; periodic smaller volumes cannot increase), then each color class has private-face geometry for arbitrary chosen cuts.

For K≤κ^(1/2−α) (fixed 0<α≤1/2), 20:15 choose threshold proportional to logκ to give simultaneous private cap estimate
 ||∏_{x∈S} Π_{x,c_x} P_b||² ≤4e^(2b) pκ^|S|, pκ=κ^-γ for fixed γ>0 and sufficiently large κ,
S within one color, any choice c_x. The empty set also obeys bound. Because projections commute across sites, expectation of ∏B_x in any unit ψ∈P_b equals average over products of projections; all terms bounded by same result, no factor 62^m. Use scalar chord e^(tB_x)≤I+(e^t−1)B_x, product across commuting x, expand:
 <ψ,e^(t Σ_color B_x)ψ> ≤4e^(2b)(1+pκ(e^t−1))^|color|.
All color sums commute; apply generalized Hölder to their true joint spectral law in ψ, exponent Ccol. Thus
 ||e^(t B/2)P_b||² ≤4e^(2b)(1+pκ(e^(Ccol t)−1))^(N/Ccol).
Chernoff optimization at t=Ccol^-1 log[ρ(1−pκ)/(pκ(1−ρ))], pκ<ρ<1, gives
 ||1_[ρN,∞)(B) P_b||² ≤4e^(2b) exp[−(N/Ccol) KL(Bern(ρ)||Bern(pκ))].
For ρ=sqrt(pκ), KL≥ρ(0.5 log(1/pκ)−1). At fixed physical side N=L³~a^-3, κ~log(1/a), fixed b>0, error superpolynomial in a despite ρ→0. This is actual coherent entire band suppression of extensive low-color PENALTY, including noncommuting cuts via their positive local sum. It does not make all local outcomes jointly measurable or remove every small-color component. Unlike prior private marked sets, reduced target has all local cuts and retains dense broad high-color states. Actual spectral weight inside dense sector still unpaid. No gap or originality assertion.
