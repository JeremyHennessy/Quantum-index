# Normalized stress posteriors admit an exact depth-free innovation budget

2026-12-02 UTC. This advances the accumulation estimate of the actual normalized two-marker route, not the physical spatial upper. Actual compact Wilson positive transitions, a fixed finite cutoff, the same reference normalization as the registered two-marker identity.

Write \(X_N,\dots,X_m\) for the actual coupled fields and \({\cal F}_j=\sigma(X_m,\dots,X_j)\). With centered fine markers F,G, set \(f_j=E[F\mid{\cal F}_j]=E[F\mid X_j]\) and \(g_j=E[G\mid X_j]\); the equality uses the forward Markov property and holds regardless of reverse locality. Define \(\Delta_j f=f_{j+1}-f_j\) in \(L^2\) for finite cutoff. On the actual shared base measure,
\[
 E_{\mu_j}\operatorname{Cov}_{\Pi_j}(f_{j+1},g_{j+1})
 =E[(\Delta_j f)(\Delta_j g)],\qquad
 \sum_{j=m}^{N-1}\|\Delta_j f\|_2^2=\|F\|_2^2-\|f_m\|_2^2 .
\]
Both are direct conditional-expectation identities; increments at different stages are orthogonal. Thus all signs and every prior entry of the [normalized two-marker recursion](2026-12-02-normalized-wilson-two-marker-covariance.md) are kept. For any stage subset I, the mixed sum is bounded by the geometric mean of the two energies on I, with no stage-count multiplier.

## A square-summed localization target, including the stopped term

Put the innovations in the Hilbert direct sum over stages and adjoin \(f_m,g_m\) as one further component. The total covariance is their inner product. If candidate approximants A,B in that sum obey \(\langle A,B\rangle=0\), then
\[
 |\operatorname{Cov}(F,G)|\le
 \|\mathbf f-A\|\,\|\mathbf g\|+\|A\|\,\|\mathbf g-B\|.
\]
One can instead add a nonzero calculated inner product on the right. Thus a square-summed error estimate for physical marker posteriors would suffice without paying for each mesh stage. Neither geometric separation in the forward kernels nor Haar independence asserts posterior orthogonality. A previous Gaussian example has no conditional mixed logarithm at any stage and nonzero stopped covariance; dropping the endpoint is invalid. The bound removes an accumulation obstacle only, not the missing source-weighted localization of the actual reverse posterior or the possible ultraviolet growth of \(\|F\|_2,\|G\|_2\).

The [regular stopped source](2026-12-02-stopped-trace-singleton-regular-locality.md) has a uniform supremum truncation error \(C e^{-cL}\) at fixed reference scale. Against a partner uniformly bounded in the **same tested normalization**, take \(L=(7+\eta)c^{-1}\log r\) for any \(\eta>0\), where r is the fixed-time spatial separation. Then its contribution to the r⁶ integral is integrable. This only removes the regular tail, not the cross covariance of retained local pieces, the forced–forced exact-cover ratio, or the mixed posterior terms. In the alternative [separated Euclidean window](2026-12-02-scalar-euclidean-diagonal-window.md), an absolute uniform kernel error \(\delta_L\) costs at most \(C R^7\delta_L\) by the two spatial L¹ norms, the \(R^{-3}\) normalization and the \(t^3\) window. If a genuine uniformly integrable spatial error envelope is separately established, Young's inequality lowers this to \(C R^4\delta_L\), using the rescaled spatial L² norm. No such envelope is assumed.

## A separated-norm option and its test

In a stationary reversible temporal Markov law, project opposite-side markers to the complete time cut. The covariance is exactly the covariance of their cut means by conditional independence, and the squared norm of a centered cut mean is the separated reflected covariance for that marker. A finite periodic cylinder needs both cuts to separate the two sides. This can replace coincident norms when doing subsequent **cut-only** conditioning and when the reflected quantities in the chosen normalization are uniformly bounded. It does not automatically transfer to the four-dimensional pinned posterior because its kernels can straddle a cut.

A concrete finite Gaussian diagnostic: let \(C,Z_-,Z_+\) be independent centered unit Gaussians, put \(F=C+Z_-\), \(G=C+Z_+\) and use the reflection-symmetric coarse observation \(X=F+G\). The cut is C. Then \(E[F|X]=X/2\), whereas \(E[E[F|C]|X]=X/3\). Reflection equivariance of the observation is therefore not sufficient. The compatibility or error estimate must be proved for the actual block, not assumed by applying cut dressing earlier.

These reductions do not supply the missing \(\int r^6 A(r)dr\) for the actual trace. Besides the stopped Gaussian counterexample, the spectral controls \(\sigma(ds)=1_{(0,1)}s^\alpha ds\) pass Ward for \(\alpha>1\). The Euclidean window grows as \(R^{3-2\alpha}\) for \(1<\alpha<3/2\) and logarithmically for \(\alpha=3/2\), while \(\alpha>3/2\) passes the stronger moment with no gap. Coherent curvature, raw perimeter attenuation and small relative-error amplification are not removed by a generic projection, and the direct-sum budget does not suppress surviving neutral singlets or exclude invisible states. A verified non-Abelian spatial upper on the complete normalized response remains open. Independent internal review checked the tower, window costs and scope of cut dressing.

The [finite normalized posterior fixture](2026-12-02-reverse-posterior-energy-fixture.mjs) enumerates 243 weighted histories and passed 12 variance, mixed covariance and orthogonality identities.
