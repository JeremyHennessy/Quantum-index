# Rank-local exceptional control for contractible plaquettes in an exact Wilson layer

December 9 UTC · Track A B/C/D1. The [adjoint winding-layer comparison](2026-12-09-wilson-adjoint-winding-layer.md) does not apply to elementary contractible plaquettes. On the **same actual conditioned Wilson layer**, they forget the entire closing transport and depend only on rotor gradients. We obtain a finite-cutoff determinant bound for their joint thermal prices and a source-weighted macroscopic rough-path rejection. These are real local plaquettes, not the complete normalized native trace. The bound does not control the signed connected covariance of their squared gradients even with every coefficient and volume fixed.

## 1. Exact conditional plaquettes and the projected Gaussian comparison

Use the original isotropic periodic Wilson measure and exactly the conditioning of the [previous layer note](2026-12-09-wilson-adjoint-winding-layer.md): the spatial links on time slices 0 and 1 are flat in the chosen frames, active only are the time links joining these slices, and all other fields are fixed. Under the original conditional probability the active \(S^3\) variables \(U_x\) form the actual classical \(O(4)\) nearest-neighbor ferromagnet. The spatial bond \(e=(x,y)\) on that layer indexes one contractible time-spatial plaquette with price
\[
   Q_e=\beta(1-\operatorname{Re}(U_x U_y^{-1}))
      =\tfrac12\,|\sqrt\beta(U_x-U_y)|^2 .
\]
This is the exact original Wilson price in this gauge, invariant as a plaquette trace. Neither it nor the law of all these prices depends on the closing reference transports \(H_x\) which changed the sign of the winding pair. A common rotor orientation has no direct quadratic term in these differences. Unlike a Pauli or Maxwell replacement this is an exact compact conditional calculation.

Write \(D\) for the oriented positive-direction incidence gradient and \(\Pi=D(D^*D)^\dagger D^*\) for the orthogonal projection onto its range. Apply the finite-volume [Fröhlich–Simon–Spencer Gaussian domination, Theorem 2.1 and its bond form (2.4′)](https://math.caltech.edu/SimonPapers/65.pdf#page=5) with original coupling \(\beta\) and real edge test field. For \(X=\sqrt\beta DU\) it gives \(E e^{\langle h,X\rangle}\le e^{\|h\|^2/2}\); replace \(h\) by its deterministic gradient projection, since \(X\) lies in that subspace coordinate by coordinate. Precisely,
\[
 E_\pi e^{\langle h,X\rangle}
 \le \exp\big(\langle h,(\Pi\otimes I_4)h\rangle/2\big).
\]
This is an mgf domination, not equality of distributions. All four color components can be tested at once; no independence of actual Wilson gradients is asserted.

For nonnegative edge weights \(w_e\), define \(W=\operatorname{diag}w\) and \(K=W^{1/2}\Pi W^{1/2}\). Use an **independent auxiliary standard Gaussian** to express \(\exp(\tfrac{t}{2}|W^{1/2}X|^2)\) as the average of a linear tilt, then take the last mgf bound and integrate the Gaussian. For \(0\le t\max w<1\) this yields
\[
 E_\pi e^{t\sum_e w_e Q_e}\le \det(I-tK)^{-2},\qquad
 \log E_\pi e^{t\sum_e w_e Q_e}
 \le\frac{2t\,\mathrm{Tr}\,K}{1-t\max w}.
\]
The factor two is four Gaussian components divided by two; the determinant only pays the active weighted range. On the cubic three-dimensional torus the diagonal of \(\Pi\) is \((|\mathcal V|-1)/(3|\mathcal V|)\) by translation and permutation symmetry, since its rank is \(|\mathcal V|-1\) among \(3|\mathcal V|\) oriented bonds. Thus \(\mathrm{Tr}\,K\le\frac13\sum w_e\), uniformly in the original spatial volume, actual period and coupling. This improves the volume-dependent use of a global Laplace bound and requires no uniform event that all gradients are small.

## 2. Pay the source on an exceptional path at physical distance

For a fixed finite signed local plaquette packet satisfying \(|F|\le A(1+\sum_{e\in S} Q_e)^k\) with actual deterministic normalization \(A\), choose \(C_k=\sup_{q\ge0}(1+q)^{2k}e^{-q/4}<\infty\). If \(T\) is any deterministic set of \(r\) distinct layer edges, then
\[
 E_\pi[|F|^2\,1_{\sum_{e\in T}Q_e\ge b}]
 \le A^2C_k \exp\big(-b/4+(|S|+r)/3\big).
\]
Indeed use weight \((1_S+1_T)/4\) with \(t=1\) so its largest value is at most one half, and retain the exact trace bound; overlap is allowed. In particular for a self-avoiding path of length \(r\) with at least \(\eta r\) links of **unscaled** price at least \(\delta>0\), choose \(b=\beta\eta\delta r\). On a transverse torus of side \(N\) there are at most \(6N^3 5^{r-1}\) such ordered paths of length \(r\). The source-weighted expectation of their union over \(r\ge\ell/a\), including paths chosen after seeing the field, is bounded for sufficiently large \(\beta\) by
\[
    C_k' A^2 e^{|S|/3}N^3
    \exp\!\left[-\big(\beta\eta\delta/4-1/3-\log5\big)\lceil\ell/a\rceil\right].
\]
The geometric tail constant can be taken independent of \(N\) once the coefficient in parentheses is at least 1. It pays such a rough fraction at fixed physical distance \(\ell>0\) on this **exact conditioned** layer even for polynomially growing \(A\) and \(\beta\) growing only logarithmically. It does **not** pay paths with only thermal-sized prices \(\asymp1/\beta\) unless their threshold actually beats the path entropy in the displayed bound. It cannot be applied to an arbitrary native packet without proving its polynomial domination, and it covers no arbitrary nonflat exterior orientation.

## 3. Why these estimates do not yet pay the physical covariance

Although the linear covariance is a positive operator bounded by \(\Pi\otimes I_4\), it is not legitimate to differentiate the Gaussian upper mgf twice in the edge **prices** after subtracting the two separate one-source terms. The upper bounds on the three logarithms do not give their signed difference. There is an exact comparator: let \(Z\) be a centered Gaussian gradient field with covariance \(\Pi\otimes I_4\), and multiply the entire field by an independent shared \(R\in\{0,1\}\) with probability \(p\in(0,1)\) of one. Every linear-tilt and positive-quadratic determinant upper bound above still holds for \(RZ\). For two separated local squared gradient energies the connected covariance in the mixture is
\[
  p\,\operatorname{Cov}_G(Q_e,Q_f)+p(1-p)E_G Q_e E_G Q_f .
\]
The first term is nonnegative by the Gaussian square calculation; the second stays bounded away from zero, independently of separation, since \(E_G Q_e=2\Pi_{ee}\). This is a countermodel to the proposed inference from domination alone, not a conditional Wilson field or a physical estimate. It retains precisely the shared scale that must be controlled after sign subtraction. Stronger weak-temperature input exists for selected infinite-volume states: [Giuliani–Ott, Theorem 1.3](https://arxiv.org/pdf/2302.07299#page=3) proves low-temperature expansions of polynomial correlations after taking the infinite-volume and field-selection limits. Its limiting state and temperature remainders do not supply here a bound on distance of order \(a^{-1}\) in the actual finite periodic layer, much less the full four-dimensional exterior average at \(\beta\asymp\log(1/a)\).

This advances only the contractible **conditional exceptional budget**. The real remaining issue is control of centered quadratic/neutral fluctuations on the typical field and their actual correlated exterior distribution with the physical source normalization. The next step must use genuinely signed dynamics or an original-law covariance estimate, not another Gaussian envelope for positive absolute prices. The Ward moment, the requested inverse-5/2 moment and the full mass gap are not upgraded.

[Checks](verify-wilson-contractible-layer-exception.mjs): 590 finite graph projector identities, 240 weighted traces, 960 rank-local determinant bounds, and 38 pairs of exact common-scale mixture controls. Computational fixtures support the algebra, not the infrared theorem or the Yang–Mills limit.
