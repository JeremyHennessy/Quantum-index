# A local neutral Gibbs counterexample to uniform linear cooling from occupation alone

Track A C/D1. Finite-range translation-invariant spin comparator, not Wilson and not a stress-trace lower bound. Base `3d07af334ef2bd285c52560c863bbf8a5d05fac5`.

**Falsification.** Exact product vacuum, actual Gibbs stationarity, uniformly bounded nearest-neighbor interactions, neutrality, and small local excitation density do **not** give a uniform linear local Gibbs-to-vacuum trace-distance bound once the uniform gap input is removed. There is a genuine locally interacting family where the one-site distance is of square-root order. On blocks the failure is the coherent signal of a competing collective product configuration, not an arbitrary choice of a nonstationary density. It tests what can replace the gap in the [linear Wilson cooling lemma](2026-12-16-wilson-local-thermal-vacuum-trace-rate.md), not the validity of that lemma.

## Nearest-neighbor family and low-energy phase competition

Fix \(0<b<1/4\), \(a=\sqrt{1-b^2}\), \(u=a|0\rangle+b|1\rangle\). On a periodic chain of length \(L\ge3\) let \(K_b\) be the sum of local orthogonal projectors onto the complement of \(\operatorname{span}\{|00\rangle,|u u\rangle\}\) on each edge. Each term has norm one. This is a concrete nonorthogonal-product example of the parent-Hamiltonian construction discussed in [Pérez-García, Verstraete, Wolf and Cirac](https://www.rintonpress.com/xqic7/qic-7-56/401-430.pdf#page=1); the kernel can be proved immediately here. Conjugate the constraint **spaces**, not the Hamiltonian, by the invertible one-site map taking \((|0\rangle,|1\rangle)\) to \((|0\rangle,u)\). Then the simultaneous constraint becomes the condition that every adjacent binary pair is equal. Thus \(\ker K_b=\operatorname{span}\{|0^L\rangle,|u^L\rangle\}\). Let \(\Delta_{b,L}>0\) be the first nonzero eigenvalue in the fixed finite model, without any uniform lower bound.

For \(N=\sum_j |1\rangle\langle1|_j\) set \(H_{b,h}=K_b+hN\), \(0<h\le1\). This preserves locality, translation symmetry, positivity, and has the exact unique product vacuum \(|0^L\rangle\) and finite-volume gap at least \(h\), since \(N\ge1\) on its orthogonal complement. For the normalized component of \(|u^L\rangle\) orthogonal to that vacuum, the energy expectation is \(hL b^2/(1-a^{2L})\). Thus its gap can in fact tend to zero under the choices below. The full model is neutral, with no hidden use of a charged sector.

Choose \(L\) so the overlap \(s=a^L\le b^4\). At this fixed \(b,L\) take an actual period \(B\) sufficiently large that \(2^L e^{-B\Delta_{b,L}}\le b^4\), and then choose \(h>0\) with \(2BhL\le b^4\) and \(h\le1\). This ordering proves existence without assuming a uniform gap or swapping limits. For the unperturbed Gibbs density its trace distance to \(P/2\), with \(P\) the two-dimensional ground projection, is at most \(2^L e^{-B\Delta_{b,L}}\), by the exact excited partition remainder. For the perturbed one,
\[
 \|\rho_B(H_{b,h})-\rho_B(K_b)\|_1\le 2BhL .
\]
Indeed differentiate the normalized exponential along \(K_b+tN\); the uncentered Duhamel integrand \(\rho^s N\rho^{1-s}\) has trace norm at most \(\|N\|\) by Hölder, and the normalization derivative costs another \(\|N\|\). No commutation of \(K_b,N\) is required.

## Exact block scaling

The literal product-state mixture \(M_L=(|0^L\rangle\langle0^L|+|u^L\rangle\langle u^L|)/2\) differs from \(P/2\) by trace norm \(s\): within their two-dimensional span its eigenvalues are \((1\pm s)/2\). Therefore at every block the genuine Gibbs reduced density differs from the corresponding literal mixture by at most \(3b^4\). In a block of \(k\) sites that mixture has precisely
\[
 p_{\mathrm{mix},k}=\tfrac12(1-a^{2k}),\qquad
 \|M_k-|0^k\rangle\langle0^k|\|_1=\sqrt{1-a^{2k}},
\]
where \(p\) is the probability of a nonvacuum outcome of the block vacuum projector. The first formula is a projector expectation, the second is the trace norm of the difference of two rank-one projectors divided by two. Consequently the true occupancy and trace distance obey these equalities up to \(3b^4\) respectively. For a single site this is \(p=b^2/2+O(b^4)\) and distance \(b+O(b^4)\); the ratio of distance to occupancy diverges. For growing blocks with \(kb^2\to0\), the leading scales are \(kb^2/2\) and \(b\sqrt{k}\). The same example satisfies \(p_{\mathrm{mix},k}\le kb^2/2\), so a volume-proportional occupation bound on all blocks does not remove the coherent effect.

## Consequence for the Wilson argument

The earlier linear bound used a low-frequency filter that kills the vacuum on **both** sides, qualified by a uniform gap. The counterexample shows why merely replacing that step by knowledge of local excitation density and Gibbs stationarity cannot suffice. A useful replacement would have to rule out such coherent competing neutral contributions for the actual source or bound the two-sided leakage directly. A fixed-volume gap or record of small diagonal occupations alone cannot do it. This is a restriction on the proof strategy, not an actual Wilson thermal lower bound or a claim that a mass gap fails. It is compatible with the gapless and hidden-neutral-state controls; no statement is made about the complete Wilson stress trace. Do not tune higher global filters to repair this particular missing step.

[Verification](verify-local-coherent-thermal-square-root-2026-12-16.mjs): 35 independent finite-ring constraint-rank tests (2,674 local row pairs) and 92 reduced projector comparisons. The two-dimensional ground space and Gibbs perturbation inequalities are proved analytically; the script does not replace the proof or claim external review.
