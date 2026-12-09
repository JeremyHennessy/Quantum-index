# Seventeen simultaneous partial-color cuts from the same dual jet

December 9, 2026 UTC · Track B additive · characteristic zero. This extends the [thirteen-cut joint theorem](THIRTEEN-CUT-FUSED-CROSS-PAIRS-2026-12-08.md), with its original growing progression and the same full shifted graph image \(F\). The four additional actual pair ranges are \(24,34,25,35\); they enter **together** with \(02,03\). No unrelated lower bounds are added.

## 1. Three high-band derivative caps

On the original progression \(q\in10\mathbb Z_{>0}\), keep \(I=\{0,1,4,5\}\), \(J=\{2,3\}\), \(m=20q\), \(h=q/10\), \(n=32m\), \(p=28m\), \(R_0=2m+q+2h\) and \(L_0=19m+q-h\). In the \(r\)-th retained high \(23\) component (\(0\le r\le R_0\)), the spinor \(u\) has highest weight \(2n-2r\). Use the exact \(r\)-th transvectant, and diagonal evaluation, in the two \(J\) variables as in the prior theorem. If a vector lies in the actual cut range \(\mathcal P_{ij}=[ij]^p(\cdots)\) with \(i\in I\), \(j\in J\), every term differentiates \(j\) at most \(r\) times. Thus the fused form is divisible by \([iu]^{p-r}\). This proves an inclusion, not equality, for each actual cross range.

Fix \(u\) at infinity. Write \(A=t_0-t_5,\ B=t_1-t_5,\ C=t_4-t_5\). In the homogeneous ternary degree \(d=n+r\), put \(K_r=n-p+r\), \(\rho=K_r+1=d-p+1\). The three enlarged crossing spaces are the kernels of \(D_i^\rho\) with \(D_0=\partial_A\), \(D_4=\partial_C\), \(D_5=-(\partial_A+\partial_B+\partial_C)\). Indeed the bracket divisor leaves at most \(K_r\) degree in **the original unfused coordinate** \(t_i\). For \(i=5\), varying \(t_5\) with the other three coordinates fixed shifts all three differences; replacing this derivative by \(\partial_C\) would be erroneous.

Under the standard differential pairing between primal and dual homogeneous polynomials, the annihilators of these kernels in degree \(d\) are respectively the degree-\(d\) multiples of \(a^\rho,c^\rho,(a+b+c)^\rho\). This follows directly from \((\ker T)^\perp=\operatorname{im}T^*\) in finite dimension and the derivative/multiplication adjunction; overall signs are immaterial. Therefore
\[
H_r=a^\rho c^\rho(a+b+c)^\rho
\]
annihilates the sum of all six crossing cut images after multiplication by any homogeneous factor of the requisite degree.

## 2. The same factor pays all five retained bracket powers

The dual points of the other five \(I\) pairs \(01,04,05,14,15\) are respectively
\[
(1,-1,0),\quad (1,0,-1),\quad (1,0,0),\quad (0,1,-1),\quad (0,1,0).
\]
Each is on \(c=0\) or on \(a+b+c=0\). Hence \(H_r\) vanishes at each to order \(\rho=d-p+1\); every indicated multiple annihilates each degree-\(d\) pair-power subspace \(\ell^pS_{d-p}\). The classical inverse-system condition is used only for those five points; no directness of the individual spans is assumed. The two line factors already used in the thirteen-cut argument thus pay the \(4\)- and \(5\)-endpoint crossing caps **at no additional interpolation cost**.

Suppose \(F\) is in the sum of the proposed 17 ranges. Subtract its \(45\) summand (disjoint from \(J\)); all retained components remain in \(W_r=C^{L_0}S_{d-L_0}\). The four \(I\) triples and the \(23\) soft pair still have zero projection to this high band, by the same strict spectral label comparison. In the dual chart \(c=1\) around the point \([C]\), the factor \(c^\rho(a+b+c)^\rho\) becomes the unit \((1+a+b)^\rho\). Multiples of \(H_r\) can realize **every** differential coefficient test on \(W_r\) with \(A\)-degree at least \(\rho\): invert that unit through order \(d-L_0-\rho\), then homogenize the interpolant to degree \(d-3\rho\). The necessary comparison is \(L_0\ge2\rho\), the same inequality used before, uniformly in \(r\). If the requested jet order is negative there is no coefficient to test. Characteristic zero is used here for the perfect pairing and nonzero factorial factors.

All such tests vanish on the stated sum, so every high \(23\) component of \(F-\mathcal P_{45}\) still has \(A\)-degree at most \(K_r\), that is, the needed \([0u]^{p-r}\) divisor. This is the conclusion of the earlier Step 2 with four additional ranges and the **identical** cap. The rest of its argument applies without alteration: symmetric polarization of each fused coordinate and its \([23]^r\) factors put the retained high piece in the \(p\)-th power of the \(023\) triple ideal; the low complement is divisible by \([23]^{R_0+1}\). In the original chart the quotient for \(F\) is still \((\xi^{R_0+1},(z,\xi)^p,V^p)\). Its original common-factor, monic multiplication and two-tail jet proof forces \(F=0\).

## 3. Scope, checks and next mathematical question

This is 13 pair ranges (all but \(12,13\)) and four distinct triple cuts, counting complementary triples once. With \(B_{17}\) their actual sum, \(F\cap B_{17}=0\). Because \(F\subset\mathcal P_{02}+\mathcal P_{12}\) and \(\mathcal P_{02}\subset B_{17}\), adding the single pair 12 raises rank by at least the known \(\dim F=\Omega(q^3)\) lower estimate on the stated progression. It **cannot** be added as another zero-intersection cut. The chart exhibits why: the missing \(1\)-endpoint dual factor \(b^\rho\) is not a unit at \([C]\). No rank increment is asserted for 13; no complete rank and no new full-family survival percentage follow. Neutral representation counting is not a bound on the physical stress-trace source or a mass gap. The next structural question is a truly different quotient (or invariant-sector restriction) for the six mixed triples and the two \(1\)-endpoint pairs; do not optimize this interpolation budget further.

The [exact arithmetic fixture](verify-seventeen-cut-dual-jet.mjs) checks 5,250 translated point jets, 6,144 monomial directional-derivative adjunction comparisons, 15,466 inverse-jet coefficients, and 1,400 growing degree margins. It supports, but does not replace, the analytic proof. The classical antecedents are [Olver, Chapter 5 on transvectants](https://www.cambridge.org/core/books/abs/classical-invariant-theory/transvectants/F2AEF478F284CE3C389DF7AC2BC4BB14) and [Harbourne–Schenck–Seceleanu, Theorem 2.1.1 and Corollary 2.1.2, pp. 2–3](https://arxiv.org/pdf/1008.2377#page=2) for the bracket-power/fat-point dictionary. Neither cited result states this particular six-carrier simultaneous crossing conclusion. Specialized equivalence and scientific originality remain unresolved; a separate mathematical referee is pending. Frozen manuscript and readiness B unchanged.
