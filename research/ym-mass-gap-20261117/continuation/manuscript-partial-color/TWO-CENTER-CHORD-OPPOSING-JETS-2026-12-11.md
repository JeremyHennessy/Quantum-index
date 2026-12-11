# The physical chord overlap has only an explicit opposing-jet obstruction

December 11, 2026 UTC · Track B additive mathematical companion · base 222d2c87921356267feef933a25a55bec88807c6. Frozen manuscript and readiness B unchanged.

**Result.** For six equal highest weights \(n\), put \(q=\lfloor K/2\rfloor,\ m=n-q\), and assume \(n\geq6q+5\). For the actual eight-spoke sum \(S\) (centers \(X,Y\), four leaves \(a,b,c,d\)), adding a true leaf chord \(e=ab\) has
\[
 4J_2-2D_q \ \le\ \dim(S\cap U_e)\ \le\
 4J_2-2D_q+\binom{q+2}{3},
 \qquad D_q=((q+1)^3+q+1)/2 .
\]
The unproved extra physical overlap is now explicitly embedded into a space of **opposite collision jets** of dimension \(\binom{q+2}{3}\). The lower dimension is realized by the four disjoint spoke/chord intersections, counted with the two actual three-pair overlaps. After also adding the central pair, the true ten-cut rank is enclosed by
\[
 10R_2-17J_2+2D_q-\binom{q+2}{3}
 \ \le\ {\rm rank}_{10}\ \le\ 10R_2-17J_2+2D_q.
\]
The bounds agree at \(q=0\); finite modular witnesses combined with the analytic upper bound give equality with the **upper** rank in each of the eight verified examples in range, not an exact all-\(q\) theorem. Tested local models show why a mere fraction-field argument cannot close the remaining interval.

Write \(s=q+1\), \(R_2=(n+1)(q+1)^2-q(q+1)(q+2)/2\) and \(J_2=(q+1)^2+q(q+1)(2q+1)/3\) as in the [moving-diagonal theorem](TWO-CENTER-MOVING-DIAGONAL-AND-CHORD-2026-12-11.md). Pair spaces are invariant forms in their **actual** multigrade divisible by the corresponding determinant to exponent \(m\), by multiplicity-free Clebsch–Gordan. All descent, divisibility, decompositions and rank bounds here are in characteristic zero.

## 1. Remove both chord endpoints from the fractional spoke test

Let \(F\in U_e\cap S\) and set \(K_0=F/[ab]^m\). This is a polynomial invariant with degrees \((n,n,q,q,n,n)\), not a formal localization of the physical problem. At generic leaves, \(K_0\) is in the localized sum of the four X-spokes and four Y-spokes. Show first that the moving \(a\)-spoke can be removed in **both** centers.

Fix \(b,c,d\) over their rational function field. In each center quotient by the three fixed order-\(s\) osculating families. In the binary apolar dual this means multiply by the product of the three fixed dual forms to power \(s\), so the quotient identifies with binary degree \(N=n-3s\). Under this identification the image of the fourth center family is the ordinary order-\(s\) osculating family at \(a\) in degree \(N\): by coprimality at generic \(a\), a dual form times the fixed product is divisible by the moving dual form to power \(s\) exactly when that dual form itself is. The quotient acts with coefficients fixed as \(a\) varies. This is the standard binary apolar operation, not a numerical chart inversion depending on \(a\).

The doubly quotiented polynomial \(\bar K\) thus has degrees \((q,N,N)\) in \(a,X,Y\), and lies in the sum of the two moving \(a\)-families (each times the full space of the other center). Let
\[
 E_X=a_0\partial_{X_0}+a_1\partial_{X_1},\qquad
 E_Y=a_0\partial_{Y_0}+a_1\partial_{Y_1}.
\]
For each fixed nonzero \(a\), the kernel of \(E_X^s\) on binary degree \(N\) is exactly forms divisible by \([Xa]^{N-q}\): choose a basis with the direction \(a\) along one coordinate. The two-center condition is therefore exactly \(E_Y^s E_X^s\bar K=0\). It holds as a polynomial identity since it holds at generic \(a\).

On bidegree \((p,N)\) of the variables \((a,X)\), \(E_X\) is the raising operator for the ordinary root \(\mathfrak{sl}_2\) acting on the two slots. Its \(s\)-th power is injective when \(N-p\ge s\): the weight \(p-N\) is at most \(-s\), so every irrep reaching it also reaches its raised weight, with nonzero characteristic-zero coefficient. Apply first with \(p=q\), then with \(p=q+s=2q+1\) and \(Y\) still at degree \(N\). Both are injective when \(N\ge3q+2\), which is exactly \(n\ge6q+5\) for the first quotient. Hence \(\bar K=0\); only the fixed \(b,c,d\) spokes are needed over the field. Repeat while varying \(b\), quotienting only the \(c,d\) families. Now \(N=n-2s\) still meets the same test. Thus \(K_0\) lies in the generic four-spoke sum from \(Xc,Xd,Yc,Yd\). Nothing has been asserted about its membership in that physical four-spoke sum.

**Sharp local caution.** At \(N=3q+1\) the first arrow is injective, but the composite kernel has dimension \(q+1\). After the first arrow the \(a,Y\) bidegree is \((2q+1,3q+1)\); the only \(\mathfrak{sl}_2\) block killed by the second order-\(s\) raise is the one with maximum determinant exponent \(2q+1\). Such outputs are \([aY]^{2q+1}P(X,Y)\) of remaining degrees \((2q,q)\). The first-arrow image in the \((a,X)\) target contains exactly determinant indices \(0,\ldots,q\). For generic \(Y\) rotate \([aY]\) to \(a_0\). The first excluded transvectant (index \(q+1\)) vanishes iff \(\partial_{X_1}^{q+1}P=0\); then all higher ones vanish as well. This forces \(P=[XY]^q R(X)\) with \(R\) of degree \(q\), by primitive determinant divisibility. For \(q=0\) the target has no excluded index and this description still holds. The kernel is local, before the original leaf degrees and invariant conditions; it does not disprove the physical assertion at \(n=6q+4\).

## 2. Count the exact saturated space without discarding the true collision divisor

To describe all polynomial invariant \(K_0\) passing that generic four-spoke test, couple the degree-\(q\) slots \(a,b\). Their product decomposes with multiplicity one into external labels \(2j,\ 0\le j\le q\). The four-spoke membership depends only on \(X,Y,c,d\) and commutes with this decomposition. Use an auxiliary slot \(z\) of degree \(2j\); solve in actual multidegree \((n,n,n,n,2j)\) on \(X,Y,c,d,z\).

At \(c=(1,0),d=(0,1)\), a chart polynomial has coefficients indexed by the powers \(\alpha,\beta,\gamma\) of the first coordinates in \(X,Y,z\), with
\[
 \alpha+\beta+\gamma=n+j,\quad 0\le\alpha,\beta\le n,\quad 0\le\gamma\le 2j.
\]
This balance follows from the determinant character, or the diagonal torus. The four-spoke tests are the coordinate strips for \(\alpha\le q,\alpha\ge n-q,\beta\le q,\beta\ge n-q\). For fixed \(\gamma\), put \(k=j-\gamma\). The unrestricted \(\alpha\) interval has \(n+1-|k|\) entries and the interval where *both* center indices are strictly interior has \(n-2q-1-|k|\) entries. Thus the good support consists of two separate end intervals (corners), each of length \(q+1\). The total supported chart dimension is \(2(q+1)(2j+1)\).

To lift an invariant from this chart, substitute \(([Xd],[cX]),([Yd],[cY]),([zd],[cz])\) into its polynomial \(P\), then divide by \(\Delta^j\) with \(\Delta=[cd]\). Indeed the GL(2) determinant power for the invariant is \(2n+j\), while substituting the inverse frame into degrees \(X,Y,z\) costs \(2n+2j\). The balance gives exactly degree \(n+j\) each in \(c,d\) before division. The *only* possible obstruction to polynomiality is divisibility by \(\Delta^j\); it cannot be dropped because \(c,d\) were distinct on the first chart.

At the generic prime \((\Delta)\) take \(c=(1,0),d=(1,\Delta)\). This normalizes all generic points of the divisor after a unit scaling of \(d\) and a determinant-one change of frame over the height-one local ring; both preserve vanishing order. The substitution on each slot \(L\in\{X,Y,z\}\) is now \((\Delta L_0-L_1,L_1)\). The coefficient of \(\Delta^{u+v+w}X_0^uY_0^v z_0^w\), after stripping the complementary powers of the second coordinates and harmless signs independent of the input support, is the chart coefficient moment against
\(\binom{\alpha}{u}\binom{\beta}{v}\binom{\gamma}{w}\). Thus polynomial lifting requires precisely that all moments in \(\alpha,\gamma\) of total degree \(<j\) vanish (substitute \(\beta=n+j-\alpha-\gamma\); the binomial polynomials with \(v=0\) already span). These \(h_j=j(j+1)/2\) functionals are independent **even on either single corner**: a polynomial of degree \(<j\) vanishing there is zero in \(\alpha\) for each fixed \(\gamma\), by its \(q+1\) distinct values, and then its coefficients vanish at all \(2j+1\) values of \(\gamma\). This proves the saturated space has dimension
\[
 \sum_{j=0}^q\big(2(q+1)(2j+1)-h_j\big)
 =2(q+1)^3-\binom{q+2}{3}.
\]
The subspace with *separately* regular corners imposes the \(h_j\) conditions in each one, of dimension \(2(q+1)^3-2\binom{q+2}{3}\). Their quotient is exactly the independently specifiable \(h_j\)-moment vector on one corner, with its negative on the other, at each \(j\). This calculation pays polynomial lifting of the saturated candidate, but does not identify which of these regular invariants arise from the physical eight-spoke sum.

## 3. Identify the physical disjoint part and the remaining certificate

The exact physical sum \(L\) of \(U_e\cap U_{Xc},U_e\cap U_{Xd},U_e\cap U_{Yc},U_e\cap U_{Yd}\) is contained in the separately regular space after dividing by \([ab]^m\). Each term has one large good bracket and is confined to its corresponding corner: \(Xc,Yd\) give one, \(Xd,Yc\) the other. They are individually polynomial, so that corner's moments vanish on their own.

Each pair-of-disjoint-cuts intersection has dimension \(J_2\). The sum of the X terms is direct, as is the sum of the Y terms, by the two-point binary apolar test. The only overlap across X and Y consists of the two opposite assignments \((Xc,Yd)\) and \((Xd,Yc)\), each a triple of disjoint brackets after restoring the chord, with dimension \(D_q\). For the needed physical descent use the [earlier height-one two-center projection](TWO-CENTER-CUT-COLLISION-DESCENT-2026-12-11.md) on the divided invariant of multidegree \((n,n,q,q,n,n)\). The only moving-family prime is \([cd]\). On a same-leaf diagonal its numerator has degree \(n-2m+(2q+1)=4q+1-n<0\) in that leaf, so vanishes. Each opposite coefficient then descends from its polynomial row since its only possible pole had been the same prime, with no other component left in that row to cancel it. The two opposite components use independent localized cells, hence give an actual direct sum. This argument does not assume inclusion–exclusion for noncommuting projections. It proves \(\dim L=4J_2-2D_q=2(q+1)^3-2\binom{q+2}{3}\), exactly the separately regular dimension. Therefore the physical disjoint part **equals** the separately regular corner subspace.

By Section 1 the divided physical overlap lies between this subspace and the saturated one, hence its quotient embeds injectively into the opposing-moment vectors from Section 2. The earlier central-pair test adds exactly \(R_2-J_2\) after the eight arms and true chord; together with their exact arm rank \(8R_2-12J_2\) this yields the asserted rank interval. The next test is now whether a true physical decomposition in the original eight spokes forces the two corner moments individually to zero. In the declared interval, checking only cancellation of their **sum** leaves an exactly measured, nonzero excess for \(q>0\). No fourth mixed cut, uniform angle estimate, all-25-cut claim, or physical transfer-energy conclusion follows.

## 4. Attribution and verification

The binary quotient uses [Emsalem–Iarrobino inverse systems, Theorem I](https://staff.math.su.se/shapiro/ProblemSolving/IarrobinoI.pdf#page=9), in the form of adjoint multiplication by fixed perpendicular linear powers. The root-action injectivity and transvectants are standard \(\mathfrak{sl}_2\), not new representation theory. [Howard–Millson–Snowden–Vakil, Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3) proves the Segre cubic relation for symmetric six-point invariants; [Castravet, Theorem 1.4](https://arxiv.org/pdf/0705.0070#page=2) gives the Cox generators on the resolved space. The present statement calculates a specifically prescribed graph, bidegree and collision quotient; those general presentations explain how to pose it, not a quoted rank or moment formula for this graph. The [single-star chord calculation](EXACT-STAR-PLUS-LEAF-RANK-2026-12-04.md) is already internal prior work and is not reproduced by claiming two generic direct sums. [Draper–Gupta, §§3.2–3.3](https://arxiv.org/html/2610.23681v1#S3) construct anisotropic seams to measure SU(3) ground-state link-irrep and site-singlet probabilities for simulation truncation, not the dimension of a sum of SU(2) bracket-power subspaces at fixed carrier labels. Neither conclusion is substituted for the other. Classification: nontrivial extension of known inputs; scientific priority unresolved pending broader precise comparison and separate referee. The frozen manuscript is untouched.

[Verification](verify-two-center-chord-opposing-jets.mjs): 18 sparse exact finite-field differential-rank tests (including the \(q+1\) boundary kernel); 11 independent noncrossing chart projections for the saturated dimension through \(q=6\); eight genuine full graph finite ranks in the proved range and four exploratory modular cases one below it. The in-range modular lower rank and the analytic upper bound together certify the exact characteristic-zero ranks at those eight finite points, not at all \(q\). No external referee or publication claim.
