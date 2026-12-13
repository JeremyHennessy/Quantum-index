# Paper II: an exact growing eight-cut SU(2) range from simultaneous center jets

December 13, 2026 UTC · Track B B2 · exact base b0ac8d22ba8bcfe0742d1f463afa77da4f6a038f · additive research proof only.

**Theorem.** For the eight center–leaf cuts on six original equal \(SU(2)\) carriers, with \(q=\lfloor K/2\rfloor\ge1\), the original invariant rank is
\[
 8R_2-12J_2,\quad
 R_2=(n+1)(q+1)^2-q(q+1)(q+2)/2,\quad
 J_2=(q+1)^2+q(q+1)(2q+1)/3,
\]
throughout \(n\ge\lceil(14q+10)/3\rceil\). The lines \(n=5q+1\) for every \(q\ge2\) and \(n=5q\) for every \(q\ge3\) are also exact, using finitely many independent algebraic certificates below the analytic range. At the adjacent family \(q=3\delta\), \(n=5q+3-\delta\), the excess overlap has dimension at most \((\delta+1)^2\). This is about the complete original eight-cut graph, not the central edge, leaf chords, or physical energy.

## 1. The necessary equation on the original overlap

Use the actual two star decompositions, not a quotient in which the leaf collisions have been discarded. The [full-support theorem](PAPER-II-DOUBLE-STAR-DEFECT-ENVELOPE-2026-12-13.md) applies for \(n\ge4q+3\): the excess \(H\) of their intersection modulo the twelve expected disjoint overlaps injects into **one designated** divided-column output. The previous [critical-line analysis, §§1–2](PAPER-II-TWO-CENTER-CRITICAL-LINES-2026-12-13.md) proves that the two coupled outputs \(P,Q\) have center degrees \(q,q\), moving-leaf degree \(\delta=5q+3-n\), and degrees \(L=n+q+1\) in the three other leaves \(u_j\). Work in the transition region \(0\le\delta\le q\); the stable result \(n\ge5q+4\) is already established separately. At the three actual points \((t,X,Y)=(u_j,u_j,u_j)\), both outputs vanish to order at least \(q\). The two outputs are original polynomials and satisfy
\[
 \mathcal L_t^Y P=\mathcal L_t^X Q,\qquad
 \mathcal L_t v(Z)= [Zt]^{-p}\!\!\prod_{j=1}^3(u_j\!\cdot\!\partial_Z)^{q+1}\big([Zt]^m v(Z)\big),
 \tag{1}
\]
where \(m=4q+3-\delta\), \(h=3(q+1)\), \(p=m-h=q-\delta\). In a moving frame at any generic \(t\), the operator \(\mathcal L_t\) is lower triangular in the power of the transverse coordinate, with diagonal equal to a common nonzero factor times \(d_i=(m+i)_h\), where \((x)_h=x(x-1)\cdots(x-h+1)\). These facts were derived with the independent leaf field and then descended through actual polynomial divisibility. Nothing in this note assumes the necessary system is sufficient to reconstruct an overlap.

## 2. All higher jets below a sharp degree threshold vanish

Suppose both outputs contain \([XY]^k\) for \(k\ge1\). At a generic fixed \(t\), in affine center coordinates with \(X=Y=t\) at \(x=y=0\), this factor is \((y-x)^k\) up to a nonzero fixed convention. Inductively assume each residual lower jet is zero. At transverse total degree \(w=k+j\), the homogeneous components of \(P,Q\) thus equal \((y-x)^k\) times degree-\(j\) polynomials. In (1) only diagonal coefficients of \(\mathcal L_t\) contribute at this degree, since triangular off-diagonals strictly increase transverse degree and all lower jets are zero.

After dividing their coefficients of \(x^i y^{w-i}\) by \((-1)^i {w\choose i}\), the two sequences are values of polynomials \(U(i),V(i)\) of degree at most \(j\). Indeed a monomial in the degree-\(j\) remainder with x-power \(\ell\) gives a constant sign times the polynomial
\[
 \frac{{k\choose i-\ell}}{{w\choose i}}=\frac{(i)_\ell(w-i)_{j-\ell}}{(w)_j}.
\]
Thus \(V(i)=R(i) U(i)\) on \(i=0,\ldots,w\), where \(R(i)=d_{w-i}/d_i\). If \(w>q\), any index with \(i>q\) or \(w-i>q\) corresponds to a forced zero in **both** forms by their individual center degrees. The equation still holds there with the positive factorials \(d_i,d_{w-i}\); no fictional operator entry is needed.

**Rational pencil lemma.** If \(w>2j\) and \(j<h\), no nonzero pair \(U,V\) of degree \(\le j\) satisfies these equations. Define
\[
 A(z)=(m+w-z)(m+z+1),\quad B(z)=(p+w-z)(p+z+1).
\]
By the exact falling-factorial ratio \(R(i+1)/R(i)=B(i)/A(i)\), the polynomial
\[
 D(z)=A(z)V(z+1)U(z)-B(z)V(z)U(z+1)
\]
vanishes at the \(w\) integers \(0,\ldots,w-1\), even at common zeros of \(U,V\) because no division at the sampled points was made. Its degree is at most \(2j\). To verify this, \(A-B\) is constant since both quadratics have the same quadratic and linear terms. The shift skew \(V(z+1)U(z)-V(z)U(z+1)\) has degree \(\le\deg U+\deg V-1\), and loses an additional power if the degrees coincide. In either case, after multiplication by \(A\) the bound is \(2j\); the remaining constant times a product also has that degree. Thus \(D\) is identically zero. If exactly one of \(U,V\) is identically zero then the other has \(w+1\) zeros, so a nonzero solution would give a rational function \(V/U\) whose shift quotient is \(B/A\). The rational function
\[
 R(z)=\frac{\prod_{\ell=0}^{h-1}(m+w-z-\ell)}
                  {\prod_{\ell=0}^{h-1}(m+z-\ell)}
\]
has this quotient. The quotient of any two nonzero rational solutions is 1-periodic, hence constant: poles would form an infinite translate orbit, and a periodic polynomial is constant in characteristic zero. The numerator and denominator of \(R\) have disjoint zero sets (positive and negative, respectively, since \(p\ge0\)). Its reduced degrees are each \(h\), which is impossible for \(V/U\) if \(j<h\). This proves the lemma. It uses the elementary rational solution principle of the classical difference-equation setting, compare [Abramov (1989)](https://www.mathnet.ru/php/archive.phtml?jrnid=zvmmf&option_lang=eng&paperid=8350&wshow=paper); the new step here is the full degree budget for the original center jets.

For every \(j<k\) we have \(w=k+j>2j\). Also the only nontrivial jet orders needed are \(j\le\delta\le q<h\), so the lemma applies successively from \(j=0\). Therefore the restriction of the residual \(P/[XY]^k\) (and of \(Q/[XY]^k\)) to \(X=Y=x\) is divisible by \([tx]^{\min(k,\delta+1)}\). If a jet order exceeds the entire degree of the residual it is trivially zero. The divisibility follows on the dense generic diagonal and hence along its prime determinant in the polynomial ring. At \(w=2j\) the same finite sample has at most \(2j+1\) equations in \(2j+2\) unknown coefficients; this argument must not be asserted there.

## 3. Complete descent, with an explicit boundary bound

At a current factor \(k\), put \(r=q-k\). The residuals have degree \((r,r,\delta)\); their vanishing order at each triple point is \(\ge r\), since \([XY]\) has exact order one there. Restricting to \(X=Y=x\) preserves the lower bound. With no bracket factor assumed (\(k=0\)), a restriction's degree \(\delta\) in \(t\) shows all its \(t\)-coefficients contain \(\prod_j[xu_j]^{q-\delta}\): in each chart at \(t=u_j\) every coefficient in a polynomial of \(t\)-degree \(\le\delta\) has order at least \(q-\delta\) in \(x\) at \(u_j\), and a change of basis preserves that divisibility. Its total \(x\)-degree is \(2q\). If \(q>3\delta\), the required \(x\)-degree \(3(q-\delta)\) exceeds \(2q\). The restriction is zero, giving the first \([XY]\) factor.

At \(1\le k\le\delta\) divide the restriction by \([tx]^k\), using §2. The quotient has degrees \((\delta-k,2r-k)\) and vanishes at every triple point to order at least \(r-k\); hence all its \(t\)-coefficients have order at least \(r-\delta\) at each \(x=u_j\). In the present range \(r-\delta\ge0\) at these steps. The decisive inequality is
\[
 3(r-\delta)-(2r-k)=q-3\delta>0 .
\]
Thus the quotient vanishes and supplies **another** bracket. At \(k>\delta\), vanishing to order \(\delta+1\) along \(x=t\) already exceeds the \(t\)-degree and also supplies another bracket. Iterate through every possible degree until both polynomials are zero. This use of the three fixed leaf collisions pays the degree deficit even when \(k\) is too small to kill all \(\delta+1\) jets in a single generic frame. Since the divided-column map is injective on \(H\), \(h=0\) when \(q>3\delta\). Including the established stable range and using integer rounding gives \(n\ge5q+3-\lfloor(q-1)/3\rfloor=\lceil(14q+10)/3\rceil\).

At \(q=3\delta\) the same argument, with filtration by the common bracket power, supplies a dimension bound. Fix three distinct other projective leaf directions. Evaluation here is **injective** for the original invariant \(P,Q\) (and their bracket quotients): any ordered triple of distinct directions is obtained by a single projective linear transformation and three independent nonzero scales; invariance and homogeneity determine all transformed coefficients from the evaluation. No bound on arbitrary rational scalar coefficients over a variable leaf field is used as a bound on an original vector space.

For \(0\le k\le\delta\), each residual diagonal restriction is of the form
\[
 [tx]^k\prod_{j=1}^3[xu_j]^{r-\delta}\,a(t),\qquad \deg a=\delta-k,
\]
by the same order argument, with equality in the total \(x\)-degree. For \(k=0\) the two restricted forms agree: the constant jet in (1) implies \(P(t,t,t)=Q(t,t,t)\); their restricted difference has the additional factor \([tx]\), and by the three-point divisibility the required \(x\)-degree then exceeds \(2q-1\). Thus the first graded quotient has dimension at most \(\delta+1\) rather than \(2(\delta+1)\). For \(1\le k\le\delta\) there are at most \(2(\delta-k+1)\) dimensions per graded quotient. Its kernel is the next bracket stage, since simultaneous zero restriction precisely means both are divisible by another \([XY]\). For \(k>\delta\) that quotient is zero by the above jet count. The filtered pair space, hence \(H\), has dimension at most \((\delta+1)+2\sum_{k=1}^{\delta}(\delta-k+1)=(\delta+1)^2\). This is an upper, not evidence of a real surviving class on this rational line.

## 4. Close the finite bottom cases at \(\delta=2,3\)

Here \(n=5q+1\). The growing argument handles \(q\ge7\). At \(3\le q\le6\), the unchanged [literal fixed-coordinate derivative certificate](verify-paper-ii-two-center-critical-lines.mjs) shows full column rank for the necessary joint equation over prime 65521 with the three fixed leaves specialized to \((1,0),(0,1),(1,1)\). The bracket division is monic up to sign, and the specialized coefficient matrix has integer entries. Thus a full-rank minor also gives generic characteristic-zero full column rank. This finite argument does **not** apply at \(q=2\); the necessary system has six local solutions in that check. Instead apply the established [labelled Segre exact rank engine](verify-paper-ii-ten-cut-exact-small-grades.mjs) to the **eight specified planes only**, removing the center edge and the leaf chord. It computes original rank **540** in ambient 870 at \(q=2,n=11\) by exact integer elimination. It uses the full physical bracket-power ranges, not the preceding local system. This attains \(8R_2-12J_2\). The overloaded known \((10,2)\) witness remains outside the unique-cell range and is not contradicted.

For \(\delta=3\), \(n=5q\), the growing theorem covers \(q\ge10\). The same actual necessary system has full modular column rank at \(q=4,5,6,7,8,9\). At \(q=3\), the necessary system has nullity 10 in the finite check and is again not enough. Use the independent [original bracket-word chart](verify-paper-ii-eight-spoke-relations.mjs) restricted to the eight spokes: reduction modulo 65521 attains rank **1280** at \((n,q)=(15,3)\). The old directness and twelve-overlap calculation in characteristic zero already give upper bound \(8R_2-12J_2=1280\), so the modular lower proves equality. A finite local kernel at either bottom grade is therefore not an actual hidden overlap.

The [companion verifier](verify-paper-ii-higher-center-jet-range.mjs) records exact factorial shift checks, finite jet pencils above **and at** the degree threshold, and invokes the three unchanged pinned modules for the exact finite cases. The underlying invariant-ring and path-minor inputs are classical as credited in the [critical-line proof](PAPER-II-TWO-CENTER-CRITICAL-LINES-2026-12-13.md#5-scientific-scope-and-comparisons). The proof establishes a genuinely larger original labelled rank range, but no external referee or publication-priority determination. The frozen manuscript remains unchanged, readiness B, and all physical mass-gap obligations are unaffected. Next distinguish actual residuals on \(q=3\delta\) from the filtered upper, or tackle separate chord descent without importing this eight-cut intersection theorem.
