# Actual central noise prevents the guarded chart-radius summability certificate

2026-12-02 UTC. This tests the remaining summability hypothesis of the [physical link-norm estimate](2026-12-02-weighted-frame-physical-link-stability.md) against the actual hierarchy. It rules out this particular sufficient certificate, not bounded physical propagation.

At each tested step j choose one deterministic elementary fine face in an endpoint patch of the relevant ancestry. Read it in the actual level \(j+1\) input, which has fresh central noise of rate \(\lambda=b_{\rm kernel}\beta(N,p,j+2)\) when \(N\ge j+2\). Condition on the fully predicted field at that level, including its tags, and the other three noises on the face. The fourth enters its holonomy by fixed left or right translations and possibly inversion, all preserving Haar. The noise density against Haar is at most \(C(1+\lambda)^{3/2}\) by its actual Haar normalizer; a Haar chord cap of small radius u has mass at most \(C u^3\). Thus uniformly in earlier history and the other three noises,
\[
 \Pr(\mathrm{chord}(U_p)\le u\mid\text{that conditioning})
 \le C(1+\lambda)^{3/2}u^3 .
\]
The shooting band and adjacent length bound give \(\lambda\le C\widehat\beta_j\) at sufficiently deep j. Choose \(u=c/\sqrt{\widehat\beta_j}\) with small fixed c; the complementary event then has conditional probability bounded below by a fixed \(p_0>0\). If \(\delta_j^*\) is the least radius that can bound all actual ordered route chords of this input in *any* gauge in the endpoint patch, then \(\delta_j^*\ge\mathrm{chord}(U_p)/4\): the four unit sides are required routes and the closed plaquette chord is gauge invariant. Consequently \(\delta_j^*\ge c/(4\sqrt{\widehat\beta_j})\) with the same conditional probability. This lower bound at one genuine face needs no conditional independence of different faces or gauges.

On \(j=n,\ldots,2n\), with \(N\ge2n+2\), sample stages in their actual finer-to-coarser order. At the time each fresh array is drawn the conditional probability of its witness is at least \(p_0\). Iterating the conditional bound \(E[e^{-t{\bf1}_{\rm witness}}\mid\text{earlier in sampling order}]\le1-p_0(1-e^{-t})\) gives a Chernoff lower count of \(p_0n/2\) except with probability \(Ce^{-c_1n}\); the witness events themselves need not be independent. The selected clock has \(\widehat\beta_j\le C_m(1+j)\log(2+j)\) at fixed reference m: first \(\log\widehat\beta_j\le C_m+Cj\), then increments \(s\log L_j\le C\log(2+j)\). Since \(J(j+1)\ge4\), it follows that with probability at least \(1-Ce^{-c_1 n}\),
\[
 \sum_{j=n}^{2n}\delta_j^*(J(j+1)+5)
 \ge c_m\sqrt{n/\log(2+n)} .
\]
The inequalities are finite-regulator and uniform over embedded footprints and terminal indices in that range. They do not assume existence of a joint infinite-depth probability space.

Thus the actual raw inherited noise makes summable quiet margins unavailable as an ordinary high-probability input for the earlier \(1+C\delta J\) product bound. That bound may lose real cancellations, and the lower bound on its *certificate* is not a lower bound on the true Lipschitz gain. The next mechanism must cancel centered rotation effects or condition source-weightedly rather than demand summable absolute route radii. No claim about the actual relative normalized trace, interacting spatial decay, or mass gap follows.

Independent internal review checked the fourth-edge bound, native order conditional concentration and exact scope of the obstruction.
