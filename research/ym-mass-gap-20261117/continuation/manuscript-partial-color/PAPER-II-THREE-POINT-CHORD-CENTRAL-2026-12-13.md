# Paper II: exact chord and central increments without a two-part chord split

December 13, 2026 UTC · Track B B2 · exact reviewed base 9f65c8eac6a0a5b04c59f32f8d6987a0cfd6c4a0 · additive original-invariant theorem. Frozen manuscript/readiness B unchanged.

**Result.** Two growing unequal-carrier families have exact eight-spoke, chord and then central ranks even though the earlier ordered leaf deletion and **every** old chord-preserving two-part split both fail. The new generic chord step uses the entire diagonal \(SU(2)\) orbit of two different near-extreme weights; the central step keeps **three** distinct leaf directions on the collision divisor and evaluates one signed determinant coefficient as a positive torus integral. This is not achieved by weakening the polynomial descent or assuming charge sectors are independent. Separately, for the [previous shifted family at the augmented pole boundary](PAPER-II-AUGMENTED-COLLISION-PROJECTORS-2026-12-13.md#4-exact-examples-that-actually-exceed-the-old-merged-budget), the same central differential test has an exact \(4j+1\) dimensional residue kernel even at maximum central power. Thus the two family results cannot simply be combined by broadening the old rule.

## 1. Claim in the original six-slot space

Take \(r\) even, \(n=3r\), \(d=n+1-i\), \(h=2r+1\). In slot order \((X,Y,a,b,c,d_{\mathrm{leaf}})\) the original degrees are \((n,n,d,d,h,h)\). Use either of the following:
* \(i=1,\ r\ge4\), with \(r\ne J(J+1)\) for every integer \(J\). For example every \(r=6t+4\), \(t\ge0\), qualifies.
* \(i=2,\ r\ge6,\ r\equiv2\pmod4\). This includes \(r=6\), excluded from the first mechanism.

Use the eight true spoke jet lengths
\[
 s_X=(r-i,i,r,r),\qquad s_Y=(i,r-i,r,r),
\]
where each \(s_{Zu}=n+1-m_{Zu}\) denotes divisibility by the literal bracket power \(m_{Zu}\). The chord \(L=U_{ab}\) has full singlet power \(d\); the center \(C=U_{XY}\) has full singlet power \(n\). Let \(S\) be the sum of the eight spokes in \(\operatorname{Inv}\bigotimes V_{\deg}\). Then
\[
 \dim(S+L)=\dim S+2r,\qquad \dim(S+L+C)=\dim S+4r+1.           \tag{1}
\]
Here \(\dim S\) is exactly the sum of the eight individual dimensions minus the twelve opposite disjoint-spoke intersections. To compute any term, complete the specified disjoint pairs to three pairs, enumerate the allowed contraction indices, and test the triangle and even-sum conditions on their three fused highest weights. This is the [original asymmetric star count](TWO-CENTER-ASYMMETRIC-DESCENT-INTERNAL-REVIEW-2026-12-12.md#1-exact-setup-and-statement), not a general inclusion–exclusion for noncommuting projectors. Its strict leaf guard is met here: \(e_X=e_Y=1\); at \(a,b\) the appropriate opposite full-degree spoke has zero residual, and the \(c,d_{\mathrm{leaf}}\) residuals are zero on both sides. All powers fit the actual two slot degrees. The ordinary generic central cut alone may already be handled by a split **separating** \(a,b\); the new statement is the increment **after** the chord.

## 2. Chord exclusion: coupled dual tensors with no missing irreducible

For \(F\in S\cap L\) form the true polynomial \(K=F/[ab]^d\). It does not involve \(a,b\). The product directional test in \(X\) and \(Y\) kills every original spoke and therefore kills \(K\). Apply the fixed \(c,d_{\mathrm{leaf}}\) derivatives of order \(r\) in each center first. They give a polynomial \(Q\) of bidegrees \((r,r)\) in the centers, still independent of \(a,b\). For each **fixed generic** \(c,d_{\mathrm{leaf}}\), the remaining derivative identity for all \(a,b\) pairs \(Q\) with the tensors
\[
        (a^{r-i}b^i)\otimes(a^i b^{r-i})
\]
in the two dual binaries (use the invariant pairing to identify the dual if desired). Unlike a one-endpoint injectivity estimate, this uses the joint two-endpoint support. Since \(e_X=e_Y=1\), the earlier ordered test already fails at the first endpoint: its second donor budget misses the first's strictly positive raise.

It suffices to let the two independent \(a,b\) be the simultaneous rotations of the standard basis. The span of that orbit contains a fusion component if and only if the seed has nonzero projection into it, because \(V_r\otimes V_r=\bigoplus_{J=0}^r V_{2J}\) is multiplicity-free. To check, the weight-zero vector for \(J\) is obtained by \(J\) common lowerings from \([XY]^{r-J}X_0^JY_0^J\). The monomials are orthogonal in the \(SU(2)\) invariant Hermitian metric, so the projection of the seed with \(X_1\)-power \(i\) is nonzero exactly when its corresponding coefficient is nonzero. With \(k=r-J\), after the common factor \(J!\) the coefficient is
\[
 A_i=\sum_{\ell=0}^{i}(-1)^\ell {k\choose\ell}{J\choose i-\ell}^{\,2}.
\]
Here the \(J\)-fold lowering contributes \(J!\binom{J}{j}^2\), and the determinant is killed by that lowering. Set \(u=J(J+1)\). For \(i=1\), \(A_1=u-r\). For \(i=2\),
\[
 4 A_2=u^2-(4r-2)u+2r(r-1).
\]
Its discriminant is \(4(2r^2-2r+1)\); for \(r\equiv2\pmod4\) the factor inside parentheses is \(5\bmod8\) and cannot be a square. This proves full dual orbit span in both declared ranges. Thus \(Q=0\). If \(r\) is pronic and \(i=1\), a genuine fusion component is missed (not an experimental rounding effect), and we do not assert that the original rank fails.

The fixed pair differential \(E_{c,Z}^{r}E_{d_{\mathrm{leaf}},Z}^{r}\) is onto the degree-\(r\) binary with kernel the sum of the two fixed spoke families over the leaf field, as follows in their distinct coordinate frame or by apolarity. Taking complements in the tensor product therefore places \(K\) in the internal \(c,d_{\mathrm{leaf}}\) sum **over the field**. For the actual polynomial descent use the [projection-first augmented theorem](PAPER-II-AUGMENTED-COLLISION-PROJECTORS-2026-12-13.md): \(\mathfrak h_*=(2n-2h)/2=r-1\), \(S_X=S_Y=2r\), \(H_X=H_Y=2r+1\). All descent guards hold. In fact the older merged allowance suffices for **this** family; it is not an example requiring the new augmented bound and the new central result simultaneously. The remaining chord overlap is the true sum of four disjoint internal spokes after division, counted by two independent opposite cells. Each individual overlap has rank one: the selected center/internal-leaf pair has sole highest weight \(n-h=r-1\), matched by that same minimal weight on the remaining center/internal pair. The two opposite overlaps have rank one each. Hence \(\dim(S\cap L)=2\), whereas \(\dim L=h+1=2r+2\) by matching the other two pairs. This proves the first increment in (1).

## 3. A three-point central minor at the literal chord divisor

The old two-part proof at \([ab]\) puts chord endpoints in the same cluster. The combined \(X+Y\) lengths of the three indivisible clusters \(ab,c,d_{\mathrm{leaf}}\) are each \(2r\); any valid two-part split has one side of combined length at least \(4r>m_0=n=3r\). Indeed the old threshold \(\max(S_{XB},S_{YA})+\max(S_{XA},S_{YB})\) dominates either part's combined length. Do not specialize the third direction to one of the others.

A general scalar criterion works whenever the two center degrees and central bracket power are \(n\) and each derivative length total is \(n\). At \([ab]=0\) choose \(a=b=(1,1),c=e_0,d_{\mathrm{leaf}}=e_1\). Write \(A_Z=s_{Za}+s_{Zb},B_Z=s_{Zc},C_Z=s_{Zd_{\rm leaf}}\) for lengths only. The test on \([XY]^n\) is the scalar
\[
 (-1)^{C_X} n!
 \sum_{\ell=0}^{A_X}(-1)^\ell {A_X\choose \ell}
       {A_Y\choose C_X+\ell-B_Y}\,(C_X+\ell)!(n-C_X-\ell)! ,
\tag{2}
\]
with out-of-range binomials zero. Indeed applying the X derivatives of total degree \(n\) gives \(n!\prod_u[uY]^{s_{Xu}}\); expand the Y derivatives and match exponents. A nonzero value proves that the scalar polynomial minor is **not divisible** by \([ab]\), hence a unit in its DVR. In the current family all three collapsed lengths in both centers are \(r\).

After the common nonzero factorial factors and harmless sign, (2) tests
\[
 \sum_{\ell=0}^r(-1)^\ell {r\choose\ell}{r+\ell\choose r}{2r-\ell\choose r}
 =[x^r y^r](1+x)^r(1+y)^r(y-x)^r .
\]
The equality is the binomial theorem on the last sum. Homogenize in \(z\) and change \(z\) to \(-z\); for \(r=2t\) the coefficient is up to sign the constant term of \(\prod_{j\ne k}(1-z_j/z_k)^t\) in three variables. On the unit torus this is the nonnegative product \(\prod_{j<k}|1-z_j/z_k|^{2t}\), positive on an open set, so the coefficient is nonzero. No signed general minor is assumed positive. For odd \(r\) the specialized scalar is zero by antisymmetry under exchanging the three variables, another exact limit of this argument.

Now for an actual decomposition \(G=G_S+[XY]^n R\) divisible by the literal chord power, apply the full double test; it kills \(G_S\), is independent of the chord when differentiating centers, and leaves the single unit minor times the original leaf polynomial \(R\). Thus \(R\) is divisible by \([ab]^d\) in the DVR and hence in the polynomial ring. This proves \(C\cap(S+L)=C\cap L\). It also proves \(C\cap S=0\) (the same minor is not identically zero). The invariant dimension of \(C\) is \(h+1\) by matching \(a,b\) and \(c,d_{\rm leaf}\); \(C\cap L\) has dimension one because only the final two equal carriers remain. The center adds \(h=2r+1\), finishing (1).

## 4. Why the previously shifted augmented-boundary family is different

In the earlier unequal family \((23j-1,33j-1,26j,33j,22j-1,31j-1)\) with \(j\ge1\), consider the **maximum** allowable central power \(m_0=D_X=23j-1\) and specialize \([ab]=0\). The residual center binary \(Q(Y)\) has degree \(10j\). Applying all X derivatives to \([XY]^{D_X}Q\) gives, up to a nonzero scalar,
\[
 [aY]^{18j}[cY]^{2j}[d_{\rm leaf}Y]^j[XY]^{2j-1}Q(Y).
\]
The coefficients in X cover all degree-\((2j-1)\) forms \(T(Y)\). Apply \(E_{a,Y}^{9j}\) first. The output has degree \(24j-1\) and still has factor \([aY]^{18j}\), so lies in an osculating space of length \(6j\). The remaining \(c,d_{\rm leaf}\) derivatives have kernel the sum of the other two families of total length \(15j\). This sum is disjoint from the length-\(6j\) \(a\)-family by binary apolarity at three distinct directions (total \(21j\le24j\)). Thus both remaining tests vanish precisely when
\[
 E_{a,Y}^{9j}([cY]^{2j}[d_{\rm leaf}Y]^j Q(Y)T(Y))=0
 \quad\text{for all }\deg T=2j-1.
\]
In a coordinate along \(a\), maximal degree of a product adds. Choosing \(T\) of maximal degree there forces that degree for \([cY]^{2j}[d_{\rm leaf}Y]^jQ\) to be at most \(7j\). Its total degree is \(13j\), and the \(c,d_{\rm leaf}\) forms are coprime to \([aY]\); therefore the exact residue kernel is \(Q\) divisible by \([aY]^{6j}\). Its dimension is \(4j+1\). Any smaller central cut includes this subspace in the same residue kernel. This excludes a **unit-minor proof using this test** for that whole family, not a nonzero original polynomial intersection. Higher jets, the actual leaf multidegrees, or different algebra must still be used there.

## 5. Verification, priority and limitations

The fixture compares 2,346 direct exact lowered-weight coefficients with the closed formulas, 46 exact central scalars including the odd zero, and eight literal two-variable polynomial-image grids against the fusion span. E.g. \(r=6,i=1\) gives rank 44 of 49 while \(r=6,i=2\) gives 49. Four independent three-direction derivative matrices on the shifted boundary give ranks \(6,12,18,24\) and nullities \(5,9,13,17\), matching the exact residue analysis. [Original bracket-tableau replay](verify-paper-ii-three-point-chord-central.mjs) also verifies the original ranks against the characteristic-zero formulas using two different evaluation samples. The modular pivots prove lower bounds, not the upper proof. The two original eight/nine/ten rank triples are 288/296/305 and 608/620/633 in \((r,i)=(4,1),(6,2)\), respectively.

The fused coefficient is a short case of the classical Clebsch–Gordan/Hahn relation, [Koornwinder §4](https://staff.fnwi.uva.nl/t.h.koornwinder/art/1981/1981_NieuwArchWisk.pdf#page=11). The positive integral belongs to the classical Dyson constant-term setting; [Good's exact proof](https://doi.org/10.1063/1.1665339) supplies the independent factorial comparison in the fixture, not a new constant-term theorem. [Gessel–Viennot](https://doi.org/10.1016/0001-8708(85)90121-5) gives the prior two-part binomial minor machinery, a different test. These references do not themselves give the actual original-space ten-edge sum under the chord divisor; this is a nontrivial graph-specific use whose scientific priority and full separate referee remain open. No full 25-cut theorem, quantitative frame, physical energy or Yang–Mills gap follows.
