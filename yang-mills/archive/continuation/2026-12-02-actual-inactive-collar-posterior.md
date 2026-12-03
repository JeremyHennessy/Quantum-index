# The actual cut-to-far posterior can hide the active tubes and retain only inactive collars

**2026-12-02 | Research only | Parent 30c9ff56c87101306022ba40dc51575baa772cec.** The [normal tube contraction](2026-12-02-actual-radial-tube-conditional-contraction.md) previously held with the complete inactive exterior fixed. The estimate here exposes only a vanishing-width collar of inactive fields. It gives relative posterior control uniform in arbitrary far completions rather than merely a change of one source expectation.

## Actual same-period variables

Take the original two complete Wilson cuts, and select packed active tangential links \(A\) on them, with no spatial plaquette meeting two active links. Let \(C_0\) be all other cut variables. From each active link follow its normal tube on **both outgoing sides** for \(m=\lfloor\beta^2\rfloor\) steps (adjust by at most a fixed amount for block boundaries). The four collars are disjoint at fixed positive physical period on the weak-coupling clock. Reveal \(C\): the inactive cut \(C_0\) and inactive links in the collars, including frozen normal connectors and every staple of the tube interiors. A fixed extra layer for these stars is harmless. Do not reveal the active internal tube links. Let \(D\) be the far record, including the active tube terminal variables \(u_e\) and all other unrevealed variables **except** the integrated interior active tube links. Choose the original strict-half source \(F\) at fixed positive clearance, so it is measurable in \(D\) for small enough mesh.

For genuine bare conditional densities at fixed \(A,C\), integrate the hidden tube interiors. Purely inactive terms can couple the far variables arbitrarily. All factors coupling \(A\) to those variables after integration are the positive single-tube kernels \(K_e^C(A_e,u_e)\), one for each covered outgoing side. Indeed the retained normal connectors give the exact temporal gauge frame inside each tube; a spatial face contains only one active link, temporal faces connect only successive links of its own tube, and every direct action factor incident to \(A\) at the cut depends only on \(A,C_0\). Conditioning on \(A,C\) absorbs any factor depending on those variables alone into normalization. This argument uses **all** sides by which \(A\) can talk to \(D\); a collar only on the source side is not assumed sufficient.

## Relative product oscillation

Call \(C\) good when at least half of its \(O(m/\log\beta)\) blocks in every tube obey the deterministic good-block criteria of the preceding bound. These certificates are measurable in \(C\), with no active link or far exterior input. Per tube the probability of failure is at most \(C\exp(-c\beta m/\log\beta)\) by the actual Wilson energy payment; a union over polynomially many tubes preserves a superpolynomially small failure. Each good block has an absolute small upper log cross-ratio \(d_0\) on its transfer kernel, independently of endpoint choices.

For two different inputs \(x,x'\), propagate their positive endpoint densities along one tube, and examine their ratio as a function of the terminal variable. At the first good block, its log oscillation is at most \(d_0\), even if preceding blocks were poor: applying a kernel with bounded cross-ratio to any two input measures yields this bound by pairing the two integrals. Rescale one density by a constant so the ratio then lies in \([1,e^{d_0}]\). At any subsequent block the new ratio is a conditional expectation of the previous ratio under the positive prior density in the denominator; arbitrary blocks cannot increase its ordinary oscillation. At a good block the reverse conditional input laws for two given outputs have pairwise ratios in \([e^{-d_0},e^{d_0}]\), independently of the prior, directly by the cross-ratio and normalization. Their overlap is therefore at least \(e^{-d_0}\), so ordinary ratio oscillation contracts by \(1-e^{-d_0}\). Its minimum remains at least one. This gives for each full collar kernel \(K_e^C\) log ratio oscillation at most \(\epsilon_0=C e^{-cm/\log\beta}\), uniformly in \(x,x'\).

For good \(C\), take any two admissible values \(A,A'\). The log ratio of the two \(D\) densities differs from \(\sum_e\log[K_e^C(A_e,u_e)/K_e^C(A'_e,u_e)]\) only by a constant in \(D\). Its oscillation is at most \(\epsilon=N_{\rm exit}\epsilon_0\). Normalization therefore gives a density ratio in \([e^{-\epsilon},e^\epsilon]\), uniform in all far completions and all these cut values. Mixing over \(A'\) proves the same comparison of the law \(D\mid A,C\) with the law \(D\mid C\). The bounds hold when freeze-and-integrate is performed on the true periodic page; no nearby temperature or unbalanced-cut norm is substituted.

## Actual signed source consequence

For good \(C\),
\[
 |E[F|A,C]-E[F|C]|\le (e^\epsilon-1)E[|F|\mid C].
\]
The bad-collar contribution costs at most \(2\|F\|_\infty P(C\ {\rm bad})^{1/2}\) in \(L^2\). Tower back to \(B=(A,C_0)\). Thus the original unsmoothed normalized trace cut field \(h=E[F|B]\) differs from
\[
 E\bigl[E[F|C]\mid B\bigr]
\]
by a superpolynomial \(L^2\) error at the actual polynomial bare source normalization. Here \(ma\to0\), but \(m/\log\beta\gg\log(1/a)\) for logarithmic running. The estimate makes no assertion that the conditional expectation given \(C\) has a paid separated norm by itself. It shows that active tube endpoints do not require revealing the **whole far exterior** in the reduction: all remaining transmission may pass through the posterior of inactive fields in a shrinking collar. This posterior can still carry the full neutral signal. The collar touches both outgoing sides, so an unequal-slab or naive disjoint-support argument for its norm is not available. No bound on the actual regression loss, physical trace decay, missing moment or mass gap follows.

Independent internal review checked both-side separator geometry, ratio contraction and normalization in the original law. [6,500 finite conditional ratio checks](2026-12-02-verify-inactive-collar-posterior.mjs) include arbitrary positive terminal weights and deliberately poor interspersed kernels. They are not Wilson simulations.
