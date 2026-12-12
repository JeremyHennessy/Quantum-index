# Paper I: fixed hard Wilson floors for alternating gaps and reflection-axis schedules

2026-12-12 UTC · Track B compact Wilson manuscript · base 77d5c803eb3c1d5a69b6cf54a38cb2b86bd11399 · additive companion; frozen manuscript untouched.

**Result.** The compact Wilson lower scale previously known in mean over hard submasks now holds for two further families of **fixed** words. For one repeated hard cut it holds at **any two alternating integer gaps with an integer mean**, at exactly the original period. For different hard lists, it holds when every list that is being hardened sits on its own reflection axis of the whole schedule, even with irregularly spaced, distinct *trivial-color* lists between those axes. No arbitrary unequal hard-word positivity or lower bound is inferred. The same single-step compact-group witness hypotheses as [Paper I](PAPER-I-ROOT-FREE-UNEQUAL-COMPACT-SEAMS-2026-12-12.md) give the matching unweighted upper. The comparison is for the actual original-period midpoint, not a site projector or a physical mass gap.

## 1. One fixed list, two gaps, any number of repeated pairs

Keep the actual injective positive compact physical Wilson midpoint \(A=RR^*\) and \(Z=\operatorname{Tr}A^N\). Let \(P\) be the same fixed gauge-preserving hard list of partial-Casimir projections at every hit. Use \(N=k(r+s)\), for integers \(k,r,s\ge1\), and denote the whole original-period word by
\[
 H(r,s;k)= Z^{-1}\operatorname{Tr}[(P A^r P A^s)^k].
\]
The number of hits is \(2k\). Do not substitute a different independent random mask at these times. Put \(\ell=(r+s)/2\). The exact Schatten factorization is
\[
  ZH(r,s;k)=\|A^{r/2}P A^{s/2}\|_{2k}^{2k}.
\]
Indeed the trace of \((X^*X)^k\) for \(X=A^{r/2}P A^{s/2}\) is the displayed original-period word, by cyclicity. Finiteness follows from Schatten Hölder at exponents \(2N/r,2N/s\). In particular this word is positive without assuming the compressed powers commute.

For fixed \(r+s\), the map
\[
 t\ \mapsto\ \log\|A^{t/2}P A^{(2\ell-t)/2}\|_{2k},
 \qquad 0<t<2\ell ,
\]
is convex and symmetric about \(t=\ell\). In finite dimension apply three lines in the strip between any two real values of \(t\). On each boundary the imaginary powers are unitaries acting only on the outside of the boundary operator; the Schatten norm is unchanged. This is ordinary unitarily invariant norm interpolation, not a reflection argument applied to a nonpositive word. Pass to the actual compact injective operator by finite spectral compressions of \(A\) and \(P\); the exterior heat powers converge in their Schatten norms and the intervening bounded compressed \(P\) converges strongly. To see convergence for the middle term, approximate one heat factor in its ideal norm by finite rank and then use strong convergence of the uniformly bounded compressions on those finite vectors. Symmetry comes from the adjoint of the two-sided expression with the same self-adjoint \(P\). Convexity therefore gives
\[
 \boxed{H(r,s;k)\ \ge\ Z^{-1}\operatorname{Tr}[(P A^\ell)^{2k}].} \tag{1}
\]
It also gives monotonicity in the absolute gap imbalance at a fixed sum. This says more than positivity of two seams: it compares the whole alternating cyclic word for arbitrary repeated pairs.

If \(r+s\) is even, the balanced word on the right uses exactly the same native integer time steps and same period, so the known [homogeneous fixed hard lower](FIXED-CUT-UNEQUAL-WILSON-SPACING-2026-12-11.md#2-fixed-hard-histories-with-equal-spacing-including-odd-numbers-of-hits) applies. For \(m\) original marks per hit, with \(w_j=\min(1,D(R_j)\beta^{-d/2})\) in the paper's notation,
\[
 H(r,s;k)\ \ge\ c^{2km}\prod_{j=1}^{m} w_j^{2k}.
\]
The [compact-group witness upper](PAPER-I-ROOT-FREE-UNEQUAL-COMPACT-SEAMS-2026-12-12.md#3-arbitrary-spacings-and-honest-signed-source-scope) applies on its original cube and period guard, so the exponents match. This adds no positivity premise for a kinetic square-root position kernel. If \(r+s\) is odd, (1) and the ordering toward the nearest pair of integers still hold as operator statements. The reference at \(\ell\) is then fractional and the present proof does **not** transfer a native Wilson lower to it. Do not change the period to make its midpoint integer. The \(k=1\), even-period comparison is the already known two-seam case. The new fixed hard range is \(k\ge2\) with genuinely alternating distinct \(r,s\) and integer mean.

## 2. Several different hard lists with individual reflection axes

Use every actual integer step \(t\in\mathbb Z/N\) in the same original Wilson word, including identities at unmarked steps. At a seam of the finite set \({\cal T}\) to be hardened, let \(P_t\) be its fixed hard product and \(S_t\) its native positive compact-group soft minorant. Products within a seam commute, so \(0\le S_t\le P_t\). At other seams use any fixed product \(Q_t\) of **trivial representation** partial projectors, including identities. In the true path such a trivial projector is Haar averaging, hence exactly its own soft minorant. Define the simultaneous path
\[
 E_t(x)=S_t+x(P_t-S_t)\quad (t\in{\cal T}),\qquad
 E_t(x)=Q_t\quad(t\notin{\cal T}),\qquad 0\le x\le1.
\]
Assume that for **each** \(h\in{\cal T}\), reflection \(t\mapsto 2h-t\bmod N\) preserves all operator labels \(P_t,S_t,Q_t\) with their actual spatial incidences. This is a condition on the scheduled operators, not on similarly named cutoffs: the reflection must reverse the full word while fixing the seam being differentiated. A single global reflection with hard insertions away from its fixed seams is not enough.

Differentiate \(Z^{-1}\operatorname{Tr}\prod_t(E_t(x)A)\) by marking one \(h\) at a time. At that mark the other factors in the trace form a positive operator. If \(N=2n\), rotate \(h\) to \(0\); the environment is \(B E_n(x)B^*\) with \(B=A E_1(x)A\cdots E_{n-1}(x)A\). If \(N=2n+1\), it is \(B A B^*\) with \(B=A E_1(x)A\cdots A E_n(x)\). The endpoints \(E_n\) or \(A\) are positive; the ordinary trace ideals are paid over the \(N\) original transfer factors. The derivative term is therefore nonnegative:
\[
 Z^{-1}\operatorname{Tr}[(P_h-S_h)\,\mathrm{environment}_h]\ge0 .
\]
All terms can be compared at the same \(x\), which preserves the reflection hypotheses. This argument does not use monotonicity of a product of noncommuting positive operators. If lists are prescribed at one or two antipodal fixed seams only, their coefficients may even be advanced independently: the same reflection fixes both. In other geometries preserve the stated simultaneous symmetry.

At \(x=0\) every nontrivial list is precisely the native smoothed list and each fixed trivial-color projection is Haar. The actual compact-group inversion/Jensen cap lower from [Paper I, section 4](PAPER-I-ROOT-FREE-UNEQUAL-COMPACT-SEAMS-2026-12-12.md#4-positive-compact-group-mean-without-converting-it-to-a-fixed-hard-floor) applies to exactly this **one** smoothed word on its original integer period. Monotonicity passes that lower to the full prescribed hard word at \(x=1\) without changing the lists. It pays one corresponding \(cw_{tj}\) per mark, including the fixed trivial ones with dimension factor \(D=1\), not the width of a larger untested window. The upper is the existing absolute bound with its witness assumptions at every hit. Example: two arbitrary nontrivial lists at opposite seams and any reflected pairs of distinct Haar-only lists at uneven intermediate positions. Such a history need not be periodic with equal successive gaps across **all** hits. The proof also covers repeated skeletons when their actual labels satisfy all the axes. It makes no claim that an arbitrarily arranged nontrivial skeleton satisfies the condition.

## 3. Priority, check, and what does not follow

* **Operator ingredients:** Schatten interpolation and adjoint symmetry are classical (compare [Bhatia and Zhan, 2002](https://www.sciencedirect.com/science/article/pii/S0024379501003536)); the alternating trace factorization is elementary. Reflection and noncommuting histories are distinct, compare [Klein–Landau, §2](https://msp.org/pjm/1981/94-2/pjm-v94-n2-p12-s.pdf). Differentiating a **fixed reflection axis** is ordinary trace positivity. Neither abstract input supplies the Wilson per-hit cutoff factor. There is no claim of originality for the norm/positivity facts.
* **Actual Wilson input:** The native lower uses the faithful compact representation law, exact Gauss physical midpoint, central cutoffs, Haar volume and quadratic inverse mean on the **original** period. The whole-step upper uses a genuine exposed cube, matched actions and opposite-face accounting, not convolution-root density. Compare [Lüscher’s physical transfer](https://bib-pubdb1.desy.de/record/396349) and the site's distinct finite-step insertion in [Draper–Gupta §3.2, equation (47c)](https://arxiv.org/html/2610.23681v1#S3.SS2). The result here is a narrower fixed-word placement extension of that independently audited Paper I input, not a general projector-truncation theorem or a scientific-priority verdict.
* **False generalizations:** Neither comparing three possible \(\|X\|\) products nor moving the reflection through an unmatched hard list preserves positivity. The known [same-list unequal three-gap gapped comparator](FIXED-CUT-UNEQUAL-WILSON-SPACING-2026-12-11.md#3-adversarial-extension-test-with-one-exact-cut-not-three-changing-ones) and distinct-list cyclic sign control remain valid. Their existence is not a counterexample to the actual Wilson law. The present reflection argument does not fix a list that is at a nontarget point of all its own reflected schedules.
* **Scope:** Fixed hard unweighted cutoff mass, not a signed stress lower or a bound on the surviving states. The native positive weighting, contact, soft Maxwell, hidden-state, coherent-field, and physical source-normalization limitations remain. The frozen manuscript and readiness B are unchanged; no external review or claim of novelty.

[Independent exact fixtures](verify-paper-i-fixed-alternating-axis.mjs): integer matrix traces across 5,120 ordered alternating positions and the adjoint counterparts, 320 balanced integer matches, 300 odd-nearest controls, and 312 separate monotonic comparisons on an irregular mirror schedule with distinct noncommuting lists. These confirm the analytic structure, not the separate Wilson microscopic hypotheses or continuum limits.
