# Exact local erasure and a variance bound for the pinned Wilson block

**2026-11-30. Actual finite-period Wilson/RG law. Uniform in the fine cutoff and period at fixed coarse level and fixed selected bonds. A one-step conditional bound, not spatial screening or a gap.**

The [finite-energy comparison](2026-11-26-blocked-trace-finite-energy.md) compares two coarse configurations. For the same pinned chain, the last-step channel itself has a local erasure decomposition that bounds how much a selected set of coarse bonds can reveal about the actual normalized trace (and hence where a two-mark remainder can survive). This works before taking any UV or volume limit.

## Condition outside before drawing the erasures

Fix a coarse level m, a set D of k output bonds, and write W for all the other coarse output bonds. Let X contain the entire fine history and the last-step tags (the last-step input and tags suffice to generate the output). For any finer observable F, including the trace with its terminal inverse and inverse mesh normalization, F is X-measurable. The actual [pinned kernel, Block.lean lines 43–71](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L43-L71) samples the tags given the input, and then the output bonds independently given X. Each density with respect to probability Haar is \(q_b(v|X)=\exp[-c\,\mathrm{price}(vQ_b^{-1})]/Z_c\), \(c=\beta_{m+1}\,\mathrm{penalty}\). Its uniform pointwise minimum is at least \(e^{-2|c|}\), using \(\mathrm{price}\in[0,2]\) and bounding the ratio of the minimum of the numerator to its maximum. For a constant independent of the fine cutoff and period, take \(\eta=\exp[-4\widehat\beta_{m+1}|\mathrm{penalty}|]\) using the [pinned coupling band](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L195-L218). One may replace this by the minimum numerator divided by \(Z_c\) when using the actual fixed coupling. If the minimum is one the channel is Haar and the assertions below hold directly.

For b in D, implement \(q_b=\eta+(1-\eta) q_b^{\rm rem}\) with independent Bernoulli erasure indicators independent of X and W. On erasure output independent Haar; otherwise draw from the residual density. Given X this leaves the output law unchanged. Independence of W follows from sampling its output outside D by independent kernel noise conditional on X; even conditioning on the entire observed W does not bias the erasure indicators. The remaining outputs are not asserted independent given W alone. The added indicators are auxiliary variables, not observed gauges or actual Wilson defect flags.

Let \(I\subset D\) be the random subset not erased. For each deterministic \(J\subset D\), \(G_F(J;W)\) denotes the conditional variance, given W, of the posterior mean of F after observing just the residual-channel outputs on J. Define \(G_F(\varnothing;W)=0\). By conditional total variance, first hiding the indicators, then noting that the erased outputs carry no information even when I is revealed,
\[
 \begin{aligned}
 \mathrm{Var}(\mathbb E[F\mid W,V_D]\mid W)
 &\le \sum_{J\subset D}(1-\eta)^{|J|}\eta^{k-|J|}G_F(J;W)\\
 &\le (1-\eta^k)\mathrm{Var}(F\mid W).
 \end{aligned}
\]
The first inequality has an exact nonnegative slack: the conditional expectation given W of the variance, given \((W,V_D)\), of \(\mathbb E[F\mid W,V_D,I]\). It also holds as a quadratic-form inequality simultaneously on any finite real linear combination of trace marks. Equivalently \(\mathbb E[\mathrm{Var}(F\mid V)\mid W]\ge\eta^k\mathrm{Var}(F\mid W)\). All statements are almost sure for W and need only finite-cutoff square integrability. Conditioning on W before sampling the indicator is essential. A comparison of output densities after already observing \(V_D\) does not prove independence of the indicators from that posterior.

## The two-mark distinction

For two actual normalized insertions A,B write \(P_F=\mathbb E[F\mid V]\) and \(R_{AB}=\mathbb E[\mathrm{Cov}(A,B\mid V)\mid W]\). Conditional total covariance gives the identity
\[
 R_{AB}=\mathrm{Cov}(A,B\mid W)-\mathrm{Cov}(P_A,P_B\mid W),\qquad
 |\mathrm{Cov}(P_A,P_B\mid W)|\le(1-\eta^k)\sqrt{\mathrm{Var}(A\mid W)\mathrm{Var}(B\mid W)} .
\]
The entire residual covariance matrix on any finite mark family dominates \(\eta^k\) times the conditional fine covariance matrix in quadratic form (apply the variance inequality to every linear combination). This is **not** an entrywise lower bound on an off-diagonal residual. It controls the amount of covariance that additional local observations can change without pretending that one-mark projection preserves the separated fine correlation. In particular, even a block output with perfect apparent screening does not make the omitted two-mark term vanish by a normalization argument. If both conditional fine variances are UV large, the inequality retains that cost. It supplies no decay with the separation and its all-erased constant deteriorates as D grows. It is not a bound for iteration in physical time.

## Exact check and target

A hidden fair sign F observed by k copies of a binary symmetric channel with flip probability 1/4 gives \(\eta=1/2\) relative to fair binary measure. Residual draws reveal the sign exactly, so the indicator-revealed variance is \(1-2^{-k}\). Direct summation over the \(2^k\) original observations, with weights \((a,b)=(3^{k-d},3^d)\) at Hamming distance d from the all-zero word, gives \(\sum (a-b)^2/[2\cdot4^k(a+b)]\). For k=1,2,3,4 the exact original variances are 1/4, 2/5, 29/56 and 124/205, below the revealed-mask values 1/2, 3/4, 7/8 and 15/16. This tests both mixture direction and normalization; it is not a Wilson simulation.

The next useful target is an estimate on the first, subset-dependent sum for *the interacting trace*, or a direct estimate on the residual using the pinned two-mark law. Neither local minorization nor a product output channel supplies that estimate without controlling the posterior on the fine history. No change to the trace representative, limits, Wilson measure, or research phase is made here.
