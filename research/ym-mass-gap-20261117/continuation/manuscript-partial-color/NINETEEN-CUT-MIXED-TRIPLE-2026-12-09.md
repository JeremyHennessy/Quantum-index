# Two genuine mixed triples join nineteen cuts on a cubic shifted subfamily

December 9 UTC · Track B additive · characteristic zero. The [seventeen-cut theorem](SEVENTEEN-CUT-DUAL-JET-2026-12-09.md) separated the entire shifted image from thirteen pair cuts and four triple cuts. Here two **new actual mixed triples** join the *same* quotient after restricting to a fixed positive-volume window of shifts. This is not an extension for the entire original image. The reason it works is a joint nested spin constraint on both sides of a triple, followed by one extra dual line. There is a cubic rank gain when pair 12 is added after these nineteen cuts.

## 1. A shorter high band, without losing cubic dimension

Use the actual six equal highest-weight carriers and the [full graph lifts](ALL-J-LAYERS-EXACT-FULL-LIFT-2026-12-07.md), on the original progression q in positive multiples of 10. Write m=20q, h=q/10, n=32m, K=8m, p=28m, and use the partition \(I=\{0,1,4,5\}\), \(J=\{2,3\}\). Restrict the shifts from the original \([-m,m]\) to \(-m\le\delta\le-m/2\), with **all** previously allowed residual layers and vanishing-jet coefficients for those shifts. Call the resulting actual subspace \(F_-\). The common \([45]\) exponent increases to \(L_*=41m/2+q-h\), and the high \(23\)-projection need only keep \(0\le r\le R_*=m/2+q+2h\). The proof of that smaller cutoff is in section 4, rather than an assumption about the support of an arbitrary projected vector.

The [separated shift family](SHIFTED-COUPLED-FAMILY-SEPARATION-2026-12-07.md) applies to any subset of the existing shift range. Take \(\delta=-m+j(2h+1)\le-m/2\), which has \(B^-_q=\lfloor (m/2)/(2h+1)\rfloor+1\to 50\) disjoint leading-opening intervals. The earlier reviewed estimate already gives \(\dim F_-\ge B^-_q(79q^3/1000)\), with the exact triangle filtration supplying \(81q^3/1000\) per block under its stated proof scope. We use the conservative lower bound. Restricting the interval has not silently replaced the whole family by finitely many graphs of negligible limiting rank.

## 2. The actual mixed triples impose two simultaneous pair powers

Add the distinct complementary-triple cuts \(024\mid135\) and \(034\mid125\). On the first soft side, pair 04 couples with the \(n\)-carrier 2 into some label \(S\le K\). The SU(2) triangle rule implies that the actual pair label \(\ell\) lies in \([n-K,n+K]\). The bracket-power filtration gives vanishing order at least
\[
 P_*=\frac{n-K}{2}=12m
\]
on 04. On the complementary side, invariant coupling requires the *same* triple label, so pair 15 has the same upper bound and bracket power. The nested pair and triple projections commute on their respective sides, and complementary pairs act on disjoint factors. Consequently every vector in the actual soft triple range is divisible by the product \([04]^{P_*}[15]^{P_*}\), not just by either bracket separately. The same argument with 2 and 3 exchanged applies to the other triple. The two bracket polynomials are distinct primes in the spinor polynomial ring, so simultaneous divisibility implies product divisibility without any assumption about commuting crossed cut projections.

The true r-th \(23\) transvectant uses only the spinors in J and preserves this product. In the fused ternary chart \(A=t_0-t_5,\ B=t_1-t_5,\ C=t_4-t_5\), \(d=n+r\), the two projected triple ranges thus lie in the **same** enlarged space \((A-C)^{P_*}B^{P_*}S_{d-2P_*}\). No equality between that enlarged space and the actual triple images is asserted. This joint condition is substantially stronger than treating the two I spinors with a naive total-degree cap obtained by just testing a fused triple collision at infinity; that bound on degree is vacuous at this n and p.

## 3. One dual line pays both mixed triples

In the differential pairing with dual variables \((a,b,c)\), the product-power span is annihilated whenever \((\partial_a-\partial_c)^{P_*}\partial_b^{P_*}\) kills the dual polynomial. The line \(W=a+c\) is constant along **both** derivative directions and a unit at the test point \([C]=(0,0,1)\). Set \(\rho=d-p+1,\ \tau=d-2P_*+1\). Every degree-d multiple of \(W^\tau\) has a remaining factor of degree \(2P_*-1\), so the mixed derivative kills it exactly. Multiply the prior seventeen-cut annihilator by this one factor:
\[
 H_r=a^\rho c^\rho(a+b+c)^\rho (a+c)^\tau .
\]
The original factors still annihilate the six retained crossing pair ranges and the five I-pair ranges other than 45, with the same projective point incidences. Pair 23 and the original four I-triples vanish in the shorter high band, since \(n+K<2n-2R_*\). Subtract the actual 45 summand as before.

On \(C^{L_*}S_{d-L_*}\), dehomogenize at c=1 and invert \((1+a+b)^\rho(1+a)^\tau\) through order \(d-L_*-\rho\). The needed homogeneous degree margin is \(L_*\ge 2\rho+\tau\), and throughout the shortened band
\[
 L_*-(2\rho+\tau)\ge L_*-(16m+3R_*+3)=3m-2q-7h-3>0 .
\]
These tests realize every dual coefficient with A-degree at least \(\rho\), so the high parts of the subtracted image still obey \(\deg_A\le d-p\). Symmetric spinor polarization reconstructs the fat \(023\) triple factor: the degree cap gives \([0u]^{p-r}\), its polarized factors are \([02],[03]\), and the prefactor \([23]^r\) completes order p. The low complement is divisible by \([23]^{R_*+1}\). Thus the single joint argument ends in the same type of local quotient, paying both mixed triples *together*. Separately, exchanging the additional line for \(b+c\) pays the other matching \(05\mid14\) (mixed triples \(025\mid134\) and \(035\mid124\)) on the same shifted subspace, but the two proofs cannot simply be combined. This is not a twenty-one-cut certificate.

## 4. The shorter quotient still detects the restricted full lift

Use the previous independent coordinates \(z,\xi,V\) at the \(023\) collision and disjoint \(45\) diagonal. Necessary membership for a proposed sum is
\[
 F_-\in(\xi^{R_*+1},(z,\xi)^p,V^p).
\]
Strip the common \(V^{L_*}\) using the monomial colon identity and multiply by the same invertible common denominator factors as before. For each shifted term the residual V monomial now has exponent \(-m/2-\delta+t+j\), still nonnegative, and total V degree is at most \(m/2+3h<p-L_*\). The residual \(\xi\) degree is at most \(2h\).

The lower tail is unchanged and vanishes modulo the fat triple ideal because \(i+v\le q\). The upper tail has \(i\ge a_*=35m/2\) and \(v\ge v_*=7m-q\); thus factor \((z-\xi)^{a_*}(z-1)^{v_*}\). The second factor is a unit at z=0. The remaining polynomial has \(\xi\)-degree at most \(i-a_*+2h\le m/2+q+2h=R_*\). Its combined \(z,\xi\) degree is at most \(B_*+2h\), where \(B_* = p+q-a_*-v_*=7m/2+2q\), by the same full graph identity, so that after multiplying the monic factor the total remains \(21m+2q+2h<p\). Therefore the fat triple quotient deletes no upper-tail term after the other two coordinate caps. Monic multiplication by \((z-\xi)^{a_*}\) in the polynomial ring over the truncated \(\xi,V\) ring is injective, even though the coefficient ring has nilpotents. The remainder is already within both coefficient caps, so it vanishes as a polynomial, not merely on a collision locus. With the summed upper tail zero, the original cleared lower-only two-tail Taylor constraint still kills the lower image: maximal total degree \(q+2h\) versus order at least \(q+3h+1\). Nothing about the lower lifting, the full residual layers, or internal slot relations was weakened.

Let \(B_{19}\) be the actual sum of the 17 earlier ranges and the two \(04\mid15\) mixed triples. We have proved \(F_-\cap B_{19}=0\). Since \(F_-\subset\mathcal P_{02}+\mathcal P_{12}\) and \(\mathcal P_{02}\subset B_{19}\), adding 12 to this larger span gains at least the displayed cubic bound on \(\dim F_-\). Do not add it to the earlier rank increment against B17; neither complement nor quotient contributions have been proved disjoint across those results. The full 25-cut rank and survivor fraction remain open.

[Exact arithmetic verifier](verify-nineteen-cut-mixed-triple.mjs) ran 230,299 spin triangle checks, 565,800 high-band margin checks, 6,000 support-corner checks, 1,155 direct mixed differential annihilations, 14,400 inverse-jet coefficients and 100 shift counts. The proof is characteristic zero, not numerical rank. The transvectant and inverse-system tools are classical: [Olver, Chapter 5](https://www.cambridge.org/core/books/abs/classical-invariant-theory/transvectants/F2AEF478F284CE3C389DF7AC2BC4BB14) and [Harbourne–Schenck–Seceleanu, Theorem 2.1.1/Corollary 2.1.2](https://arxiv.org/pdf/1008.2377#page=2). The specialized 19-cut consequence needs separate mathematical referee and priority review. This is not a physical source estimate. The frozen manuscript and readiness B are unchanged.
