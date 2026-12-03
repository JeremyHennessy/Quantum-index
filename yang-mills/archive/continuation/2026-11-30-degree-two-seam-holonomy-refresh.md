# Long degree-two seam chains admit a full-strength Haar refresh

**2026-11-30. Arbitrary traversal multiplicity, including revisits in one word. Branching cores and the normalized signed sum remain open.**

The [shared-path spin calculation](2026-11-30-overlap-shared-path-channel-reduction.md) assumed one traversal per word, and the [quadratic surgery](2026-11-30-doubled-link-haar-surgery.md) used exactly two appearances per selected link. There is a uniform alternative whenever the union of the *reduced inner word supports* has a long degree-two chain. This uses the actual Wilson heatbath for the whole chain holonomy, not a multiplicity-dependent recoupling bound.

Form the undirected union of edges used after cyclic immediate-backtrack removal in each closed word. At a degree-two vertex a reduced walk must exit on its other incident edge. Thus every traversal of the interior of a maximal degree-two chain is a traversal of the full chain, in one direction or the other. A degree-two cycle component can be based anywhere, yielding a loop edge. Each word product depends on the links in that chain only through its holonomy Q and its inverse. Interior degree is about the reduced word support, not the ordinary Wilson action graph, which still determines conditional conflicts. If Y uses a link, do not select it for averaging.

## Conditional Fourier bound and exact refresh

Choose h usable links in a chain, conflict independent in the actual inner Wilson action (no common plaquette), and condition on all nonselected links. Their heatbath variables are independent, with fields of magnitude \(z_i\le6\beta_I\). The conditional spin-j/2 Fourier operator of the chain holonomy is a product of intervening unitaries and these single-link conditional Fourier operators, taking adjoints for inverse traversals. By the [actual Bessel coefficient bound](2026-11-30-fresh-seam-unicyclic-full-strength.md), its operator norm is at most \(q^j\), where \(q=\exp[-h/(1+6\beta_I)]\). This is a property of Q itself, independent of how many times it enters the polynomial of Wilson words. The usual [compact-group Fourier method](https://statistics.stanford.edu/technical-reports/generating-random-permutation-random-transpositions), gives the actual conditional density p relative to Haar and
\[
 \|p-1\|_\infty\le M(q)=\sum_{j\ge1}(j+1)^2q^j
 =\frac{1+q}{(1-q)^3}-1,\qquad
 \|p-1\|_1\le\sqrt{M(q^2)} .
\]
For the first, sum the absolute Fourier inversion terms; for the second, use Haar orthogonality and the bound of \((j+1)q^{2j}\) on the squared Hilbert–Schmidt norm for each j. The total variation or L¹ bounds never require cancellation of Wilson signs.

If \(M(q)<1\), this is an **exact** mixture of a Haar holonomy with weight \(1-M(q)\) and a residual probability. Otherwise the L¹ estimate can be truncated at the trivial bound 2. For an integrand invariant under Q↦−Q, push the conditional law to SO(3). Only even j occur; replace M by \((1+6q^2+q^4)/(1-q^2)^3-1\), giving a squared first nonzero power. This parity criterion refers to the whole chain dependence, including all return segments already selected in the word.

When several chains have **globally** conflict-independent chosen links, condition on their common complement. The chain holonomies are independent in that conditional law. Their Haar comparisons can be performed jointly, with improved L¹ error
\[
 \| p_1\cdots p_m-1\|_1
 \le \sqrt{\prod_i(1+M_i(q_i^2))-1}
\]
instead of just the sum of individual errors, by the exact product of squared L² masses. Haar is the product measure, with the even quotient law on any appropriate chain. The pointwise conditional errors hold for any normalized loop product no matter its multiplicity or mutual revisits. The fixed mark Y remains off all selected links, so unconditional marked error costs only the stated error bound times \(\mathbb E_I|Y|\).

## Simultaneous pivot selection

One need not choose separate independent sets whose union might conflict. Put independent continuous priorities on all eligible link vertices of the conflict graph (maximum degree 18), and select a vertex if its priority is strictly lower than all its neighbors'. This is globally independent and selects any vertex with probability at least 1/19. For a chain with L eligible links the expected number of selections is at least L/19. These indicators are independent at conflict distance greater than two. Color the square conflict graph using at most \(1+18^2=325\) colors. Hölder on the negative exponential moment of the count, with independence within each color, gives probability at most \(\exp[-L/(8\cdot19\cdot325)]\) for fewer than L/38 selections: set the exponent times the number of colors to \(\log2\), and use \((1-\log2)/2\ge1/8\). Hence such pivots exist for **every** proposed chain at once whenever the sum of these conservative tail bounds is less than one. No property of the ensemble that produced the proposed word supports is needed for this deterministic existence criterion.

The exact Haar operations on the chains leave a return or branching network, and that residual pairs to zero with the starting trace subtraction only if it is constant in the relevant remaining inner fields. The proof neither ensures that typical actual paired words have long chains nor suppresses a dense core of short edges, nor bounds the signed separated calibration. It is a full-strength reduction on true Wilson fields, not yet a period-decay estimate. The geometric series for both parity options was checked independently at four q values.
