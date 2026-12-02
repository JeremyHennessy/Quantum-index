# The actual spatial trace target localizes to small thermal transition differences

2026-12-02 UTC. This gives a source-normalized, cutoff-independent bound on the high **transition-difference** part of the exact finite spatial transfer sum, and identifies the remaining low-difference criterion. It is not a bound on the complete response.

## A positive thermal measure independent of the tested displacement

Use the [exact actual commutator formula](2026-12-02-spatial-trace-transfer-commutator.md), with fixed source slab half-width s, even integer physical displacement r, and physical period \(P=2a\ell\). Work with positive transfer eigenvalues \(\lambda_i=\lambda_0 e^{-aE_i}\), with \(\lambda_0=\|T\|>0\), \(E_i\ge0\), and \(B_0=B/\lambda_0^{2s/a}\). The null sector makes no contribution through the positive buffers. The corresponding normalized partition is \(\widehat Z=\operatorname{Tr}(T/\lambda_0)^{2\ell}\). For every unordered pair of distinct transfer energies put \(d=|E_i-E_j|>0\), \(t=\min(E_i,E_j)\), and assign mass
\[
  e^{-(P-4s)t}\,|(B_0)_{ij}|^2/\widehat Z
\]
at d, including multiplicities. Call the resulting positive measure \(\rho_{N,p}\). This depends on the actual cutoff and period, matched native insertion and normalization, **not on r** within the chosen geometry. Equal energy pairs were removed exactly by the commutator. On intervals \(d>0\) one may use the finite anchored measure defined below instead of requiring an unweighted total mass bound for \(\rho\).

Because B is self-adjoint, the two ordered contributions of a pair have the same source factor. Factor \((e^{-rE_i}-e^{-rE_j})^2=e^{-2rt}(1-e^{-rd})^2\), then use \(2av=P-3r-2s\) and \(2au=r-2s\) in the earlier formula. This gives the exact kernel
\[
 {\cal B}_{N,p}(r)=\int
   (1-e^{-rd})^2\big(e^{-(r-2s)d}+e^{-(P-3r-2s)d}\big)
            \,\rho_{N,p}(dd).
\]
The second term is the wrap contribution. Whenever \(P\ge4r\), it lies between zero and the first term. Thus
\[
 \int k_r(d)\,\rho(dd)\le {\cal B}_{N,p}(r)\le2\int k_r(d)\,\rho(dd),
 \qquad k_r(d)=e^{-(r-2s)d}(1-e^{-rd})^2 .
\]
This follows before changing any limits or assuming that a large periodic law equals a vacuum law. The physical scale d is an energy **difference**, not the absolute energy of either state; high excited pairs with very small d are still present.

## A verified cutoff-independent high-difference bound

Fix an even integer \(r_0>2s\) with separated source supports. Define \(\eta_{N,p}=k_{r_0}\rho_{N,p}\). Its total mass is at most the real measured \({\cal B}_{N,p}(r_0)\), whose ordered tail is bounded by the pinned fixed separated-source convergence. For \(r\ge r_0\),
\[
 \frac{k_r(d)}{k_{r_0}(d)}
 =e^{-(r-r_0)d}\bigg(\frac{1-e^{-rd}}{1-e^{-r_0d}}\bigg)^2
 \le (r/r_0)^2e^{-(r-r_0)d}.
\]
The last inequality is concavity of \(1-e^{-x}\) with value zero at zero. With the actual wrap term included, the contribution of \(d\ge\epsilon>0\) to the complete finite response therefore obeys
\[
  {\cal B}^{d\ge\epsilon}_{N,p}(r)
  \le 2(r/r_0)^2e^{-(r-r_0)\epsilon}{\cal B}_{N,p}(r_0)
   \qquad(P\ge4r).
\]
The bound uses the same p, N, insertion matrix and partition on both sides. It avoids the exponentially small or volume-dependent normalization costs of comparing different transfer ensembles. Taking upper limits in the prescribed order yields the same explicit physical high-difference envelope even if those truncated contributions are not separately known to converge. This exponential bound is independent of whether a mass gap exists.

## The precise unsolved low-difference tail

For any fixed even \(R\ge2r_0\), take the admissible period tail \(P\ge4R\), and sum over even \(r_0\le r\le R\). For \(0<d\le1\),
\[
 \sum_{r_0\le r\le R,\ r\ {\rm even}}r^6\,k_r(d)/k_{r_0}(d)
       \asymp\min(R,d^{-1})^9 ,
\]
with constants depending on fixed \(r_0,s\) only. Indeed \(1-e^{-r_0d}\asymp d\) there. On \(rd\lesssim1\), the ratio is comparable to \(r^2\); summing \(r^8\) up to the shorter of R and order \(d^{-1}\) supplies the lower bound, or use \(r_0\) alone when that shorter endpoint is bounded. The upper follows both from \(k_r/k_{r_0}\le(r/r_0)^2\) and from summing \(C d^{-2}r^6 e^{-rd}\min(rd,1)^2\), which is \(O(d^{-9})\). On \(d>1\) the geometric high-difference envelope pays an upper independent of R times the anchored total mass.

It follows from the [even-integer moment equivalence](2026-12-02-spatial-trace-transfer-commutator.md) that the physical first missing moment is finite exactly when
\[
 \sup_R\ \limsup_{p\ {\rm in\ the\ selected\ period\ tail}}\ 
     \limsup_{N\to\infty}
       \int_{0<d\le1}\min(R,d^{-1})^9\,\eta_{N,p}(dd)
  <\infty .
\]
The equivalence is for **fixed R first**: the original finite sum of \({\cal B}_{N,p}(r)\) converges in the pinned order, and both comparability factors are uniform. The high part is bounded by the fixed physical anchor. No assertion of a uniformly increasing \(R\) during mesh convergence or of convergence of \(\eta\) itself is made. The inverse ninth power is for the **anchored transition measure** and includes the two small-d differences in its definition; it is not the invariant-mass power in the scalar radial representation.

There is also a precise consequence of the existing Ward bound in these variables. For even \(r\in[R,2R]\) and \(d\le R^{-1}\), the kernel ratio is bounded below by \(cR^2\). Sum the r⁵ terms on this dyadic interval; for suitable periods,
\[
 \eta_{N,p}((0,R^{-1}])\le C R^{-8}
     \sum_{R\le r\le2R,\ r\ {\rm even}} r^5{\cal B}_{N,p}(r).
\]
Take the ordered upper limits for each R. The right-hand tail of the continuum r⁵ sum tends to zero apart from the displayed factor, so the actual anchored low-difference mass is \(o(R^{-8})\) in this precise ordered sense. It does not supply the next inverse power or its dyadic summability. This translation of Ward requires no identification of a finite-period vacuum and is not stronger than the prior continuum weighted bound.

This confines the unresolved interacting problem to a precise low-difference source-weighted thermal tail. Removing all \(d\ge\epsilon\) or equal energies cannot by itself handle arbitrarily small positive differences, thermal near-degeneracy, neutral transmission or hidden soft states. The same high-difference bound holds for massless or logarithmically improved gapless comparators and does not establish an exponential upper on the complete trace. Independent internal review checked the two-buffer exponents, source anchor and truncated ninth-power equivalence.

The [fixture](2026-12-02-spatial-thermal-gap-anchor-fixture.mjs) checks 136 finite buffer factorizations and truncated moment profiles. Independent proof, not the fixture, supplies the uniform constants.
