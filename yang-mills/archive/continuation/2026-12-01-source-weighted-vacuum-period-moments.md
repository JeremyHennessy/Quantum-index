# Source-weighted vacuum bounds from finitely many Euclidean periods

The [trace purity certificate](2026-12-01-trace-purity-vacuum-curvature-certificate.md) can fail to be useful when unobserved states make the global trace large. This note provides a form which uses only the positive separated **source** weights, and an exact limit on what finitely many period samples alone can certify.

Fix one spatial Wilson regulator. Let \(U=T/\Lambda\) use the same actual physical transfer and its top normalization throughout. At a fixed separated admissible lag t, let \(H_P(t)\) be the positive reflection-matched curvature matrix of the two pinned raw insertions. Here assume \(U\), or sufficient control of \(\Lambda\) to form its trace factors, is available. Take \(P_j=P_0+j\tau\) with a common increment \(\tau>0\) in transfer units. Put \(A_j=Z_{P_j}H_{P_j}(t)\), \(Z_P=\operatorname{Tr}U^P\). The Lehmann row expansion at fixed t is the matrix moment sequence
\[
A_j=\int_{[0,1]}x^j\,d\mathsf M_t(x),\qquad
 x_i=U_i^\tau,\qquad \mathsf M_t(\{1\})=H_{\rm vac}(t).
\]
Each row has a positive-semidefinite matrix summing its outgoing mark weights at \(P_0\), including the common nonnegative curvature multiplier. The operator and the fixed separation offsets must be the same at all queried periods. This representation describes filtering **thermal row** energies; it is not the separate vacuum spectral measure in physical time t.

For any vector polynomial \(p(x)=\sum_{r=0}^n v_r x^r\) in the two-channel coefficient space with \(p(1)=v\), positivity gives the bound for the matched mixture v:
\[
v^\top H_{\rm vac}(t)v\ \le\
\int p(x)^\top d\mathsf M_t(x)\,p(x)
=\sum_{r,s=0}^n v_r^\top A_{r+s} v_s .
\]
Minimize this positive quadratic form under the linear endpoint constraint; singular channels are treated as a positive-semidefinite optimization, not by dividing by a small channel variance. It includes the choice \(p(x)=x^n v\), whose bound converges monotonically to the target at the fixed regulator by dominated convergence. The optimized bound is nonincreasing in n and also converges to the vacuum form at the fixed regulator. It can improve over total purity when spectators have weak source matrix elements; no uniform numerical error follows without control of marked rows near \(x=1\). The input is separated covariances and traces in a common normalization, not coincident operator norms. It is an upper bound only.

## Exact ambiguity of a finite list, even with identical traces

For every finite \(N\ge1\), choose \(x_i=1-i/(2(N+1))\) at \(i=0,\dots,N+1\). The binomial difference weights
\((-1)^i{N+1\choose i}\)
annihilate any polynomial in \(x_i\) of degree at most N. The two positive measures formed by its even and odd terms therefore agree in all N+1 moments \(0,\ldots,N\); only the even measure has the atom at 1. This is not just an approximate slow-state alias. The moment identity was independently checked in exact integer arithmetic for 230 moments over \(N=1,\ldots,20\).

One can realize this ambiguity within a positive self-adjoint **finite transfer fixture** with a unique vacuum and identical trace at every period. Use a common diagonal normalized transfer with these \(x_i\) as eigenvalues (take \(\tau=1\)) and one extra distinct eigenvalue \(x_*\in(0,1/2)\). Take \(P_0=2t\) with separated admissible integer t in the fixture. Let a self-adjoint source have off-diagonal entries only between row i and the common reference row \(*\). Fix a positive central curvature time difference; its multiplier is nonzero for all these unequal eigenvalue pairs. At the baseline midpoint, pair \((i,*)\) and \((*,i)\) have identical positive transfer/curvature weights. Choose the squared entry so the baseline outgoing coefficient on row i is the required even or odd binomial mass, respectively. This also contributes identical **total** mass to the common reference row in both fixtures because their zeroth moments agree. With t then fixed and periods changing, the full source moment lists through N are identical, as are their traces (same transfer). The unique vacuum has a nonzero source row only in the even fixture. This does not claim that an arbitrary moment measure is produced by a Wilson source, or that either fixture is gauge physics. It rules out a purely finite-positive-moment argument for a lower vacuum calibration independent of extra input.

**Decision.** Use the moment optimization only as a one-sided, source-weighted alternative to global trace purity. A certified lower calibration, or exclusion of soft nonvacuum return rows, still needs an actual Wilson estimate rather than period sampling alone. A useful next step is data or a provable bound on the marked row measure near 1 along the intended continuum/infinite-volume sequence. No physical stress threshold or mass gap follows from this certificate.
