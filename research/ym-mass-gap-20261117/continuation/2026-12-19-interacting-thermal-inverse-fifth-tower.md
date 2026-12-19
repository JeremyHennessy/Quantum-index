# Static mixing and a vacuum gap do not pay the thermal inverse fifth

December 19 UTC · Track A, C/D1 · exact non-Wilson negative control. The [local gapped control](2026-12-12-local-gapped-vacuum-neutral-control.md) used coexistence for its surviving spatial contribution and finite local dimension. The [gapped fermionic control](2026-12-18-gapped-rest-forward-commutator-threshold.md) passed the commutator inverse fifth. The following fixed interacting family removes both loopholes: there is spatial Gibbs mixing, analytic pressure, a bounded *signed positive-split* source, and a finite commutator inverse fourth, but the commutator inverse fifth is infinite at **every** fixed positive period. The source has no soft vacuum line. This specifically tests replacing the unpaid original-period, low-difference weight by source localization, Euclidean clustering, or a gapped vacuum with cooling done after the weighted infrared sum.

## Fixed Hamiltonian and source

Take a periodic chain of N≥3 sites, with onsite basis |0⟩ and |j,−⟩, |j,+⟩ for every integer j≥1. Use onsite h with energies 0, j, j+δ_j, where δ_j=2^(−j²), and n=1−|0⟩⟨0|. Fix J>0 and put H=Σ_i h_i+JΣ_i n_i n_(i+1). All parameters and the local Hilbert space are fixed independently of N and B. This is a genuine interaction of the occupation variables, though it does not couple the two flavors within a fixed occupation. H has compact thermal trace for every B>0 in finite volume, unique product vacuum and exact gap 1. All states are neutral under a trivial group action; this is not the compact Wilson dynamics.

The onsite source X has only the flavor flip with amplitude δ_j^(3/2) in block j. It is bounded and annihilates the vacuum. The mark S=N^(−1/2)Σ_i X_i is the literal normalized derivative of a positive split: D=(H+Σ_i X_i)/2 and M=(H−Σ_i X_i)/2 are positive on the common domain because each h_i±X_i is positive blockwise and the interaction is positive. Thus S is the derivative of (e^u D+e^(−u) M)/√N at u=0. The split parts need not commute. One can add a genuine hard vacuum line without changing the soft response: tensor an independent two-state site of gap 1 and use an onsite split (I+|1⟩⟨1|±g σ_x)/2 with 0<g<1. This adds the hard spin line and a constant energy shift only.

## Exact complete Gibbs weights and short spatial correlations

For x=e^(−B), the single occupied-site trace is W_B=Σ_(j≥1)x^j(1+e^(−B δ_j))<∞. Sum over the signs and labels to get the actual occupation weight W_B^(Σ n_i) exp(−BJΣ n_i n_(i+1)). Its two-state transfer matrix has entries T_(a,b)=W_B^b exp(−BJab) for a,b∈{0,1}. All entries are positive, so the modulus ratio of the other eigenvalue to the leading eigenvalue is <1; this gives exponential clustering for the occupation variables at fixed B and analytic thermodynamic pressure log λ_max for B>0. The entries extend analytically near each real positive B by locally uniform convergence. For the source itself, cross-site two-point functions at all real or Euclidean times vanish: two flips in distinct sites cannot return a basis state to itself. There is no separation-volume cost or static plateau to blame.

Condition on the neighboring occupation, which adds an energy E∈{0,J,2J} to any occupied state. In the *original* Gibbs law,

    P_B(j,− | neighbors) = e^(−B(j+E))/(1+W_B e^(−BE)).

Consequently e^(−2BJ)e^(−Bj)/(1+W_B) ≤ π_(j,N) ≤ e^(−Bj) where π_(j,N) is the actual marginal. Both bounds are independent of N. With the normalized homogeneous source, each flipped final configuration differs at exactly one site, so no cross term occurs even in degenerate energy blocks. Trace over every spectator state. At positive frequency δ_j the exact forward mass is π_(j,N) δ_j³; the exact positive commutator mass is π_(j,N) δ_j³(1−e^(−Bδ_j)), with the standard [thermal detailed-balance convention](https://www.jstage.jst.go.jp/article/jpsj1946/12/6/12_6_570/_article/-char/en). Each label has an exact zero-momentum source sum; there is no zero-frequency atom of this mark. The distinction is between the spatially integrated, per-volume-normalized susceptibility and any one eigenvector.

## A uniform Ward-size bound and a divergent missing moment

For the commutator, the inverse fourth is bounded uniformly in N by B Σ_(j≥1)e^(−Bj), since 1−e^(−Bδ_j)≤Bδ_j. For large j with Bδ_j≤1 the inverse fifth summand is at least

    [B e^(−2BJ)/(2(1+W_B))] exp(j² log 2−Bj).

It does not even tend to zero for any finite B. This is an infinite tower in a *single* fixed Hamiltonian, not a coupling tuned with volume. The result holds already at every finite spatial N and survives volume limits (per-line two-state trace converges; the uniform positive lower bound and monotone summation suffice). A finite cutoff j≤m has the same gap, strictly positive transfer and uniform inverse-fourth bound, while inverse fifth grows without bound as m→∞. The forward inverse fifth is also divergent; no inference that forward inverse fourth is finite is made. At zero temperature the whole soft sector vanishes, and the optional spin gives a real hard vacuum line.

There is also a sharp leading-order cooling obstruction in this comparator. On the j-th line choose B_j=cj with c>0. Since B_jδ_j→0, the commutator inverse-fifth term is between constants times B_j exp(j² log 2−B_j j−2B_jJ)/(1+W_(B_j)) and B_j exp(j² log 2−B_j j). Thus it grows for c<log 2 and is summable for c>log 2. The strict leading-order statements require no outcome at equality. Cooling a fixed shell and then summing cannot be interchanged merely by knowing the vacuum gap; the necessary quantitative debit depends on the joint absolute-energy/difference distribution. This line-index example is not a claimed cooling rate for Wilson.

## Decision and verification

The plausible inference from analytic static pressure + exponential spatial mixing + an exact signed local mark + a gapped vacuum + a uniform inverse-fourth budget to a paid finite-period inverse fifth is false, even with additive finite-range occupation interactions and complete normalized source. This is stronger on that inference than the preceding product Schur remainder fixture and does not claim a Wilson counterexample. It does not pay the actual retained D1 response or advance D2. The useful next test is an actual Wilson **joint** common-energy and transition-difference estimate for the retained mark (or a justified physical-limit cooling comparison with a summable uniform tail). Do not treat another static localization, clustering, or pressure estimate alone as paying that debt.

[Exact replay](verify-interacting-thermal-tower-2026-12-19.mjs): 49,784 checks. The replay computes finite-volume trace weights by direct configuration enumeration and independent two-state transfer multiplication, and checks rational shell and detailed-balance controls. It is not a Wilson simulation or proof of the limiting lower bound; the analytic inequality above supplies that step.
