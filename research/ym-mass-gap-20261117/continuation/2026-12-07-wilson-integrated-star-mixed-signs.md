# Exact mixed-sign response of the Wilson exterior after eliminating a link

December 7 UTC · Track A C/D1 · original periodic isotropic four-dimensional compact SU(2) Wilson law, one local retained block. This tests whether the ordinary exterior density admits a uniform attractive order on pair amplitudes. Unlike the earlier [replica-swap sign triangle](2026-12-04-wilson-replica-thermal-frustrated-triangle.md), there are no replicas, swaps or auxiliary couplings. This is a pointwise conditional-density statement, not an ambient probability lower bound.

## Exact decimation and true independent slots

On a periodic nonaliasing torus with transverse sides at least five, erase a fine link X and retain its six parallel opposite links Y_i, as in the recent six-link reconditioning. Pair them by transverse axis. The six Y_i have origins shifted from X by signed unit steps in the transverse directions, so no plaquette contains two of them. Fix all other links. In the oriented quaternion staple charts the six targets B_i range freely on the unit 3-sphere; chart transformations are Haar isometries. The original plaquettes not incident on X contribute a sum of terms, each depending on at most one B_i. Integration over X gives the exact retained density

    const × exp[∑_i R_i(B_i)] Z(β |∑_i B_i|),
    Z(z)=∫ exp(z X_0) dHaar(X)=2 I_1(z)/z.

Group the six B_i in three pairs, and between two prescribed tuples for each pair use the four-corner log-density difference Δ_iΔ_j. It cancels every original term R_i, regardless of the fixed exterior. This is an identity about the continuous positive density. Its strict signs also persist for cross ratios of conditional probabilities of sufficiently small product neighborhoods of those tuples; normalize the conditional density once and let the neighborhoods shrink. No conditioning on a thermal point of positive mass is needed.

## Exact repulsion and alignment at the thermal scale

Write f(A)=log Z(β√A), A=|∑ B_i|². The [positive Bessel series](https://dlmf.nist.gov/10.25.E2) writes Z as ∑_k u^k/[k!(k+1)!], u=β² A/4. The logarithmic derivative in u is E_u[(k+2)^−1]. Its derivative for u>0 is u^−1 Cov_u(k,(k+2)^−1)<0: two independent draws show strict negativity. The continuous limit at u=0 is also strictly negative by the first coefficients. Thus f is strictly concave for every β>0, while strictly increasing.

Choose real component c∈(0,1) and R=√(1−c²). For axis i choose unit imaginary directions e_i,v_i with e_i⊥v_i and set its two staples to
    c·1 + t_i e_i ± √(R²−t_i²) v_i .
Use the states t_i=0 and t_i=t_i^*>0 with t_i^*≤R. If the three e_i are orthonormal then A=36c²+4∑t_i². With the third bit fixed, each four-corner log odds is exactly
    ∫_0^{4(t_i^*)²} ∫_0^{4(t_j^*)²} f''(A_base+x+y) dy dx < 0.
Reversing one binary order switches the two incident signs but preserves the product of the three signs, which is negative. Hence no independent relabeling of these three natural pair-amplitude variables makes the complete restricted density log-supermodular. This only rules out that class of order comparisons, not arbitrary nonlocal coordinates.

For any fixed A_i>0 choose c=1−C/β, t_i^*=A_i/√β with fixed C sufficiently large. The original incident plaquette defects at X=1 are exactly 1−c for all six choices, not just the same order. The configurations can all be realized with every other link identity apart from the changed parallel edges, giving O(β^−1) defects also on their exterior plaquettes. The old action on the complement need not agree, and cancels algebraically in the odds rather than by assumption. For h=√A near six the [large-argument expansion](https://dlmf.nist.gov/10.40.E1) gives f''(A)=−β/(4h³)+O(1), uniformly there; differentiation follows by the same sectorial expansion on a complex neighborhood of A=36 and Cauchy estimates. Consequently the orthogonal-pair log odds equal −A_i² A_j²/(54β)+O(β^−2). Use the same geometry but take e_i=e_j for two pairs and keep the third orthogonal (the compensating v_i can still be chosen perpendicular). The change in A across their rectangle is now 8t_i^*t_j^*. Since f'(A)=β/(2h)+O(1), their log odds are +(2/3)A_i A_j+O(β^−1). The signs and distinct orders are found in the literal original conditional law at the same regulating coupling. The aligned positive control also rules out uniform repulsion.

## What the exact signed thermal measurement sees

At a fixed exterior geometry let C=E[β∑_p(1−W_p)|exterior], summing all six plaquettes incident on the eliminated X without dropping any of them. Exactly C=6β−β∂_β f(A), where the derivative holds the four chosen geometries fixed before any β-dependent specialization. Thus Δ_iΔ_j C is minus the mixed rectangle of β∂_β f. The expansion β∂_β f=βh−3/2+O(β^−1), uniform with two A derivatives of the remainder, proves that the score odds counterpart has the opposite of each leading sign and the same leading magnitudes above. In particular the complete local star thermal score responds to coherent alignments at order one even when all six original action prices at X=1 agree exactly. This is the isotropic star score, not a reconstruction of the full signed physically normalized stress-trace mark. It tests whether a uniform coordinatewise comparison could control the retained means before that step.

## Decision and independent cross-check

The actual integrated exterior has both attractive and frustrated neutral couplings at thermal-sized near-flat configurations; no uniform signed binary-order shortcut is available in this chart. Negative odds are not an upper bound on the correlated exterior contribution. Nothing establishes whether this arrangement is typical, whether weight survives at fixed physical separation, or whether the full normalized stress-trace source keeps or cancels it. The Maxwell, hidden-state, logarithmically gapless and physical-normalization diagnostics therefore remain open. Next use the positive conditional density without an association assumption, bounding the signed mixed response weighted by its actual exterior law rather than optimizing these local odds. No missing moment or mass gap is established.

[Exact fixture](verify-wilson-integrated-star-mixed-signs.mjs) verifies 43,005 rational unit-staple, squared-length rectangle and strict series-ordering identities. Independent algebraic cross-check: the coefficient of the cross term in √A under the orthogonal construction is −(4t_i²)(4t_j²)/(4h³); for aligned pairs the additional linear contribution is 8t_i t_j/(2h). These coincide with the derivative argument. The fixture is not a sampling result, a four-dimensional decay test or external review.
