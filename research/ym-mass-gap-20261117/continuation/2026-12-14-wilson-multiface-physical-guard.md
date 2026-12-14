# Hard Wilson face clusters: a spatial cycle threshold for the physical guard

December 14, 2026 UTC · Track A C/D1 · exact base de314a7c248133e423640dc52e33b4a9c9195719. Internal finite-regulator result. This extends the [one-face physical guard](2026-12-13-wilson-local-physical-guard.md) without changing the original Wilson step or deleting any physical state.

**Conclusion.** For distinct hard temporal faces on one actual step, the fixed-coupling transition in the allowed physical padding is the largest fraction of marked edges on a spatial nonbacktracking directed cycle. A closed marked spatial loop rules out **every** positive relative transfer power even in the full interacting theory. At the borderline padding, adjoining one *fixed*, unmarked bypass color can already destroy the guard: the first one, two or three consecutive sides of an elementary square have strictly open thresholds 1/4, 1/2 and 3/4, respectively. In the other direction, bounded marked trees have a product rarity bound on both signed legs, uniform in coupling, volume and the number of components, with one sufficient padding below one depending only on the tree-size bound. None of these claims controls the normalized collective scalar source.

## 1. Setup and exact fixed-coupling transition away from equality

On a nonaliasing finite rectangular spatial three-torus, with side lengths at least four, use the actual fundamental SU(2) Wilson step at temporal coupling \(b\ge1\). Allow spatial strengths at most \(C_0 b\). Keep the original spatial half-action \(M\) and normalized positive kinetic factor \(K=\bigotimes_e K_b/\lambda_0(b)\), and set \(T=MKM\), \(\Lambda=\|T\|_{\rm phys}\) and \(R=T/\Lambda\). The physical space is the whole Gauss-invariant space. For nonempty marked edge set \(J\), \(B_J\) replaces the factors at \(e\in J\) by the central convolutions of \(k_b\,1_{\{v\ge q_e\}}/\lambda_0\), with \(0<q_e<2\), and leaves all other factors intact. The actual insertion is \(T_J=M B_J M\). It is self-adjoint, not assumed positive as a form. Define \(s=1-\alpha\) for \(0\le\alpha\le1\).

Make the directed graph whose vertices are the oriented lattice edges \((x,y)\), with arrows from \((x,y)\) to \((y,z)\) only for \(z\ne x\). Give a vertex reward one if its underlying undirected edge belongs to \(J\). Let \(\nu_J\) be the maximum mean vertex reward over directed cycles (equivalently give each arrow its destination reward). This is ordinary [maximum cycle mean](https://www.sciencedirect.com/science/article/pii/0012365X78900110) on this particular directed graph; the connection to the Wilson form does not follow from the graph algorithm.

1. If \(\nu_J<\alpha<1\), then \(\pm T_J/\Lambda\le C R^s\). At fixed \(b\) the constant is uniform over spatial volumes for a bound on \(|J|\) and a positive fixed margin \(\alpha-\nu_J\). There is no assumption that \(J\) is disjoint by vertices.
2. If \(0\le\alpha<\nu_J\), no such finite constant exists even on the fixed finite lattice. This is failure of an absolute signed-form comparison, not necessarily divergence in both signs for every simultaneous mark.
3. At \(\alpha=1\) one has an absolute form bound; in particular if \(J\) contains a spatial cycle the only allowable \(\alpha\) in this interval is one. For the stated elementary-square subpaths the \(\alpha=\nu_J<1\) endpoints also fail by §4. No claim about the endpoint of a general marked pattern is needed.

## 2. Local Gauss circulation and the upper bound

An SU(2) Gauss singlet with nonzero edge colors has highest weights \(n_e\ge0\) obeying \(n_e\le\sum_{f\ne e}n_f\) at each endpoint, via the invariant-tensor criterion (see [Oeckl–Pfeiffer, §§2–3](https://arxiv.org/pdf/hep-th/0008095#page=6)). In fact the polygon and even total-weight conditions are sufficient at a single vertex by Clebsch–Gordan. For the upper bound only the inequality is used. Put mass \(n_e\) on each orientation of \(e\). At a vertex, partition a circle of circumference the total incident mass into consecutive intervals of those lengths. None occupies more than half the circle. Match an incoming interval to the outgoing intervals reached by a half-circle rotation. Intersection lengths have both the required row and column sums and zero same-edge entries. Thus the actual allowed colors supply a nonnegative circulation on the directed graph. This construction applies even where there is no loop expansion in a preferred intertwiner basis.

Let \(k=|J|\); take \(S\) to be the undirected edge collar of radius \(r\ge1\) about \(J\) in the ordinary line-graph distance, with \(\theta=\max\{\nu_J,k/(k+r)\}<\alpha\). It contains only \(O(k(r+1)^3)\) edges on the cubic lattice, including on a wrapping torus. Restrict the circulation to oriented edges in \(S\), recording incoming and outgoing flows cut by its boundary. Decompose the finite restricted flow into directed simple cycles and simple directed paths connecting input to output boundary vertices. One proof attaches a source and sink, removes internal cycles, then repeatedly removes a positive source-to-sink path at its minimum residual flow. The occupation at a vertex is the sum of its weights from these cycle and path passages, including path endpoints. A cycle's marked fraction is at most \(\nu_J\). A simple path sees at most \(2k\) marked oriented edges. If it sees any, there are at least \(r\) unmarked oriented edges before its first marked edge and at least \(r\) after its last: its boundary ends were adjacent to an omitted edge. A path with no mark costs zero in the numerator. In particular every actual Gauss color labeling satisfies
\[
\sum_{e\in J} n_e\le \theta\sum_{e\in S}n_e .
\]
The factor two for orientation cancels. In contrast to a volume-global convexity estimate, this is supported on finitely many actual local edges.

Write \(c_b(n)=-\log(\lambda_n/\lambda_0)\). At fixed \(b\), \(c_b(n)=n\log(1+n)+O_b(n+1)\). If \(L=\sum_{e\in S}n_e\), convexity of \(t\log(1+t)\) gives \(\sum_{S}c_b(n_e)\ge L\log(1+L)-O_{b,|S|}(1+L)\). The marked cost is at most \(\theta L\log(1+L)+O_{b,|S|}(1+L)\). Let \(K_\perp,K_S\) denote the product on the complement and on \(S\), using identities for omitted factors. In the exact spin basis the log magnitude of the eigenvalue of \(B_J/(K_\perp K_S^s)\) is at most
\[
\sum_{J}c_b(n_e)-\alpha\sum_{S}c_b(n_e)
\le-(\alpha-\theta)L\log(1+L)+O_{b,|S|}(1+L),
\]
since each normalized marked convolution eigenvalue has absolute value at most one, including at zero. This proves the localized kinetic form on the entire invariant space; there is no truncation in \(L\).

Now use the genuine physical transfer comparison, not \(T^s=MK^sM\). With \(X=K_\perp^{1/2}M\) and \(\Lambda_*=\|X\|_{\rm full}^2\), the [local symmetric pinning lemma](2026-12-13-wilson-local-physical-guard.md#2-local-pinning-with-the-true-spatial-energy) gives \(\Lambda_*/\Lambda\le C_{\rm pin}^{|S|}\) for **any** such \(S\). Its fiber trial uses Gaussian-scale Haar balls and cancellation of the first-order true spatial action; the Hessian price is proportional to the number of selected links, by bounded degree. It neither assumes a flat background nor removes the complement's Gauss constraints. As in that proof, the full top vector is physical by strict kernel positivity and gauge symmetry. The contraction case of [Hansen–Pedersen, Theorem 2.1](https://arxiv.org/pdf/math/0204049#page=3) gives \(X^*K_S^sX\le\Lambda_*^\alpha T^s\). Congruence then proves the claimed normalized full physical transfer statement with just the local factor \(C_{\rm pin}^{\alpha |S|}\). For \(\alpha=1\) take \(S=J\) and use \(X^*X\) directly, with the product bound given by the zero-color weights.

## 3. Below the threshold: actual invariant vectors and actual signed cutoff coefficients

Choose a directed cycle attaining \(\nu_J\). Let \(m_e\in\{0,1,2\}\) count the occurrences of the undirected edge; an edge can occur in both orientations. The scaled labeling \(n_e=2\ell m_e\) satisfies the polygon condition because every occurrence at a vertex is paired with a different incident edge, and the even parity condition is immediate. Choose a genuine nonzero invariant tensor at each vertex and complete it to a unit spin network. These are available for arbitrary \(\ell\). The factorial part of that network's log kinetic ratio has leading term
\[
2\ell\Big(\sum_{e\in J}m_e-\alpha\sum_e m_e\Big)\log \ell .
\]
The actual cutoff multipliers do not cancel this gain. To see this simultaneously over all marked faces, put \(\vartheta_e=\arccos(1-q_e)\) and \(g=e^{-b(1-\cos\vartheta)}\sin\vartheta\). With \(w=n+1\), for each fixed interior cutoff,
\[
\mu^e_n=\frac{2}{\pi}\left(\frac{g(\vartheta_e)\cos(w\vartheta_e)}{w^2}
-\frac{g'(\vartheta_e)\sin(w\vartheta_e)}{w^3}\right)+O_{b,q_e}(w^{-4}).
\]
This is repeated integration by parts; the upper endpoint contributes neither \(g(\pi)\cos(w\pi)\) nor \(g'(\pi)\sin(w\pi)\), and the next boundary or integral is of the stated remainder order. For all \(e\in J\) with \(m_e>0\), select common unbounded integers \(\ell\) for which \(2\ell m_e\vartheta_e\to0\) modulo \(2\pi\). The elementary simultaneous recurrence on a finite torus follows by pigeonholing integer multiples; a bounded sequence of return multiples implies one exact period instead. If \(\vartheta_e\ne\pi/2\), the first coefficient is bounded below in absolute value along this sequence. At \(\pi/2\), even \(n\) makes the first cosine vanish exactly, but the second has unit sine and \(g'(\pi/2)=-b e^{-b}\ne0\). A marked edge with \(m_e=0\) contributes its positive zero-color weight. These polynomial costs cannot offset the positive \(\ell\log\ell\) coefficient when \(\alpha<\nu_J\). This argument neither replaces the actual discontinuous factor by an analytic excess nor relies on a sign coincidence.

Finally, a physical form bound at fixed volume would imply one for the diagonal kinetic comparison. Indeed, \(M^{-1}\) is bounded on that finite regulator and commutes with gauge transformations, and the same contraction Jensen inequality gives \(M^{-1}T^s M^{-1}\le\|M^{-1}\|^{2\alpha} K^s\). At \(s=1\) use exact congruence. This is a contradiction even if the hypothetical physical constant is allowed to depend on that volume or the spatial couplings.

## 4. A fixed unmarked bypass defeats critical padding

On an elementary square mark the first \(k=1,2,3\) consecutive sides. Then \(\nu_J=k/4\). For one mark, consecutive marked occurrences require at least three unmarked arcs on the triangle-free torus (orientation reversal would require a closed detour without immediate backtracking). For two sides, a marked run has length at most two, and between runs at least two unmarked arcs are required: there is no unmarked edge between any pair of the three marked vertices. For three sides a run has length at most three and at least one unmarked arc separates runs. The square realizes all three upper bounds. Marking all four sides gives one.

The maximizer alone has equal color \(n\) on the four edges, so its factorial upper and lower leading costs cancel at \(\alpha=k/4\). Take a second spatial plaquette perpendicular to the first and sharing only one **marked** edge. Give that added plaquette a fixed even label \(j\) and add the loop's labels to the original loop's \(n\), producing \(n+j\) at the shared edge. The positive label combination again admits a genuine Gauss intertwiner at each vertex. The three new compensator edges have the fixed cost \(3\alpha c_b(j)\). The shared marked edge yields a gain
\[
(1-\alpha)[c_b(n+j)-c_b(n)]=(1-\alpha)j\log n+O_{b,j}(1),
\]
by the factorial asymptotic with \(j\) fixed. The other square color costs cancel in the comparison with the pure square. Choose an arbitrarily large even \(j\) with \((1-\alpha)j>3k\). For the shared edge with a non-half-angle cutoff, also choose \(\cos((j+1)\vartheta_e)\ne0\), possible by the same recurrence along even \(j\). With \(n\) even, use simultaneous recurrence \(n\vartheta_e\to0\) for all marked edges. The previous two-term endpoint expansion applies to both \(n\) and \(n+j\). The entire clipped product is bounded below in absolute magnitude by a positive constant times \(n^{-3k}\). Hence the physical bound fails at each of these three critical values. The witness uses a fixed perturbing color, not a second equally large optimized channel. It explains why testing only the pure maximizing cycle misses even strict critical failure. This argument is not a classification of all critical geometries.

## 5. Coupling-uniform product rarity for forests

Suppose the marked graph is a forest, each nonempty tree component having at most \(m\) marked edges and diameter at most \(d\ge1\). For component \(J_i\) let \(O_i\) be the distinct unmarked edges incident to its vertices. It has at most \(4m+6=D\) edges: there are at most \(6(|J_i|+1)\) incidences, and \(2|J_i|\) belong to the marked tree. An unmarked edge can occur in at most two different \(O_i\). Every nonbacktracking visit entirely within a marked tree has at most \(d\) directed edges. The incoming flow to that tree's marked arcs is at most the sum of masses of oriented arcs of \(O_i\) ending at vertices of the tree, which is at most \(2\sum_{O_i}n_e\). Decomposing the marked restriction as paths (there is no directed cycle), and dividing by two for orientations, gives \(\sum_{O_i}n_e\ge d^{-1}\sum_{J_i}n_e\). This also proves \(\nu_J\le d/(d+1)\) by counting marked runs around any full directed cycle. More directly the sum over all marked colors is at most \(2d\sum_{\cup O_i}n_e\); the following cost bound uses the sharper componentwise inequality.

The [all-order Bessel bounds](2026-12-13-wilson-local-physical-guard.md#4-a-real-rare-action-debit-uniform-in-coupling) give
\(\frac14 n\operatorname{asinh}(n/b)\le c_b(n)\le2n\operatorname{asinh}(n/b)\).
Put \(A_i=\sum_{J_i}n_e\). If \(O_i\) is empty the flow inequality forces \(A_i=0\). Otherwise pad to \(D\) entries; Jensen for convex \(x\operatorname{asinh}(x/b)\) and concavity of \(\operatorname{asinh}\) give
\[
\sum_{O_i}c_b(n_e)\ge\frac{A_i}{4d}\operatorname{asinh}\!\left(\frac{A_i}{dDb}\right)
\ge\frac{A_i\operatorname{asinh}(A_i/b)}{4d^2D}
\ge\frac{1}{8d^2D}\sum_{J_i}c_b(n_e).
\]
Summing, and charging at most twice for any edge shared between exterior sets, earns \(\sum_Oc_b(n_e)\ge(16d^2D)^{-1}\sum_Jc_b(n_e)\), with \(O=\cup_i O_i\). Take \(S=J\cup O\), so \(|S|\le 11|J|\). Define \(\kappa=(16d^2D)^{-1}\). Any fixed \(\alpha\ge(1+\kappa)^{-1}\) makes the remaining ratio exponential at most one and therefore preserves the product of the **actual** event weights \(\rho_e=\mu^e_0/\lambda_0\), since \(|\mu^e_n|/\lambda_0\le\rho_e\). After the same localized physical pinning,
\[
\left|\langle u,(T_J/\Lambda)w\rangle\right|
\le\left[\prod_{e\in J}\big(C_{\rm pin}^{11\alpha}\rho_e\big)\right]
    \sqrt{\langle u,R^s u\rangle\langle w,R^s w\rangle},
\qquad
\rho_e\le (1-\eta)^{-3/2}e^{-\eta bq_e},\quad 0<\eta<1.
\]
The single-face rarity estimate is the normalized Wilson comparison from the earlier note; no independence of the full Gibbs measure or of correlated external fields is assumed. The product estimate covers many spatially dispersed components, with constants per marked link and \(\alpha<1\) available if \(d,m\) are bounded. This is sufficient padding, not its sharp value as \(b\to\infty\). For arbitrary marked sets including cycles, the absolute bound \(s=0\) follows with \(|S|=|J|\) directly, not a positive-power guarantee.

## 6. Source implication, limitations and checks

If actual source legs genuinely factor through this one step and have physical spectral supports in \([0,E_1]\), \([0,E_2]\) for \(H=-a_t^{-1}\log R\), the displayed fractional guard costs at most \(e^{\alpha a_t(E_1+E_2)/2}\) relative to the original one-step norms. That conditional comparison concerns *both individual leg energies*, not their Bohr difference. Common hot legs with small physical differences do not satisfy it. Neither a many-step rare union nor the cyclic component of the complete normalized stress follows by multiplying hard probabilities or by pointwise dominance of signed form terms. A connected cube can carry a genuine neutral loop; the critical bypass is a coherent Gauss configuration in the actual regulator, not a Maxwell or auxiliary-state stand-in. The positive forest estimate still does not suppress the untouched exterior means or the ordinary low-frequency stress. No fixed-physical-separation decay, inverse-5/2 moment, null exclusion, or mass gap follows. The massless, log-soft, hidden-light-sector, relative-amplification and extensive hot control obligations remain in force.

The [reproducible checker](verify-wilson-multiface-physical-guard-2026-12-14.mjs) computes exact integer maximum means by Karp DP and independently checks that no positive cycle remains at those rational values on the 384-arc periodic lattice. It tests 240 local no-reversal transport marginals, 480 coupling/forest budgets, and independently integrates the actual half-angle cutoff to check the critical polynomial growth for one, two and three marks. These finite or numerical checks support, but do not replace, the circulation proofs, simultaneous recurrence, and norm transfer. Internal verification only; no originality or outside referee claim.
