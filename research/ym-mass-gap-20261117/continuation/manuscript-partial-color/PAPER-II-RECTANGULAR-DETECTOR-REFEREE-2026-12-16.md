# Independent audit of the rectangular powered-bracket detector

2026-12-16 UTC · Track B · Paper II revision B.2 Appendix C.3. Partial internal referee result; no scientific priority claim.

**Conclusion.** The equal-label detector used for the eleven-cut **local link** is valid. The unrestricted unequal-label detector has an exact threshold, which is stronger than a bound based only on the two same-axis derivative sums. These results do not certify the full four-leaf range proof in Appendix A or the finite complement.

## Statement and sharp criterion

Over characteristic zero, let \(m,p,q,a,b,c,d\) be nonnegative integers. Map a bihomogeneous binary polynomial \(H\) of degrees \((p,q)\) to
\[
  \partial_{X_0}^a\partial_{X_1}^b\partial_{Y_0}^c\partial_{Y_1}^d([XY]^m H).
\]
The map is injective if and only if
\[
  m\ge \max\{a+c,\ b+d,\ a+b-(p-q)_+,\ c+d-(q-p)_+\}.
\]
No invariance or generic coefficient assumption is used. In the actual link application \(p=q\), \(a=c=s=p+1\) and \(b=d=B\le s\). The condition becomes \(m\ge2s\), safely satisfied by the actual link. At \(m=2s-1\), the whole kernel has dimension \(p+1\) for \(B<s\), or \(2p+1\) for \(B=s\). These losses concern the unrestricted coefficient test, not the actual invariant at a changed cutoff.

## Reconstruction and sharpness

Let \(u\) be the total second exponent in \(H\). Write \(I=\max(0,u-q)\), \(J=\min(p,u)\). Its monomials have \(X_1\) exponent \(i\) in \([I,J]\). With \(x\) the \(X_1\) exponent after multiplication but before differentiation, the output row range is
\[
 L=\max(b,u-q+c),\qquad U=\min(m+p-a,m+u-d).
\]
Literal expansion gives the matrix \(\binom{m}{x-i}\) after multiplying rows and columns by nonzero factors (including the derivative factorials). Distinct \(u\) give different output weights. To have full column rank, necessarily \(U-L\ge J-I,\ L\le I+m,\ U\ge J\). These suffice: choose consecutive rows starting in \([L,U-(J-I)]\cap[I,I+m]\), which is nonempty by these three inequalities. The resulting square binomial minor has positive determinant by the nonintersecting-path determinant: after tail-switch cancellation choose the same \(x_0-I\) upward times for the successive source levels. The minor theorem is classical [Gessel–Viennot, Theorem 1](https://sites.math.washington.edu/~billey/classes/561.fall.2019/past.articles/Gessel.Viennot.1985.pdf#page=2); it is not a novel lemma of the manuscript.

For \(0\le u\le p+q\) write \(w=J-I\). Directly from the two endpoints, \(\max w=\min(p,q)\), \(\max(u+w)=p+q\), and \(\max(w-u)=0\), attained respectively at \(u=\min(p,q),p+q,0\). Expanding the condition \(U-L\ge w\) over its four endpoint pairs and using these maxima gives exactly the four claimed budgets, with necessity since each maximum is attained. The two other conditions follow from the bounds: \(b,c,a,d\le m\) (from same-axis budgets), \(u-q\le I\), \(J\le p\), \(J\le u\). For example \(p=q=2,a=b=2,c=d=0,m=2\) satisfies the two same-axis constraints but not the \(X\)-center constraint. There is no negative output degree at the counterexample. In the weight \(u=2\) at most one row survives for three columns.

For the symmetric first-failure case \(m=2s-1\), the row count is exactly \(2p-u\) for every \(u\ge p\), versus \(2p-u+1\) columns, while the edge-support rank bounds never reduce it below the row count. For \(u<p\), if \(B=s\) the row count is \(u\) for \(u+1\) columns, with the same support check; if \(B\le s-1\), the four row-count inequalities and both support inequalities pass, giving full rank. Below the full-column regime, the assertion that row count is attained follows by taking that many consecutive columns, with starting offset in \([0,m]\), by the same interval intersection. This proves both nullities rather than just the loss at \(u=p\).

[Independent exact arithmetic](verify-paper-ii-powered-bracket-threshold-2026-12-16.mjs) builds literal monomials with binomial coefficients and derivative factorials and eliminates integer rows over the rationals. It checked 24,576 unequal parameter cases and 135 first-failure nullities, without using the rectangle formula to compute ranks.

## Dependency and priority ledger

* Actual pair ranges and primitive powers: ordinary two-carrier fusion and Gauss divisibility. Not re-proved here.
* Appendix C.3: the classical binomial minor is the input. Taking the maximum over all input weights is a direct consequence, not a separate novelty claim. The new explicit unequal formula helps audit any proposed change of weights but does not extend the actual lattice theorem.
* Appendix C.2: this removes the central-part detector question for the two leaf-chord links. The separate field-to-polynomial lifting and off-diagonal spoke argument remain necessary.
* Appendix A and finite closure: still separate. In particular a two-leaf determinant cannot certify the four-leaf central quotient, and neither local link exactness alone nor the full alternating count alone certifies hereditary exactness.
* Paper II readiness B remains. No change to the frozen manuscript, physical proof status, or publication permission.
