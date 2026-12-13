# Paper I: independent cutoff radii in the original signed Wilson path

December 13, 2026 UTC · additive internal Track B1 theorem · exact base 1e45ec3ba4ea4ea1cde553cfaf3b977de426086e. The [consolidated Paper I](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md) setting, including original period, Wilson action and every exposed witness cube, is unchanged. The [previous exponential bound](PAPER-I-EXPONENTIAL-ORIGINAL-PATH-TAIL-2026-12-13.md) paid a common tail radius. This proof pays independently chosen orders and consequently every specified tail radius, even with differently sized neighboring cuts on an actual shared face. It is a finite-regulator theorem, not an infrared or gap estimate.

## Statement

Let the finite isotropic compact Wilson lattice and its genuine simultaneous rotations be exactly those of consolidated Paper I, with compact matrix group dimension \(d\), \(\beta\ge1\), \(H=1+\log(2+\beta)/V\), true original period \(N\), and original unmarked partition \(Z\). The actual hit set is \(J\). For \(j\in L\subseteq J\), use the central high tail \(k_{>r_j}\), \(r_j\ge\sqrt\beta\). At every other hit use a finite central submask of rank sum \(D_j=\sum_{\pi\text{ in mask}}(\dim\pi)^2\). For a bounded signed or complex mark \(F(U)\) on the original field, with no dependence on the auxiliary rotations \(h\), set
\[
 \mathcal I_J(F)=\frac1Z\int dU\,F(U)\int dh\,W(U;h)\prod_{j\in J} k_j(h_j).
\]
Then, with constants fixed by the admitted geometry degree and group data,
\[
 |\mathcal I_J(F)|
 \le \|F\|_\infty C^{|J|}H^{d|J|/2}
       \prod_{j\notin L}\min(1,D_j\beta^{-d/2})
       \exp\!\left[-c\sum_{j\in L}\frac{r_j^2}{\beta+r_j}\right].                 \tag{1}
\]
An empty mask gives zero. Finite mixtures and infinite tails are interpreted through the absolutely summed character coefficients. The unchanged identity-to-window approximation at the original period has error
\[
 \|F\|_\infty\left[\prod_{j\in J}\left(1+C H^{d/2}
                  \exp[-c r_j^2/(\beta+r_j)]\right)-1\right].                 \tag{2}
\]
It is enough along a sequence of windows that \(H^{d/2}\sum_j \exp[-c r_j^2/(\beta+r_j)]\to0\) to make this error vanish relative to the displayed \(\|F\|_\infty\) budget. This is *not* a relative approximation to the signed signal.

## Variable-order proof on the actual interacting fibers

Fix \(U\) and write the positive density as \(W(U;h)=W_0(U)e^{\beta f_U(h)}\). Rotations sharing an actual face are neighbors. The closed graph neighborhoods \(N[j]\) have size at most \(D+1\), and \(N_2[j]\), the closed distance-two neighborhood, has size at most \((D+1)^2\equiv Q_2\). These statements concern the true local incidence, not sampled independence. For orders \(k_j\in\mathbb Z_{\ge0}\), let \(A=\{j:k_j>0\}\), \(n=2\sum_j k_j\), \(M_j=\max_{i\in N[j]}k_i\), \(B_j=\max_{i\in N_2[j]}k_i\). For \(j\in A\) these maxima are at least 1.

Every nontrivial differentiated block of \(f_U\) is supported on one actual face, so its coordinates form a clique, and an ordered \(s\)-slot derivative has absolute bound \(C_1^s\). The verification is the generator-insertion argument in the [common-order proof, §2](PAPER-I-EXPONENTIAL-ORIGINAL-PATH-TAIL-2026-12-13.md#2-the-actual-mixed-derivative-budget-with-its-order-dependence); each derivative acts on one of a bounded number of occurrences, including inverse occurrences. The conditional integration by parts on a single compact factor with uniformly bounded Hessian gives \(\beta\mathbb E|\nabla_j f_U|^{2a}\le C a\,\mathbb E|\nabla_j f_U|^{2a-2}\). Given the other colors, each graph color is conditionally independent and its gradient factors have disjoint own-coordinate dependence. With Hölder across a fixed \(D+1\) colors this gives
\[
 \mathbb E_{W/\int W}\prod_{j:b_j>0}|\nabla_j f_U|^{b_j}
 \le\prod_{j:b_j>0}(C\sqrt{b_j/\beta})^{b_j}.
\]
This is used only for singleton blocks, with \(b_j\le2k_j\); no non-singleton is treated as independent.

Expand the ordered Laplacian words by the ordered product rule into partitions of the \(n\) labeled slots. No derivatives in a coordinate are interchanged. Use the least-labeled slot of each block as its representative. Assign to a partition the weight
\[
 w(P)=\prod_{s\ {\rm nonrepresentative}} M_{j_s}^{-1},
\]
where \(j_s\) is the coordinate of slot \(s\). Once the representative set is chosen, each nonrepresentative chooses a representative in its closed neighborhood; there are at most \(2(D+1)M_{j_s}\) candidates. The representative assignment reconstructs the partition. Allowing extra choices only increases the sum of positive weights, so \(\sum_{P}w(P)\le[4(D+1)]^n\). This bound includes arbitrary ratios of neighboring orders. It does not use the global maximum order at every slot.

Pay the inverse weight inside each term **before** summing. For a nontrivial block \(T\) of size \(s\ge2\), set \(m_T=\max_{j\text{ represented in }T}M_j\). Since each pair of its coordinates shares a face, every \(j\) in \(T\) satisfies \(m_T\le B_j\). Its differentiated exponential factor after inverse-weight payment is bounded by \(C_1^s\beta m_T^{s-1}\). For each such block,
\[
  \beta m_T^{s-1}\le[m_T(\beta+m_T)]^{s/2}
  \le\prod_{u\in T}\sqrt{B_{j_u}(\beta+B_{j_u})}.                            \tag{3}
\]
For the first inequality, \(\beta\ge m_T\) uses \(s/2\ge1\) after dividing by the geometric mean, and \(\beta<m_T\) uses \(m_T^s\). A singleton's joint norm costs \(C\sqrt{\beta k_j}\), below the same per-slot budget. Summing the graph weights and the fixed-basis Laplacian word expansion therefore bounds the mixed relative \(L^1(dh)\) norm by \(C^n\prod_{j\in A}[B_j(\beta+B_j)]^{k_j}\).

The crucial debit is genuinely local. Since \(\beta+B_j\le (B_j/k_j)(\beta+k_j)\) and \(x\log(y/x)\le y-x\) for \(0<x\le y\),
\[
 \prod_{j\in A}
 \left[\frac{B_j(\beta+B_j)}{k_j(\beta+k_j)}\right]^{k_j}
 \le \exp\!\left(2\sum_{j\in A}(B_j-k_j)\right)
 \le \exp\!\left(2(Q_2-1)\sum_j k_j\right).                                   \tag{4}
\]
The last step uses a nonnegative \(k\), \(B_j\le\sum_{i\in N_2[j]}k_i\), and the fact that the undirected graph lets each \(k_i\) appear in at most \(Q_2\) such sums. Thus even a very high order next to many low orders is paid by the total local budget, with no \(k_{\max}\) factor on the small seams. Absorb (4) and \(C^n\):
\[
 \int \left|\prod_j\Delta_j^{k_j}W(U;h)\right|dh
 \le \prod_{j\in A}[C k_j(\beta+k_j)]^{k_j}\int W(U;h)\,dh.                    \tag{5}
\]
This estimate also permits \(k_j=0\), including on undifferentiated coordinates joining neighbors; they are not divided by zero. All estimates are on compact smooth fibers before the measurable bounded mark is introduced.

## From individual orders to independent representation tails

Integrate by parts against the character of each chosen irrep. A coordinate with order zero costs \(1\) beyond the dimension of its character; every other coordinate costs \([C k_j(\beta+k_j)/c_{\pi_j}]^{k_j}\), by (5). Choose \(k_0>d/2\). On finite masks use order \(0\) for \(c_{\pi_j}\le\beta\), order \(k_0\) otherwise. The product Weyl count permits the sum \(\le C\min(D_j,\beta^{d/2})\) per finite mask since the two dimension factors are exactly those of the central projector and coefficient.

Let \(\rho_j=r_j^2/(\beta+r_j)\). At a large-\(\rho_j\) tail, use \(k_j=\lfloor \epsilon\rho_j\rfloor\) for a fixed sufficiently small \(\epsilon>0\), in the region where it is at least \(k_0\). Then \(C k_j(\beta+k_j)\le r_j^2/4\), because \(k_j\beta\le\epsilon r_j^2\), \(k_j^2\le\epsilon^2r_j^2\). The dyadic Weyl sum in that coordinate costs at most \(C r_j^d4^{-k_j}\le C\beta^{d/2}e^{-c\rho_j}\); here \(\rho_j\ge r_j/(2\sqrt\beta)\) when \(r_j\ge\sqrt\beta\). On the bounded-\(\rho_j\) range simply use \(k_j=k_0\), the fixed-order summable estimate and a bigger constant. Distinct radii are optimized **simultaneously**, not iterated under a changed Gibbs law. Applying the unchanged unmarked witness normalization [consolidated Eq. (2)](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md#2-internal-proof-ledger-for-i-and-the-normalization-used-in-ii) cancels each \(\beta^{d/2}\) and gives (1). The product character sums are absolutely controlled for finite \(J\), permitting the finite-tail limit and evaluating the identity distribution without a new time slice. Expand its independent identity-minus-tail terms for (2). The empty product gives zero error, as required.

A smallest-radius proof keeps only \(|L|\min_j\rho_j\). Even selecting the best subset at one common threshold optimizes only \(\sup_t t\,\#\{j:\rho_j\ge t\}\). For \(\rho_j\) proportional to \(m/j\), these single-threshold scores are of order \(m\), whereas \(\sum_j\rho_j\) is of order \(m\log m\). This is a concrete limitation of a single common-order application, not an impossibility claim about every other proof.

## Adverse controls, attribution and boundaries

- A two-face compact \(U(1)^3\) chain with weight \(e^{b\cos(x-y)+c\cos(y-z)}\) has uniform marginals in \(x,y,z\) but nonzero joint coefficient \(I_p(b)I_q(c)\) at \((p,q-p,-q)\), up to the common normalizer \(I_0(b)I_0(c)\). Thus separately optimized cutoffs cannot be multiplied using marginal independence. The proof used the interacting law and partitions across an actual shared coordinate. The [Bessel integral](https://dlmf.nist.gov/10.32.E3) and representation counting are not novel.
- [Draper–Gupta §§3.2–3.3, Eq. (47c) and (48)](https://arxiv.org/html/2610.23681v1#S3.SS2) give the split-link and site-singlet measurements and study occupation ratios. Different time construction and mark; their results do not state (5) for the unchanged joint Wilson rotation density. [Tong et al., Theorems 6 and 12](https://arxiv.org/pdf/2110.06942) provide Hamiltonian truncation for commuting local-number labels with leakage/initial-window assumptions, and an isolated-eigenstate number tail, respectively. These are prior high-number results, but are not an original-period signed Gibbs comparison with independent seam orders. Neither (1) nor (5) implies those real-time or isolated-state conclusions. The finite-degree debit is a nontrivial scoped extension of our common-order lemma, not a claim of worldwide priority.
- The former \(h\)-dependent sign-following lift, rare signed denominator and physical-source normalization controls remain. The mechanism is compatible with gapless comparators, does not suppress low physical Bohr frequencies or surviving neutral correlations, and leaves the weighted inverse-\(5/2\) stress moment entirely open. No new source filter, shift of time origin, or positive threshold follows.

[Reproducible internal fixture](verify-paper-i-heterogeneous-original-path-tail-2026-12-13.mjs) independently checked 662,337 admissible partitions, 1,050 exact block payments, 43,328 integer local order-ratio comparisons, 1,088 graph debit checks, 12 large-radius optimization cases, and 12 shared-rotor Fourier coefficients by series and quadrature. Integer fixtures are exact; rotor quadrature is a diagnostic, not the proof. Internal critical review only, no external review. Readiness remains B.
