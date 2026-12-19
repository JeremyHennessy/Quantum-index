# The original Wilson bridge can isolate soft forward bands without changing its period

December 19 UTC · Track A C/D1. This removes the total-variance contamination from the [reversed-bridge forward bound](2026-12-19-wilson-reversed-bridge-forward-debit.md). Eight marks on one original half-period give a conditional endpoint score with a sixth-order zero in its *squared* spectral multiplier and exponential ultraviolet suppression. The unchanged full signed two-step mark is used every time. No mixing, mass or continuum bound is asserted.

## Exact stencil and endpoint estimate

Keep one original even period \(N=2L\), a finite spatial box, and the native Wilson transfer \(T\) and complete symmetric two-step marked kernel \(J\), with clock \(h\). Use its exact opposite-endpoint law \(T^L(x,y)^2/Z_{2L}\). Set \(d=L-2\) and choose an integer \(k\ge1\) with \(5k\le d\). For an offset \(v\), let \(D_v=T^vJT^{d-v}-T^{d-v}JT^v\), the numerator kernel for the conditional difference of the two reflected placements. Set
\[
 C_k=\sum_{j=0}^3(-1)^j\binom3jD_{(j+1)k},\qquad
 {\cal E}_k=\|C_k\|_{\mathrm{HS}}^2/Z_{2L}.
\]
This is the original law's squared conditional mean of eight signed marks on one half-bridge. Coincident marks are combined with their actual signs; no independence assumption is made. Time reflection may be performed in either physical gauge description since the insertion and endpoint measure are gauge invariant. Positivity is used only in the standard [Wilson transfer construction](https://doi.org/10.1016/0003-4916(78)90039-8).

For a positive physical frequency \(\omega\), put \(x=h\omega\) and \(y=kx\). In the original transfer eigenbasis the absolute coefficient left after extracting \(J_{ab} r_a^d\) is
\[
 (1-e^{-kx})^3(e^{-kx}+e^{-(d-4k)x}).
\]
Indeed the stencil acts on \(q^v-q^{d-v}\), \(q=e^{-x}\), yielding \(q^k(1-q^k)^3-q^{d-4k}(q^k-1)^3\). The reflected term adds rather than cancels. Equal-energy blocks vanish. Using \(M_{ab}=J_{ab}/(r_a r_b)\) and the unaltered forward measure \(\mu^+_{2L}=\sum_{E_b>E_a}w_a|M_{ab}|^2\delta_{E_b-E_a}\) gives
\[
 {\cal E}_k=2\int e^{-2x}(1-e^{-y})^6(e^{-y}+e^{-(d-4k)x})^2\,d\mu^+_{2L}.
\]
The multiplier is between \(2 e^{-2x}e^{-2y}(1-e^{-y})^6\) and \(8 e^{-2x}e^{-2y}(1-e^{-y})^6\). This pays a native forward shell from a genuinely filtered observable; for \(1\le kx\le2,\ x\le1\), its coefficient is bounded below by \(2e^{-6}(1-e^{-1})^6\). The source is unchanged, and no negative spectral weight, unproved conditioning gain or discarded common thermal energy is used.

## One-period dyadic estimate and the exact unresolved window

Take all dyadic \(k=1,2,\ldots,K\) with K a power of two and \(5K\le d\). Let \(S=\sum_k (hk)^5{\cal E}_k\). On \(0<x\le1\) its multiplier, divided by \(h^5\), is comparable with absolute constants to
\[
 \Psi_K(x)=
 \begin{cases}
 K^{11}x^6,&0<x<1/K,\\
 x^{-5},&1/K\le x\le1.
 \end{cases}
\]
Below the period resolution use the largest \(k=K\) for the lower bound, and sum the geometric series in \(k^{11}\) for the upper bound. Above the resolution choose the first dyadic \(k\) with \(kx\ge1\) for the lower bound; for the upper bound divide by \(x^{-5}\) and sum \(y^5 e^{-2y}(1-e^{-y})^6\) on the dyadic \(y\) grid. The small-y tail is geometric of degree eleven, the large-y tail exponentially summable. Thus \(S\) bounds precisely the inverse fifth on \([1/(hK),1/h]\) and a regularized contribution below; it does not pay the exact inverse moment below the fixed period resolution. Large \(x\ge1\) contributes at most \(C h^5{\cal E}_1|_{x\ge1}\le C h^5{\cal E}_1\): pointwise divide the \(k\) filter upper bound by the \(k=1\) lower bound, use \(1-e^{-x}\ge1-e^{-1}\), and sum \(\sum_{k\text{ dyadic}} k^5 e^{-2(k-1)}\). This is a separate ultraviolet debit using the original observable, without presupposing finite unweighted total forward mass.

In particular the unfiltered softened total-variance floor from the preceding batch is no longer intrinsic. A sufficient next estimate on the actual interacting Wilson laws is summability of the appropriately normalized bridge energies with weights \((hk)^5\), uniformly as the available period window expands, with independent physical source calibration and the prescribed limits. The exact comparison is performed with **one** original period for every term; merging values from different KMS measures is not allowed.

Maxwell or log-soft forward weight still appears on the same shells, giving the same inverse-fifth obstruction when that input has unsummable shells. The result does not suppress coherent neutral transmission, convert local thermal agreement into a physical estimate, or amplify a tiny bridge by uncontrolled division; the square is integrated against the original endpoint weight. Higher-energy common states, hidden low modes and both exterior endpoint fields remain present. The useful next work is to upper-bound actual \(L^2\) endpoint stencil responses, not to design another generic filter or claim a decay rate from the exact identity.

[Exact finite-transfer fixture](verify-wilson-bandpass-bridge-forward-moment-2026-12-19.mjs): 10,701 integer assertions testing the finite difference, same-endpoint orientation, independent short bridge path enumeration, and factorized forward coefficient. It is not verification of interacting decay.
