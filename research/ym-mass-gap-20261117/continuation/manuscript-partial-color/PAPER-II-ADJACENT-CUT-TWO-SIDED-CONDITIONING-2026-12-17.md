# Paper II: exponential, not superexponential, conditioning of the adjacent literal-quarter pair

Track B. The [collinear witness](PAPER-II-ADJACENT-CUT-CONDITIONING-2026-12-17.md) provides the upper bound on the defect \(1-\|PQ\|\). This companion proves a uniform lower bound of the same exponential *class*, not the sharp constant, and gives a direct Racah proof of the adjacent intersection rank. Base efdd9a908739b06800fc68cba129345c315cf1d5. The six equal carriers have spin \(j=n/2\), \(n\ge1\), and \(P,Q\) are the soft \(12,13\) pair projections at pair spin \(\lfloor n/8\rfloor\) in their common invariant space. With constants independent of spin,
\[
   e^{-Cn}\ \le\ 1-\|PQ\|\ \le\ C'e^{-cn}.
\]
The operator norm is in the original physical intertwiner scalar product. This does not upgrade exact rank of all eleven cuts to an estimate for their entire noncommuting block.

## 1. Fiber geometry and exact extremal weight

Resolve the first three spin-\(j\) carriers by their common spin \(J\). The last three contribute a spectator multiplicity and the unique singlet coupling in \(V_{2J}\otimes V_{2J}\), so estimates on each Racah multiplicity fiber pass to the six-way invariant space without a loss in dimension. Use \(s=j+J\in\mathbb Z\), \(\ell=|n-s|\), \(h=\min(n,s)\), \(D=h-\ell+1\). The allowed spins \(p\) of pair 12 and \(q\) of pair 13 each run from \(\ell\) to \(h\). All labeling below is in spin, not highest weight.

Up to harmless row and column signs, the orthogonal recoupling matrix is
\[
 U_{pq}=\sqrt{(2p+1)(2q+1)}
       \begin{Bmatrix} j&j&p\\ j&J&q\end{Bmatrix}.
\]
For its first row \(p=\ell\), the factorial Racah sum [DLMF 34.4.2](https://dlmf.nist.gov/34.4.E2) contains precisely one term. Its lower indices are \(n+p,s+q,n+q,s+p\); its upper indices are \(n+s,n+p+q,s+p+q\). The largest lower and smallest upper both equal \(z=\max(n,s)+q\), since \(q\ge p=|n-s|\) and \(q\le\min(n,s)\). Thus all first-row entries are nonzero.

More quantitatively \(|U_{\ell q}|^2\ge e^{-C_0 n}\) uniformly, up to increasing \(C_0\). To see this, use the squared factorial formula including all four triangle factors, which cancels all square roots. Every factorial argument is in \([0,5n]\), and for \(0\le k\le5n\), \(k!=n^k\exp(O(n))\) uniformly, including \(0!\). Each squared triangle factor contributes a total exponent deficit of 1 in the powers of \(n\), irrespective of the spins. The combined denominator factorial indices of the single Racah summand add to \(\sum(z-a_i)+\sum(b_i-z)=z\) because \(\sum a_i=\sum b_i\), whereas the numerator has \(z+1\), for a net exponent \(2\) after squaring. The final algebraic deficit is only \(n^{-2}\), absorbed by the exponential constant. The nonnegative dimension factors \(2p+1,2q+1\) are at least one. There are no cancellations in the single term. This gives an exponential, not \(e^{-C n\log n}\), uniform bound even at the triangle endpoints.

## 2. Relative interpolation across the deleted range

In the \(p\)-basis the second Casimir \(J_{13}^2=2j(j+1)+2\mathbf J_1\cdot\mathbf J_3\) is tridiagonal: \(\mathbf J_1\) transforms as spin 1 under \(J_{12}\), so Clebsch–Gordan gives \(|p-p'|\le1\); \(\mathbf J_3\) leaves this pair spin untouched. Its offdiagonal steps are all nonzero because any zero would split the tridiagonal matrix, yielding an eigenvector with zero first coordinate in contradiction to the single-term first row and the simple spectrum \(q(q+1)\). The row recurrence therefore gives
\[
 U_{\ell+i,q}=U_{\ell q}\,\pi_i(x_q),\qquad
 x_q=\frac{q(q+1)}{n(n+1)},\qquad\deg\pi_i=i.
\]
This is the classical Racah polynomial property; see [DLMF §18.38](https://dlmf.nist.gov/18.38) and [Wilson 1980, Section 5](https://doi.org/10.1137/0511064) for the polynomial background. Here it is used for a quantitative relative-norm estimate, not a new orthogonal polynomial construction.

If a vector lies in the first \(m\) rows of the \(p\)-basis, its \(q\)-coordinates are \(U_{\ell q}H(x_q)\) for one polynomial of degree \(<m\), and \(\|v\|^2\le\sup_{[0,1]}|H|^2\) since the first-row squared weights sum to 1. If the \(q\)-range \(Q\) contains the first \(m_Q\) nodes and \(m+m_Q\le D\), take the highest \(m\) nodes outside \(Q\). For their Lagrange cardinal at node \(i\) numbered \(0,\ldots,m-1\), numerator factors have absolute value at most 1 on \([0,1]\); consecutive allowed spins give \(|x_q-x_{q'}|\ge |q-q'|^2/[n(n+1)]\). Thus
\[
 \sup|L_i|\le
 \frac{[n(n+1)]^{m-1}}{[i!(m-1-i)!]^2}
 \le e^{C_1n}.
\]
Use \(i!(m-1-i)!\ge(m-1)!/2^{m-1}\), Stirling's elementary lower bound and \(u\log(1/u)\le1/e\) for \(u\in(0,1]\); \(m=1\) is exact. Consequently the norm of any \(v\) in the \(p\)-soft range is at most \(e^{C_2 n}\|(1-Q)v\|\), by interpolation and the uniform lower weight just proved. The same polynomial argument gives exact intersection dimension \(\max(0,m+m_Q-D)\) for arbitrary initial cut lengths: complement conditions impose independent evaluations up to the degree count, since each node is distinct and each weight nonzero.

At the literal quarter, whenever \(m>0\), \(D\ge2m\) because \(h+\ell\ge n\) when \(s\le n\) (equality), and \(h+\ell\ge n\) when \(s\ge n\), whereas \(2\lfloor n/8\rfloor+1\le n\). Hence the lower estimate applies in all nonempty fibers. In the full space \(\|QP\|^2\le1-e^{-C_3 n}\); the relation \(1-\sqrt{1-u}\ge u/2\) gives the asserted lower bound after adjusting the constant. Combined with the prior collinear witness, it bounds the squared least singular value of the orthonormal two-range addition map from both sides.

## 3. Scope, prior comparison, checks

The factorial formula, polynomial identification, and interpolation are classical. The quantitative addition-map consequence for these actual literal cut ranges follows by combining endpoint weights with spaced nodes, not from the classical rank assertion alone. This is an exponential-class bound and a supported candidate extension, **not** a certified priority claim. It does not give a lower bound for the whole eleven-cut detector, its weighted relation complex, or any Wilson transfer energy. It cannot distinguish massless from massive dynamics: no dynamics or physical-limit source is used. The sharp exponential rate is still open. Frozen text and readiness B are unchanged.

[Exact finite checks](verify-adjacent-cut-two-sided-conditioning-2026-12-17.mjs): 630 fibers, 6,419 single-term and normalization checks, 6,419 polynomial interpolation checks and 3,045 high-tail minor ranks over the prime 65,521, independently evaluating full signed factorial sums on the retained finite fibers. These check indexing and nonzero minors; the analytic inequalities control all \(n\), not the finite computation.
