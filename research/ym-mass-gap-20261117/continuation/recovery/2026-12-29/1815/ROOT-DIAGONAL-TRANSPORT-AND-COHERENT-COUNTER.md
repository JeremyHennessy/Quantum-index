# Actual diagonal spectral transport and coherent low-band pointwise counterexample

2026-12-29 18:15 UTC cycle, base 1310788306d78c1b6113f21b8006115fbfa29d34. Track A D1. Target the precise transported weight in the previous actual ground-state resolvent variance identity. Exact diagonal comparison works on the full interacting Wilson law, but a dimension-free pointwise comparison for arbitrary low-band superpositions is false already on a compact gauge-invariant kinetic comparator. This does not falsify the narrower source-specific weighted comparison.

## 1. Actual original-H ground-law diagonal transport

At any fixed finite compact SU(2) Wilson spatial regulator, let ψ>0 be the gauge-invariant vacuum, μ=ψ² Haar, D=ψ^(-1)(H-E0)ψ=−Δ_g/2−grad logψ·grad; Γ(u)=|grad u|²/2. R=η(D+η)^(-1) is the actual positivity-preserving reversible Markov resolvent, not an independent link law. Gauge invariance maintained.

For an actual normalized physical eigenfunction Du=eu (complex allowed), D|u|²=2e |u|²−2Γ(u). Elliptic smoothness at fixed compact regulator allows the literal pointwise identity
 R(|u|²)=a_e |u|²+[2/(η+2e)] R Γ(u), a_e=η/(η+2e).
It follows by iterating:
 R^m(|u|²)=a_e^m |u|²+[2/(η+2e)] sum_(j=1)^m a_e^(m-j) R^j Γ(u).
Both residual and original weight nonnegative. For any nonnegative actual multiplier A (in particular filtered source-gradient square), this pays a one-sided source-weighted transport comparison without exceptional-set sup:
 int A R^m(|u|²)dμ >= a_e^m int A |u|²dμ.
The correction above is exactly a nonnegative transported kinetic density, not an assumed loss.

More generally for a diagonal density ρ(q)=sum_i p_i |u_i(q)|², p_i≥0, over any actual spectral band e_i≤δ,
 R^m ρ >= (η/(η+2δ))^m ρ.
This is uniform in band multiplicity, coupling and volume as a positive pointwise measure inequality. It holds for any diagonal nonnegative spectral ensemble, but not arbitrary coherent rank-one density from the band. No spectral counting has been inferred. Applied to previous exact pointwise source resolvent variance, it pays:
 (2/η) sum_(j=1)^r (η/(η+2δ))^(r-j+1) Tr_ρ Γ(G_j)
 <= Tr_ρ R^r F²−Tr_ρ G_r²,
where the exact square loss terms can also be retained and Tr_ρ A means int ρ A dμ. This is a new source-weighted diagonal bridge in the actual interacting ground law; it still requires an upper bound on the transported full source square. For a finite positive-temperature spectral density ρ_B=Z_B^(-1)sum exp(−B e_i)|u_i|², monotone truncation and (1+2e/η)^(-m)>=exp(−2me/η) yield
 R^m ρ_B >= (Z_(B+2m/η)/Z_B) ρ_(B+2m/η).
The trace ratio is indispensable; no same-period dimension-free thermal claim and no fixed physical volume/cooling interchange.

The vacuum is e=0, Γ(1)=0, exact invariance. The source vector relevant to vacuum shell probability is P_[δ,2δ]F, typically a coherent superposition. Replacing its squared modulus by a diagonal mixture is not an identity. We next disprove the proposed more general pointwise inequality, including arbitrarily small ratio δ/η.

## 2. Actual compact pure-electric gauge-loop negative control

Take a finite oriented cycle of m spatial links with no plaquettes. On gauge-invariant wavefunctions of the holonomy product U, the compact Wilson kinetic Hamiltonian is exactly D=−m Δ_(S³)/(2κ), with Haar ground law: by bi-invariance each link Laplacian acts as the holonomy Laplacian. Class-function gauge invariance is conjugation invariance of U. This is a true compact pure-kinetic regulator, not the homogeneous interacting cubic model. A disjoint spectator compact Wilson plaquette component can be included with its actual positive vacuum; the loop marginal and argument are unchanged. That still does not make the loop weight a counterexample for the spectator's particular interacting stress source.

Let θ∈[0,π] be the SU(2) angle (half trace cosθ), set η=m L²/κ, Y_L=2L²(1−cosθ). At identity Y_L=0. Actual dimensionless Markov generator −D/η=(1/(2L²))Δ; Δ cosθ=−3cosθ, |grad cosθ|²=sin²θ. Hence for integer k≥1
 −(D/η)Y_L^k = k(2k+1)Y_L^(k−1)−[k(k+2)/(2L²)]Y_L^k.
Set M_k(L)=[Rη(Y_L^k)](identity). Rη preserves constants. Applying (I+D/η)Rη=I to the polynomial identity at Y=0 gives exact recursion
 M_0=1,  M_k=k(2k+1)M_(k−1)/(1+k(k+2)/(2L²)).
Thus for each fixed k, M_k(L)→(2k+1)!/2^k. These are exactly the moments of X² for the probability law w(x)dx=|x| exp(−sqrt(2)|x|) dx on the real line. No uncontrolled local-limit argument is needed.

For every ε>0 there is a real even polynomial P(x)=p(x²) with p(0)=1 and int |P|² w<ε. Proof by contradiction: if evaluation at zero is bounded on even polynomials in the L²(w) norm, extend it continuously to their Hilbert closure; Riesz gives even g∈L²(w) with all even moments of g w equal to those of point mass at zero. Odd moments vanish. The finite signed measure g w has an exponential moment of order any c<sqrt(2)/2 by Cauchy–Schwarz. Therefore its Fourier transform is analytic on a strip, all derivatives at zero match the constant 1, and the identity theorem and uniqueness of Fourier transforms of finite measures force g w=δ_0. This is impossible for an absolutely continuous measure. No assumption of completeness of the even polynomials was used. Equivalently the minimum L² norm at p(0)=1 tends to zero; it is attained in each finite degree by the positive Hankel moment matrix.

Choose one p of degree n satisfying this arbitrarily small bound; u_L(U)=p(Y_L(U)) has class-function support in characters of highest weights 0,...,n (Chebyshev characters span polynomials of cosθ). Thus u_L lies wholly in the spectral band
 max e/η=n(n+2)/(2L²).
At identity its value is 1, while exact moment convergence gives Rη(|u_L|²)(identity)→int |p(x²)|² w(x)dx<ε. Take L arbitrarily large after n fixed. For each L continuity gives inequality failure on an open neighborhood, so not only a measure-zero issue. Normalizing u_L in Haar L² does not change the ratio. One can choose κ=L³, so η=m/L→0 and max native e→0 too. Along a diagonal sequence choose ε→0 and L sufficiently large at each degree; any constant c>0 claiming Rη(|u|²)≥c|u|² for all low band u at δ/η≤c0 fails even with δ/η→0. A nonnegative smooth gauge-invariant test localized in the open failure set also shows a general multiplier-weighted inequality fails. This test is NOT identified with the actual filtered stress-gradient multiplier Γ(G_j).

This is stronger than an objection based on Jensen of coherent amplitudes: the inequality fails for the actual positive Markov transport Rη itself on the actual compact gauge quotient. Diagonal spectral mixtures remain valid by section 1; the counterexample exploits their absent interference terms. The physical continuum Wilson model is not contradicted.

## 3. Consequence and next decisive test

Exact diagonal source-weighted transport is a usable restricted comparison, but cannot simply apply it to the actual coherent band-projected source vector. Nor can one claim that weighted comparison fails specifically for the actual source using the pure kinetic control. A genuine interacting source-relative estimate must exploit that source's structure and weight rather than generic spectral band support or ordinary positivity. The companion actual entrance-law calculation addresses the absolute filtered amplitude with a new κ improvement, yet still an extensive volume penalty. Physical calibration, ordered E_rest, inverse fifth, no zero atom and dense common threshold remain open. Pivot to actual source-specific neutral dynamics if further weight comparison only asks for unknown low response.

Verification: exact rational moment and polynomial minimization fixture; independent analytic referee. No original priority, physical simulation or external review claim.
