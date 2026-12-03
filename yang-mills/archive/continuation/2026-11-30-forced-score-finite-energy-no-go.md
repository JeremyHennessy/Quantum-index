# Finite energy and an absolute forced-mark budget do not control the relative response

**2026-11-30. Exact counterexample to a proposed set of sufficient estimates. Abstract exact-cover model, not a Wilson configuration, and not a refutation of the pinned flow.**

The [actual Wilson regular estimate](2026-11-30-pinned-regular-trace-response-locality.md) isolates a relative forced response. A [two-flag example](2026-11-26-forced-cover-quiet-strip.md) already warns that pointwise positivity cannot protect a small denominator. The following stronger example tests whether typical extensive flags, uniform finite energy, strict positivity, and a genuine exponential support budget are enough together. They are not.

## A product background with extensive flags and exact local edit control

Take independent fair binary variables \(X_j\) on a long periodic grid; X at a site is its flag. Fix source at 0 and remote test at site n+1 along a coordinate interval \(S=\{0,\ldots,n+1\}\) shorter than half the period. On the actual binary product-Haar background each fixed site has the strongest possible conditional finite energy, density one relative to the fair base measure even given every other site.

Use one unmarked singleton address at each site, eligible if that site is flagged, with singleton weight \(\varepsilon=2^{-8}\). The strict exact-cover gas for flags F is simply \(G(F)=\varepsilon^{|F|}>0\) (including \(G=1\) for no flags). Set the unmarked local exponent \(X(F)=-|F|\log\varepsilon\); then \(w=e^XG=1\) exactly. Changing k sites changes \(\log G\) and X in modulus by at most \(k|\log\varepsilon|\), uniformly in period. The weighted unmarked activity budget per site is \(\varepsilon e^\sigma\) for a scalar support exponent \(\sigma=(\log 2)/4\), since its cover number is one.

## Exponentially small marked weights can have order-one remote effect

Let \(A_n\) be the event that at least \(\lceil n/4\rceil\) of the n sites \(1,\ldots,n\) are flagged; exclude the remote test site from this count. For each subset \(J\subset S\) with \(|J\cap\{1,\ldots,n\}|\ge\lceil n/4\rceil\), add a source-only address of support S and nonempty inventory J. Its additional eligibility is trivial, so it can be used precisely when \(F\cap S=J\). Give it unmarked weight zero and source weight \(\varepsilon^{|J|}X_{n+1}\) on its eligible set, zero elsewhere. This is a fixed finite menu for each n. The exact-cover products including the mark must use singleton addresses outside S, since all remaining supports are singleton and the entire S is occupied by the marked address. Thus the signed first-mark density divided by G is exactly
\[
 \frac{M(F)}{G(F)}=1_{A_n}\,X_{n+1}.
\]
It is bounded by one; no blow-up of the source norm is required. Both the unmarked and marked amplitudes can even be nonnegative. The connected cover number of S is at most \(n+2\) (use a ball centered at every site of S), and there are at most \(2^{n+2}\) inventories. The sum of supremum mark weights with the exponential support price is therefore at most
\[
 2^{n+2} e^{\sigma(n+2)}\,\varepsilon^{\lceil n/4\rceil}
 \le 2^{5/2}\,2^{-3n/4}.
\]
Every marked address contains the source. The same bound holds if charged at any site in S. This is stronger than a merely absolute summability claim for long addresses.

Yet in the true product law the pair with \(B=X_{n+1}-1/2\), centered under its full exterior, is
\[
 E[(M/G)B]=\Pr(A_n)/4\longrightarrow 1/4 .
\]
Conditional centering onto the complete outside of the remote site leaves B unchanged. The event \(A_n\) has probability tending to one by the binomial lower tail, not a sparse or exceptional flag realization. Exact arithmetic for \(n=4,8,12,16\) gave the numerator probabilities \(15/16,247/256,4017/4096,64839/65536\), and an exact weighted bound follows by counting inventories as above. The asymptotic claim follows from the binomial concentration argument.

## Implication for the real source estimate

This model varies the marked menu with test distance and gives a product background only because the local exponent compensates the gas. It is not a pin-preserving Wilson example: in particular the exponent is not constrained to the Wilson regular-format equations, and the source does not have to be a push of a single microscopic local insertion under the specified multiscale kernels. Consequently the example neither predicts a failure for the actual trace nor excludes exploiting those extra properties. Its point is narrower: uniform finite-energy assumptions, uniform local log-gas edit comparisons, marked absolute weight bounds (even exponentially small ones), and typical flag counts **by themselves** cannot prove a relative marked-response bound. The next productive test needs a fact tying a marked address to an actual unmarked alternative or the signed transport of the actual microscopic source; another estimate on absolute address length alone cannot supply it.
