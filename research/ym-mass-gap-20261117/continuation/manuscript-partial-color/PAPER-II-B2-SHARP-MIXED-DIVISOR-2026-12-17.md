# Paper II B.2: sharp shifted-divisor obstruction for the actual four powered spokes

Internal Track B extension, December 17 UTC. Base `38e44cc82fa20735f649ee58b6fb440360919d75`. The [prior degree-specific cancellation](PAPER-II-MIXED-DIVISOR-CANCELLATION-REFEREE-2026-12-15.md) sufficed in the manuscript grade but required both merged-leaf bounds. This note removes the second bound up to a sharp threshold and computes the whole obstruction outside it, under the first bound. It does not change the frozen manuscript, the eleven-cut theorem's global admissible range, or any physical-energy statement.

## 1. Exact obstruction

In characteristic zero use independent binary slots X,Y,b,c,d with any separately graded spectator polynomial space T. Put J=([Xc]^m,[Yc]^m,[Xd]^p,[Yd]^p) and Δ=[bd]. Use center degrees (n,n); assume 1≤m,p≤n and introduce s=n−m+1, B=n−p+1 with s+B≤n+1. Fix top degrees (u,h,v) in (b,c,d), u,v≥1, and h<2m−B. Write L=(n,n,u−1,h,v−1) for the lower degree (with the same spectators). The kernel of multiplication by Δ on (R/J)_L is zero unless

    p≤v<2p and u+v≥2p.

If these inequalities hold, it identifies with the entire polynomial space in X,Y,c,d of degrees (n−p,n−p,h,u+v−2p), tensored with T, after merging b into d. In particular its dimension is

    (n−p+1)^2 (h+1) (u+v−2p+1) dim T.

This is an ambient polynomial statement before taking gauge invariants. All maps are equivariant for the diagonal SL₂ action. Over C, passing to invariants is exact by compact averaging, so one may take the invariant part of the displayed *space*, not assume that the displayed ambient dimension itself is the invariant dimension. In particular at n=p, h=0, u+v=2p in the nonzero strip and with trivial spectators the obstruction is one-dimensional and invariant.

## 2. Why there is only one residual cell

Let ΔH have a literal polynomial decomposition into four terms R_c+R_d+C_c+C_d, where rows have their indicated X-brackets and columns their indicated Y-brackets. Specialize b=d, with identity F↦F*. The four terms sum to zero in the merged ring. The following relation analysis also applies in the original ring to a genuine zero sum with b untouched as a spectator.

Over the leaf fraction field, each center has disjoint c- and d-jets of lengths s,B because s+B≤n+1. A row therefore belongs to their sum in the other center; so does a column with centers swapped. In the c-row divide off [Xc]^m, then apply E_{d,Y}^B. This kills the Yd jet. The surviving derivative satisfies the c-direction kernel in degree n−B, hence is divisible by [Yc]^{m−B}. The c-degree of the differentiated quotient is h−m<m−B. Primitivity puts the literal factor into the polynomial ring, forcing the derivative to vanish. Thus R_c* lies in the actual opposite product [Xc]^m[Yd]^p. The center-exchanged proof places C_c* in [Xd]^p[Yc]^m. No assumption on the d-degree or maintenance of a split projector at the collision is used.

Remove the two opposite identities by moving R_c* into C_d* and C_c* into R_d*. The remaining opposed terms are

    Q*= R_d* + C_c* = −(C_d* + R_c*).

Both d-brackets divide Q*. Being distinct irreducibles, their product divides it. This step does **not** infer polynomiality of an arbitrary rational d-d cell: Q* is literally the sum of two polynomial terms. If u+v<2p then Q*=0 by its merged degree. If v<p there were no originating d terms in the unmerged decomposition; the two opposite terms and Q* are then zero.

## 3. Exact descent and independence of representatives

The opposite identities always lift: the coefficients of their literal products in the merged ring have d-degree u+v−p; the multiplication map from separate degrees (u,v−p) is onto when a d summand exists. This follows by splitting the first-coordinate exponent of each binary monomial between the two slots. If v≥2p the residual opposed pair also lifts, using degrees (u,v−2p) after dividing its product [Xd]^p[Yd]^p. Once these identities are subtracted, the remaining four terms separately vanish under b=d. On a fixed bidegree the kernel of this specialization is precisely the multiples of Δ: surjectivity by the same monomial split gives dimension uv after subtraction, equal to the dimension of the injective product by Δ from (u−1,v−1). The factor Δ is coprime to every spoke. Thus dividing the remaining terms by Δ retains their literal powers and puts H in J. This also proves descent when Q*=0 without the second lifted identity.

In the strip v<2p, changing the four-term decomposition of the same ΔH changes it by a genuine zero sum in the unmerged ring. Apply the same c-row and c-column argument there. The analogous Q lies in the literal d product and has d-degree v<2p, hence is exactly zero before specialization. Therefore Q* depends only on H, not the representation. If H is changed by a lower-degree element of J, the four extra terms can be taken individually divisible by Δ, and Q* remains unchanged. Its kernel on the multiplication kernel is zero by the preceding descent.

Conversely if p≤v<2p, u+v≥2p, take any merged Q* in the specified d product. Regard it once as an Xd term and separately as a Yd term. Each of the two coefficients lifts at degrees (u,v−p), since only its own d factor is removed. Use the opposite sign for the Yd lift. Their sum vanishes under b=d, so it is ΔH with literal membership in J, and its residual is precisely Q*. This is surjectivity. Divide out the product to obtain the stated vector-space identification, with no need to choose equivariant lifts: the map itself is unique and equivariant.

## 4. Consequences and controls

For the literal quarter application v=n+2ε+j may be below 2p, but the original top merged degree h_d=u+v is strictly below 2p−s and therefore below 2p. Only h_c<2m−B and the weaker h_d<2p are needed for disappearance. The A.2 shifted reassignment that supplies the genuine four-spoke representation is still necessary. This result is not a global saturation theorem and cannot replace that reassignment or the powered central detection. It predicts an exact nonzero invariant obstruction at the threshold in the control n=p,h=0,u=v=p, consistent with the prior explicit Plücker obstruction; it is not an adverse vector within the actual admitted B.2 grade.

[Herzog–Hibi–Hreinsdóttir–Kahle–Rauh, Theorem 3.2](https://arxiv.org/pdf/0909.4717#page=9) gives the reduced prime geometry of unpowered edge ideals, not this graded multiplication kernel for four powers. We have not completed a priority audit for this extension. No promotion above readiness B.

The [direct matrix fixture](verify-paper-ii-sharp-mixed-divisor-2026-12-17.mjs) uses the original binary brackets, generates all polynomial multiples at both grades, and computes the multiplication kernel by equality of ranks, with no same-cell elimination in its implementation. It checked 228 small grades modulo 1009, including 83 nonzero obstructions. The proof, not modular transfer, establishes the result over characteristic zero. Exact rank comparison covers the positive strip and its disappearance at v≥2p.
