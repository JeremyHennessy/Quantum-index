# Mixed-cut forces decay on the actual time-refined compact Wilson lattice at fixed spatial graph

December 11, 2026 UTC · Track A C/D1 · original Wilson time transfer, admissible anisotropic comparison · exact base acc4e147099d81c8f5474f88c2251dad89411045.

**Result.** On a genuine compact SU(2) Wilson lattice with an entire fixed finite three-dimensional spatial graph and nonzero magnetic plaquette interactions, set the temporal Wilson coefficient to κ/a and spatial ones to aγ_p. Here a is the physical time step only, with κ>0 and γ_p≥0 fixed. At all sufficiently long physical slab widths, the signed mixed Hessian of the actual two-cut log partition is bounded by C exp(−cℓ), **uniformly in time refinement, in both cut configurations, and in unit product-tangent directions**. This also bounds the optimal normalized finite cut-likelihood and original-period covariance of separated bounded or L²-normalized gauge-invariant spatial-site sources. No Gaussian law or preexisting physical spectral gap is assumed, and all gauge-invariant spatial degrees of freedom are retained. The constants pay the size of the fixed spatial graph and the entire spatial action. This does not establish a space-refined isotropic estimate or a bound for the calibrated four-dimensional stress.

## 1. Genuine gauge-projected Wilson transfer and its first physical block

Let M be the number of positively oriented edges in any fixed, nonaliasing periodic cubic spatial lattice, probability Haar ν on G^M, and Γ=Σ_p|γ_p|. Keep all links and all spatial plaquettes, at least one with γ_p>0. On the original Euclidean period use time plaquette coefficient β=κ/a and the spatial exponent aV(x), V(x)=Σ_p γ_p w_p(x), with w the usual normalized real fundamental trace. The site transfer on the physical Gauss-invariant space is
\[
 T_a=e^{aV/2}K_a e^{aV/2},\qquad
 K_a= \bigotimes_{e=1}^M k_\beta * ,\qquad
 k_\beta(g)=e^{\beta\operatorname{Re}g}/Z_\beta .
\]
We divide out only the known scalar kinetic factors. On full product Haar space the physical kernel is obtained by averaging over vertex gauge transformations at its second argument; this projection commutes with K_a and the magnetic multiplier, so only **one** projection is needed for any power. It results from integrating the actual temporal links at each step, not fixing one global temporal holonomy to the identity. Site-source paths of actual gauge-invariant spatial configurations at the original period are computed by the gauge-projected kernels. We use the full-space kernel as a positive bound before this averaging. [Lüscher's positive transfer](https://bib-pubdb1.desy.de/record/396349) and [the Kogut–Susskind anisotropic Hamiltonian construction](https://doi.org/10.1103/PhysRevD.11.395) are the classical background, not novelty claims.

On one link the multipliers are r_j=I_(j+1)(β)/I_1(β), where I is the modified Bessel function; by Haar angular integration 1−r₁≥c₀/β for β≥1 (integrate on a fixed interval of angles of order β^−1/2 and use the matching Gaussian upper for the partition). The [modified Bessel Turán inequality, eq. (2)](https://arxiv.org/pdf/1010.3346#page=1) gives r_j≤r₁^j. Therefore for m=ceil(τ/a),
\[
 \sup_g|k_\beta^{*m}(g)-1|
 \le\sum_{j\ge1}(j+1)^2 e^{-c_0(\tau/\kappa)j}.
\]
Choose τ sufficiently large that this is at most 1/(4M), possible with τ bounded above by a constant times κ log(2+M). The product kernel of K_a^m then lies between 1/2 and 2 everywhere (Bernoulli for the lower, exp for the upper). Along an actual magnetically weighted m-step path, the exponent includes both site half weights and m−1 full site weights; its absolute magnitude is at most Γma. Positivity of the normalized kinetic kernels and averaging over the gauge endpoint therefore give
\[
 0<l=\tfrac12e^{-\Gamma(\tau+a_0)}
 \le t_m(x,y)\le u=2e^{\Gamma(\tau+a_0)}
\]
at every cutoff a≤a₀≤κ, with t_m the exact gauge-projected kernel T_a^m. No bad-field set, coupling perturbation, smallness of Γτ, or assumption of independence of the interacting paths is used.

Let λ_a be the top eigenvalue of T_a and ψ_a its positive physical vacuum with unit L²(ν) norm. The lower block comparison and compactness give the Perron eigenfunction; l≤λ_a^m≤u by the Rayleigh quotient on 1 and the Schur upper, and \(\max\psi_a/\min\psi_a\le u/l\) by the actual integral eigenfunction equation. In particular ψ_a and its inverse have uniform bounds l/u and u/l. The Doob kernel
\[
 q_n(x,y)=t_n(x,y)/[\lambda_a^n\psi_a(x)\psi_a(y)]
\]
is reversible with stationary π_a=ψ_a²ν; it is a Markov density against π_a. This reweighting computes actual periods exactly when products are closed; it does not substitute the vacuum law for the original Gibbs law. For ε=(l/u)^3, q_m≥ε everywhere and q_m≤ε^−1. Write its Markov operator as εΠ+(1−ε)R, Π giving the π_a mean and R a Markov operator. Applying it to a centered bounded row of q_m contracts its sup norm by 1−ε. Remaining steps contract the same norm without changing π_a. Thus for n≥m, uniformly in all endpoints on the original mesh,
\[
 \|q_n-1\|_\infty\le C (1-\epsilon)^{\lfloor n/m\rfloor-1}\le C' e^{-c n a}.
\]
This elementary positive-cone argument is standard (compare [Birkhoff's positive-operator contraction](https://doi.org/10.1090/S0002-9947-1957-0087058-6)). Its quantitative input here is the actual Wilson kernel bound, not an assumed uniform spectral gap. It includes every low state at this fixed spatial cutoff; no claim about the fully refined physical state family is made.

## 2. Pay one boundary derivative through the actual magnetic path

For a deterministic product tangent ξ=(ξ_e) of norm one, move the starting fields by x_e↦exp(tξ_e)x_e and hold the far endpoint fixed. In the *full* Haar path expression, change at each time j the variables by X_{e,j}↦exp((1−j/m)tξ_e)X_{e,j}. On each kinetic increment, cyclicity of the defining trace changes its normalized factor by a rotation of magnitude |tξ_e|/m, independently of the other increments. Before fixing the final endpoint, under the unweighted kinetic law the link increments are independent with density k_β. Their kinetic log-score is a sum of independent centered terms. On a single link Haar integration by parts gives
\[
 E_{k_\beta}[\beta D_\xi w]=0,\qquad
 E_{k_\beta}[(\beta D_\xi w)^2]
       =-\beta E_{k_\beta}[D_\xi^2 w]
       =\beta |\xi|^2 E_{k_\beta}w\le\beta |\xi|^2 .
\]
Consequently the spread kinetic score has L² norm at most sqrt(β/m). This computation is before conditioning the endpoint; nothing here treats a bridge as a product. The actual spatial exponent derivative on the same path has absolute value at most 4Γma (a plaquette has four norm-one factors, and each component |ξ_e|≤1). Its actual exponential weight is bounded by e^(Γma). The exact directional kernel derivative follows by this endpoint-preserving Haar change of interior variables; take absolute values **then integrate over the far endpoint**, allowing the independent kinetic bound for only that upper estimate. Thus
\[
 \sup_{x,|\xi|=1}\int |D_{\xi,x} t_m(x,y)|\,d\nu(y)
     \le e^{\Gamma m a}\{\sqrt{\beta/m}+4\Gamma ma\}\le C .
\]
The Gauss average on the far endpoint cannot increase this L¹ bound by Haar invariance. We did not use a pointwise bridge Gaussian approximation or modify any source coefficient. Reflecting gives the same estimate at the other end. Differentiation of the original block eigenfunction equation bounds the derivative of ψ_a by a constant using λ_a^m≥l and bounded ψ_a. Taking derivatives of q_m thus gives both \(\sup_{x,|\xi|=1}\int |D_{\xi,x}q_m(x,z)|\,d\pi_a(z)\le C\) and the adjoint counterpart. Each derivative row integrates to zero, exactly because q_m is Markov.

## 3. Actual mixed-cut force, relative likelihood, and original thermal covariance

Factor q_n at the two opposing changes into q_m q_(n−2m) q_m for n≥3m. In the derivative at each end the corresponding outer block has a derivative of zero mean and total variation bounded by §2. Replace the central kernel by q_(n−2m)−1: the constant part cancels under either derivative. The first and the mixed directional derivatives are consequently ≤C e^(−cna), uniformly in both cut fields and unit directions; the two unmarked outer blocks each have mass one. Since q_n≥ε for n≥m, and the separate vacuum factors in t_n cancel exactly from a mixed log derivative,
\[
 \sup_{x,y,|\xi|=|\eta|=1}
    |D_{\xi,x}D_{\eta,y}\log t_n(x,y)|
       \le C e^{-cna}.
\]
The true Wilson kernel t_n includes only the original two adjacent half-spatial boundary factors (which are single-end terms). By differentiating the normalized Wilson slab law before integrating temporal links, this mixed derivative is the signed conditional covariance of its two entering action scores: no elementary plaquette meets both distinct cut slices for n≥2. Pure boundary spatial derivatives cancel from the mixed response. Thus this is an actual **effective force covariance upper** in the stipulated anisotropy, not a bound on an auxiliary update operator.

For an arbitrary finite change x→x' (no small-field or rare-field restriction), the oscillation in y of log[t_n(x',y)/t_n(x,y)] is ≤C e^(−cna) by the density estimate and the cancellation of vacuum ratios. The same holds for a cut adapted to already retained data but not the kept inner endpoint y. The [exact optimal collar lift](2026-12-11-wilson-optimal-collar-lift.md) then shows its conditional relative likelihood is within \(Ce^{-cna}\) of one at each endpoint. Its relative chi-square is at most C e^(−2cna), and its signed conditional predictor change is bounded by this factor times its stopped conditional L² drop in squared norm. The reference and its normalization are the original marked law. This is not a lower bound on the information drop or a tacit uniform bound on local bare observable amplitudes.

There is also an original-period covariance assertion without using the optimal lift. Take arbitrary real site-source functions F,G supported in disjoint time segments of the actual periodic law. Each event or observable can depend on all spatial links in its segment, but is gauge invariant and not on a temporal link in an unmarked gap. Assume the two gaps are ≥3m steps and physical minimum width dist. The exact periodic path law of the two segments divided by the product of their independent stationary open Doob path laws is the product of the two genuine gap kernels q_(n_i), normalized by its own integral. This follows directly around the original cycle: λ factors and vacuum multipliers telescope, and factors π at segment endpoints are precisely those used in q. It is not a replacement of the physical period; the independent law is used only for comparison of a positive density ratio. This ratio and both marginal ratios are within C e^(−c dist) of one and have uniformly positive lower bounds from q_(n_i)≥ε. Therefore the original joint segment law differs from the product of its **own** marginals by a relative density of sup norm at most C e^(−c dist) from one. Testing with the actual centered signed F and G and applying Cauchy–Schwarz under these actual marginals yields
\[
 |\operatorname{Cov}_{\rm orig}(F,G)|
 \le C e^{-c\,{\rm dist}}\sqrt{\operatorname{Var}_{\rm orig}F\;\operatorname{Var}_{\rm orig}G}.
\]
All rarity and source normalization are explicit in the two original variances; use it in absolute physical units only when these are bounded or separately priced. This whole two-arc estimate is uniform over time refinements at each fixed spatial graph and uses no assumed spatial clustering. For example F and G may be the actual signed sums of centered spatial plaquette values at two separated slices, giving an absolute bound with finite fixed Γ. No such variance claim is made for an a-dependent locally normalized temporal stress insertion.

## 4. What this pays, and what fails on the four-dimensional trajectory

This proves an interacting mixed-cut and retained-source bound over fixed physical **time** separations with an entire fixed spatial graph, finite periodic temperature, and the anisotropic native temporal Wilson coefficient κ/a. Spatial weights can be nontrivial for each time and over a physical block: \(m a\Gamma\sim\tau\Gamma\), not sent to zero. It strengthens the one-plaquette anisotropic examples only in this different scaling; in the prior near-rigid example time diffusion was intentionally sent to zero and collective exterior memory survived. Here \(\tau\) was chosen to spread all product-link noise and the global magnetic weight costs \(e^{\Gamma\tau}\). On an increasing spatial graph the sufficient block duration grows at least in this construction like κ log(2+M) when using its explicit per-link budget, and the global magnetic oscillation bound scales with the sum of absolute strengths. On the isotropic logarithmic trajectory even interpreting \(\gamma_p=\beta/a\) would destroy the displayed minorization. The mechanism therefore does not yield local/source-weighted minorization in physical volume or claim anything about the genuine calibrated scalar source after isotropic refinement.

A finite-volume transverse Maxwell comparison with the zero harmonic removed can also decorrelate at large time. Its exact Gaussian cross-cut precision magnitude is β sinh(ω)/sinh(nω), from the [two-end minimizing profile](2026-12-11-wilson-optimal-collar-lift.md). After division by βa it tends to |p|/sinh(L|p|) at fixed physical width L=na, and to 1/L as |p|↓0; the rate degenerates in the massless spatial-volume limit. Uniform temporal refinement at fixed spatial graph cannot exclude this failure. A massive Gaussian comparison need not have small full-volume relative density, and this method does not imply that such global control is generally necessary. Logarithmically soft spectra and hidden low-energy states are not excluded after the spatial limit; the relevant constants may vanish and the argument gives no uniform dense-family statement there. Coherent curvature and rare fields are kept in the finite interacting positive kernel but paid by the global magnetic constant; one cannot transfer that absolute price to the normalized four-dimensional stress. Raw perimeter attenuation is not used. No sign-cycle interchange, matching of electric to physical spectral labels, or finite-state numerical gap is invoked. The inverse-5/2 moment and original 4D mass gap remain open.

Verification: exact [fixtures](verify-wilson-time-refined-mixed-cut.mjs) check 242 weighted Haar coefficients, 112 spread-score identities, 1,920 stationary Markov-kernel comparisons, 960 mixed endpoint derivative identities, and 4,320 original-period finite joint/relative-law identities. The Haar checks and the finite mixing checks are different fixtures. The exact Wilson result is analytic; fixtures are neither an isotropic simulation nor an external referee.
