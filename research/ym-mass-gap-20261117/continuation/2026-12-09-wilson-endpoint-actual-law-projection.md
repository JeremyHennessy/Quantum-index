# Optimal even Wilson bridge subtraction in the original joint law

December 9 UTC · Track A C/D1. Move from physical-frequency filters to the remaining symmetric two-endpoint bridge component. The [earlier four-corner test](2026-12-09-wilson-symmetric-bridge-mixed-defect.md) used an arbitrary independent reference law for two auxiliary endpoints. On the **actual original-period Wilson law** the optimal additive subtraction instead has a unique, uniformly conditioned solution, and an explicit certificate for its unremoved norm. There is no product-reference comparison, artificial independence of physical slices, or assumption of mixing.

## 1. The actual pair-conditioner is nonnegative as an operator

On the gauge-invariant boundary quotient of the fixed compact finite slice, use the same positive Wilson transfer A with continuous strictly positive kernel and full-support reference Haar pushforward. Keep N and the even block length b=2r with 1≤b<N, and put

    ν(dx dy)=Z_N^(-1) A^b(y,x) A^(N−b)(x,y) dx dy,
    μ(dx)=Z_N^(-1) A^N(x,x) dx,
    P f(x)=E_ν[f(Y)|X=x].

Both A powers are positive operators with continuous symmetric kernels. Approximating a finite list of point masses by normalized reference neighborhoods proves that each kernel has positive semidefinite finite Gram matrices. Their pointwise product has the same property: represent the two finite Gram matrices by vectors, then use their tensor products. Finite positive testing and continuity give the associated nonnegative quadratic form for the product kernel (approximate the double integral by finite weighted sums on the compact support). Dividing by the marginal inside the conditional expectation cancels against the measure in the inner product. Therefore

    <f,P f>_μ ≥ 0,    P=P*,    ||P||_(L²(μ)→L²(μ))≤1.

Self-adjointness uses exchangeability; contraction uses conditional Jensen. Thus σ(P)⊂[0,1]. This is stronger than the statement that all transition probabilities are nonnegative. It also does not assert a gap below 1, and includes exactly invariant and arbitrarily persistent modes. It uses the true two factors of the original period, not a guessed Markov dynamics. The conditional P is an endpoint-inference operator, not the physical time transfer.

## 2. Original-law optimal additive decomposition and a positive residual certificate

Let m=m(X,Y) be the actual even (real symmetric) conditional mean of the normalized source on that block, assumed bounded on a finite page. Write Sf(x,y)=f(x)+f(y) and h(x)=E_ν[m(X,Y)|X=x]. Then S* m=2h and S* S=2(I+P), with the adjoints taken in L²(μ) and L²(ν). The unique minimizer of ||m−Sf||_ν is

    f=(I+P)^(-1) h,         R=m−Sf .
    
This is the normal equation for additive fitting, a standard general structure (see [Buja–Hastie–Tibshirani, the additive projection equations](https://doi.org/10.1214/aos/1176347115)). The Wilson-specific input is the positive operator P and the exact original joint law, giving 1≤I+P≤2 with constants unchanged across pages. No originality claim is made for the general projection algorithm. In particular,

    ||f||_μ≤||h||_μ≤||m||_ν,                 E_ν[R|X]=E_ν[R|Y]=0,
    ||R||_ν²=||m||_ν²−2<h,(I+P)^(-1)h>_μ.

If P has a persistent mode with Pf=f, that mode is not dropped: the normal equation pays factor two and the fitted coefficient of h in that mode is one half. Constants are handled the same way. If no finite-page bound beyond L² is being carried across regulators, use the stated norm bound rather than a pointwise inverse. On each finite compact page P maps L²(μ) to bounded functions by kernel continuity and the strictly positive marginal, so bounded h gives bounded f=h−Pf, which suffices for the finite-page insertion.

For a reproducible estimate set Q=(I−2P)/3 and f_M=(2/3)Σ_(j=0)^(M−1) Q^j h. Then ||Q||≤1/3, f−f_M=Q^M f, and Q commutes with I+P. Orthogonality of R to the range of S gives the directly measurable, two-sided residual certificate

    ||m−S f_M||_ν²−3^(-2M)||m||_ν² ≤ ||R||_ν² ≤ ||m−S f_M||_ν² .
    
Indeed the excess on the right is ||S Q^M f||_ν²≤3^(-2M)||Sf||_ν²≤3^(-2M)||m||_ν². Clip a negative lower endpoint to zero. This certification can avoid cancellation from subtracting two large nearly equal fitted norms. A small **relative** residual still needs sufficient precision; the bound does not eliminate rare relative amplification. The few auxiliary applications of P are computed with the physical endpoint law; a sequence of these applications is not asserted to be a sequence of actual physical slices. The 1/3 is a numerical solver rate, not a physical mixing rate.

## 3. Exact consequence for the complete even insertion

The [earlier transfer identity](2026-12-09-wilson-symmetric-bridge-mixed-defect.md) gives, after subtracting the specified true midpoint 2M_f, the additive forward entry
    
    2(cosh(b a_t ω/2)−1) (M_f)_ji
    
with no high common-energy cutoff. The remaining insertion has precisely the kernel A^b(y,x) R(x,y); by the [same-period bridge bound](2026-12-09-wilson-bridge-triangle-detuning.md), its forward norm over 0<ω≤Ω with bounded nonnegative weight w is at most
    
    exp((b+s)a_t Ω/2) sqrt(||w||_∞) ||R||_ν,
    
where the separation index s is chosen with N≥2b+s as in that bound. The midpoint multiplication norm is paid by exactly the same single-slice marginal μ. This replaces the arbitrary reference-corner bound by the optimal original-law additive residual, upper-certified already at finite M. It does not license subtracting a physical midpoint source: if the full stress retains it, its own spectral weight must be paid as well. Nor does zero conditional mean on either endpoint imply a zero physical bridge or controlled separated covariance of interior/exterior sources.

## 4. Falsification and decisive use

- In the finite positive transfer comparator A²∝[[1,ε],[ε,1]], with b=2,N=4 and m(x,y)=1_(x≠y) (the positive square root is entrywise positive for 0<ε<1), the optimal residual norm is sqrt(p(1−p)) with p=ε²/(1+ε²). The independent uniform-reference four-corner norm of the earlier diagnostic is exactly one. For instance the mixed difference has squared magnitude four precisely if both independent comparison endpoints differ from the given endpoints, an event of probability one quarter conditioned on the outer pair. Thus the actual-law projection can remove a strict quantitative inefficiency. This is a finite comparator, not a continuum Wilson model.
- The existing [actual Wilson mixed witness](2026-12-09-wilson-symmetric-bridge-mixed-defect.md) rules out every additive f at the kinetic plaquette and gives a nonzero mixed corner on the perturbed page. Since the endpoint law there has full reference support, exact additivity in L²(ν) would force zero mixed difference almost everywhere. The new method therefore cannot discard the genuinely mixed component by fiat. In the gapped extensive, Maxwell, hidden-state and neutral weak-coupling controls it supplies no physical decay rate by itself.
- The decisive next computation is the squared residual of the **selected native even source** with both endpoints retained, using replica estimates or a source-specific cancellation. Its bridge mean remains unevaluated. No inverse-5/2 estimate, physical threshold, mass-gap proof, manuscript readiness change, or novelty verdict follows.

[1,176 diagnostics](verify-wilson-endpoint-actual-law-projection.mjs) compare the finite normal-equation solution, exact orthogonality, residual interval and convergence bounds on strictly positive finite transfer fixtures. They test the formulae; independent review remains pending.
