# Fixed-time spatial shifts give a positive scalar trace test

2026-12-02 UTC. Companion to [the scalar Euclidean window](2026-12-02-scalar-euclidean-diagonal-window.md), but the time support never grows. This is a practical alternative diagnostic, not a new Wilson upper bound.

## Genuine fixed-time trace measurements and the cancellation

Use the same normalized trace Θ in the assessed ordered continuum hierarchy and let σ(ds) be its phase-vacuum-orthogonal scalar spectral measure (or its positive mixture over phases). The nonzero null shell for this observable is absent by [the trace Ward argument](2026-11-30-trace-ward-inverse-mass-moment.md). Use two nonnegative smooth unit-mass packets, or the same packet and its time reflection, with fixed disjoint Euclidean time supports; their original spatial supports are compact. Translate the second packet along a fixed spatial unit vector, once by r, once by 2r, leaving all time supports unchanged. Write A(r)=C(r)−C(2r) for the difference in correlations. Translation invariance cancels every phase vacuum product, even in the unselected mixed hierarchy. The two correlations need not be independently phase-centered.

The radial scalar shell kernel in the usual four-dimensional Euclidean Fourier convention is
\[
 K_s(d)=\frac{\sqrt{s}\,K_1(\sqrt{s}\,d)}{4\pi^2d}
       =\frac1{(4\pi)^2}\int_0^\infty z^{-2}
          e^{-sz-d^2/(4z)}\,dz .
\]
This is decreasing in d, and substitution \(z=c^2w\) gives \(K_s(cd)=c^{-2}K_{c^2s}(d)\le c^{-2}K_s(d)\) for c≥1. For any pair of points in the two original packets the displaced distances obey \(d_j=\sqrt{t^2+|jr\,e+v|^2}=jr+O(1)\), j=1,2, with a uniform O(1). Consequently for r≥R₀ sufficiently large \(d_2/d_1\ge\kappa>1\); and for some fixed B<R₀, \(r-B\le d_1\le r+B\). Averaging over the nonnegative pair weights gives
\[
 (1-\kappa^{-2})\int K_s(r+B)\,\sigma(ds)
 \ \le A(r)\ \le \int K_s(r-B)\,\sigma(ds).
\]
The subtraction is thus not an uncontrolled difference between two sectors: it preserves a fixed fraction of the first *nonvacuum* kernel. No finite-cutoff positivity or numerical conditioning is inferred. For every fixed upper spatial radius, a finite r-weighted integral is a single compact separated smooth test (translate one packet and integrate its difference against the fixed finite r-window). The [fixed-test mesh then period limits](https://alexisdpc.github.io/yang-mills/references/assessment-1-2026-11-10.pdf), §§4.3–5, apply at each chosen window independently.

## First missing moment and exact spatial exponent

For 0<s≤1, the integrals \(\int_{R_0}^\infty r^6K_s(r\pm B)\,dr\) each compare above and below to \(s^{-5/2}\). Indeed set \(x=r\pm B>0\), compare r to x on the full integration range, and then let \(u=\sqrt{s}\,x\): the remaining positive integral \(\int_{\sqrt{s}(R_0\pm B)}^\infty u^5K_1(u)du\) is uniformly bounded above by the integral from zero and below by its tail beyond \(R_0+B\). The unshifted, uncut normalization is \(45s^{-5/2}/(8\pi)\) by [NIST DLMF 10.43.19](https://dlmf.nist.gov/10.43.E19). Positive distances and temperedness control \(s>1\) by exponential damping. Thus
\[
 \int_{R_0}^\infty r^6 A(r)dr<\infty
 \quad\Longleftrightarrow\quad \int_{(0,1]}s^{-5/2}\sigma(ds)<\infty.
\]
The same proof at r⁵ gives precisely s⁻², already known finite. At p=6 monotone convergence applies to the continuum integrals. The dyadic terms \(b_j=\int_{2^jR_0}^{2^{j+1}R_0}r^6A(r)dr\) are positive, so a bound \(b_j\le C2^{-\epsilon j}\) would suffice. In particular even a trace clustering bound of order \(r^{-7-\epsilon}\), not necessarily exponential, would handle this first derivative. It would not prove a trace gap.

For a nonzero σ define \(m_*=\inf\{\sqrt s:s\in\operatorname{supp}\sigma\}\), allowing zero. Interpret \(K_s(d)\) along the separation axis as the positive Laplace slice \(\int e^{-d\sqrt{|k|^2+s}}\,d^3k/(2\sqrt{|k|^2+s})\), with its matching Fourier normalization. For any fixed positive baseline \(d_0\), increasing d by u multiplies its upper by at most \(e^{-u m_*}\). Conversely, for every \(\epsilon>0\) choose a bounded positive σ mass in \(0<s<(m_*+\epsilon)^2\), and restrict this k integral to a small ball of positive volume on which every energy is at most \(m_*+2\epsilon\). The shell measure factor \(1/(2E)\) on that ball has a positive lower bound, and the spatial-shift sandwich applies. The logarithmic spatial decay rate follows:
\[
 \lim_{r\to\infty}-r^{-1}\log A(r)=m_* .
\]
This excludes neither scalar-detectable arbitrarily light positive states nor channels invisible to Θ unless the needed exponential estimate is actually supplied. In particular the measured exponent, if proven positive, concerns only this trace.

## Source audit and scope

The shell formula and constants were checked by the heat-integral scaling and the Mellin identity. The independent background check also tried 288 positive kernel fixtures. On the proof-input side, the actual pinned [marked ClusterLong](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Further/THRESHOLD_SOURCE_RESTART/ClusterLong.lean#L1-L11) treats the unforced alphabet and requires a per-site hit test; it explicitly does not give division for the whole determinant. The first-system [Receipts](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Further/THRESHOLD_SOURCE_RESTART/Receipts.lean#L1-L19) require actual prices and compatible expansion data. These individual files do not bound the physical-space b_j of the full calibrated trace. Continue by tracing the actual final family rather than treating these conditional local comparison lemmas as final clustering. This entry establishes a useful fixed-time geometry for the missing estimate; it establishes no new Wilson decay.
