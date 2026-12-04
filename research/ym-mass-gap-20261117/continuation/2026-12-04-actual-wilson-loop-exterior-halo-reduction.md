# The full Wilson-loop exterior mean reduces to a finite halo

December 4, 2026 UTC • Track A C/D1 • initial base `78a6dcc8c15c26c7b4aced78461328274d707ad9`.

[Complete-column screening](2026-12-04-actual-wilson-complete-loop-column-screening.md) controls conditional covariance but leaves the covariance of the means conditioned on the entire exterior. Those means are a priori nonlocal along the whole periodic time direction. Here we bound their error under replacement by explicitly finite halo observables, at arbitrary powers of the lattice spacing in the qualified logarithmic-coupling regime. This extends the [single-trajectory true-endpoint and quadratic analysis](2026-12-04-actual-wilson-retained-score-gaussian-closure.md) to all twelve active links and the full nonlinear loop probe family without a Taylor approximation. The exchange-cluster cancellation mechanism is established prior art (see [Hasenbusch, §II](https://arxiv.org/abs/1512.02491)); no novelty claim is made for that mechanism.

## 1. A genuinely local field of conditioning

Use exactly the nonaliasing periodic full-strength SU(2) Wilson pages, complete 12-edge spatial support and distinct spatial reference faces of the preceding column article, and its marked-action hypotheses. Let E contain the links outside the whole active column and f_u(t)=E_W[H_u(X_t)|E]. Here u>0 and H_u is the exact nonlinear resolvent probe; we also allow the exact deficit L_ext. Finitely large temporal circle: choose J=[t−R,t+R] disjoint from its periodic wrap alias, 2R+3≤N. Define B_J by retaining only:

* the exterior spatial links in faces meeting an active link in a J layer (with all reference faces included);
* the retained temporal connectors on bonds whose two active time endpoints belong to J.

Both lists use only a fixed spatial halo; there is no conditioning on an entire time slice. Every within-window coefficient and the central nonlinear mark agree for two copies sharing B_J. The positive finite-window proxy g_u=E_W[H_u(X_t)|B_J] obeys

    ||sup_u |f_u(t)−g_u(t)|||_p ≤ C_p exp(−c_p R),   1≤p<∞.          (1)

The supremum includes L_ext. The conditional marginal `g_u` is not asserted to equal a free-window integral or the projection on a larger exterior sigma-field.

## 2. Anchor both ends; no density ratio for (1)

Generate two actual full configurations independently given B_J, so each marginal is the original normalized Wilson law. Condition further on the two respective full exteriors E,E' and then on their respective outside active histories. Inside J the two laws have the same positive spatial factors and the same temporal bonds. They may have different end factors, each depending only on its own first or last layer. Normalize each path law separately. At each internal bond expand the product into its swap-invariant minimum plus the nonnegative same-copy excess, with independent flags given paths. Do not average or change either end factor. Swapping the full t-component preserves the expanded joint density unless that component meets an end. The central signed difference reverses for an unanchored component. Hence, before or after averaging the outside active histories, the difference of the two conditional means is the signed two-copy expectation restricted to paths of active bonds reaching one of the two ends.

For each arc of R bonds the cost is bounded by a constant times the sum of the reference-face thermal deficits of both replicas at its adjacent layers, because the spatial reference targets agree within J. Orthogonality of each temporal quaternion map is sufficient; there is no assumption of a small connector angle. The original marked-action theorem and Cauchy–Schwarz on the two original marginals give an exponential moment exp(CW(R+1)), W=12, for sufficiently small fixed tilt. Markov's inequality at threshold C'W leaves at least half the bonds with vacancy probability at least exp(−C'W) except with probability exp(−R). Thus the probability of reaching either end is bounded by C exp(−cR), with constants uniform on the qualified pages. This is an average over actual boundary histories, not a bound for every exterior.

The common pointwise envelope 2(L_ext(X_t)+L_ext(Y_t)) dominates all central differences (and L_ext itself has all fixed thermal moments). Take the supremum before conditional Jensen and Hölder. This yields the exponential L^p difference for f_u(E) and f_u(E'). Averaging E' given B_J gives (1) since E'[f_u(E')|B_J]=g_u. Use a dense countable probe set by continuity. Crucially this argument can be run with the halo from the start; shrinking a larger conditioning field after proving a bound is not an exact identity.

## 3. An explicit integral over only the same halo

For a directly defined observable v_u(B_J), keep every original spatial plaquette touching an active link in J and every temporal bond internal to J, integrate the 12(2R+1) active links with probability Haar, and leave off the two temporal end bonds. Take the normalized expectation of H_u(X_t) under this free-end path. This is an auxiliary local integral, not a change of the actual ensemble in which the resulting observable is measured. It uses the same compact interactions, not a Gaussian approximation.

For fixed full E, the true J marginal weights the free law by a positive integrated outside-history factor. Each of the two crossing sums lies in [−βW,βW]. Divide the outside Gibbs integral by the outside partition function without crossings; its normalized-integrand expectation therefore lies in [exp(−2βW), exp(2βW)]. Normalizing the window gives two-way Radon–Nikodym bounds exp(±4βW). Generate one true J marginal and one free J path given E. Condition on the outside of the first path to run the anchored swap (the other end factors equal one). The flagged law for this pair is bounded by exp(4βW) times that of two true draws given E, since flags on J are determined by the same inside bond products. The earlier end-reaching estimate with common E applies on averaging. With the uniform pointwise bound |H_u|≤4β and |L_ext|≤4β, conditional Jensen gives

    ||sup_u |f_u(t)−v_u(t)|||_p ≤ C β min{1, C exp[(4βW−cR)/p]}.    (2)

If β=O(log(1/a)), for each fixed Q,p select R=O_Q,p(log(1/a)) with sufficiently large constant so that (2) is O(a^Q); the half-width aR then tends to zero. This assertion is restricted to qualified pages with enough temporal layers. Neither (1) nor (2) is a free-boundary approximation for the physical transfer matrix.

## 4. What this changes in the ambient estimate

For two marks at fixed nonzero circular physical separation, combine (2) and the prior conditional covariance bound with centered Cauchy–Schwarz and the uniform true L² thermal norms. Both v_u have uniform L² norm at the chosen R by (2). With an arbitrarily fixed power Q, this gives, uniformly in both probe parameters,

    Cov_W(H_u(t),H_v(s)) = Cov_W(v_u(B_Jt),v_v(B_Js)) + O(a^Q).

Both covariances use the original Wilson ensemble. The second covariance is between explicit gauge-invariant functions of disjoint spacetime halos. Gauge invariance follows by independent Haar changes of integrated links and invariance of the original plaquettes and probe; omitted factors are whole bonds. The reduction accommodates any fixed polynomial normalization of these specific marks by choosing Q accordingly. It neither bounds the halo covariance itself nor compares these marks with the complete native stress trace or with a Bohr spectral weight. In particular, a shared low mode can correlate functions of disjoint halos. In the prior [Maxwell control](2026-12-04-wilson-exterior-loop-energy-maxwell-covariance.md) the corresponding undifferenced channel carries an algebraic tail. Uniform small localization error is not small correlation or a gap. The next test is a bound on the actual transfer of the two explicit halo insertions, not further conditional localization.

[Exact finite fixture](verify-actual-wilson-loop-exterior-halo-reduction.mjs) verifies 55,303 assertions including both nonidentical and free endpoints, exact signed cancellation, distinct normalizations and a latent-variable counterexample to inferring ambient decay. The fixture uses integer path weights, not compact field simulation or proof by computation. Independently checked internally; not peer review. No change to the frozen manuscript.
