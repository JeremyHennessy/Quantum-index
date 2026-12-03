# Exact full invariant spectral enclosures for the interacting two-square Wilson graph

This concerns the **unconditioned** adjacent-square graph with one genuinely shared link, independent Haar in the two based holonomies, and \(H(t)=K-t(x+y)\) dimensionless in the unit-quaternion electric normalization. The physical Hilbert space is the simultaneous-conjugation invariants. These estimates are not the near-\(1.5\) fixed antipodal raw-prefix gap, which comes from a different conditional operator and a twice-round prefix metric.

An exact rational Feshbach inertia replay gives these outward intervals:
\[
\begin{array}{c|c|c|c|c}
 t &E_0& E_1 &\text{lowest exchange-odd level}&E_1-E_0\\ \hline
 3/4 &[-0.023444,-0.023423]&[11.989624,11.989645]&
 [11.992967,11.992988]&[12.013048,12.013088]\\
 3 &[-0.371583,-0.371558]&[11.836259,11.836284]&
 [11.887448,11.887473]&[12.207818,12.207866]\\
 4 &[-0.655970,-0.655943]&[11.711863,11.711890]&
 [11.799874,11.799901]&[12.367807,12.367859]
\end{array}
\]
The gap uses the exact rational endpoints before rounding. \(E_0\) is the simple positive-vacuum energy, \(E_1\) is the next level in the **entire physical Hilbert space**, and both are exchange-even in these three tests. E1 is below free 12, but the measured full invariant gap is above 12 at these same three nonzero couplings. No monotonicity in \(t\) is claimed.

## Exact cutoff and complement estimate

Write \(x=\operatorname{Re}A,\ y=\operatorname{Re}B,\ d=\operatorname{Im}A\cdot\operatorname{Im}B\). In the opposite shared-edge orientation the exact pair kinetic is
\[
 K=-3\Delta_A-3\Delta_B-\sum_{a=1}^3(\ell_A^a-r_B^a)^2.
\]
It commutes with the product Casimir \(\Lambda=-\Delta_A-\Delta_B\), and \(K\ge3\Lambda\). It and the equal-coupling potential commute with the exchange involution \((A,B)\mapsto(B^{-1},A^{-1})\). The involution interchanges \(x,y\) and fixes \(d\); invariance of the kinetic follows because shared left/right increments are exchanged and inverted, while each exclusive Casimir is unchanged. The positive unique ground is even by simplicity. Work in the even and odd physical subspaces separately.

The span \(P_N\) of monomials \(x^iy^jd^k\) with \(i+j+2k\le N\) is exactly the invariant part of the Peter--Weyl subspace \(n_A+n_B\le N\), where \(n_A,n_B\) are the two highest weights. Indeed each monomial is a polynomial of pair-coordinate bidegrees \(i+k,j+k\), so only labels of at most those individual degrees occur, by tensor-product addition with the fundamental. The invariant coefficient dimension in one label \((n_A,n_B)\) is \(\min(n_A,n_B)+1\): under conjugation the endomorphism representation of the highest-weight-\(n\) irreducible has one copy of each highest weight \(0,2,\dots,2n\), so the two endomorphism factors pair precisely on the common labels. Summing these dimensions agrees with the number of distinct monomials via the bijection \((i,j,k)\leftrightarrow(n_A=i+k,n_B=j+k,k)\). The monomials are independent because the invariant Haar Gram region has nonempty three-dimensional interior. This proves equality of the spaces and also proves the positive definiteness of any parity-adapted Gram matrix. Thus \(P_N\), understood as orthogonal projection, commutes with \(K\), and multiplication by \(x+y\) maps \(P_{N-1}\) into \(P_N\).

At cutoff \(N=5\), put \(Q=1-P_N\). More generally set \(j=\lfloor(N+1)/2\rfloor,\ k=\lceil(N+1)/2\rceil\); convexity of \(n(n+2)\) shows that the minimum of \(\Lambda\) on the full higher-label sector is \(j(j+2)+k(k+2)\). In either parity subspace this is a valid lower bound, not a claim of an attained minimum in both. Therefore \(QHQ\ge D I_Q\) for \(D=3[j(j+2)+k(k+2)]-2t\). All thresholds used satisfy \(s<D\).

## Bounded Feshbach correction confined to the top degree

Since \(Q(H-s)Q\) is positive and invertible, completing the quadratic form square gives the exact negative index of \(H-s\) as the negative index of the finite Schur form. Only the potential connects \(P_N\) to \(Q\). Because \(QV P_{N-1}=0\), its correction \(C_s\) is supported on the orthogonal last shell \(U=P_N-P_{N-1}\) and satisfies
\[
 0\ \le C_s=P_N VQ[Q(H-s)Q]^{-1} QVP_N
 \ \le \frac{4t^2}{D-s}\,U.
\]
Here \(V=-t(x+y)\) has supremum norm at most \(2t\). This is tighter than spending the same error on every finite mode. For matrices in the monomial basis the Gram matrix of \(U\) is \(G-G_{:,L}G_{L,L}^{-1}G_{L,:}\), where \(L\) indexes degrees through \(N-1\). Negative counts of the uncorrected finite compression and of the compression minus the upper correction bracket the true count strictly below \(s\). Counting uses strict negativity, so accidental exact zero eigenvalues do not invalidate the bracketing or require a spectral gap at intermediate probes.

The checker computes all forms exactly with the pair Haar moments and exact invariant electric operator supplied by the pinned rational trace pilot. It uses parity-symmetrized or antisymmetrized monomials, then exact rational symmetric congruence elimination (including pivots generated from a nonzero off-diagonal block if needed). Fixed integer-index bisection of the two eigenvalue counts produces lower and upper enclosures separately; the even first excited interval lies below the odd ground interval at every reported coupling. Replaying the rational gap difference and outward rounding is hard-checked. No rounded matrix eigensolver, high-sector truncation without an error estimate, or conditional-gap argument enters.

Run verify_full_invariant_inertia.py with the unchanged verify_rational_trace_pilot.py path as its only argument (Python 3 and SymPy). The pilot script SHA-256 is pinned; code validates all shown rational outward intervals after scaling by \(10^6\). This result is confined to the seven-link finite interacting graph, not asymptotic weak-bare or large-mesh control and not a continuum mass-gap proof.

## Higher-cutoff replay

A separate N=6 calculation with 28 exact bisection steps per bracket refines the same full invariant gaps to **[12.20784047, 12.20784067] at t=3** and **[12.36783595, 12.36783616] at t=4**. The exchange-even first excitation is still strictly below the odd ground at both points. As with N=5, the tail resolvent is bounded, not discarded. These intervals establish the ordering for these two points only, not monotonicity on an interval. The checker requires both the original brackets and this finer replay to match.
