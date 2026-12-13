# Paper II: exact central rank at the literal quarter cutoff

December 13, 2026 UTC · additive internal Track B2 proof · exact base bbf1991b7e540e6d52731f03b54aba885c790c62. Keeps the original eleven cuts, actual two raised leaf labels, and the powered coefficient ring. The frozen manuscript is unchanged.

**Result.** In every literal-quarter grade admitted by the [two-raised-leaf theorem](PAPER-II-TWO-RAISED-LEAVES-2026-12-13.md), the remaining central coefficient map is injective. Thus the original common kernel has exactly the alternating matching count \(E\), in total and in each of the four center/leaf-swap characters. The [at-most-fourteen central debit](PAPER-II-CENTRAL-BOUNDARY-DEBIT-2026-12-13.md) is zero throughout that stated quarter scope. This is not a solution of arbitrary grades, all 25 cuts, a Hamiltonian estimate or a scientific priority claim.

For the proof take the same notation \(s=q+1,\ m=n-q,\ p=m+\delta,\ A=s-\delta,\ B=s-\varepsilon\) and the same admissibility margins
\(n\ge\max(7q+6-2\delta,6q+\max(\delta,\varepsilon)+4)\).
The exact powered detection at \(P_1\), the noncentral descent, and the localization argument taking the \(P_0\) fiber conclusion back to original invariants are unchanged. The new work closes the remaining \(P_0\) test with \(b=d=e_0,c=e_1\). The [proved row nesting](PAPER-II-CENTRAL-BOUNDARY-DEBIT-2026-12-13.md#2-parity-and-a-fixed-size-residual-test) reduces this to \(\varepsilon=0\), which is itself admitted whenever the original grade is.

## 1. Replace each actual output row strip by one polynomial

Fix an unpaid weight \(p-2A\le w<2q+3s-\delta\). Write \(a=w+2A-p+1\ge1\). Unknown coefficients \(c_{ij}\) have \(0\le i,j\le q\), \(u=i+j\), and \(r=w-u\); pad them by zero when \(r\notin[s+\delta,p-1]\). Do not add new inputs at exceptional exponents. For output \(r'\) set \(\ell=w+2A-r'\). The allowed \(r'\) give
\[
 a\le\ell\le n-4q+2\delta+a-4.
\]
For a row with second-exponent pair \(x,y\) write
\[
 Z=x+s+A,\qquad R=y+s+A=m+\ell-Z,\qquad 0\le x,y\le k_0=n-4s+\delta .
\]
Here \(x+y=m-2s-2A+\ell\) is the actual required total before this translation. In the expansion of the two moving derivatives let \(g,h\) be their respective deficits from all-\(\partial_1\), so \(g+h=\ell-u\), \(0\le g,h\le A\). The original second exponents before differentiation are \(X=Z-g,\ Y=R-h\). In the determinant expansion the binomial index is \(t=X-i\), and \(Y-j=m-t\). Since \(X,Y\ge s>q\) and \(X,Y\le n\) for these actual rows, all the displayed factorial manipulations hold on the entire selected strip. There is no continuation of a missing binomial coefficient through a zero denominator.

Divide each actual row by the nonzero factor \( (-1)^Z m!(n-Z)!(n-R)!\), also removing the output factorials if using normalized divided coordinates. The resulting row value is the following polynomial evaluated at the corresponding integer \(Z\):
\[
 F_\ell(Z)=\sum_{\substack{i,j,g,h\\i+j+g+h=\ell}}
 (-1)^{i+g}\,c_{ij}\binom Ag\binom Ah\,
 (Z-g)_{\underline i}(R-h)_{\underline j}
 (n-Z+1)^{\overline g}(n-R+1)^{\overline h}.                        \tag{1}
\]
Falling and rising products are distinguished by their bars. This follows from the original coefficient \((-1)^t\binom mt X!(n-X)!\,Y!(n-Y)!\) by gathering its factorial ratios. In particular \(F_\ell\) has degree at most \(\ell\).

For all \(\ell\in[a,2q+a]\), the output lies in the original \(a_1\)-truncation: the upper available \(\ell\) above suffices by \(n\ge6q+4-2\delta\). The count of actual integer \(x\) rows is the smaller of \(L+1,2k_0-L+1\), with \(L=m-2s-2A+\ell\), provided the latter is nonnegative. The first is \(\ell+n-5q-3+2\delta\), and the second equals \(n-3q-3-\ell\). Thus when
\[
                         n\ge 7q+2a+4                                   \tag{2}
\]
there are at least \(\ell+1\) genuine rows at every \(\ell\in[a,2q+a]\). In any kernel vector, all these polynomials vanish identically. This use of polynomial identity stays inside an actual coefficient rank test; it does not evaluate an original invariant at an artificial geometry.

## 2. Leading coefficients pay every corner moment, not just the first

In one term of (1), fix \(u,g,h\), with \(j=u-i\). Factor out \((-1)^u\) and the monic factors coming from the two rising products. Let \(Q_i(Z)\) be the remaining monic polynomial of degree \(u\). Its ratio when \(i\) increases by one and \(j\) decreases by one is
\[
          Q_{i+1}/Q_i=\frac{Z-g-i}{Z-m-g-i-1}.
\]
This uses \(R=m+\ell-Z\) and \(\ell=u+g+h\). The explicit \((-1)^g\) in (1) has canceled the sign from \((n-Z+1)^{\overline g}\), and \((-1)^j\) from the right falling product combines with \((-1)^i\) to give \((-1)^u\). These signs are important: discarding them gives a different polynomial argument.

Put \(q_i(Z)=Q_i(Z)/Q_0(Z)\), with the formal expansion at \(Z=\infty\). If \(\Delta\) is forward difference in \(i\), the ratio gives by induction
\[
 \Delta^t q_i(Z)=
    \frac{(m+1)^{\overline t}\,q_i(Z)}
         {(Z-m-g-i-1)_{\underline t}} .                             \tag{3}
\]
The induction step adds \(t\) to the numerator increment \(m+1\) when the shifted falling denominators are combined. Thus coefficients of \(Z^{-j}\) in \(q_i\) are polynomials in \(i\) of binomial degree at most \(j\), and the \(Z^{-t}\) coefficient has binomial-leading term \((m+1)^{\overline t}\binom it\). Indeed expand \(q_i=\sum_{j=0}^i\binom ij \Delta^j q_0\); the order of \(\Delta^j q_0\) is exactly \(Z^{-j}\) with the indicated leading coefficient. The rest of the term in (1), after the sign, is \(Z^\ell\) times a series with leading coefficient one and independent of \(i\).

Define the \(t\)-th corner moment polynomial
\[
 S_t(z)=\sum_{u=0}^{2q}(-1)^u z^u \sum_{i+j=u}\binom it c_{ij}.
\]
Suppose all earlier moments \(S_0,\ldots,S_{t-1}\) have vanished. The coefficient of \(Z^{\ell-t}\) in (1) then equals
\[
      (m+1)^{\overline t}
         [z^\ell]\big[(1+z)^{2A}S_t(z)\big],                       \tag{4}
\]
because every lower binomial coefficient in \(i\) has zero moment at its own total \(u\) and \(\sum_{g+h=\ell-u}\binom Ag\binom Ah=\binom{2A}{\ell-u}\). For \(\ell<t\) the coefficient in (4) is already zero since \(i\le u\le\ell<t\). For \(t=0\) no previous moment is needed.

Under (2) there are \(2q+1\) consecutive zero coefficients \(\ell=a,\ldots,2q+a\) of \((1+z)^{2A}S_t\), whose degree is at most \(2q+2A\). It has at most \(2A\) potentially nonzero coefficients. But a nonzero polynomial with \(s_0\) nonzero monomials cannot have a zero of order \(s_0\) at \(-1\): its first \(s_0\) derivative equations would be a nonsingular Vandermonde system in the distinct monomial exponents (the derivative rows are the falling-factorial basis). The displayed product is divisible by \((1+z)^{2A}\); it is therefore zero. This closes the induction on \(t\), through \(t=q\). At each total \(u\), the binomial moments recover every \(c_{ij}\) by the triangular matrix \(\binom it\), padded by zero as stated. Hence the actual powered test has zero kernel under (2).

## 3. Close the finite remainder exactly

Write \(n=8q+\zeta\) at quarter, \(0\le\zeta\le7\). Remaining weights satisfy \(a\le h=(5-\zeta-4\delta)_+\). If \(q\ge14\), then \(q+\zeta\ge2a+4\) even in the worst residue \(\delta=\zeta=0,a=5\); hence (2) always holds. If \(q<14\), retain only admitted \(\delta=0,1\), \(\zeta\le4\) and weights violating (2). The [finite exact arithmetic certificate](verify-paper-ii-central-quarter-exact-2026-12-13.mjs) enumerates precisely 42 such blocks, with 2,993 input columns and 20,402 actual output rows in total. Each block has full column rank over the prime field of order 10007 using the original powers and normalized row multipliers; all underlying factorial indices are below the prime. Nonzero modular minors imply full rational rank, hence the needed characteristic-zero injection. This is a finite proof of just the listed exceptions to the uniform polynomial argument, not inference over untested \(q\).

The existing detecting-prime and original descent steps therefore have no central debit at literal quarter, and the equivariant dimension formula is exact without modifying a historical proof. As a further analytical scope, any admitted nonquarter grade with \(n\ge7q+2h+4\), \(h=(8q+5-n-4\delta)_+\), now has zero central debit by (2) alone. No conclusion is drawn for other nonquarter grades or different cut families.

## 4. Attribution and scientific limits

The powered detecting-ring setup and matching relation were the earlier Paper II proof. [Gessel–Viennot, Theorem 1](https://sites.math.washington.edu/~billey/classes/561.fall.2019/past.articles/Gessel.Viennot.1985.pdf#page=2) supplies the earlier binomial path minors. Finite differences, the monomial-exponent Vandermonde argument, and modular rank are classical. The substantive new step is identifying the original missing output strips with the triangular corner moments (1)–(4), then proving that no such missing dimension exists at the admitted literal quarter cutoff. This establishes the exact named theorem, not priority in the literature. The fixed asymptotic quarter values and cubic wall are unchanged. The proof contains no Wilson Hamiltonian, scalar source, infrared or continuum assertion and would not distinguish an interacting mass gap from a gapless comparator. Internal scrutiny and exact arithmetic are not external peer review. Frozen manuscript and readiness B retained.
