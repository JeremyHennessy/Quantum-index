# Paper I: an exponential cutoff tail for the original signed compact Wilson path

December 13, 2026 UTC · additive Track B1 theorem · exact base a684da0b8d6f13cb5417438091ef1966acacd229. Same finite lattice, Wilson action, gauge projection, path and period as the [consolidated Paper I theorem](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md). No scientific priority, external review or continuum claim.

**Result.** Make explicit the growth of the mixed derivative constant in the original jointly twisted Wilson action. If several selected seams use the high-color tail beyond radius \(r\ge\sqrt\beta\), each earns the exponential factor \(\exp[-c\,r^2/(\beta+r)]\), while other seams keep their independently saturated finite-window factors. The crossover is Gaussian in \(r/\sqrt\beta\) up to order \(\beta\), exponential in \(r\) farther out. The source can be any bounded signed or complex function of the **original** path, even across an edited temporal face. No smoothness of that source is required and no positive sign for the projector kernel is used. The normalization is the original **unmarked** partition, not a possibly small signed-source expectation.

## 1. Exact scope and estimated quantity

Keep the finite, homogeneous, isotropic compact Wilson setting of the consolidated theorem, with fixed connected compact matrix group \(G\), dimension \(d\), faithful Wilson representation, probability Haar and bi-invariant metric, \(\beta\ge1\), original spacetime volume \(V\), period \(N\), \(H=1+\log(2+\beta)/V\). Retain its face-disjoint exposed-cube witness geometry for every admitted seam. Let \(J\) be the actual hit set; for \(L\subseteq J\) use the central high-tail projector kernel \(k_{>r}\) with the **same lower radius** \(r\) on each of these hits. At \(J\setminus L\) use any central finite submask with size \(D_j=\sum_{\pi\ \mathrm{in\ its\ mask}}(\dim \pi)^2\). Other prescribed seams and their actual spacings stay. With \(W(U;h)\) the genuine twisted action density and \(F(U)\) untouched in its arguments, the normalized original integral satisfies
\[
 \left|\frac1Z\int dU\,F(U)\int dh\,W(U;h)\prod_{j\in J}k_j(h_j)\right|
 \le \|F\|_{\infty}\, C^{|J|}H^{d|J|/2}
       \prod_{j\notin L}\min(1,D_j\beta^{-d/2})
       \exp\!\left[-c\,|L|\,\frac{r^2}{\beta+r}\right].              \tag{1}
\]
An empty mask gives zero. A tail means the absolutely summed central coefficient series or a limit of its finite pieces. Consequently replacing all identity kernels by the common radius-\(r\) window has absolute error at most
\[
 \|F\|_\infty\left[(1+C H^{d/2}e^{-c r^2/(\beta+r)})^{|J|}-1\right]. \tag{2}
\]
This improves the prior fixed-power tail (and controls the dependence on the number of actual hits); it does not turn a low-color deletion into a high-color truncation theorem.

## 2. The actual mixed derivative budget, with its order dependence

Fix the original field \(U\). Write \(W(U;h)=W_0(U)e^{\beta f_U(h)}\) with \(W_0>0\). In the interaction graph of rotation coordinates, adjacency means appearing on a common actual temporal face. Its maximum degree \(D\) is fixed. For one **ordered** derivative word of length \(s\ge1\), a nonzero mixed derivative of \(f_U\) has all its variables on some one face and has absolute bound \(C_1^s\). Indeed one face trace is a product with a fixed number of occurrences of the \(h\)'s and their inverses. An invariant derivative inserts one fixed representation generator at one occurrence and leaves the count of differentiated occurrences unchanged. There are at most a fixed number of choices at each step. Sum over the bounded number of faces incident to one specified differentiated variable. This remains true when a single genuine face contains two noncommuting rotations. No derivative order is exchanged.

For a coordinate conditional, the log-density \(v\) on compact \(G\) has a uniform Hessian bound. Integrate \(\operatorname{div}(|\nabla v|^{2l-2}\nabla v\,e^{\beta v})\):
\[
 \beta \mathbb E|\nabla v|^{2l}\le C\,l\ \mathbb E|\nabla v|^{2l-2}.
\]
Iteration gives \(\mathbb E|\nabla v|^{2l}\le (C/\beta)^l l!\), so for real \(p\ge1\) the \(L^p\) bound is \(C\sqrt{p/\beta}\) by raising to the next even integer and monotonicity. Color the graph with at most \(D+1\) colors. Conditional on all other variables, a color is independent under the actual measure \(W\,dh/\int W\,dh\). Hölder across colors at the fixed color count and the conditional moment estimate show
\[
 \mathbb E\prod_j|\nabla_j f_U|^{b_j}
 \le \prod_{b_j>0}\big(C\sqrt{b_j/\beta}\big)^{b_j}.                 \tag{3}
\]
This controls rare and flat rotational fibers without imposing any critical point or positive curvature; normalization is in the exact rotation law at each fixed original \(U\).

Choose a fixed integer \(k_0>d/2\), and \(k\ge k_0\). Differentiate \(k\) Laplacians at each \(L\)-hit and \(k_0\) at each \(R\)-hit, with \(R\cap L=\varnothing\) and all other hits undifferentiated. Then
\[
 \int\left|\prod_{j\in L}\Delta_j^k
              \prod_{j\in R}\Delta_j^{k_0}W(U;h)\right|\,dh
 \le [Ck(\beta+k)]^{k|L|}(C\beta)^{k_0|R|}
            \int W(U;h)\,dh.                                      \tag{4}
\]
Here and below C can depend on \(k_0,G,D\) and the fixed Wilson representation but **not** on \(k\) or on the lattice. To see the combinatorial step, expand Laplacians into ordered words and apply the ordered product rule to the exponential. Let \(n=2k|L|+2k_0|R|\) be the number of labeled derivative slots. A term is indexed by a partition of its slots, with a nontrivial block surviving only if its variables occur on some common face. Mark a block if it contains a high-order slot. Choose the subset of least-labeled block representatives and for each slot its block flag; this costs at most \(4^n\). Each unmarked nonrepresentative may select only one of \(C k_0\) eligible nearby low-order slots; each marked nonrepresentative one of \(Ck\) eligible nearby slots. It follows that the sum over allowable partitions of \(k^{-b}\), with \(b\) the number of marked nonrepresentatives, is at most \(C^n\). This is an injection into rep assignments, not a bound by a per-slot subset of all companions.

Pay the functional norm times \(k^b\) **before** summing with those weights. A high singleton pays \(C\sqrt{k\beta}\), a low singleton \(C\sqrt\beta\), by (3). A pure low block of size \(s\ge2\) pays at most \(C^s\beta^{s/2}\). For a marked block of size \(s=h+l\ge2\) with \(h\) high slots and \(l\) low slots, use
\[
 k^{s-1}\beta
 \le [k(\beta+k)]^{s/2}
 \le [k(\beta+k)]^{h/2}\beta^{l/2} (2k)^{l}.                         \tag{5}
\]
The first inequality follows by using \(k\beta\) if \(\beta\ge k\) and \(k^2\) otherwise and noting \(s\ge2\). The second uses \(k(\beta+k)/\beta\le 2k^2\) for \(\beta\ge1,k\ge1\). Only boundedly many low slots can occur in **any** marked blocks per high hit: at most \(2k_0D|L|\), since their coordinate is a neighbor of a differentiated high coordinate. Hence the total factor \((2k)^{2k_0D |L|}\) is bounded by \(C^{k|L|}\). The estimates of ordered derivative words, the combinatorial sum \(C^n\), and (3) applied jointly to the singleton factors give (4). This proof specifically avoids applying a large derivative order constant at every low hit when only a few hits are in a tail.

## 3. Optimize a true absolute spectral estimate, then integrate the original path

For a tuple of representations set \(R=\{j\notin L:c_{\pi_j}>\beta\}\) for this tuple alone. Integrate (4) by parts against \(\prod_j\overline{\chi_{\pi_j}}\); the original source \(F(U)\) is not differentiated. For each high-tail coordinate this costs \([Ck(\beta+k)/c_{\pi_j}]^k\) multiplying \(\dim\pi_j\); for each other high-Casimir coordinate \((C\beta/c_{\pi_j})^{k_0}\) and otherwise 1. Each projector supplies a second factor of its dimension. The established compact Weyl count yields, per finite mask, at most \(C\min(D_j,\beta^{d/2})\) by summing the fixed-order bound. For \(\rho=r^2/(\beta+r)\) larger than a fixed constant, choose \(k=\lfloor c_0\rho\rfloor\ge k_0\), \(c_0>0\) small enough that \(Ck(\beta+k)\le r^2/4\). This follows from \(k\beta\le c_0 r^2\) and \(k^2\le c_0^2 r^2\); no estimate depends on the total number of hits. Dyadic Weyl summation gives per high-tail coordinate
\[
 \sum_{\sqrt{c_\pi}>r}(\dim\pi)^2[Ck(\beta+k)/c_\pi]^k
   \le C r^d\,4^{-k}
   \le C\beta^{d/2} e^{-c\rho}.
\]
In the last step \(\rho\ge (r/\sqrt\beta)/2\) for \(r\ge\sqrt\beta,\ \beta\ge1\), so the polynomial prefactor is absorbed by reducing \(c\). For bounded \(\rho\) use the fixed-order estimate \(k=k_0\) and absorb the desired exponential in the constant. The integral over U now costs the *same* witness-cube bound \(C^{|J|}(H/\beta)^{d|J|/2}Z\) in [consolidated Eq. (2)](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md#2-internal-proof-ledger-for-i-and-the-normalization-used-in-ii). Pointwise absolute summability and inversion at the identity justify summing before changing the norm or reinserting the unchanged source. Expanding identity minus the high tail at each actual hit yields (2). Neither step inserts a new Euclidean time slice.

## 4. Closest precedent and falsification controls

- [Draper–Gupta v1 §3.2, equations (47c)–(48)](https://arxiv.org/html/2610.23681v1#S3.SS2) and §3.3 give the split-site irrep and singlet measurements and their normalized ground-state limits. That operator geometry is prior. Their literal two-half-step spatial seam and ground-state occupation ratios do not contain (4), an original simultaneous face rotation derivative estimate uniform in differentiation order and number of hits. Conversely (1) does not compute those ratios. Changing the group alone would not be novelty.
- [Tong–Albert–McClean–Preskill–Su, Theorems 6 and 12](https://arxiv.org/pdf/2110.06942#page=40) give real-time upper-number truncation and an isolated Hamiltonian eigenstate tail. This predates any generic “high truncation works” claim. Their initial-window/leakage or isolated-state hypotheses do not give the original-path bounded signed-source estimate across many seams with no spectral restriction. Our cutoff is on rotations in the original Gibbs path, not a theorem on uniform real-time simulated dynamics.
- The single \(U(1)\) face has the classical Bessel coefficient \(I_n(\beta)\), [standard integral](https://dlmf.nist.gov/10.32.E3). For \(\beta\to\infty\), \(n/\sqrt\beta\to a\), its coefficient divided by \(I_0(\beta)\) tends to \(e^{-a^2/2}\): scale the angular integral by \(\sqrt\beta\) and dominate by a Gaussian using \(1-\cos\theta\ge2\theta^2/\pi^2\) on \([-\pi,\pi]\). Thus the crossover near the thermal radius is not an effect invented by the compact non-Abelian proof. The genuine shared-coordinate control \(e^{\beta\cos(x-y)}\) has exactly uniform coordinate marginals but nonzero diagonal pair coefficients \((n,-n)\) of this size. A product of single-coordinate **marginal** tails would therefore be false; the mixed derivative computation, not independence, pays them. At fixed \(\beta\) the scalar Bessel tail can be faster than (1); no sharp far-tail rate is claimed.
- The previous \(h\)-dependent signed-lift obstruction remains: allowing a bounded source to track the projector kernel sign can destroy even uniform saturation. The proof of (4) has no derivatives of \(F\) only because \(F\) uses the original \(U\) coordinates. The inequality still charges \(\|F\|_\infty\), so it does not pay the full physically normalized stress if its size grows, or a rare signed denominator. Large representation tail control is not suppression of low physical Bohr differences or the mass gap.

[Internal verifier](verify-paper-i-exponential-original-path-tail-2026-12-13.mjs) checks 32,095 exact mixed-block budgets, 71,279 partitions in five explicit bounded-neighbor slot graphs, 15 optimization choices and 48 interacting angular coefficients via two independent evaluation paths. A separate convolution provides 42 stable checks and deliberately retains a known frustrated-fiber cancellation in two numerically ill-conditioned cases. The 28 shared-face controls verify nonzero joint coefficients despite uniform marginals. These calculations corroborate the count and controls; they are not worldwide priority or independent external review. Classification: standard ordered differentiation, Bessel coefficients and elliptic counting; **nontrivial extension** of the original signed compact Wilson path comparison through a quantitative uniform mixed derivative bound. Readiness remains B, frozen manuscript unchanged.
