# The quartic commutator retains a separated signal in the free comparator

**December 1.** Falsifier for the proposed orientation-sensitive Wilson side test, not an estimate of an actual Wilson continuum two-point function. The [local loop-equation stencil](2026-12-01-inverted-local-plaquette-loop-equation.md) supplies the two relative staples used below.

## What the microscopic Wilson calculation can see

Let P=X B_p⁻¹, Q=X B_q⁻¹ be two distinct same-based plaquette words through a common directed link X, and A=B_p B_q⁻¹, so Q=PA. With u=Im P and v=Im A the SU(2) commutator defect is the exact bounded quotient observable

    K = 1−Re[P,Q] = 2|Im P × Im Q|² = 2|u × v|².

It is unchanged under any link center flips. Conditional on the signed complement of X, P is a spherical heat bath of strength at most 6β, and K=2|v|²||ΠP||² with Π the rank-two projection onto imaginary directions orthogonal to v (v=0 is trivial). Thus subtracting the corresponding conditional mean gives only a contact insertion against a partner avoiding X. A nonzero local expectation or removed local variance is not a separated anchor. This matters because the competing Gaussian model does not consist of only **one** scalar field direction: it has three independent Maxwell colors, and the scalar cross-product polynomial of two three-component Gaussian curvatures need not vanish.

## Exact separated fourth-chaos covariance

At each of two spacetime points or two smearings let (u_i,v_i) be a real Gaussian pair in each of three independent colors. Let M be the 2×2 cross-covariance of the two pairs for one color, the same in all colors. Define the centered fourth-chaos part by full Wick ordering at each marginal:

    Q₄ = :2 Σ_(i<j) (u_i v_j−u_j v_i)²: .

With a=E u_i², b=E v_i², and c=E u_i v_i, the degree-zero term before Wick ordering is 12(ab−c²) and the degree-two term is 4[b :|u|²:+a :|v|²:−2c :u·v:]. These come from expanding the minors and contracting within one time. Cross-time contractions of Q₄ with every Gaussian polynomial of degree at most two vanish. More strongly,

    E[Q₄(left) Q₄(right)] = 144 det(M)².

By the Wick exponential, applying A∈GL(2) to the pair on one side (including its marginal covariance used for Wick ordering) multiplies Q₄ by det(A)² and left-multiplies M by A. Cross-Wick pairings depend only on M. For invertible M reduce to I and extend by polynomial continuity. At M=I each color pair has three distinct Wick monomials with coefficients 2,2,−4 and cross-norm factors 4,4,1 respectively. They contribute 48 per pair, and distinct pairs are orthogonal. This proves the normalization exactly.

## A genuinely local free quartic, with positive physical-time anchor

Choose u=F₁₂, v=F₁₃ for each free Maxwell color and interpret Q₄ as local Wick density. For temporal separation t>0 and spatial separation z the same-color cross matrix has Fourier kernel e^(−t|k|) times the Gram matrix of the two curls, divided by 2|k|. Transversality removes the longitudinal term; explicitly the diagonal numerators are k₁²+k₂² and k₁²+k₃², and the mixed numerator is k₂k₃. At z=0 rotations and oddness give M(t,0)=I/(π²t⁴). For real nonnegative smooth compactly supported f not identically zero, set S=∫f(x)Q₄(x)dx. At any t>0 its free connected covariance is exactly

    C₄(t)=144∫ f(x) f(y) det(M(t,x−y))² dx dy > 0.

The strict lower follows by continuity near x=y, where the determinant is strictly positive, restricting both points to a region on which f>0. At large t, the rescaling k→k/t gives t⁴ M(t,z)→I/π² uniformly on bounded z by dominated convergence. Hence `t^16 C₄(t) → 144 (∫f)^2/π^8`. A positive-time clearance produces a finite, nonzero reflected norm and makes it a valid comparator. At any fixed added physical delay the late normalized retention still tends to one.

For a second check with already spatially smeared fields B_f and B_(∂₃f) for B=F₁₂, oddness gives zero mixed entry. If ∫f≠0, the two diagonal tails are |fhat(0)|²/(π²t⁴) and 4|fhat(0)|²/(π²t⁶). The second coefficient uses angular integral 8π/15 and radial integral 120. The fourth-chaos covariance then has leading coefficient 2304|fhat(0)|⁸/π⁸ and power t⁻²⁰. This is a distinct comparator, not the local density above.

The [integer Wick fixture](2026-12-01-commutator-wick-fixtures.mjs) checks all 24 cross pairings over 625 signed 2×2 matrices, including singular matrices. A separate internal reviewer checked the determinant and smeared-field asymptotic. Free-vector correlator background: [Osborn–Petkou](https://arxiv.org/abs/hep-th/9307010).

**Decision:** do not promote the Wilson commutator on the basis of nonzero norm, a Schur residual against quadratic sources, or the fact that the literal group commutator vanishes in an Abelian group. A fully Wick-orthogonal free local quartic already passes all these signal/orthogonality tests. Reconsider this Wilson source only if an actual separated comparison against that quartic (or a more direct Wilson-specific inequality) is available. No actual Wilson anchor or mass gap is established.
