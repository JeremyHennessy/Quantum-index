# Three mixed triple cuts after star deletion: quarter-cutoff rank to \(O(n)\)

December 4, 2026 UTC · Track B · reviewed base `c83cf397fed25aef6ba63a1156aa2a699a9cf4da`. Additive to the [mixed seven-cut theorem](EXACT-STAR-PLUS-TWO-TRIPLE-RANK-2026-12-04.md). This does not change the frozen manuscript or establish originality.

## Statement

Use the six equal highest weights \(n\), inclusive cutoff \(K=\lfloor n/4\rfloor\), \(n\ge16\), and the notation of the seven-cut theorem: \(q=\lfloor K/2\rfloor\), \(\delta=q+1\), \(k\) the largest integer \(\le K\) congruent to \(n\) modulo two. Keep the five pair cuts through carrier 6. Add three triple cuts with outside leaf pairs \(B_1=\{1,2\}, B_2=\{3,4\}, B_3=\{3,5\}\); each triple is \(B_i\cup\{6\}\). Then the removed rank lies in
\[
[\,5R_2+3R_3-7(n+1),\; 5R_2+3R_3\,].
\]
It is exactly \(5R_2+3R_3\) when \(2k+4\delta<n\), including \(n\equiv3,6,7\bmod8\). The common-kernel dimension is \(D_n\) minus this rank. Its fraction converges to \(429/512\): \(R_2/n^3\to15/1024\), \(R_3/n^3\to 1/384\), and \(D_n/n^3\to1/2\). This is an eight-cut subfamily, not a new upper bound for the complete family (the existing \(53/64\) is stronger).

## Isolate the first triple in any relation

Apply the actual joint derivative \(J=\prod_{i=1}^5\partial_{z_i}^{\delta}\) of the seven-cut theorem. It kills the five star ranges and is injective on each triple individually. Let \(P_i\) denote the three image polynomials, of total degree \(2n-5\delta\), with \(B_i\)-degree at most \(s_k-2\delta\), \(s_k=(n+k)/2\). Suppose \(P_1+P_2+P_3=0\). Each monomial in \(P_1\) must also be supported by \(P_2\) or \(P_3\). Since \(B_1\) is disjoint from both, degree subtraction forces the exponent of the only outside variable to be at least \(h=n-k-\delta\): it is \(z_5\) for \(B_2\) and \(z_4\) for \(B_3\). Therefore \(P_1\in(z_4^h,z_5^h)\).

If \(P_1\ne0\), take its lowest nonzero \(A_1=\{3,4,5\}\)-degree slice, with the \(B_1\) monomials fixed as coefficients. A nonzero coefficient is homogeneous of degree \(D=(3n-\ell)/2-3\delta\), for an admitted label \(\ell\), and invariant under simultaneous \(A_1\) translation. Here \(D\le 2h-2\), since \(2k\le n/2\) and \(\delta\ge2\). Write this coefficient in \(z_3-z_4,z_5-z_4\); its highest \(z_3\) coefficient is a nonzero multiple of \((z_5-z_4)^{D-j}\) for some \(j\). In characteristic zero this contains a monomial on which both exponents are \(<h\), impossible in the displayed monomial ideal. This proves \(P_1=0\).

## Bound the two overlapping image spaces

Let \(P\) belong to the intersection of the \(B_2,B_3\) images. Its first nonzero slice in \(A_2=\{1,2,5\}\) has degree \(D=(3n-\ell)/2-3\delta\), again with label \(\ell\). At a fixed monomial \(z_3^u z_4^v\), the \(A_2\)-coefficient has \(z_5\)-degree cap \(m=s_k-2\delta-u\) by the \(B_3\)-degree bound. Negative \(m\) already means zero. The other two caps are \(n-\delta\). Translation invariance in \(A_2\) kills the raising operator for the homogenized three finite-dimensional carriers of degrees \(n-\delta,n-\delta,m\). A nonzero highest vector must have nonnegative weight, so \(2D\le2(n-\delta)+m\). Hence the entire slice has \(z_3\)-degree at most \(U=s_k+2\delta-n+\ell\).

Independently, the \(B_2\) factor before the derivative is divisible by \((z_3-z_4)^{b_\ell}\), \(b_\ell=(n-\ell)/2\), by the endpoint argument of the seven-cut theorem. After the two derivatives in these variables its order is at least \(h_B=b_\ell-2\delta\ge0\). On the leading slice these are simultaneous conditions: the \(A_2\)-coefficient space has dimension at most \(\ell+1\), and each polynomial in the complementary variables must be divisible by the stated power, with \(z_3\)-degree at most \(U\). Its homogeneous quotient has \(z_3\)-degree at most \(U-h_B\) (degree additivity over \(\mathbb C[z_4]\)). The leading slice consequently has dimension at most \((\ell+1)\max(0,U-h_B+1)\).

Filter the intersection by increasing lowest \(A_2\)-degree. Each graded quotient injects into its corresponding leading slice; the known highest/lowest-term injection identifies the original extremal label. Since
\[
U-h_B=(k+3\ell)/2-n+4\delta,
\]
a label \(\ell=k-2r\) costs at most \(4-3r\) before adding one and taking the positive part. Only \(r=0,1\) can contribute, with total overlap at most \(5(k+1)+2\max(k-1,0)\le7(n+1)\). If \(2k+4\delta<n\) all graded quotients vanish. At quarter cutoff the slack \(2k+4\delta-n\) by \(n\bmod8=0,\ldots,7\) is \(4,1,2,-1,0,1,-2,-1\); these are upper-budget slack values, not claims of nonzero relations.

The star family is independently direct under \(5\delta\le n+1\) by the prior theorem. For any relation among the eight original ranges, the image relation kills \(P_1\); it is parametrized by \(P_2=-P_3\) in the two-image overlap. The parameter map from relations is injective by the individual triple injections and star directness. It need not be surjective: the kernel of \(J\) on the ambient polynomial space can exceed the star sum. This proves only the stated enclosure in those residue classes with positive allowance.

## Verification and limitations

The independent internal referee checked the monomial ideal obstruction, variable caps and highest-weight bound, differentiation of the bracket power, homogeneous quotient dimension and graded-injectivity argument. The [exact fixture](../verify-ym-quartic-and-eight-cut.mjs) checks the cutoff and support arithmetic, not the inherited carrier model or actual rank at arbitrary \(n\). No physical-energy assertion and no external review. Keep readiness B: mathematically promising, originality unresolved.
