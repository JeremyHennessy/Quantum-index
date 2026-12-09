# Low physical energy of signed Wilson corridor packets: only the Haar mean survives the bound

December 9 UTC · Track A C/D1. The [single-corridor comparison](2026-12-08-wilson-macroscopic-corridor-singlet-replacement.md) is a conditional relative density statement on one page. The [negative wire triangle](2026-12-09-actual-wilson-negative-wire-triangle.md) confirms that one cannot truncate the actual finite-period coefficients to a positive pair law. Here a different use of two actual corridor supports gives a dimension-free **physical energy projection** bound for the entire Haar-centered signed endpoint space with a fixed common filler. There is no inference about the complete native stress measure or the energy levels of the theory.

## 1. Two clocks, one actual exterior

On a nonaliasing cubic spatial torus take the physical gauge-invariant L² space with product link Haar measure and the [positive SU(2) Wilson transfer](https://bib-pubdb1.desy.de/record/396349) \(T=M K M\), using the same conventions as the negative triangle. Let \(A=T/\|T\|\), \(a_t\) the physical time mesh, and \(\mathcal H=-a_t^{-1}\log A\) on its spectral support. All powers below are the unmodified Wilson transfer. On a spatial slice take a simple contractible rectangle \(\gamma\) containing a straight segment of fixed positive physical length. Take a real nonnegative gauge-invariant filler \(H\not\equiv0\) such as the square of any bounded frame word avoiding the selected interior segment links. Filler and remaining loop links may otherwise overlap arbitrarily. Set \(F_0=M H\), and for real or complex class functions \(f\in L^2(\mathrm{SU}(2),dg)\) set
\[
  J f = F_0 f(U_\gamma)/\|F_0\| .
\]
The assumption is that the selected links enter the packet solely through this one holonomy. \(J\) can include all character degrees and arbitrary signed coefficients. It is not asserted that \(J\) spans the full native source.

The matrix element \(\langle F_0 f(U_\gamma),A^s F_0 g(U_\gamma)\rangle\), \(s\ge1\), is its positive baseline \(B_s=\langle F_0,A^sF_0\rangle>0\) times an endpoint expectation of \(\overline f(U_0)g(U_s)\) in the genuine open \(s\)-step arc with both nonnegative \(F_0\) insertions. The endpoint \(M\)'s combine with the endpoint factors in the transfer, so that restoration of time links gives the original endpoint magnetic weights and at most six adjacent staples per selected link. Normalization by \(\|T\|^s\) cancels in the ratio. No vacuum approximation to the open arc or replacement of its exterior marginal occurs.

There are two sets of private free straight links, one on each endpoint slice. If \(s\ge2\) each can use the same full spatial segment; no time plaquette includes both endpoint slices. If \(s=1\), take opposite parities of spatial edges on the two slices, so that no temporal plaquette reads two selected edges (it reads the same spatial edge on its two adjacent slices). Each spatial plaquette hits a straight segment in at most one of these links. Thus each endpoint has \(k_i\gtrsim a^{-1}\), where \(a\) is the spatial mesh. Given **one joint exterior** of all other links, all selected links are independent one-link Wilson staples, with magnitude at most \(6\beta\), including arbitrary rough fields and allowing zero staples. The two conditional loop densities \(p_0,p_s\) are independent, and each has, from the [original single-corridor theorem](2026-12-08-wilson-macroscopic-corridor-singlet-replacement.md#1-actual-conditional-holonomy-law) (using the [Bessel integral](https://dlmf.nist.gov/10.32.E2)),
\[
  \|p_i-1\|_\infty\le\epsilon_i
    :=\sum_{n\ge1}(n+1)^2\,\exp[-c n k_i/(1+6\beta)].
\]
This also holds on the single spatial magnetic slice with filler \(H^2\), with its own \(\epsilon_{\rm sl}\). The simultaneous conclusion uses the explicitly disjoint active link sets, not independent sampling of multiple occurrences of a common loop.

## 2. Cancellation pays two errors, not one

For \(\int f\,dg=\int g\,dg=0\), conditioned on each true exterior,
\[
 \left|\mathbb E[\overline{f(U_0)}g(U_s)\mid {\rm exterior}]\right|
 =\left|\int \overline f (p_0-1)\,dg\right|\,
  \left|\int g (p_s-1)\,dg\right|
 \le \epsilon_0\epsilon_s \|f\|_2\|g\|_2 .
\]
The equality is for the absolute values; both conditional means can depend on the same exterior, and are not assumed independent after averaging. Integrating the pointwise inequality with the **actual common exterior marginal** keeps the two factors small and has no volume or rare-event factor. In particular
\[
  |\langle Jf,A^s Jg\rangle|
   \le \frac{B_s}{\|F_0\|^2}\epsilon_0\epsilon_s\|f\|_2\|g\|_2 .
\]
The prefactor \(B_s/\|F_0\|^2\le1\). For one centered and one uncentered endpoint one instead pays \(\epsilon_0(1+\epsilon_s)\|f\|_2\|g\|_2\). With neither centered the retained term is \(\overline{\int f}\int g\) at original relative normalization and two linear errors, plus the product error; it cannot simply be dropped. Conditioning with different exterior laws on two sides would not prove this statement.

## 3. Rank-one remainder in the actual physical low band

Let \(P_E\) be the spectral projection of \(\mathcal H\) on \([0,E]\), \(E\ge0\). It is an actual physical projection on gauge-invariant states, not an auxiliary mixing eigenmode or projection onto a guessed energy band. Positivity and the spectral theorem give \(P_E\le e^{sa_t E} A^s\) as a quadratic-form inequality. The actual spatial slice likewise gives
\[
  (1-\epsilon_{\rm sl})\|f\|_2^2 \le \|Jf\|^2
     \le (1+\epsilon_{\rm sl})\|f\|_2^2 .
\]
Hence for every centered packet of this type, when \(\epsilon_{\rm sl}<1\),
\[
 \frac{\|P_E Jf\|^2}{\|Jf\|^2}
   \le\frac{e^{sa_t E}\epsilon_0\epsilon_s}{1-\epsilon_{\rm sl}}\,
                    \frac{B_s}{\|F_0\|^2}.
\]
For the full \(L^2\) class-function family this gives the operator-norm bound
\[
 \left\|P_E J-\bigl[f\mapsto(\int f\,dg)P_E J1\bigr]\right\|_{\rm op}
 \le e^{sa_t E/2}\sqrt{\epsilon_0\epsilon_s\, B_s/\|F_0\|^2}.
\]
The subtraction is the explicit rank-at-most-one Haar mean map **for this fixed filler**, not for the whole gauge Hilbert space. The bound on the remainder is uniform in character cutoff, combinations and ordered original clock, and is relative to the physical vector norm as well as the genuine positive baseline. At fixed physical corridor and fixed positive \(sa_t\), if \(\beta=O(\log(1/a))\), it is smaller than every spatial mesh power for fixed \(E\). For \(s=1\) the same exact finite-regulator inequality holds with the staggered support. Postponing the vacuum limit or changing the temporal period is not necessary for the assertion about this open arc.

## Scope and checks

This pays the Haar-centered part of this physical state family. It does not control the remaining \(P_E J1\), still less all correlated filler terms. The hypothesis does not cover a general source which reuses the same selected variables at both ends, selection-dependent frame weights, or an arbitrary signed full stress dressing. In a shared-variable control, \(\int f=0\) and both marginals Haar can still leave \(\mathbb E|f|^2\) instead of the product error. The previously negative triangle is not contradicted: there the middle slice has a shared holonomy Gram and the original uncentered endpoint terms are retained. Likewise this norm-control result does not exclude low states outside the tested packet family. It does not bound thermal transitions of small *difference* between large common energies, the inverse-5/2 stress moment, or the mass gap; Maxwell/log-soft and hidden-state controls remain in force. The next step is to determine whether a source-weighted decomposition exists for the actual native typical rectangle and to pay the retained filler means separately.

[Exact checks](verify-wilson-staggered-endpoint-physical-band.mjs) cover 30 open lattices with 341,910 spatial/temporal plaquettes, demonstrate 10 forbidden unstaggered adjacent examples, and independently check 21,168 exact signed two-endpoint mixtures and 8,748 finite spectral conversion inequalities. These are checks of geometry and proof algebra, not a numerical simulation of the full Wilson law. The proof uses the actual conditional law and arithmetic checks; independent referee and originality assessment remain pending. No manuscript or release change.
