# Paper II: the \(n=6q+2\) ten-cut boundary and the missing middle-strip moment

December 12, 2026 UTC · Track B B2 · exact base befa64b8c4b427df9894b62bc97cab8da42d47c8. Additive internal verification. Frozen original manuscript and readiness B unchanged.

**Result.** For six equal SU(2) highest weights \(n\) and common inclusive pair cutoff \(K\), put \(q=\lfloor K/2\rfloor\). The exact physical rank for the eight spokes \(Xi,Yi\), \(i=a,b,c,d\), and the optional central edge \(XY\) and leaf chord \(ab\), now includes the boundary **\(n=6q+2\) for every \(q\ge2\)**. In the full graph it is \(10R_2-17J_2+2D_q\), with the [original Clebsch–Gordan quantities](TWO-CENTER-DIVIDED-COLUMN-DESCENT-2026-12-12.md). The case \(q=2,n=14\) has actual rank **937** despite genuine generic endpoint kernels; \(q\ge3\) follows from a characteristic-zero proof. The [common decomposition](PAPER-II-SUBFAMILY-COORDINATE-DECOMPOSITION-2026-12-12.md) and [exact symmetry character](PAPER-II-EXACT-SURVIVOR-CHARACTERS-REFEREE-2026-12-12.md) hold on this added boundary as well. It does not claim every grade below it, unequal carriers, arbitrary cuts, uniform angles or any physical energy result.

## 1. Reconstruct the critical endpoint in the original multidegrees

Work over a characteristic-zero field (complexify for SU(2) invariants). All six original slot degrees are \(n\), \(s=q+1\), \(m=n-q\). A cut range is the original invariants divisible by the primitive bracket \([ij]^m\). For a true chord member of the eight-spoke sum, divide its exact \([ab]^m\) in the polynomial ring. The new degrees at a,b are q,q. Hold c,d at arbitrary generic values and use \(E_{c,Z}^sE_{d,Z}^s\) in each center \(Z=X,Y\), where \(E_{i,Z}=u_i\cdot\partial_Z\). Its dual is multiplication by two nonzero, relatively prime linear powers. It is surjective on the lower center degree and its kernel is exactly the two \(c,d\) families by the dual divisibility test. Center degree after this projection is
\[
                         M=n-2(q+1)=4q .
\]
The image \(Q\), genuinely polynomial in \((a,b,X,Y)\) of degrees \((q,q,M,M)\), is killed by \(E_{a,X}^s E_{b,X}^s E_{a,Y}^s E_{b,Y}^s\): the derivatives in each center commute, and each surviving endpoint summand is annihilated by the corresponding factor. If this polynomial kernel is zero, the tensor product of the two surjections puts the chord member in the generic four-spoke span using c,d, not yet their polynomial span.

The kernel condition is equivariant in these four variable slots, with c,d fixed as coefficient parameters, so a nonzero kernel would yield an invariant with an auxiliary spinor z of degree \(2j\), \(0\le j\le M+q\). In the frame \(a=e_0,b=e_1\), let \(x,y,w\) denote the first-coordinate exponents of \(X,Y,z\). Gauge torus weight zero imposes \(w=M+j-x-y\); the product of the two center jet maps kills a monomial exactly when at least one center exponent lies in an endpoint width \(q+1\). The chart array \(c_{xy}\) therefore has support
\[
 {\cal S}_j=\{0\le x,y\le M:\ |x+y-M|\le j,\ 
                      \min(x,y)\le q\ \text{or}\ \max(x,y)\ge M-q\}.
\]
For each \(L=X,Y,z\), restore the frame by substituting \(([Lb],[aL])\) and divide by \([ab]^{M+j-q}\). The inverse transformation in those three slots contributes degree \(2M+2j\), while the GL(2) determinant character of the entire invariant is \(M+j+q\); their difference is the displayed denominator. At \(a=e_0,b=(1,t)\) the numerator coefficients of transverse degrees \(u,v,w'\) carry \(t^{u+v+w'}\), times the signed sum of \(c_{xy}\binom{x}{u}\binom{y}{v}\binom{M+j-x-y}{w'}\). The residual sign is independent of x,y by the weight equation. Setting \(w'=0\) and using all total degrees below the denominator proves that ordinary moments of total degree at most
\[
                             D=3q+j-1
\]
must vanish. This necessary condition is sufficient for interpolation below. If one wants the reverse implication for interpreting small-grade kernels, the same ordinary polynomials kill every \(w'>0\) coefficient of total order ≤D, since its added binomial is a polynomial of degree \(w'\) in x,y. The localized frame tests the generic \([ab]\) divisor, the only possible pole. This independently checks the local collision ledger in the earlier [one-grade-higher argument](TWO-CENTER-CRITICAL-ENDPOINT-2026-12-12.md); a generic endpoint kernel is never counted as an original invariant cut relation.

## 2. Characteristic-zero proof at the new boundary for \(q\ge3\)

**Low strips, \(j\le q-2\).** Each populated antidiagonal has at most \(2(q+1)\) points, as seen from the two endpoint intervals (or reflecting the chart when \(x+y>M\)). Separate one of the \(2j+1\) antidiagonals by the other \(2j\) affine factors and use univariate Lagrange interpolation within it. Its total degree is at most \(2j+2q+1\le D\). Each coefficient is therefore zero.

**High strips, \(j\ge q\).** On the full square the tensor barycentric weights are \(\omega_x\omega_y\), where \(\omega_x=\prod_{v\ne x}(x-v)^{-1}\). Write the extended-by-zero array as \(\omega_x\omega_y h(x,y)\) with the unique interpolant of each separate degree ≤M. The moment annihilator is precisely the polynomials with total degree \(\le H=M+q-j\): any product of degree ≤\(H+D=2M-1\) has at least one coordinate power <M and vanishes when summed against those weights. Reflecting the integer exponent square about its center shows that these dimensions are complementary. This is tensor interpolation, not a rank conjecture about the support. In this regime \(H\le M\), and h vanishes on the complement of \({\cal S}_j\).

Put \(A=M-j\) and \(t_k=\max(0,\lceil(A-k)/2\rceil)\). Visit the parallel lines \(x-y=0,-1,1,-2,2,\ldots\) in that order. On \(|x-y|=k\) one has a string of \(M-k+1\) sites. The two outside-of-strip tails have length \(t_k\) each; the central-square interval is present exactly when \(k\le M-2s\). Thus on a line of either sign the number of complement zeros is
\[
 C_k=\begin{cases}
 M-k+1-2(s-t_k)_+,& k\le M-2s=2q-2,\\
 2t_k,&k>2q-2.
 \end{cases}
\]
At k=0 either \(C_0=M+1>H\), or \(C_0\ge A+2q-1>H\). On the first visit at each k≥1 the remaining degree is at most \(H-(2k-1)=A+s-2k\). In the central case with \(t_k\ge s\) the zero excess is \(j-q+k>0\). In the central case with \(t_k<s\) it is at least \(M+1-3s=q-2>0\). Outside the central case it is at least \(k-s\ge q-2>0\). The second sign has one smaller remaining degree. Previously divided affine factors are nonzero constants on each subsequent parallel line. Hence after \(H+1\) divisions the polynomial is zero. Neither the generic center dimension nor a hypothetical low-grade sign is extrapolated.

**The missing strip, \(j=q-1\).** Put \(k=x+y\). Here \(D=4q-2\) and the \(2q-1\) consecutive antidiagonals \(k=M-j,\ldots,M+j\) each have exactly \(2s=2q+2\) points. Writing \(u_k=(k-M)_+\), their x coordinates are the pairs
\[
            x=u_k+i,\quad x=k-u_k-i,\qquad 0\le i\le q .
\]
For \(k\le M\) these are the two ordinary endpoint intervals; for \(k\ge M\) reflect both x and y. Using the product of all other antidiagonal factors leaves degree \(2q\) in x, precisely one short of separating the points. It does prove that the vector on each line is \(a_k\omega_{k,x}\), its one-dimensional barycentric annihilator. The global moments \(x^{2q+1}p(k)\), \(\deg p\le2q-3\), imply that \(a_k=a\nu_k\) where \(\nu_k=\prod_{k'\ne k}(k-k')^{-1}\). Indeed \(\sum_x\omega_{k,x}x^{2q+1}=1\). This reduces the alleged failure to one explicitly known direction.

Use the extra moment \(x^{2q+3}\) (allowed because \(q\ge3\)). For any set of \(2s\) distinct points, \(\sum\omega x^{2s+1}\) is its complete symmetric polynomial \(h_2=(p_1^2+p_2)/2\), where \(p_i\) are power sums. This follows by expanding \(1/\prod(z-x)\) at infinity. Here \(p_1=sk\). In \(p_2\), shifting \(i\) to \(u_k+i\) changes the sum by \(2s u_k(u_k+q-k)=-6qs(k-M)_+\). So \(h_2\) is a quadratic in k minus **\(3qs(k-M)_+\)**. The quadratic is annihilated by \(\nu\). The remaining centered finite difference is explicitly nonzero:
\[
 \sum_k \nu_k(k-M)_+
    =\frac{(-1)^{j-1}}{(2j)!}\binom{2j-2}{j-1}\ne0 .
\]
This is the \(2j\)-th consecutive forward difference of the hinge at \(-j\), divided by \((2j)!\); its second difference is the unit impulse at \(-1\). Consequently \(a=0\). The step is a constraint from the **change of endpoint support** across k=M, not a bigger per-line degree. Ignoring that change would leave a real false survivor of the interpolation test.

## 3. Check the return from generic elimination to actual cut ranks

For \(q\ge3\) the above proves exactly the missing generic elimination required to reuse the [physical divided-column reassignment](TWO-CENTER-DIVIDED-COLUMN-DESCENT-2026-12-12.md#3-finish-the-actual-tenth-pair-on-the-critical-boundary). Its other hypotheses have room at \(n=6q+2\):

1. \(n\ge5q+4\) removes external genuine same-leaf diagonals before any rational extraction, and supplies the ordinary eight-spoke rank. The central apolar minor has \(m=n-q\ge4(q+1)\); the two-plus-two split keeps a,b together. It remains a unit at their chord.
2. In the chord-divided variables \((a,b)\) of degrees q,q, the fused representation has degree \(2v\le2q\). At \([cd]\), the two opposite corners separate by \(n>3q\); their lifted denominator has degree v and every polar monomial has center transverses \(<v\le q\). It is killed by the unaffected external projector of the merged \(c,d\) family, established by the confluent unit minor. This controls the **projected** corner separately; it does not require pole cancellation between unprojected corners. Mixed primes involving an external leaf are paid by merging at the actual collision and the already-vanished diagonal, or by the distinct unaffected projection. Genuine bracket divisibility survives normality and primitive clearing.
3. Reassign the now-polynomial mixed cells, cancel the exterior-only pairs and use the ideal on X,Y,c,d, whose coefficient extension in a,b is free. Its quotient has no \([ab]\)-torsion; this is the actual polynomial division after localization, not a second field argument. The four internal terms have overlap consisting of the two opposite triples because \(4q+1-n<0\), or by the independent two-active-leaf proof. Their rank inside the chord is \(4J_2-2D_q\). The true central increment after the chord is \(R_2-J_2\). The result is \(10R_2-17J_2+2D_q\).

**The q=2 exception uses genuine invariant rank.** The coefficient \(x^{2q+3}\) does not fit \(D\) at \(j=1\). The barycentric vector just found survives there because the only higher x-power available beyond \(x^{2q+1}\) tests the linear sum \(p_1\), not the hinge in \(p_2\). In fact exact fraction-free integer elimination of the moment arrays at \(j=0,\ldots,10\) gives local nullities \((0,1,1,2,1,2,1,1,0,0,0)\). This does not predict a physical rank loss. A different finite characteristic-zero lower proof evaluates original six-slot bracket products at selected points modulo 65521 and finds ranks 756, 879, 937 for eight, nine, ten cuts. This certifies nonzero original-polynomial minors: evaluating can lower, never raise, their rank. Independent actual-space upper ranks already follow from the twelve disjoint spoke intersections, the four actual chord-spoke terms with the two opposite triple overlaps, and at least the true central–chord shared \(J_2\). Thus the lower 937 proves exactness. This case claims neither generic sufficiency nor a statement about the next grade down.

The local-link conditions from the [common-coordinate proof](PAPER-II-SUBFAMILY-COORDINATE-DECOMPOSITION-2026-12-12.md) are independent of this new endpoint method: at an interior spoke one needs \(n\ge4q+3\) and on the divided chord the two active-leaf excess is \(n+1-2(q+1)>q\). Both hold for the new boundary, including the original-space \(q=2\) case. The remaining disjointness and single-star tests use the same actual supports. Hence the resolution, every admitted subfamily rank, and exact symmetry-sector characters also extend without relying on local endpoint injectivity at q=2.

## 4. Reproducibility and priority note

The [independent fixture](verify-two-center-one-lower-boundary.mjs) checks 7,139 low-strip inequalities, 4,709,380 high-strip divisions, 5,421 explicit complement counts, 621 original second-power hinge identities, 118 exact alternating sums, 11 exact integer q=2 local ranks, and 1,230 evaluated original bracket columns for the actual \(n=14\) calculation. Analytic interpolation and the true descent establish the all-grade claim; no modular computation is extrapolated.

Credit binary inverse systems to [Migliore–Miró-Roig–Nagel, Theorem 3.3](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10), grid evaluation to ordinary finite interpolation (compare [Alon, Theorems 1.1–1.2](https://www.tau.ac.il/~nogaa/PDFS/null2.pdf)), and the bracket ring to [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/0909.3230). The new mathematical step in this branch is the joint moment that sees the piecewise shift of the moving endpoint support and pays the lower degree in the exact physical descent, not those general tools. This neither certifies worldwide originality nor substitutes for a separate full referee of the consolidated paper; readiness B remains unchanged. No common physical threshold, stress-trace moment, or mass-gap estimate is implied.
