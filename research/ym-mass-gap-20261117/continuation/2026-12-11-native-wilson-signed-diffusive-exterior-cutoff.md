# A diffusive upper cutoff for the complete signed Wilson exterior covariance

December 11, 2026 UTC · Track A C/D1 · base 577f13a145f81e87119bcd7c8e69313c53073a97.

**Result.** The actual compact isotropic Wilson measure admits a finite-distance reduction of the complete retained-exterior covariance to a signed, two-source low band of its reversible stochastic generator. The complement is controlled at the *diffusive* distance scale, with the original period, source and signs intact and no assumed lower spectral bound. A fixed smooth curl mark in a truly massive transverse Gaussian comparator has asymptotically **all** its individual weight inside the retained band. Thus a norm-only estimate on that band is not sufficient; its signed cross-source matrix is the relevant remainder. This is not a comparison of stochastic energies with physical Hamiltonian energies.

## 1. The true original law and both source legs

On a finite nonaliasing four-dimensional periodic lattice let \(M=\mathrm{SU}(2)^{E}\) with its product round metric. In the original Wilson measure \(\mu=Z^{-1}e^{\beta V}d\mathrm{Haar}\), \(V=\sum_p \operatorname{ReTr}U_p/2\), and \(\beta>0\). Use real signed source marks \(F,G\in H^1(\mu)\), subtracting only their scalar expectations. Keep their actual normalization; no division by their variances or regular-field cutoff is made. Their gradients have supports \(A,B\) respectively in the finite link graph: links are adjacent when they share a plaquette. Let \(d=\mathrm{dist}(A,B)>0\) be its actual periodic distance, including any shorter wrap path. The source marks may be entire finite stencils or smeared bodies; having a given support must be checked for the selected source.

If the two complete marks lie in opposite interiors separated by the two original cut planes and \(H\) denotes all shared boundary links, Wilson plaquette locality gives conditional independence of the interiors. Therefore the covariance estimated below is **exactly** \(\operatorname{Cov}(E[F\mid H],E[G\mid H])\) in that setting. No conditioning removes this term, and no exterior field is replaced by a Gaussian. In a geometry where the marks are not in conditionally independent interiors the inequality is for the full covariance only, not automatically that exterior term.

Put \(L=d_\mu^*d\) on scalar functions, positive, so its heat semigroup is the true reversible Langevin semigroup on the full configuration space. Let \(\mathcal L_1=dd_\mu^*+d_\mu^*d\) on one-forms. The exact commutation \(\mathcal L_1d=dL\) and the weighted Bochner identity give
\[
 \mathcal L_1=\nabla_\mu^*\nabla+\mathrm{Ric}-\beta\,\mathrm{Hess}\,V,\qquad
 \operatorname{Cov}_\mu(F,G)=\int_0^T
  \langle dF,e^{-t\mathcal L_1}dG\rangle_\mu\,dt+\langle F,e^{-TL}G\rangle_\mu .
\]
For the second identity differentiate the scalar heat pairing and use the first identity. Both extend from smooth marks to the stated \(H^1\) domain by density and spectral calculus. The first operator is nonnegative as a Hodge quadratic form even if its sitewise curvature is negative. There is no uniform gap hypothesis, no strong-coupling assumption and no identification of this auxiliary heat time with physical time.

This uses the classical Helffer–Sjöstrand/Witten method, as developed for spin systems by [Shigekawa, Theorems 3.2–3.3](https://www.numdam.org/item/AST_2009__327__115_0.pdf#page=7). For Wilson group variables compare [Shen–Zhu–Zhu, Lemma 4.10 and the iteration after (4.30)](https://arxiv.org/pdf/2204.12737#page=30): they bound commutators at plaquette-neighbor range and use a sup-norm short-time propagation estimate with a strong-coupling long-time gap. The result below uses the self-adjoint form for a diffusive weighted estimate on its *unmodified* finite-volume Gibbs law and leaves an explicit signed source band instead of assuming any uniform long-time gap. No originality claim is made for the standard weighted-conjugation technique.

## 2. Exact signed cutoff and physical scaling

For the decomposition of one-forms by link, the rough Laplacian and Ricci term are block diagonal: the product connection preserves each link summand, including its action on coefficient functions of all links. The only off-diagonal term is therefore the actual mixed Wilson Hessian. The mixed derivative of a plaquette trace in two different link directions of unit length is at most 1 in absolute value, including inverse orientations (its product formula inserts two unit imaginary-quaternion matrices and otherwise unitary factors). Each link in four dimensions is incident to six plaquettes, with three different other links each. Consequently the symmetric matrix of off-diagonal block norm bounds has row sums at most \(\kappa=18\beta\), including repeated pair contributions from distinct plaquettes.

Define \(\phi(e)=\min(d,\mathrm{dist}(e,B))\) and let \(D_\theta\) multiply the \(e\)-component by \(e^{\theta\phi(e)}\). It preserves the domains, commuting with all diagonal differential blocks. The off-diagonal correction in the self-adjoint part of \(D_\theta\mathcal L_1D_\theta^{-1}\) is the original block multiplied by \(\cosh(\theta[\phi(e)-\phi(f)])-1\). By the graph-Lipschitz bound and the symmetric block Schur test its norm is at most \(\kappa(\cosh\theta-1)\). The original \(\mathcal L_1\) is nonnegative, so the Hilbert-space energy inequality for the conjugated heat flow gives
\[
 \|\mathbf1_A e^{-t\mathcal L_1}\mathbf1_B\|\le
  e^{-\theta d+\kappa t(\cosh\theta-1)} .
\]
The constants are coupling-explicit, uniform in the number of links and do not use independent field amplitudes, an entrywise positive Hessian, or a conditioned geometry. The derivation can first be used on the operator domain and extended by semigroup density; the finite link-weight operator is bounded with bounded inverse on every assessed lattice.

Let \(P_\Lambda=\mathbf1_{[0,\Lambda]}(L)\), on centered marks. The high- and low-spectral sectors are orthogonal before any inequality, so the **signed** original source expression satisfies
\[
 \left|\operatorname{Cov}_\mu(F,G)
   -\langle P_\Lambda F,e^{-TL}P_\Lambda G\rangle_\mu\right|
 \le T e^{-\theta d+\kappa T(\cosh\theta-1)}\|dF\|_2\|dG\|_2
      +e^{-T\Lambda}\|F\|_2\|G\|_2 .
\]
This controls both signs of the discarded part, not just a derivative or an event probability. In particular, for \(2M\ell\le d\) choose
\[
 T=d^2/(4\kappa M\ell),\quad \theta=2M\ell/d,\quad
 \Lambda=4\kappa M^2\ell^2/d^2 .
\]
Since \(\cosh\theta-1\le\theta^2\) for \(0\le\theta\le1\), both error factors are \(\le e^{-M\ell}\). At fixed positive physical separation with \(d\asymp a^{-1}\), take \(\ell=\log(1/a)\), in a fixed length unit, and \(M\) large enough to dominate any *proved* polynomial source and gradient envelopes, including their physical normalization. The explicit remainder then vanishes at any fixed requested polynomial order. This leaves only an auxiliary band \(\Lambda=O(\beta a^2\log^2(1/a))\) on the original periodic law. Without a normalized envelope there is no claim of negligible error. Without a signed estimate inside this band there is no bound on the actual large-distance covariance. Even if such an auxiliary estimate is established, a transfer to the invariant-mass measure needs the original physical source identities and the prescribed limits.

## 3. Falsification: the retained norms need not be small even with positive physical mass

On a fixed physical four-torus take transverse Gaussian lattice fields, with the zero gauge/harmonic mode removed as applicable, and quadratic multiplier \(\beta(\widehat p_a^2+a^2m^2)\), both for \(m=0\) and for the transverse massive comparator \(m>0\). Here \(\widehat p_a^2=4\sum_\mu\sin^2(ap_\mu/2)\); the latter is a comparator, not a Yang–Mills mass term. Let \(X_a\) be a linear curl smear obtained from a fixed smooth real antisymmetric two-form of compact support in an interior mark, with nonzero codifferential. Sample the test form with the physical \(\ell^2\) convention and apply the adjoint lattice curl divided by \(a\). This defines a transverse observable depending only on links in the support and its one-cell halo. Take \(F_a=(X_a^2-\operatorname{Var}X_a)/(\sqrt2\operatorname{Var}X_a)\). The comparator normalization is stated explicitly; it does not substitute a new source in the Wilson inequality.

In a real transverse Fourier basis the normalized \(X_a\) is a weighted sum of independent standard Gaussian coordinates. Its variance probabilities \(w_{a,j}\) are proportional to the squared linear-smear coefficients divided by \(\widehat p_a^2/a^2+m^2\). These probabilities are tight on finitely many **physical** momenta: low coefficients converge by ordinary discrete Fourier convergence, total squared coefficients converge by the sampled finite difference and Parseval, and the denominators are uniformly bounded below on the chosen transverse subspace at fixed torus. The limit variance denominator is nonzero by the nonzero codifferential. The massive statement also holds for translated disjoint-support smears by the same argument, with no assertion about their cross covariance.

The auxiliary eigenvalue of a coordinate is \(\lambda_{a,j}=\beta(\widehat p_a^2+a^2m^2)\). For \(F_a\), Gaussian second chaos gives the probability measure obtained by pushing forward \(w_{a,i}w_{a,j}\) to \(\lambda_{a,i}+\lambda_{a,j}\): diagonal Hermite-square mass \(w_{a,i}^2\), off-diagonal mass \(2w_{a,i}w_{a,j}\) for \(i<j\). Thus at the choices above its retained band mass tends to 1 and \(\langle F_a,e^{-TL}F_a\rangle=(\sum_j w_{a,j}e^{-T\lambda_{a,j}})^2\to1\), since at every fixed momentum \(T\lambda_{a,j}=O(1/\ell)\) and \(\lambda_{a,j}/\Lambda=O(1/\ell^2)\). The same conclusions hold with \(m>0\), whose physical transverse excitation energy has positive infimum. Bounding the signed cross term by small individual norms, or treating this slow band as physically massless, is thereby falsified. A direct signed bound may still work and must distinguish translation phase, actual neutral dynamics and the original physical source. Existing log-soft spectral tails, hidden states, coherent curvature, rare relative amplification and perimeter/normalization controls are not bypassed.

**Decision.** Use the signed cross pairing, not a demand that all slow stochastic modes disappear. The next mathematical question is whether the interacting dynamics in this band bounds two separated normalized marks better than the comparator, or whether a different mechanism is needed. Neither the inverse-5/2 moment, a physical transfer threshold, a common dense-family mass gap nor continuum existence is established. No Track B or release change.

[Verification fixture](verify-native-wilson-signed-diffusive-exterior-cutoff.mjs): 648 exact sign-indefinite finite block-symmetrization checks, 384 exact Gaussian second-chaos factorizations, and 5,130 optimized cutoff sanity checks. These are corroborating algebra fixtures, not tests of all interacting estimates, a continuum simulation, or a separate referee.
