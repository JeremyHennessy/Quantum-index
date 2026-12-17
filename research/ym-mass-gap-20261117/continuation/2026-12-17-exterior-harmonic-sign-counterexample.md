# A complete exterior can reverse the original-period three-harmonic estimator

December 17 UTC · Track A C/D1 · exact base `1dd874dfd33e3b104ff5379fd595538bc0de8c39`. This is a local, genuinely gapped Gaussian **comparator**, not a Wilson lower bound. It falsifies transferring positivity from the complete self-correlator to either the exterior self-contribution or a separated cross-contribution merely from locality, time symmetry, reflection positivity, or conditioning on a genuine full spatial exterior.

## Exact gapped, positive transfer

Use a five-vertex star spatial graph. A site at the center carries Y, and each of the two disjoint two-leaf interiors carries a real vector U or V. At each time the spatial quadratic form is the matrix A with interior diagonal blocks diag(1,2) and diag(1,2), center mass d, and each leaf connected only to the center by coupling +1. Choose either d=10 or d=4. The Schur complement at zero is d−3>0, so A is strictly positive, with a fixed finite graph and no dependence on the temporal period. At time spacing a, add the ordinary nearest-step temporal quadratic term, so each Fourier covariance, in the physical time inner-product normalization, is (A+x I)^−1 at x=4 sin²(πn/N)/a². The transfer is positive: split the spatial Gaussian factor in half about the positive heat convolution in the one-step kernel. Diagonalizing A gives independent harmonic modes with physical energies (2/a) asinh(a sqrt(λ)/2)>0, where λ ranges over the strictly positive eigenvalues of A. Hence the comparator remains gapped as a→0. This is the finite Gaussian precision version of the domain-Markov decomposition (see [Sheffield, §2.6](https://arxiv.org/abs/math/0312099)); the present sign conclusion is obtained directly, not imported from reflection positivity.

Take the fixed signed interior source u=(−1,4) in each interior. Condition on the **entire** center process Y (all time slices). On this actual exterior the interiors are conditionally independent; the residual within each is Gaussian with covariance (diag(1,2)+x I)^−1. Source marks are single real time-slice variables; all relative factors and the stationary law are unchanged. In frequency x define:

    f(x) = −1/(1+x)+4/(2+x)
    s_d(x) = d+x−2/(1+x)−2/(2+x)
    R_d(x) = f(x)^2/s_d(x)
    C(x) = 1/(1+x)+16/(2+x).

Completing the square gives E[u·U|Y]=E[u·V|Y]=−f(x)Y in each frequency and Var(Y)=1/s_d(x). Thus R_d is both the retained exterior contribution to the **self** covariance and the **whole** cross covariance of the two disjoint interiors; the conditional cross term is exactly zero. The full self covariance is C+R_d. These identities concern the actual complete exterior, not a hypothetical projection tailored to a single temporal Fourier mode.

## Both signs, same source

Use the exact [three native harmonics](2026-12-17-wilson-native-three-harmonic-stencil.md), with x_i at i=1,2,3. The estimator of any of these covariance functions K is half of its second divided difference at x_1,x_2,x_3. Omission of the entire same-cell value subtracts a common constant across modes and changes no answer; no same-cell observable is needed. Diagonalizing A gives a positive self estimator exactly since each 1/(x+λ) has positive second divided difference; C separately has that property. Reflection positivity of the original transfer does not make the projected, nonlocal-in-time exterior mark another one-slice Markov observable.

Keep a fixed (it can be 1) and increase N; the nodes approach zero. Direct expansion gives f=1−x²/2+O(x³) and s_d=d−3+(7/2)x−(9/4)x²+O(x³). The coefficient of x² in R_d is

    1/(d−3) [(7/(2(d−3)))² + 9/(4(d−3)) − 1].

The retained divided-difference estimator therefore tends to **−3/98** for d=10 and **27/4** for d=4, strictly different signs with the same fixed source. For d=10 the residual self estimator tends to 3/2 and the full self estimator to 72/49>0. Each individual exterior harmonic power R_d(x_i) is nonnegative. Thus even in a genuine gapped reflection-positive model with a complete, time-translation-invariant spatial exterior, the signed exterior self contribution cannot generally be treated as a positive spectral measure; it also cannot simply be dropped from an upper bound, as the d=4 case shows. Absence of conditional cross covariance is likewise no bound, in either direction, on the signed original cross response.

## Reproducibility and consequence

The [standalone fixture](verify-exterior-harmonic-sign-2026-12-17.mjs) ran 932 checks: exact rational five-by-five elimination versus the Schur formulas; independent expansion via entries of A^−3; exact signs on 149 rational triples; and actual cosine reconstruction including omitted coincident terms at 81 native periods. Expansions and the positive-transfer proof do not depend on the fixture. This result is separate from the [gapless Maxwell exterior logarithm](2026-12-17-maxwell-exterior-three-harmonic-log.md): the sign obstruction persists with a strict genuine physical gap, rather than relying on cheap modes or on ultraviolet artifacts. It does not assert that Wilson has either sign or that its normalized source is Gaussian. Near-degenerate common thermal modes, rare coherent configurations, and complete source normalization in the interacting weak-coupling physical limit still require direct control. The next attempt should bound paired retained increments without discarding their signs, or keep the positive full physical estimator intact and use a Wilson-specific coefficient estimate; do not try another positivity argument from exterior conditioning alone. No change to either manuscript or physical mass-gap status.
