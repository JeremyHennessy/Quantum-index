# Paper I: factorial far-color decay on the original signed Wilson path

December 13, 2026 UTC · additive Track B1 theorem · exact base 638560ef0966c7cd647b1549e10655247e75e023. Keeps the actual original compact Wilson path, period, bounded signed/complex mark, exposed witnesses and unmarked normalization of [consolidated Paper I](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md). Improves the previous [heterogeneous exponential](PAPER-I-HETEROGENEOUS-ORIGINAL-PATH-TAIL-2026-12-13.md) estimate only in the far tail, by paying supported interaction orders rather than still larger derivatives.

**Theorem.** Keep the admitted finite isotropic compact-group lattice, fixed faithful Wilson representation, coupling \(\beta\ge1\), group dimension \(d\), original unmarked \(Z\), \(H=1+\log(2+\beta)/V\), and its actual hit set \(J\). Put \(k_{>r_j}\) on any \(L\subseteq J\), with independent \(r_j\ge\sqrt\beta\), and put an arbitrary finite central submask of dimension sum \(D_j\) on each other hit. Let \(F(U)\) be any bounded mark on the unchanged original field, independent of the auxiliary rotations \(h\). Then the original signed integral obeys
\[
 |\mathcal I_J(F)|
 \le \|F\|_\infty C^{|J|}H^{d|J|/2}
      \prod_{j\notin L}\min(1,D_j\beta^{-d/2})
      \exp\!\left[-c\sum_{j\in L}r_j\log(1+r_j/\beta)\right].            \tag{1}
\]
Constants depend only on the fixed group, Wilson representation and bounded incidence. At \(r_j\lesssim\beta\) the exponent is still of order \(r_j^2/\beta\); at \(r_j/\beta\to\infty\) it is of order \(r_j\log(r_j/\beta)\). The identity-to-finite-window error is bounded by \(\|F\|_\infty[\prod_{j\in J}(1+C H^{d/2}\exp[-c r_j\log(1+r_j/\beta)])-1]\). No change of source, clock or hit geometry is implicit.

## 1. Expand only actual faces incident to far rotations

Fix an original field \(U\). Set \(H_f=\{j\in L:r_j\ge R\beta\}\), for a sufficiently large fixed \(R\) chosen below. Let \(\mathcal D\) be precisely the actual Wilson faces touched by \(H_f\). Each hit and face has bounded incidence, including faces with more than one noncommuting rotation. Write
\[
 W(U;h)=W_0(U;h)\prod_{p\in\mathcal D}e^{\beta v_p(U;h)},\qquad
 W_0\prod e^{\beta v_p}=\sum_{\mathbf n\ge0}
     \left[\prod_{p\in\mathcal D}\frac{\beta^{n_p}}{n_p!}\right]
     W_0\prod_{p\in\mathcal D} v_p^{n_p}.                                \tag{2}
\]
Here \(W_0\) is the actual positive product with those faces deleted for the intermediate algebra only, independent of \(h_j\) for far hits. The \(v_p\) are the bounded actual Wilson face functions (with any constant split fixed). Thus \(\int W_0\,dh\le e^{C\beta|\mathcal D|}\int W\,dh\). No intermediate normalization is used in (1).

For every rotation set \(N_j=\sum_{p\in\mathcal D:p\ni j}n_p\). In one far coordinate each factor \(v_p^{n_p}\) contains only matrix coefficients of tensor products of \(O(n_p)\) copies of the fixed Wilson representation and its dual, also permitting constants. This holds for inverse occurrences and an actual shared face; nothing has been assumed commutative. Differentiating in any **other** coordinate only inserts generators into those coefficient words and cannot enlarge their far-coordinate tensor support. In a tensor product of \(m\) fixed factors the square-root Casimir norm is at most \(C_*m\): form the Hilbert direct sum of all generator actions on a vector, expand tensor generators as their sum over slots, then use the triangle inequality and the fixed per-slot Casimir norm. Every constituent obeys that bound. Thus a term can contribute to a far irrep \(\pi_j\) only if
\[
       \sqrt{c_{\pi_j}}\le C_*N_j,\quad\text{in particular }N_j\ge r_j/C_* .
\]
The Weyl bound for summing far \(d_\pi^2\) in this supported interval is at most \(C(1+N_j)^d\) per far hit. All these polynomial factors together cost at most \(C^{|H_f|}\exp(C\sum_p n_p)\), because each Taylor face feeds at most a fixed number of hits. The same face count may supply several simultaneous far cutoffs; it is never treated as independently replicated.

## 2. Preserve finite-window and moderate-tail precision in the mixed estimate

For each nonfar coordinate, integrate \(k_j\) Laplacians by parts at the character coefficient, as in the previous theorem. Crucially, derivatives on the Taylor factors must not spoil the previous nonfar budget. The [graph-weighted mixed-derivative proof](PAPER-I-HETEROGENEOUS-ORIGINAL-PATH-TAIL-2026-12-13.md#variable-order-proof-on-the-actual-interacting-fibers) also holds with arbitrary numbers \(l_j\) of fixed ordered generator slots in place of \(2k_j\): the representative count uses the maxima of those slot counts, the singleton estimate takes \(b_j\le l_j\), and the local max debit absorbs \(\sum l_j\log(B_j/l_j)\). There is no commutation of slots and no parity requirement. Consequently derivatives on \(W_0\) alone have integrated bound \(\int W_0\,dh\prod_{l_j>0}[C\sqrt{l_j(\beta+l_j)}]^{l_j}\). The proof applies unchanged to the reduced face list: conditional gradient Hessians, color independence and local derivative counts still satisfy the original bounds.

Expand the mixed Laplacians as ordered generator words, and split each ordered word by the product rule in (2). For a differentiated Taylor factor there are at most \(C N_j\) available rotation occurrences for a generator in coordinate \(j\). Each repeated differentiation inserts a generator, leaving the number of occurrences intact. Factoring all generator norms, face factor bounds and word counts costs \(C^{\sum n_p+2\sum k_j}\prod_j N_j^{2k_j-l_j}\). The factor \(C^{\sum n_p}\) includes the norm of the undifferentiated Taylor monomials. Combine both groups of slots with the binomial product rule (zero orders are omitted) to obtain, before division by the eigenvalues,
\[
 C^{\sum n_p+2\sum k_j}\int W_0\,dh\,
    \prod_{k_j>0}\big(\sqrt{k_j(\beta+k_j)}+N_j\big)^{2k_j}.
\]
For \(k_j\ge1\) put \(A_j=\sqrt{k_j(\beta+k_j)}\). Then \((1+N_j/A_j)^{2k_j}\le e^{2k_j N_j/A_j}\le e^{2N_j}\). Bounded incidence gives \(\sum_{j\notin H_f}N_j\le C\sum_p n_p\), so the Taylor factorial alone absorbs this extra cost after replacing its positive parameter \(\beta\) by \(C\beta\). This is true even when a finite-window coordinate is next to very many Taylor slots. It restores exactly the earlier independent \( [C k_j(\beta+k_j)]^{k_j}\) derivative factor at every nonfar hit, not one global high-order norm. Consequently the finite submask summation costs \(C\min(D_j,\beta^{d/2})\) per such seam, and the optimized previous moderate-tail bound costs \(C\beta^{d/2}\exp[-c r_j^2/(\beta+r_j)]\) per moderate seam. Absolute convergence of the differentiated Taylor sums at each finite set of chosen orders follows from their positive factorial majorants. Interchanges with the irrep sum use the same majorants and Weyl summability.

## 3. Shared-count Chernoff estimate, then the original witness

After all preceding factors, the outstanding coefficient cost is the original \(\int W\,dh\) times \(e^{C\beta|\mathcal D|}\) and a positive Taylor count
\[
 \sum_{\mathbf n:N_j\ge r_j/C_*\ \forall j\in H_f}
       \prod_{p\in\mathcal D}\frac{(C_0\beta)^{n_p}}{n_p!}.
\]
For nonnegative \(\eta_j\) this sum is at most
\[
 \exp\!\left[C_0\beta\sum_{p\in\mathcal D}
               \exp\!\Big(\sum_{j\in p\cap H_f}\eta_j\Big)
        -\sum_{j\in H_f}\eta_j r_j/C_*\right].
\]
Let \(b_*\) be the maximum number of far hits on any one face. The shared exponential is bounded by \(\sum_{j\in p\cap H_f}e^{b_*\eta_j}\), by the arithmetic mean bound on the product's geometric mean. Thus its total expense is at most \(C_1\beta\sum_{j\in H_f}e^{b_*\eta_j}\). Choose \(\eta_j=b_*^{-1}\log(r_j/(K\beta))\), fixed \(K\) sufficiently large and \(R\gg K\). The positive term is then \(C_1 K^{-1}\sum_j r_j\), and the cost \(e^{C\beta|\mathcal D|}\) adds at most \(C_2 R^{-1}\sum_j r_j\) in the exponent. Both are absorbed by a fixed fraction of \((C_*b_*)^{-1}\sum_j r_j\log(r_j/(K\beta))\). For this \(R\) the residual is at most \(-c\sum_j r_j\log(1+r_j/\beta)\). There is no dependence on the number of distant seams; adjacent seams share the actual budget with a bounded loss in \(c\).

For \(r_j<R\beta\), \(r_j^2/(\beta+r_j)\) and \(r_j\log(1+r_j/\beta)\) are comparable with constants fixed by \(R\). Integrate in \(U\) with the original bounded mark using precisely [the unchanged exposed witness normalization](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md#2-internal-proof-ledger-for-i-and-the-normalization-used-in-ii), \(Z^{-1}\int W\le C^{|J|}(H/\beta)^{d|J|/2}\). This cancels the nonfar powers of \(\beta\); giving each far hit an extra harmless \(\beta^{d/2}\ge1\) restores the uniform prefactor in (1). If the far set is empty use the former heterogeneous theorem directly. Absolute summability then permits the separate identity-minus-tail expansion without changing the period or selecting rare original fields.

For a useful common cutoff budget, let $m=|J|\ge1$ and $L_\varepsilon=\max\{1,\log(2 C H^{d/2}m/\varepsilon)\}$ for a target $0<\varepsilon<1$ in units of $\|F\|_\infty$. Taking $c r\log(1+r/\beta)\ge L_\varepsilon$ makes the product error at most $e^{\varepsilon/2}-1\le\varepsilon$. One sufficient radius up to fixed constants is $\sqrt{\beta L_\varepsilon}$ for $L_\varepsilon\le\beta$, and $L_\varepsilon/\log(1+L_\varepsilon/\beta)$ for $L_\varepsilon\ge\beta$. For the second claim use $x/\log(1+x)\ge\sqrt{1+x}-1$, since $2\log t\le t+1$ for $t\ge1$. The previous exponential estimate only gave an order-$L_\varepsilon$ far radius. Neither is a relative error against a small signed expectation.

## 4. Counterchecks and scientific attribution

A single shared \(SU(2)\) factor \(e^{\beta\operatorname{Tr}(xy^{-1})/2}\) gives a nonzero joint projection on equal colors even though each one-coordinate marginal is uniform. Character convolution makes its normalized two-character coefficient \(I_{n+1}(\beta)/I_1(\beta)\), via \(\int \chi_n(g)e^{\beta\cos\theta}\,dg=2(n+1)I_{n+1}/\beta\) and the dimension \(n+1\) in the convolution. The positive Bessel series ([DLMF 10.25.2](https://dlmf.nist.gov/10.25.E2)) and Stirling show fixed-\(\beta\) decay \(-\log(I_{n+1}/I_1)=n\log(n/\beta)+O_\beta(n)\). This comparator precludes a Gaussian far-tail exponent proportional to \(n^2/\beta\) merely from twisted locality, and its shared factor pays the same Taylor order for **both** cuts. It tests the form of the estimate on a local shared face, not optimum constants for the whole lattice with every admitted witness. Crucially the bounded original mark may not follow the auxiliary kernel sign; rare signed denominators and the complete physically normalized continuum stress are still outside this theorem. It gives no low physical Bohr suppression or mass generation.

[Oeckl–Pfeiffer's exact dual representation expansion](https://arxiv.org/abs/hep-th/0008095) and their \(SU(2)\) Bessel coefficients already supply standard character-cutoff ingredients. [Draper–Gupta (47c)–(48)](https://arxiv.org/html/2610.23681v1#S3.SS2) use split-link and site-singlet measurements for occupation comparisons; [Tong et al. Theorems 6 and 12](https://arxiv.org/pdf/2110.06942) compare real-time dynamics and isolated-state upper-number truncation under their own hypotheses. Neither is this explicit heterogeneous signed-path estimate with unaltered normalization and simultaneous near-seam saturation. We did not replace their assumptions with a general complex analyticity assertion; the finite tensor support, localized derivative debit and shared Chernoff allocation are the scoped extension. General scientific priority and full independent referee review remain unresolved.

[Executable fixture](verify-paper-i-factorial-wilson-seam-tail-2026-12-13.mjs) checked 260 exact tensor multiplicity/support cases, 30 joint Laurent degrees for noncommuting axes, 2,100 neighboring derivative budget cases, 27 independently enumerated positive joint Taylor tails, 16 far-tail allocation tests, and 27 shared \(SU(2)\) coefficients with 12 far-order exponent diagnostics. The numerical Bessel and tail controls corroborate scale, not the analytic proof. Readiness B, frozen manuscript unchanged.
