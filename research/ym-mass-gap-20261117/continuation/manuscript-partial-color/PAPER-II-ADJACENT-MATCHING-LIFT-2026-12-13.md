# Paper II: cancel the original adjacent-chord defect by lifting four-spoke relations

December 13, 2026 UTC · Track B2 · exact base 31b7789bcabe3e167978ca02a40e124321d93879 · additive proof on the research branch. The frozen manuscript and readiness B remain unchanged.

**Theorem.** For six equal SU(2) highest weights \(n\), use the eight spokes from the centers \(X,Y\) to \(a,b,c,d\); the two adjacent leaf chords are \(ab,ac\). With inclusive soft cutoff \(K\), \(q=\lfloor K/2\rfloor\ge1\), the two genuine chord images modulo the eight spokes have zero intersection for every \(n\ge6q+4\). The original ten-cut rank is exactly
\[
                   10R_2-20J_2+4D_q .
\]
Adjoin the center cut \(XY\). At \(n\ge9q+8\), the previous powered-component central result gives the exact eleven-cut rank
\[
                   11R_2-22J_2+4D_q .
\]
These are ranges of the selected actual noncommuting projectors, not a vector-subspace inclusion–exclusion assumption. Here \(R_2=(n+1)(q+1)^2-q(q+1)(q+2)/2,\ J_2=(q+1)^2+q(q+1)(2q+1)/3,\ D_j=((j+1)^3+j+1)/2\). The ten-cut statement is exact throughout the growing quarter range, with limiting simultaneous-kernel fraction \(577/768\) there. The eleven-cut adjacent theorem has its own stronger sufficient integer threshold; the entire growing quarter range for those eleven is **not** claimed. Neither result identifies physical energies.

## 1. What is already known about an actual putative overlap

Put \(s=q+1,\ m=n-q\). In the original multigraded polynomial realization, \(U_{ij}\) is divisibility by the primitive bracket power \([ij]^m\), by ordinary multiplicity-free Clebsch–Gordan. Let \(S\) be the eight-spoke sum and \(S_{cd}\) its four spokes using \(c,d\). For an actual common class of \(U_{ab},U_{ac}\) modulo \(S\), write the two respective polynomial representatives \(A=[ab]^m P\) and \(B=[ac]^m Q\). The powers are coprime; the common \(a\)-degree is \(n\), so no literal common product of both powers exists in this degree.

By the [previous exact annihilator and pole-clearing proof](PAPER-II-ADJACENT-PRIMARY-CENTRAL-2026-12-13.md#4-what-remains-before-the-center-and-what-can-be-counted-now),
\[
                          [bd]^q A\in S_{cd}.                 \tag{1}
\]
Here the membership is actual original polynomial divisibility, with \(b,d\) each raised by \(q\), and every original spoke power held fixed. For clarity its ingredients are: the whole product of center directional powers annihilates \(S\), so its applied numerator for \(P\) would be divisible by \([ac]^m\); the available \(a\)-degree \(q+2s\) is too small. The single-chord endpoint and ordered tests then give opposite complementary four-spoke membership **over the leaf field** for \(P,Q\). The [row/column reassignment with height-one pole control](PAPER-II-ELEVEN-CUT-GLOBAL-DESCENT-2026-12-13.md#3-two-corner-lifting-bounded-denominator-and-actual-reassignment) upgrades the first representative to (1) after \([bd]^q\) clears the other representative. Its same-leaf exterior-degree threshold is \(n\ge6q+4\); the original corner bounds are applied to the original divided \(P\), before multiplying the scalar leaf bracket. In particular, neither of these facts independently permits cancellation of \([bd]\). The previous support statement only gave the potential locus \(d=0\).

The four-spoke quotient is extended freely over \(\mathbb C[a,b]\) as a polynomial module with coefficients a complex vector-space quotient in the remaining variables. Multiplication by the nonzero \([ab]^m\) is injective on this module. Thus (1) gives
\[
                          [bd]^q P\in S_{cd},                  \tag{2}
\]
now with the important small residual \(b\)-degree \(q\) in \(P\). Canceling the chord on the external coefficient slots is not canceling the internal–external bracket \([bd]\).

## 2. The exact bounded-degree four-spoke relation lemma

Fix the two center degrees \(n\), keep the same actual \(m,s\), and allow unequal degrees \(h_c,h_d\) in the two remaining leaves. Suppose
\[
              h_c<2m-s,\qquad h_d<2m-s.                         \tag{3}
\]
Then **every** original polynomial relation among \(Xc,Xd,Yc,Yd\) at these degrees consists of the two literal matching duplicates \((Xc,Yd)\) and \((Xd,Yc)\). Spectator variables may be arbitrary polynomial coefficients. No quotient by invariants is used in this lemma.

To prove it, let \(R_i=[Xi]^m r_i\), \(C_i=[Yi]^m c_i\), \(i=c,d\), be the four genuine terms with \(R_c+R_d+C_c+C_d=0\). Over the field of the leaf and spectator coordinates let \(B_i^Z=[Zi]^m V_{s-1}(Z)\). For each center \(Z\), the two spaces are independent because distinct primitive binary factors and \(2m>n\). Hence the projected \(X\)-row \(R_i\) belongs to the sum of the two \(Y\) families; similarly for each \(Y\)-column. This uses only an exact finite decomposition over the coefficient field.

Let \(j\) be the other leaf. Applying \((j\cdot\partial_Y)^s\) kills the \(j\)-family. The surviving \(i\)-part in degree \(n-s\) is divisible by \([Yi]^{m-s}\) by differentiation of its genuine initial bracket, even for its field coefficients. Since the operator commutes with \([Xi]^m\), divide this actual factor. The divisibility by \([Yi]^{m-s}\) then holds in the actual polynomial ring by primitivity and coprimeness. But the remaining \(i\)-degree is \(h_i-m<m-s\), by (3). The result must be zero. The kernel of \((j\cdot\partial_Y)^s\) in original degree \(n\) is exactly \(B_j^Y\); its restriction to \(B_i^Y\) is injective by independence. Thus the same-leaf cell is absent. The identical proof interchanging \(X,Y\) gives the two column conditions.

Consequently \(R_c\) is genuinely divisible by \([Yd]^m\) and \(R_d\) by \([Yc]^m\): lift field divisibility using the primitive determinant again. The row/column relation now separates into the two distinct generic mixed cells. It is exactly
\[
 R_c=[Xc]^m[Yd]^m T,\quad C_d=-[Xc]^m[Yd]^m T,\quad
 R_d=[Xd]^m[Yc]^m U,\quad C_c=-[Xd]^m[Yc]^m U
 \tag{4}
\]
with polynomial \(T,U\) by coprimeness. We did not assume a global free decomposition across \(c=d\) or at a vanishing spinor. The high-degree restriction really matters: at \(h_d\ge2m\), a genuine same-leaf relation from \([Xd]^m[Yd]^m\) is available and is not one of (4). This is an original polynomial adverse control, not merely a failed degree test.

## 3. Cancel the remaining bracket in the original degrees

Write \(z=[bd]\). We prove the single cancellation step \(z^tP\in S_{cd}\Longrightarrow z^{t-1}P\in S_{cd}\) for \(1\le t\le q\). Express \(z^tP\) as the sum of four actual terms of \(S_{cd}\) (using all relevant multihomogeneous components): \(b\)-degree \(q+t\), \(d\)-degree \(n+t\), \(c\)-degree \(n\), centers \(n,n\), spectator \(a\)-degree \(q\). Now substitute \(b=d\). The left side vanishes, giving an actual four-spoke relation of \(d\)-degree \(n+q+2t\le n+3q\), not just a generic field relation. Since \(2m-s=2n-3q-1\), both leaf degrees satisfy (3) for \(n\ge6q+2\), in particular throughout the theorem's original range.

By (4) the specialized terms come in two matched opposite pairs with polynomial coefficients \(T,U\). Their residual \(d\)-degree after the one \(d\)-bracket is \(n+q+2t-m=2(q+t)\). They admit actual bihomogeneous lifts of \(b\)-degree and \(d\)-degree each \(q+t\), preserving all other slot degrees. Indeed multiplication by specialization
\[
        V_{q+t}(b)\otimes V_{q+t}(d)\xrightarrow{\,b=d\,}V_{2(q+t)}(d)
\]
is onto: split each degree-\(2(q+t)\) monomial transversely into two degree-\((q+t)\) monomials and extend linearly. No equivariant choice is needed at this stage. The unchanged matched bracket factors give the same original row/column relation before substitution, with opposite signs, so subtract its lift from the four individual terms. Their sum is unchanged, and each adjusted term vanishes separately when \(b=d\).

For a bihomogeneous polynomial in \(b,d\), such vanishing implies divisibility by the genuine prime \(z=[bd]\): it vanishes whenever \(b=\tau d\) by homogeneity, and these points are dense in the rank-one hypersurface. Equivalently use the two-by-two determinantal kernel of the Segre parameterization. This is global polynomial divisibility, including the axes \(b=0\) or \(d=0\), not local cancellation. As \(z\) is coprime to every \(Xc,Xd,Yc,Yd\) bracket, division of each adjusted term by \(z\) preserves its prescribed whole spoke power. This gives the single cancellation step. Starting at (2) and descending to \(t=0\) proves \(P\in S_{cd}\). Averaging the final coefficients over the compact diagonal group yields exactly invariant representatives with the same powers and degrees. Therefore \(A\in S_{cd}\subseteq S\). The common class was zero.

The lift need not recover the original coefficients. For instance, at residual bidegree \((2,2)\), both \(b_0^2d_1^2\) and \(b_1^2d_0^2\) lift the same diagonal monomial; their difference is \([bd](b_0d_1+b_1d_0)\). The proof uses exactly this divisibility, not uniqueness of a lift.

We have proved injectivity for the specific power and allowed degree shifts of (2), not that the entire four-spoke quotient is free of origin torsion. The original obstruction's mechanism is paid by lifting all specialized relations in their allowed degree, rather than by an unproved blanket saturation at \(d=0\).

## 4. Rank consequences and independent controls

The established eight-spoke and one-chord ranks give \(\dim S=8R_2-12J_2\), and each adjacent chord has \(R_2\) total dimension and intersection \(4J_2-2D_q\) with \(S\). There is no excess joint image intersection by the proof above, so the ten-cut rank is \(10R_2-20J_2+4D_q\). Thus for \(K/n\to\rho<1/3\) its limiting kernel fraction is \(1-5\rho^2+49\rho^3/12\), in particular \(577/768\) at \(\rho=1/4\). This graph lacks the center cut. For the eleven-cut graph use the [independently established powered-component center marginal](PAPER-II-ADJACENT-PRIMARY-CENTRAL-2026-12-13.md#2-the-rank-one-leaf-locus-p_1) \(R_2-2J_2\) at \(n\ge9q+8\), giving the second formula. General growing quarter-scale central exactness is still open; the already certified finite quarter examples stand. The previously resolved disjoint-chord theorem is unchanged.

The [portable verification](verify-paper-ii-adjacent-matching-lift-2026-12-13.mjs) directly enumerates the original four-spoke coefficient monomials, not invariants only, and verifies a separate signed matrix rank in 25 true weight slices (5,620 columns), accounting for 42 matching relations. At \(h_d=2m\) it verifies the extra known same-leaf relation on the original monomial matrix. It also checks all 36,465 monomial polarizations at the tested orders against the diagonal substitution, and obtains new whole original invariant rank certificates in the analytic eleven-cut range using a separate bracket-evaluation path: 647 at \((n,q)=(17,1)\) and 2,183 at \((26,2)\). The first also agrees with an unsplit calculation at a different prime. The finite-field pivots are lower bounds in characteristic zero, combined with the independent analytic upper; neither modular kernel dimensions nor chart ranks are subtracted to establish the theorem.

## 5. Originality and scope

The unpowered graph-ideal setting of the four spokes is the four-cycle. [Herzog–Hibi–Hreinsdóttir–Kahle–Rauh, Theorem 3.2](https://arxiv.org/pdf/0909.4717#page=9) identifies its reduced-binomial prime setup, and [Jayanthan–Kumar–Sarkar, Theorem 3.6, PDF p. 11](https://arxiv.org/pdf/1910.01817#page=11) computes regularity for **ordinary ideal powers** of cycle binomial edge ideals. Ordinary powers include cross products and do not give the present syzygy classification of the four **individual** powered generators in their moving four separate weights. [Howard–Millson–Snowden–Vakil, Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3) provides the invariant presentation, not the fixed-degree adjacent overlap after the original eight projections. The polarization and Segre determinant identity are elementary known inputs; the bounded-degree matching relation and its lift proving the original adjacent rank are the specific nontrivial combination. Worldwide priority and separate complete independent referee review remain unresolved. The next algebraic test is the central contribution in the remaining growing quarter range, or an independent complete referee packet, not another unconstrained local quotient computation. No change to Track A, mass-gap status, frozen manuscript or readiness B.
