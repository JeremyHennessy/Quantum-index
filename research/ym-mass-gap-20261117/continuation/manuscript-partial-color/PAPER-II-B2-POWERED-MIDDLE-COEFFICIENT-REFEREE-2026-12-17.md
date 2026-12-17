# Paper II B.2: referee check of the literal powered origin middle block

December 17 UTC · exact base `852820b9ce8caf31b0e24f1a088d10bef24d23cc` · internally review [assembled B.2, A.3](PAPER-II-ELEVEN-CUT-ASSEMBLED-B2-2026-12-16.md), exact blob `7d5d4033812a219807605436cb27b62b3f436a25`. This pays the literal middle coefficient transfer and gives uniform integral saturation for that block alone. It neither certifies the entire graph in positive characteristic nor establishes priority for the whole theorem.

## 1. Derive the weighted polynomial from the actual powered map

Use the paper's q,s,A,m,P,delta and actual truncation by (a0^P,a1^P) in the b,c frame. Set d=b and use B=s first. Let i,j be input center second exponents, w the preserved second-exponent weight, and r_a=w−i−j the input a1 exponent. Pad coefficients c_ij by zero outside the actual powered range. Let g,h count deficits in the a1 derivative choices; for output a1 exponent r'_a put ell=w+2A−r'_a. Then i+j+g+h=ell, directly from r'_a=r_a+2A−g−h. Use the actual bracket [XY]=X0Y1−X1Y0, so the term with X1 index increased by k has sign (−1)^k. If x,y are the two output center second exponents, set Z=x+s+A, R=y+s+A, hence Z+R=m+ell. The two prederivative second exponents are Z−g and R−h, so k=Z−g−i and m−k=R−h−j. The two derivatives on the first center are of orders 2s+g and s+A−g; exchange g,h on the second. Since Z−g,R−h≥s>q at admitted rows, no missing binomial term has been restored at a negative k. The row multiplier obtained by factoring those four literal derivatives and the bracket binomial is

    (−1)^Z m! (n−Z)! (n−R)! / [x! y! (n−Z−2s)! (n−R−2s)!].

All factorials have nonnegative arguments at the actual rows, and at most n. What remains has coefficient (−1)^(i+g) binom(A,g)binom(A,h) multiplying exactly the paper's four falling/rising factors in F_ell. No dividing by a normal coordinate or extending the normal input support was used. For general B=s−epsilon, take the same x,y rows after fixed derivative removal; the original indices Z,R and the a exponent stay fixed. Only the two output first exponents increase by epsilon, and multiplying back their factorials makes the two operators' rows identical. This is rank transfer by explicit units, not substitution for the moving-power chart.

The counted rows are the integer solutions x+y=m−2s−2A+ell, 0≤x,y≤n−4s+delta. The minimum of the two lengths is exactly min(ell+n−5q−3+2delta,n−3q−3−ell). Under A.3's middle admission, the selected interval b_* through 2q+b_* has at least ell+1 distinct rows in every slice; since 0≤Z≤n, reduction at a prime greater than n preserves those distinct nodes.

## 2. Close the Newton transport via a classical known determinant

For fixed u=i+j,g,h, the i-dependent product becomes monic after extracting (−1)^j; write it Q_i. The consecutive ratio is (Z−g−i)/(Z−m−g−i−1), because the second falling-factorial term becomes a rising product. In the rational polynomial field set v_i=Q_i/Q_0. Taking a forward difference gives

    Delta^t v_i = (m+1)^(rising t) v_i / (Z−m−g−i−1)_(falling t).

For the induction, use d_i=Z−m−g−i−1: subtracting the consecutive ratios at step t changes the numerator by exactly m+1+t. Multiplication by Q_0 gives polynomial forward differences with degree u−t and leading coefficient (m+1)^(rising t), or zero when t>u. Discrete Newton expansion now shows that after lower binomial moments vanish, the coefficient of Z^(ell−t) in F_ell is exactly (m+1)^(rising t) times the ell-th coefficient of (1+z)^(2A) S_t(z); the two binomial sums in g,h convolve and all sign factors reduce to (−1)^(i+j). For ell<t, that coefficient is identically zero because a nonzero binom(i,t) requires i≥t.

Instead of the sparse-root argument, use the explicit square convolution minor with rows ell=b_*,…,b_*+2q and columns u=0,…,2q. Its entries are binom(2A,b_*+r−u). It is the transpose of [Krattenthaler, Advanced Determinant Calculus, Eq. (2.17), p. 11](https://www.mat.univie.ac.at/~slc/s/s42kratt.pdf#page=11) with a=b_*, b=2A−b_*, size 2q+1. Telescoping the box product gives

    product_{j=0}^{2q} j! (2A+j)! / [(b_*+j)! (2A−b_*+j)!].

This determinant is classical, not an original theorem. It is positive over Q and a unit modulo any prime >n, since 2A+2q≤n. The factors (m+1)^(rising t) for 0≤t≤q are units too. Thus the actual middle chart with the paper's analytic row margin admits the entire sequential Newton recovery over every field of characteristic zero or prime >n. At each total u the separate binomial moments recover c_ij: the first k+1 moments on any k+1 distinct first indices 0≤i≤q give the Vandermonde times the inverses of 0!,…,k!. The determinant argument works also at b_*=0 or 2A **if** the actual row budget is established there; no enlargement of the graph or admission is inferred.

In particular the integer coefficient matrix of the admitted specialized middle block is split injective over Z[1/n!]: by the modular result the gcd of its maximal minors has no prime divisor above n, and rank is full over Q, so Smith normal form over this localization has only unit nonzero factors. The bounded chart checks do not inspect the other local prime, any of the finite exception certificates, or A.2's noncentral polynomial descent; those remain distinct obligations. No claim is made about integral decompositions of the full SU(2) representation, where extra operations would have to be justified.

## 3. Verification and implications

The [literal-coefficient fixture](verify-paper-ii-powered-middle-coefficients-2026-12-17.mjs) checked 54,912 individual matrix entries in 968 actual rows, independently forming the four derivatives and the rescaled polynomial at prime 1009, and eliminated each full block. It covered five literal analytic tuples (20,0,1), (28,0,1), (48,1,1), (42,0,1), (64,1,1) in coordinates (n,delta,b_*). The symbolic derivation, determinant, and ring argument carry the all-margins statement. This certifies the specific A.3 middle handoff to the exact matching-graph assembly, not the remaining noncentral A.2 descent or publication priority. Paper I and assembled B.2 frozen bytes remain unchanged; readiness B. Next manuscript work should test the actual shifted exterior-divisor cancellation or its closest prior theorem, not another binomial determinant.
