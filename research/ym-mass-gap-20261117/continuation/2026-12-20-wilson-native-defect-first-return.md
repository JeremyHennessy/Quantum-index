# Native Wilson defect excursions: multiplicative clock and signed source dressing

Track A C/D1. A prescribed action-improving event or any independently qualified union with a real compression bound can be removed from the **native discrete** Wilson transfer while keeping its effect through first-return paths. This pays the finite-excursion analytic remainder on the original vacuum inverse-fifth window. It does not pay the retained source, all thermal common energies, or the continuum gap. Compare [the continuous Hamiltonian spin-cutoff reduction](2026-12-19-wilson-static-schur-source.md); no change of temporal generator or bare time step is made here.

## 1. Exact first return in the true vacuum law

Use the original reversible positive Wilson vacuum transfer P=exp(−hH) on L²(π) in the physical invariant sector. Let Q be multiplication by a prescribed measurable gauge-invariant defect indicator, R=1−Q. Write A=RPR, D=QPQ, C=RPQ. Assume ||D||≤q<1. The original Wilson slab proof actually supplies this for its fixed signed-gain event with q=exp(−2βb_gain). For a union use a separately proved bound on the **compression**, not just a union probability. In particular the earlier low-state probability union estimate cannot be used for q without further work.

The exact censored kernel on R is

    S=A+C(1−D)^−1 C*=A+Σ_(n≥0) C D^n C*.

It is the sum over first return paths: each added term has n+1 consecutive defect slices, and all prefixes are in the original clock. It is reversible on the retained vacuum measure (renormalizing π restricted to R is optional; use its original norm in operator formulas). It preserves 1_R since C*1_R=(1−D)1_Q and A1_R+C1_Q=1_R. It also has a nonnegative spectrum because A,D are positive compressions. This exact discrete first-return clock is not the native one-step dynamics.

A physical eigenvector at λ=e^(−hω)>q satisfies

    Qψ=(λ−D)^−1 C*Rψ,
    [A+C(λ−D)^−1 C*]Rψ=λRψ.

In particular Rψ cannot vanish. With y=1−λ, Schur complement of λ−P is

    I−S−y[I+C(λ−D)^−1(1−D)^−1 C*].

One has C*C≤D−D² from the Q-compression of P²≤P. For λ>q this bounds the clock bracket between I and [1+q/(λ−q)]I: move the positive roots of (λ−D)^−1(1−D)^−1 across C and apply the functional calculus to D. This is a multiplicative correction in y, not an additive floor for the soft spectrum. The positive eliminated block preserves negative inertia: for λ≥λ_*>q, the count of actual energies with 1−e^(−hω)<y is between the counts of I−S strictly below y and strictly below [1+q/(λ_*−q)] y, with multiplicities and the vacuum included when y>0. The inequality is a form comparison; a count can be stated in terms of dimensions of negative subspaces and does not require a new compactness assumption for the comparison.

## 2. Passage of signed marks, not only the clock

For any bounded original signed mark operator J on the actual vacuum transfer space, set U(λ)=R+(λ−D)^−1 C* on the retained domain, where R denotes inclusion into the full space and the second term lies in Q. The exact transition amplitude is

    <ψ_f,Jψ_i>=<Rψ_f,U(λ_f)* J U(λ_i) Rψ_i>,

as an identity for each pair with λ_i,λ_f>q. The four blocks are RJR, C(λ_f−D)^−1 QJR, RJQ (λ_i−D)^−1 C*, and C(λ_f−D)^−1 QJQ (λ_i−D)^−1 C*. For a one-step mark these are the first-return insertions on each permitted signed step, with independently resolved powers on the two sides; no absolute value of the signed mark is substituted. For general finite-step marks the equality is algebraic and no one-step representation is inferred. This also identifies exactly why differentiating S at a single common clock does not in general reproduce a two-energy matrix element.

For the original bounded centered vacuum vector w=J1 (or a centered vector from the genuine multi-step readout), expand only the final-side dressing about λ=1, with L=1−D and y=1−e^(−hω). Keep the first three terms in the coherent amplitude

    <Rψ_ω, Rw + Σ_(j=0..2) y^j C L^(−j−1) Qw>.

Signs are the actual signs of Qw and Rw. The omitted amplitude starts at j=3. Again C*C≤D(1−D) implies ||C L^(−j−1)||≤sqrt(q)(1−q)^(−j−1/2). In the original forward vacuum response, fix 0<ω≤b with hb<1−q. Weight the errors by ω^−5. Use Bessel over the **original** orthonormal spectral vectors (a retained coefficient is paired in the original space by extending it by zero). The multiplier bound ω^−5/2 y^j ≤h^j b^(j−5/2) and the triangle inequality in weighted amplitudes yield

    ∑_(0<ω≤b) ω^−5 |error_ω|²
      ≤ q h^6 b / [(1−q)^7 (1−hb/(1−q))²] ||Qw||².

This applies directly at each finite regulator and keeps the physical h factors. The proof uses no rank factor and leaves the original source normalization in ||Qw||. On vacuum response this is the inverse fifth in physical frequencies, the inverse 5/2 in squared masses under pushforward. It bounds only the analytic remainder, not the entire physical inverse moment. The cubic order is sufficient since both ω^6 and ω^−5 appear; retaining only the constant term does not justify this pointwise bound.

## 3. Controls and decision

If no defect is present (e.g. an appropriate Maxwell comparator), this construction does nothing to the retained source; it cannot prove a common threshold. Low modes can live entirely in R. Even rare Q with a strong dwell bound can feed a constant-order dressed coefficient on an arbitrarily soft state, as in the [rare-collar comparator](2026-12-17-wilson-rare-collar-soft-band-control.md). Do not drop the coherent j=0,1,2 contribution or assume time spent in R is physical time. The compression q and the original source norm have to be paid at the exact regulator. The largest unresolved problem is the retained signed amplitude, not the return series. No thermal, spatial continuum, or all-group claim follows.

[Exact replay](verify-wilson-native-defect-first-return-2026-12-20.mjs) includes 16848 checks of reversible finite comparators, exact first-return sums, the Schur clock identity and two-energy differentiation. Analytical substitution and spectral Bessel are separate; no Wilson simulation or external review.
