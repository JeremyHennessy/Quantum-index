# Powered central detection, with one fewer interpolation row in the antisymmetric sector

December 15, 2026 UTC · Paper II internal proof reconstruction · base 487a75dee0e5afa89554b0d8c4bbfe2371d3356c.

**Result.** Reconstructs the literal powered-center argument of Appendix A.3 of the [eleven-cut manuscript](PAPER-II-ELEVEN-CUT-MANUSCRIPT-2026-12-14.md#appendix-a-analytic-full-rank-proof). The central intersection adds no relations beyond its two literal chord intersections in the analytic range, using the finite certificates for its named exceptions. In the middle \(P_0\) blocks the antisymmetric input sector is proved injective **one row earlier** than the manuscript's common criterion, independently removing the need for 410 computational columns across eleven boundary cases. A separate parity-split computation recovers all 2,993 exceptional columns over a different field. The proof does not replace the finite 37 weighted onset or 40 full-chain small-onset certificates, does not cover the enlarged cutoff, and makes no external originality claim.

## 1. Detect in the powered ring, before taking invariants

Write \(q=\lfloor n/8\rfloor\ge1\), \(m=n-q\), \(s=q+1\), \(A=s-\delta\), \(B=s-\varepsilon\), \(p=m+\delta\); the leaf degrees are \(n+2\delta,n,n,n+2\varepsilon\), in slots \(a,b,c,d\). In this note the symbol \(B\) is a binary jet length, not a physical period. Assume \(0\le\delta,\varepsilon\le q\) and \(n\ge\max(7q+6-2\delta,6q+\max(\delta,\varepsilon)+4)\). For either center \(Z\) use \(T_Z=E_{a,Z}^A E_{b,Z}^{s}E_{c,Z}^{s}E_{d,Z}^{B}\) with \(E_{u,Z}=u\cdot\partial_Z\). Each spoke is killed since differentiation in its own direction leaves its bracket invariant and exhausts the residual center degree. The two chord terms remain in \(I=([ab]^p,[ac]^p)\) after any center derivative. Consequently every actual central relation \([XY]^mH\), where \(H\) has center degrees \(q,q\), satisfies \(T_X T_Y([XY]^mH)=0\bmod I\).

Work in the full polynomial ring. The distinct brackets are prime and coprime, so their powers form a regular sequence: if the second power multiplied by \(g\) is divisible by the first, the first already divides \(g\). The complete intersection is unmixed ([Stacks, regular-sequence complete intersection](https://stacks.math.columbia.edu/tag/09Q0)); its only minimal primes are \(P_0=(a_0,a_1)\) and the rank-one determinantal ideal \(P_1=([ab],[ac],[bc])\). This follows by separating \(a=0\) and \(a\ne0\); the rank-one determinantal variety is irreducible, as parametrized by a common column times three scalars, and has codimension two. If a class is zero at both associated primes, it is zero in the powered quotient: a nonzero generated cyclic submodule would have an associated prime of the ambient quotient. This is not radical membership.

At \(P_1\) choose the frame where \(a=b=c=e_0,d=e_1\) only for the **residue** rank calculation. The two prederivative second-exponent ranges are \([B,n-t]\), \(t=A+2s\). For each total \(i+j\), use the translated rows \((i+t,j+m-t)\) for the consecutive admissible \(i\). Here \(m\ge2t\), \(t\ge B\) and \(q+m=n\), giving both edges of the rectangle. After removing nonzero factorial/sign row and column scales the square matrix is \(\binom m{t+i-i'}\). The determinant is positive: directed paths from \((0,i')\) to \((m,i+t)\) use steps \((1,0),(1,1)\); the order-preserving matching admits a family of parallel vertical translates of one path. The first shared-vertex involution eliminates intersections, and no other matching preserves order. This is the classical [Gessel–Viennot binomial determinant argument](https://doi.org/10.1016/0001-8708(85)90121-5), not claimed as new. Nonzero residue minor means a unit minor in the local powered ring, so no normal jets have been dropped. Outside these analytic margins the manuscript's weighted \(P_1\) domain is required: an unrestricted residue kernel lifts via the socle \(u^{p-1}v^{p-1}\), so considering higher free jets cannot repair it.

## 2. The genuine powered \(P_0\) rows and outer wedges

At \(P_0\), invert \([bc]\) and use \(b=e_0,c=e_1\). The true ideal becomes \((a_0^p,a_1^p)\) over the leaf coefficient field. Testing \(d=b\) only certifies a nonzero specialized minor, hence a nonzero generic minor. At \(B=s\) the fixed derivatives in each center are \(\partial_0^{2s}\partial_1^s\) after the \(A\) moving derivatives. If \(B<s\), only the number of \(\partial_0\)'s decreases by \(s-B\). Every old admissible output row (same second exponent and same \(a_1\) exponent) is still present; its coefficients are identical after undoing its output factorial. Thus an injectivity test at \(B=s\) proves the assertion for smaller \(B\), not by specializing or dropping the \(d\) degree of \(H\).

Let \(r,r'\) denote the input and output exponents of \(a_1\); actual admissible ranges are \(s+\delta\le r\le p-1\) and \(3s-\delta\le r'\le p-1\), obtained by keeping both \(a\) exponents below \(p\) before and after the \(2A\) moving derivatives. Use conserved row-block weight \(w=r+i+j\), where \(i,j\) are the input center second exponents. Put \(u=i+j\). In the high wedge \(w\ge2q+3s-\delta\), select \(r'=w-u\). Only totals \(\ge u\) can contribute, and total \(u\) selects exclusively moving \(\partial_0\). Descend in u, using the consecutive translated minors with \(t=A+2s\) in the prederivative rectangle \([s,n-t]\). In the low wedge \(w\le p-2A-1\) select \(r'=w-u+2A\); here only totals \(\le u\) contribute and equality selects exclusively moving \(\partial_1\). Ascend in u using translation \(t=2s\) in \([s+A,n-2s]\). The actual bounds on \(r'\) and the selected prederivative rows follow from the input range and the declared analytic margins. Input \(r=w-u\) depends only on u, so every nonempty selected total block has consecutive \(i\)-columns. This pays the wedges without interpolating unused rows.

## 3. Exact middle-strip polynomial and reflection

For the remaining w put \(b_*=w+2A-p+1\), \(\ell=w+2A-r'\), \(k=n-4s+\delta\). Pad \(c_{ij}\) by zero outside the actual input. If \(x,y\) are the output second exponents, then \(x+y=m-2s-2A+\ell\) and \(0\le x,y\le k\). Set \(Z=x+s+A\), \(R=m+\ell-Z\). For moving deficits \(g,h\in[0,A]\) with \(i+j+g+h=\ell\), the prederivative exponents are \(Z-g,R-h\). They are inside their native slots and all row factorials needed below are nonzero. Directly expanding the actual bracket gives sign \((-1)^{Z-g-i}\) with binomial lower index \(Z-g-i\). Divide the coefficient by the common row factor
\[
 (-1)^Z\,m!(n-Z)!(n-R)!/[x!(k-x)!\,y!(k-y)!].
\]
The normalized polynomial is
\[
 F_\ell(Z)=\sum_{i+j+g+h=\ell}c_{ij}(-1)^{i+g}\binom{A}{g}\binom{A}{h}
  (Z-g)_{\underline i}(R-h)_{\underline j}
  (n-Z+1)^{\overline g}(n-R+1)^{\overline h}.
\]
Every summand has degree at most \(\ell\). For \(\ell=b_*,\ldots,b_*+2q\), the admitted row count is
\[
 \min(\ell+n-5q-3+2\delta,\ n-3q-3-\ell).
\]
This follows by intersecting \(x\in[0,k]\) with \(m-2s-2A+\ell-x\in[0,k]\). The selected \(r'\) runs from \(p-1\) down to \(p-1-2q\), admissible since \(n\ge6q+4-2\delta\).

**New saving.** Split \(c_{ji}=\xi c_{ij}\), \(\xi=\pm1\). Reflection \(Z\leftrightarrow R\) swaps \(i,j\) and \(g,h\), hence changes \(F_\ell\) by \(\xi(-1)^\ell\). In the antisymmetric input sector \(\xi=-1\), \(F_\ell\) has degree \(\le\ell-1\) (polynomial parity about \((m+\ell)/2\)); it needs only \(\ell\) distinct nodes. Thus \(n\ge7q+2b_*+3\) suffices in that sector. Symmetric input still needs the original \(+4\) bound in this argument. No claim that the entire literal filtered complex has the parity of this single input block.

## 4. Probability-free binomial inversion and the missing middle

For fixed \(u,g,h\) take the \(i\)-dependent part as the monic degree-u polynomial \(Q_i=(-1)^{u-i}(Z-g)_{\underline i}(R-h)_{\underline{u-i}}\). The ratio \(v_{i+1}/v_i=(Z-g-i)/(Z-m-g-i-1)\), \(v_i=Q_i/Q_0\), implies by direct induction
\[
 \Delta_i^j v_i=\frac{(m+1)^{\overline j}v_i}{(Z-m-g-i-1)_{\underline j}} .
\]
Thus \(\Delta_i^j Q_i\) has degree at most \(u-j\) with leading coefficient \((m+1)^{\overline j}\). Expand \(Q_i\) in the discrete Newton basis \(\binom{i}{j}\). After lower binomial moments at **each** \(u\) have vanished, the coefficient of \(Z^{\ell-j}\) in \(F_\ell\) is
\[
  (m+1)^{\overline j}[z^\ell](1+z)^{2A}
  \sum_{i,j'}(-1)^{i+j'}\binom{i}{j}c_{ij'} z^{i+j'} .
\]
Here the sign from the rising \(n-Z\) term cancels the remaining \((-1)^g\); the two binomial weights sum by convolution to \((1+z)^{2A}\). Terms of degree \(<j\) contribute zero. This reconstruction uses the literal row-normalized coefficients, not numerical interpolation at field points.

If all the admitted \(F_\ell\) vanish identically after the row-count test, the displayed product polynomial has \(2q+1\) consecutive zero coefficients. Its degree is \(\le2q+2A\) and the whole interval lies inside its coefficient range, because \(1\le b_*\le(8q+5-n-4\delta)_+<2A\). So at most \(2A\) monomials can remain. A nonzero polynomial with k distinct exponents cannot vanish to order k at \(-1\): the first k derivative equations have a nonzero falling-factorial Vandermonde after scaling. The product is divisible by \((1+z)^{2A}\); it is therefore identically zero. Induct on the binomial moment index from 0 through q and invert the triangular binomial basis at each u. This eliminates the kernel in the proven rectangles, including the 11 extra antisymmetric sectors.

## 5. Finite checks, scope, and next decision

The [new split-field check](verify-paper-ii-powered-central-parity-2026-12-15.mjs) enumerates the exact 42 middle exceptions from the degree inequalities and works over the prime 32749 instead of the two prior 42-block primes. The computation verifies the reflection sign on coefficient rows, then eliminates the symmetric and antisymmetric columns separately in genuine orbit representatives; one row pair representative suffices because its partner is fixed by parity and odd characteristic. All 1,667 symmetric and 1,326 antisymmetric columns have full rank, with 20,402 paired rows in total. The new characteristic-zero saving covers 410 antisymmetric columns, leaving 2,583 columns requiring the finite checks in this approach. Row-count fixtures cover 6,690 intervals. The existing 37 weighted onset and 40 small full-chain references remain separate; a fresh full replay of the 37-case divided-power script was not completed in this cycle.

After both detecting primes, write \(H=[ab]^pH_1+[ac]^pH_2\) in the polynomial ring, take its literal multigrade, and average over SU(2) to keep invariants. Multiplication back by \([XY]^m\) gives exactly the two actual chord intersections. Their intersection is zero because \(2p>n+2\delta\) at a. This supplies the central dependency for the [filtration](PAPER-II-ELEVEN-CUT-MANUSCRIPT-2026-12-14.md#a4-finish-by-a-filtration-of-actual-complexes), alongside previously checked noncentral descent. It does not remove the real [enlarged-cut homology](PAPER-II-FULL-ENLARGED-CUT-HOMOLOGY-2026-12-15.md). The final threshold and original paper are unchanged; readiness B and independent external priority remain open.

**Next:** independently compare the actual filtered matching-complex exactness with the closest theorem on powered bracket ideals, not just the classical dimensions or binomial minors; separately reconcile the symmetry signs and full small-onset assembly.
