# Same-period high-common-energy exclusion for a complete signed Wilson source

December 3, 2026. The actual native finite-period two-source packet can be restricted to its low-common-absolute-energy pairs, with an explicit error governed by the **original source-free Gibbs energy tail** and the already paid separated four-source budget. The bound does not shorten the period and does not compare different partition normalizations. The needed Gibbs tail is a separate physical assertion; it cannot be inferred from normalized correlation convergence alone.

## Exact allocation and result

Use the original vacuum-normalized positive spatial Wilson transfer A=T/||T|| on the transverse physical space, period N, Z_N=Tr A^N, and physical lattice spacing a in the transfer direction. Let E_i=−log(lambda_i)/a for positive eigenvalues lambda_i. Let P_M be the physical spectral projector onto E_i>=M (the zero spectrum can be excluded, or included without effect in positive blank powers). Write
```
pi_N(M)= Tr(P_M A^N)/Z_N .
```
This is the source-free Gibbs probability of the indicated absolute physical energies relative to the actual fixed-regulator vacuum, not the transition-frequency distribution.

Let B be the full signed native source block of d steps, with its real reflection B*, complete Wilson support and fixed positive blank clearances. For source slots separated by actual positive blank lengths g,h with g+h+2d=N, take a compatible page with L=N/4−d>=0. Suppose h>=g; otherwise exchange labels. The original longer gap satisfies h>=N/2−d>=2L+d, so take **both** one-sided source pads of length L from that gap, without touching B or B*. Set W=B A^L (so W*=A^L B*), l_1=h−2L, l_2=g. Both are positive, l_1+l_2=N/2. No physical sub-step is asserted if L is fractional; split the spectral powers inside original blank transfer factors. The complete native source may have no uniform coincident source bound. The [proved separated four-source comparison](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md) gives
```
q=||W||_(S_4)/Z_N^(1/4),   q^4 <= Tr[(B* B)^2 A^(4L)]/Z_N,
```
where the right side is the actual fixed-footprint signed four-source test plus blank wrap. If padding comes from the other side exchange B*B with BB*. Use only compatible pages where those reflected copies and clearances are certified.

At the original unaltered period the total **both-high** pair contribution is the positive spectral sum
```
C_(>=M,>=M) = Z_N^(-1) Tr(B P_M A^h B* P_M A^g)
            = Z_N^(-1) Tr(W P_M A^l_1 W* P_M A^l_2).
```
The equality uses commutation only with genuine blank powers, not with the signed source. The exact normalized norm of each blank factor carrying P_M is
```
||P_M A^l||_(S_(N/l))/Z_N^(l/N) = pi_N(M)^(l/N).
```
Therefore same-period Schatten Hölder, whose four reciprocal allocations are 1/4,l_1/N,1/4,l_2/N, gives
```
0 <= C_(>=M,>=M) <= q² sqrt(pi_N(M)) .
```
The exponent 1/2 is independent of source width and of how uneven the two gaps were. The two marks are on the two arcs of the pair; a norm for a one-sided high cutoff does not give this same exponent automatically. Any positive restriction of the pair sum to bounded multipliers can be estimated by the same majorant times the multiplier bound. In particular the portion with difference |E_i−E_j|<=D and max(E_i,E_j)>=M+D is both-high and is paid by this formula. This is useful for excluding high-common-energy pairs from a low-difference analysis if pi_N is controlled. Unbounded singular test multipliers do not follow by this argument.

As an alternative source-free input, if a positive proper fraction of thermal physical period can be shortened with a bounded *vacuum-relative* ratio Z_(N-v)/Z_N, then pi_N(M)<=exp(−avM) Z_(N-v)/Z_N for integer v>0. This is merely an optional way to establish the separate tail, not used in the same-period estimate. Similarly the Gibbs expectation of E divided by M suffices if that expectation is independently bounded in the actual ordered limit. No such bounds are presumed.

## Why the tail input cannot be silently derived from native source moments

Abstractly the exponent is sharp using only q and pi. On a positive finite transfer let B=b P_M A^d with b=pi_N(M)^(-1/4) and 0<pi_N(M)<1. Then W=b P_M A^(N/4), q=1, and the both-high normalized trace exactly equals sqrt(pi_N(M)). An involution swapping pairs of equal-energy high states gives the same value in an off-diagonal realization. These are algebraic sources, not the native scalar or a proof of its sharpness; an exactly equal transition can instead disappear under a difference filter.

There is a Wilson-specific obstruction to *deducing* the tail from source-only data without connectivity or additional vacuum information. Take any genuine finite compact Wilson source component and adjoin independent identical finite **disconnected** spatial Wilson open cubes as spectators. The full transfer factorizes, and its vacuum-relative energy is the sum of active and spectator energies. The exact source is tensored with identity insertions for the same width, so all normalized original-period source correlation values, including the four-source majorant, are unchanged by cancellation of the spectator partition. The spectator is an actual compact transfer, with positive probability at this fixed finite period of an excited energy at least e_*>0: for example the positive injective compact transfer has nontrivial physical eigenvalues and unique top on the open cube. Independent spectator excitations counted above e_* stochastically give a binomial energy lower bound. For arbitrarily many such cubes pi_N(M) tends to one at each fixed finite M while the normalized source data are unchanged. Thus a uniform high-common-absolute-energy conclusion cannot follow solely from that data and abstract positivity. This exact disconnected construction is **not** a counterexample for a connected physical Wilson torus with its prescribed limit.

## Effect on the physical target

The proof gives a precise way to cut away thermal high-common-energy pairs without re-normalizing the signed source, assuming a source-free physical Gibbs tail estimate. It does not prove that estimate for the required connected Wilson construction, control the remaining low-absolute-energy source weight, pay the missing inverse moment, or establish a spectral threshold. The next useful input for this mechanism is a bound on the actual connected finite-volume vacuum-relative heat-trace ratio uniform through mesh refinement, or a replacement argument that renormalizes away spectator-like bulk energies while preserving the physical transition weighting. This is not a substitute for the ambient exterior-mean covariance obligation.

Independent internal review checked the longer-gap pad, exact Schatten normalization, sharpness and scope. [1,634 finite checks](verify-native-common-energy-gibbs-tail.mjs) exercise algebraic allocations, a nonnegative spectral pair and spectator cancellation; they are not a continuum calculation.
