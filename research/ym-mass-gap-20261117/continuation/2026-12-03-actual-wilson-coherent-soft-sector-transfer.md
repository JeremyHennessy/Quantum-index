# Almost-parallel coherent soft sectors have small actual Wilson transfer

December 3, 2026. The [coherent-intertwiner construction](manuscript-partial-color/MIXED-SOFT-PRINCIPAL-ANGLE-2026-12-03.md) gives near-unit ordinary overlap between a crossing pair and triple soft range, despite their zero intersection at each large fixed equal label. Passing through a genuine Wilson transfer step can give exponentially **small** overlap for the same tests. This is an interacting transfer diagnostic on a specified family, and a limitation on which neutral candidates merit a light-state interpretation.

## Actual normalized transfer between the two restrictions

Use the original isotropic periodic Wilson T=R*R, A=RR*/Λ with Λ=||T||, on the gauge-invariant midpoint. The magnetic multipliers are those of the full action. At each of m simultaneously marked well-separated stars choose a pair crossing its prescribed triple. Let P, Q be respectively the projection that every marked pair is ≤J and the projection that every marked triple is ≤J. Across different sites the tests commute; at the same site the pair and triple tests need not. Each of P,Q is separately of the [allowed soft-color form](manuscript-partial-color/MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion), with J+1≤γsqrt(β) and sufficiently small γ. For any desired fixed c>0 the theorem proof gives
```
||P A^1/2||, ||Q A^1/2|| ≤ r_m = 2 exp(−cm).
```
Indeed the good-region term costs ||P1_E|| and the bad-region term costs the square root of ||R*1_Ec R/Λ|| by polar transport; repeat independently for Q and its own good region. No joint good-region geometry, angular estimate, or measure factorization is needed. Consequently for real ℓ≥1,
```
||P A^ℓ Q|| ≤ r_m² .
```
Here the central A^(ℓ−1) is a contraction; this proof gives no extra decay with ℓ.

On the original compatible finite period use the [exact half-power Schatten estimate](manuscript-partial-color/BUFFERED-MIDPOINT-QUADRATIC-DELETION-2026-12-03.md) for both projectors separately. With h=(Tr A^N)^(1/N) it gives both normalized half-power factors cost r_m. Hölder gives for 1≤ℓ≤N/2
```
||P A^ℓ Q||_(S_(N/ℓ)) / h^ℓ ≤ r_m²
```
by spending 1/(2N) at each end and (ℓ−1)/N on the centre power, omitted at ℓ=1. In a paid trace word this estimate only applies where those endpoint projections and this full blank allocation are permitted, with complete native source windows and pads untouched. It does not authorize inserting these projectors into the native source stencil.

## Explicit nearly parallel witness is filtered out

For the very same P,Q choose uniform link highest weight n≈γsqrt(β) with J=floor(n/4) admissible. The Peter–Weyl sector at fixed link labels is a tensor product of invariant vertex carrier spaces: each oriented edge factors into its two endpoint representation indices, and normalized matrix coefficients supply the isometry. Choose the normalized coherent singlet of the previous construction independently at each marked star, rotated/relabelled for its crossing pair and triple, and choose arbitrary unit invariants at other vertices. This gives a genuine unit midpoint state D. For δ=C n^(3/2) exp(−c₀n), the product losses satisfy
```
||(1−P)D||² + ||(1−Q)D||² ≤ C m δ .
```
The product comes from the vertex tensor factorization at fixed labels, not stochastic independence in the Wilson Gibbs measure. Thus ||PQ||≥1−C mδ when mδ is small, by comparing the normalized P- and Q-projections of D. The same actual transfer meanwhile gives
```
<D,A D> ≤ (r_m+sqrt(Cmδ))²,
||Π_u D||² ≤ e^u (r_m+sqrt(Cmδ))²,
Π_u=1_[e^(−u),1](A).
```
The second estimate uses A≥e^(−u)Π_u and applies to the real Wilson physical band u=a E_phys. For D_P=PD/||PD|| the second bound improves to e^u r_m², while ||(1−Q) D_P||²≤Cmδ. This is a genuine near-common coherent vector in ran P, not an exact common vector. On logarithmic weak-coupling sequences with m of order log(1/a) one can have mδ→0 and e^u r_m² smaller than any prescribed mesh power (choose the mark constant accordingly); the unprojected residual in the estimate is only stretched exponential in β. These statements concern this prepared state and specified subspaces, not equilibrium weights for generic neutral states.

## Interpretation

Despite the algebraic near coincidence, the true Wilson transfer strongly attenuates this particular connection between soft sectors. These coherent witnesses are not a mechanism for keeping weight in the true light band. [Lüscher's transfer construction](https://bib-pubdb1.desy.de/record/396349) is the classical framework. The calculation uses the prior native cap and signed midpoint estimates plus elementary factorization/Hölder; we are not claiming priority for those ingredients. Independent internal review checked the vertex tensor product, coherent losses, actual transfer filtering and physical-band units. The broad retained neutral sector avoids the separation tests, and no magnetic dynamics estimate on that sector or native stress-trace overlap follows. No gap or inverse-moment proof.
