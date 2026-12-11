# Actual Wilson center-fiber cumulants: a connecting-set bound and the surviving quotient signal

December 11, 2026 UTC · Track A C/D1 · exact base 12fcdc76985b8286b8a515a9e9770d251b6b4907 · research only.

**Result.** For the original periodic isotropic compact \(SU(2)\) Wilson law, a mixed center-sign cumulant on a retained \(SO(3)\) fiber cancels exactly unless one replica-disagreement component connects **all** the marked faces, or a marked component carries a nontrivial periodic flux obstruction. After averaging in the true quotient law, the bound decays exponentially in the smallest connected face set containing the marks, not just in the closest pair distance. The proof covers an order range growing with coupling. A consequence for separated signed plaquette-source packets is that their actual connected response, to any fixed order, differs by less than any power of the cutoff from the connected response of local projected marks in the **actual continuous quotient law**, under the stated polynomial normalization bounds. This removes a conditional center-sector contribution; it gives no infrared bound on the surviving continuous response.

## 1. An exact orbital cancellation inside an original Wilson fiber

Use normalized link Haar on a periodic four-dimensional cubical torus, with lengths divisible by eight and minimum length \(L\). At coupling \(\beta\ge1\) let \(Q\) comprise all projected \(SO(3)\) links, and \(I_p=1_{\{\operatorname{ReTr} U_p<0\}}\) the sign indicator at face \(p\) of an actual \(SU(2)\) lift. Conditional on \(Q\), all \(I\) range over one affine class \(\eta(Q)+d C^1(\mathbb F_2)\); their probabilities are proportional to \(\prod_p e^{-2\beta r_p I_p}\), \(r_p=|\tfrac12\operatorname{ReTr}U_p|\). Each pattern has the same number of link-sign preimages. This is the usual periodic center lift constraint [Alexandru–Haymaker, §2–3](https://arxiv.org/pdf/hep-lat/0009010). It does not require \(d\eta=0\).

For \(k\ge2\), make \(k\) independent draws conditional on **the same** \(Q\). Write \(D\) for the faces at which at least two replica signs differ. Its graph connects faces incident on a common cube, equivalently the dual faces sharing an edge. On a connected component \(C\subseteq D\), every pairwise difference \((I^r+I^s)|_C\) is closed: a cube touching \(C\) contains no other disagreement component, and the full difference is exact. Call \(C\) exchangeable if these closed restrictions are all exact on the torus. One may then apply any permutation to the replica labels on \(C\), leaving everything outside it untouched. For every replica the change is one such exact difference. At each affected face the sign multiset is preserved, hence the product of the genuine conditional Wilson weights is unchanged. Both the component partition and exchangeability flags are invariant under this operation; independent permutations on disjoint exchangeable components preserve the same property. The argument does not swap or approximate \(Q\).

For the mark list \(p_1,\dots,p_k\) (repetitions allowed), let \(\mathcal P_k\) be the lattice of partitions of the mark indices, ordered by refinement, and let \(\widehat 1\) be its one-block partition. For a partition \(\pi\), assign distinct deterministic replica labels to its blocks. Let \(b_\pi(i)\) be the assigned label of the block containing \(i\). The conditional cumulant is the expectation over these \(k\) replicas of the actual signed polynomial
\[
          H=\sum_{\pi\in\mathcal P_k} \mu(\pi,\widehat1)
               \prod_{i=1}^k I^{b_\pi(i)}_{p_i},
          \qquad \mu(\pi,\widehat1)=(-1)^{|\pi|-1}(|\pi|-1)! .               \tag{1}
\]
Each block expectation is the original conditional moment, and different labels represent independent copies. In particular
\[
 |H|\le A_k:=\sum_\pi(|\pi|-1)!\le 2^{k-1} k!.
\]
For the last bound, the number of ordered partitions into \(m\) blocks is at most \(k!\binom{k-1}{m-1}\), via a permutation cut into consecutive parts, and summation over \(m\) suffices.

Now work on an orbit on which every disagreement component containing a mark is exchangeable. Make a partition \(\sigma\) of the mark indices by these components, leaving every mark outside \(D\) as its own singleton. Average (1) over independent permutations of labels on the exchangeable components. Restricted to the marks of a component, the averaged product of signs depends only on **which** indices were assigned the same replica, not on the actual names of the assigned replicas. Outside \(D\) the signs are unchanged. The full averaged product is a function \(f(\pi\wedge\sigma)\). If \(\sigma<\widehat1\), expand \(f\) on the down-set of \(\sigma\) in the basis of indicators \(1_{\tau\le x}\), \(\tau\le\sigma\). Since \(1_{\tau\le\pi\wedge\sigma}=1_{\tau\le\pi}\), it follows that the weighted sum vanishes:
\[
        \sum_{\pi\ge\tau}\mu(\pi,\widehat1)=0
                    \quad\text{for each }\tau\le\sigma<\widehat1.
\]
This is finite partition-lattice Möbius inversion, cf. [Rota, §3](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/rota1.pdf). Arbitrary correlations **within** one disagreement component have not been factorized. The orbit computation only proves exact zero when marks are split between components or a deterministic outside mark is present. Integrating with the orbit-invariant product measure gives
\[
 |\kappa_Q(I_{p_1},\ldots,I_{p_k})|
 \le A_k\Pr_Q\big\{\text{one disagreement component meets every mark, or a marked component is not exchangeable}\big\}.       \tag{2}
\]
Unmarked nonexchangeable components need not be good: they can be left fixed throughout. No independence of the quotient, representatives or marginal Wilson fields is used.

## 2. Pay the joining set using the genuine isotropic Wilson measure

Write \(s(p_1,\ldots,p_k)\) for the smallest number of faces in a connected set of the full shared-cube graph containing all **distinct** marked faces. A marked nonexchangeable component contains a closed pairwise-difference restriction of nonzero cohomology, hence has at least \(L^2\) faces: a nonzero coordinate two-plane pairing is odd in every parallel plane, and there are at least \(L^2\) disjoint parallel planes. In dual language these are the six winding tests. The two-lift total difference being exact does not by itself make the two components separately exchangeable. The explicit winding fixture below checks this distinction.

Let \(q_\beta=\min(1,C_0\beta^{1536}e^{-\beta})\), the actual negative-face price from the [interior side-four Wilson chessboard proof](2026-12-11-wilson-current-capped-flux.md#3-joint-wilson-price-and-macroscopic-estimate). In particular \(m\) specified distinct faces are simultaneously negative in **one** original Wilson lift with probability at most \(q_\beta^{m/1536}\); this is a joint estimate under the genuine interacting measure. Every replica is one true Wilson marginal after integrating \(Q\). On a specified set of \(m\) disagreements, every face is negative in at least one of the \(k\) lifts. Assign one witness label per face, at most \(k^m\) choices. For a given assignment, ordinary Hölder of order \(k\) on the joint draws applies the \(m_r\)-face bound in each marginal, giving \(q_\beta^{\sum_r m_r/(1536k)}\). No conditional tail assumption and no replacement of the actual glue is made.

The face graph has degree at most \(20\). For a prescribed root, at most \(400^{m-1}\) connected \(m\)-face sets contain it, by deterministic depth-first walks on an ordered spanning tree. A component of at least \(m\) has a connected subset of exactly that size through its root. With
\[
                 \vartheta_{\beta,k}=400\,k\,q_\beta^{1/(1536k)}
\]
this yields the quantitative statement
\[
 \mathbb E_Q|\kappa_Q(I_{p_1},\ldots,I_{p_k})|
   \ \le A_k \min\!\left(1,\,
          \frac{\vartheta_{\beta,k}^{\,s(p_1,\ldots,p_k)}
                   + k\,\vartheta_{\beta,k}^{\,L^2}}{400}\right).           \tag{3}
\]
Each term is a rooted probability estimate, not a bound on the volume times its worst site. In particular \(q_\beta\le e^{-\beta/2}\) for large \(\beta\), so for \(k\le\beta/[20000\log(2+\beta)]\) the base \(\vartheta_{\beta,k}<1\) for large \(\beta\). No pressure-radius or resummed all-orders convergence claim follows: the factorial prefactor, growing-order restriction and source norms are explicit. For fixed \(k\) and logarithmic coupling, a connecting distance of order \(1/a\) at fixed physical torus size makes (3) smaller than every fixed power of the lattice spacing \(a\).

Unlike a pair-distance estimate, (3) also charges the joining geometry of several widely distributed marks. The first term can be big when all marks occupy one small region: the genuine connected two-cube control confirms that one cannot declare those cumulants zero. This is an actual weak-coupling **conditional sign** bound, not the older [strong temporal plaquette-band linked Taylor coefficient theorem](2026-12-03-isotropic-plaquette-linked-cluster-at-all-fixed-orders.md), which is an operator statement around a different regime and source.

## 3. Original signed packets and the exact remaining response

For the actual plaquette action mark \(D_p=\beta(1-r_p)+2\beta r_p I_p\), or its signed linear combinations with deterministic weights, the connected conditional cumulants of order \(k\ge2\) discard only the \(Q\)-measurable constants. Thus (3) applies with \((2\beta)^k\), and to packets \(F_i=\sum_{p\in A_i}w_i(p)D_p\) by multilinearity, with \(\prod_i\|w_i\|_1\) and the minimum \(s\) over mark choices from the supports. No positivity of the signed weights is required. Equivalently this bounds actual mixed derivatives of the original fiber log-weight with respect to the specified real plaquette-action perturbations, at zero perturbation. It is not a Taylor result around a fictitious decoupled action.

For fixed \(k\) pairwise separated supports, let \(M_i(Q)=\mathbb E[F_i\mid Q]\). Brillinger's [law of total cumulance](https://www.ism.ac.jp/editsec/aism/pdf/021_1_0215.pdf) writes the full cumulant as the sum over partitions of the outer cumulants of conditional block cumulants. It follows directly by composing the formal log moment-generating functions in squarefree variables and collecting the full index monomial. The all-singleton partition gives \(\kappa(M_1,\ldots,M_k)\). For any other partition at least one conditional block has size at least two; its \(L^1(Q)\) norm is small by (3) at that block order, because that block contains separated supports. All other block variables have sup norms at most a constant at fixed \(k\) times the product of their original sup norms. For each outer cumulant, bound the partition expression by
\[
        |\kappa(U_1,\ldots,U_m)|
               \le A_m\|U_1\|_1\prod_{j>1}\|U_j\|_\infty ;
\]
choose \(U_1\) to be the conditional block that has already been paid. When the physical packet weights and original norms grow at most polynomially, the sum of all these errors is smaller than any fixed cutoff power at fixed physical volume. If some supports overlap, an internal multivariate block may survive and cannot be discarded as a singleton. For \(k=2\) the formula recovers the distinction between the conditional covariance and the covariance of the retained exterior means.

Finally, the [prior actual-law sign-mean localization](2026-12-01-localize-periodic-quotient-means.md) allows \(M_i\) to be replaced by their local \(SO(3)\) quotient-window versions for these packets, e.g. with radius \(\lfloor a^{-1/2}\rfloor\) in lattice units. At logarithmic coupling this incurs another superpolynomial error in \(L^1\) after the original polynomial normalizations. Multilinearity and the same outer-cumulant inequality pay the replacement one slot at a time. The remaining term is therefore the **actual continuous quotient connected cumulant of local observables**, not the cumulant of an independent exterior or a center-only model. No Fourier transfer comparison with the physically calibrated signed normalized stress is asserted beyond the declared plaquette-linear packet class.

## 4. Negative controls and exact check

The independent executable checks use the partition and cubical arithmetic, not Monte Carlo. The meet classes cancel exactly across 812,142 partition pairs through order seven. There are 23,040 actual orbit weight checks on separated affine cube fibers, a connected two-cube countercontrol with nonzero third cumulant, and two boundary/winding checks where the total two-sheet change is exact but either sheet alone cannot be switched. These controllable fibers do not prove the interacting marginal bounds; the actual Wilson probability input is the unmodified joint chessboard estimate.

A common exterior variable can give a nonzero connected cumulant even when **all** conditional ones vanish; e.g. if every source equals a shared Bernoulli variable of mean \(1/3\), the unconditional third cumulant is \(2/27\). Gapless transverse Maxwell theory needs no such center-sign channel to retain long correlations. Logarithmically soft spectra, hidden low-energy states, coherent curvature and surviving neutral transmission therefore remain decisive controls. The rare-event budget here uses stated source coefficients and actual packet norms, not relative error at a vanishing stress signal. Nothing gives the inverse-\(5/2\) moment, null-cone exclusion, longitudinal control of the continuum stress, or a common physical threshold.

Classical cumulant algebra and switching ideas are prior, including the [Ising current connectivity mechanism in Aizenman's research](https://www.ihes.fr/~duminil/publi/2016EMSproceedings.pdf#page=15). The finite result here is an exact exchange of affine Wilson center lifts under the same actual projected field, with all marks and global torus obstructions explicitly retained; no originality or external referee claim. The next decisive step is not another sign-only switching layer: attack the connected **continuous** quotient of the retained sources or bound the literal native near-cone signal.

[Executable exact controls](verify-wilson-center-cumulant-switching.mjs).
