# Exact signed Wilson center covariance on every affine background

Track A C/D1 · December 20 UTC · actual four-dimensional compact SU(2) Wilson law at the original period. The [earlier component switch](2026-12-19-wilson-center-switch-conditional-covariance.md) obtained a Peierls upper bound on favorable unfrustrated fibers. This gives a stronger **algebraic support criterion and source-weighted variance bound on every fiber**, including frustrated ones, without asserting a distributional bound on the remaining events. It also isolates exactly why the retained SO(3) means still have to be controlled separately.

## 1. Use the actual affine Wilson fiber

Condition on the retained SO(3) links h, preserving the genuine periodic torus constraints. In the dual chain notation of the prior result the negative fundamental plaquette signs d lie in A_h=η_h+B, where B is the binary space of null-homologous closed two-chains. Their weights are proportional to ∏_p x_p^(d_p), x_p=exp(−2β_p|w_p|)>0. This is the [center-lift representation](https://arxiv.org/pdf/hep-lat/0009011#page=2); no assumption that A_h contains the zero chain is used below. Zero trace plaquettes may use either lift-sign convention, as their source coefficient vanishes.

Take two conditionally independent replicas and retain their intersection I and symmetric difference D. Necessarily D∈B, even on a frustrated fiber, and I∩D=∅. On this fixed orbit write one assignment as d_*=1_I+a_* and its complement d'_*; every other assignment has the form
`(d,d')=(d_*+z,d'_*+z),   z∈B[D]={z∈B:supp z⊆D},`
with addition of bits. These are exactly the admissible pairs with I,D. The two-copy Wilson weight product is ∏_(p∈I)x_p²∏_(p∈D)x_p and is independent of z. Thus the remaining random switch is **uniform on the entire supported null-cycle space**, not only on whole connected components, and does not require a functional bound on a frustrated partition function.

For p∈D, the difference d_p−d'_p is ε_p (−1)^(z_p), with ε_p∈{+1,−1} determined by the chosen assignment; it is zero off D. It has conditional mean zero, since D itself belongs to B[D]. Fourier orthogonality on the finite vector space gives the exact block rule
`E[(d_p−d'_p)(d_q−d'_q)|h,I,D]=ε_p ε_q 1_{p,q∈D} 1_{z_p=z_q for every z∈B[D]}.`
Changing the reference assignment flips all ε in any one block together and leaves every product below invariant. This is an elementary binary switching/character argument; compare the different random-current switching setup in [Duminil-Copin, Lemma 3.1](https://www.ihes.fr/~duminil/publi/2016EMS_proceedings.pdf#page=10). No priority is asserted for character orthogonality or switching.

## 2. Signed packets and local screening within a giant disagreement region

Let C range over the classes on D with identical nonzero restricted coordinate character z↦z_p on B[D]. For f=Σ_p a_p d_p and g=Σ_p b_p d_p, exact covariance is
`Cov_h(f,g)=½ E_(I,D|h) Σ_C (Σ_(p∈C) ε_p a_p)(Σ_(q∈C) ε_q b_q).`
For the original signed Wilson packet use a_p=2 β_p |w_p| times its real signed coefficient, because the fundamental plaquette action changes by this coefficient between its two signs. The globally retained source is unchanged. In particular the variance is a sum of squares averaged over the actual orbits, and the absolute row norm of the conditional covariance matrix for the occupations is bounded by ½ E[1_(p∈D)|C_p(D)| |h].

Put m_p(D)=min{|supp γ|: γ∈B[D], γ_p=1} for p∈D, and zero otherwise. The minimum exists, witnessed by D itself. Every such support contains all of C_p, so
`Σ_q |Cov_h(d_p,d_q)| ≤ ½ E[m_p(D)|h],`
and Cauchy–Schwarz within each class gives the more localized source bound
`Var_h(f) ≤ ½ Σ_p |a_p|² E[m_p(D)|h].`
For an individual pair at distance R, covariance can survive only when p,q occur together in every null cycle supported inside D that hits p. In particular if a local three-cell boundary inside D contains p but not q, it cancels that contribution even if the whole D component is macroscopic. On an orbit where **all** plaquettes lie in D on an even four-torus of widths at least four, D itself is null (each coordinate homology count is the product of the two perpendicular even lengths). For each p, choose the two three-cells extending p in opposite directions along a perpendicular axis; their boundaries share exactly p, so C_p is a singleton. This gives zero pair coupling on that giant connected orbit, not a claim that such an orbit is likely.

The topology is necessary, not a harmless finite-size convention. A union of two disjoint parallel coordinate two-tori is null mod two, whereas either torus alone has nonzero homology. If D is exactly this union then on each sheet any closed subchain is either empty or the full sheet by the edge equations; imposing null homology means B[D]={0,D}. All plaquettes are tied in one class, including across disconnected sheets. Ordinary geometric component size alone would incorrectly erase that allowed signal.

## 3. Remaining physical step

The bound uses the actual conditionally weighted disagreement law on **all** SO(3) backgrounds. It removes the previous need to compare the frustrated fiber to an all-cycle Gibbs law merely to write a bound, and can be sharper than counting connected union components. It does **not** yet bound the probability that the smallest supported null-cycle through a source plaquette is large or that a given signed block has a large coherent sum. That is the precise interacting source-weighted target. The **retained exterior means** term Cov(E[F|h],E[G|h]) is still distinct and unpaid. Choosing trivial center signs in the massless Maxwell comparison kills this entire conditional expression without removing the original scalar response. Log-soft spectra, coherent adjoint curvature, hidden neutral modes and the physical time/volume normalization remain controls. No physical inverse moment or mass gap follows.

[Exact replay](verify-wilson-affine-center-covariance-2026-12-20.mjs): 101376 exact affine-weight and covariance checks. This finite binary fixture independently compares direct moments, replica differences and character blocks on inhomogeneous affine fibers; it is not a simulation of the retained SO(3) law.
