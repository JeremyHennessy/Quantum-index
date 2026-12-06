# Original-period Wilson frequency comparison without a shorter heat trace

December 6, 2026 UTC · Track A C/D1 · base ee94770de4c1ac5c328b997a167a7b9bdc189a8e.

The [guarded full-frequency enclosure](2026-12-06-native-guarded-all-energy-bohr-grid.md) paid an extensive shorter heat-trace ratio even for an exactly cancelling gapped spectator. On periods with a commensurate reserved source block, the entire ratio can be removed without a low absolute-energy cut. This is a finite-page comparison, not an upper bound on the amount of actual low-frequency weight.

## Statement and source geometry

Let A and A' be the unnormalized true and polynomial-approximating Wilson step operators on one continuous finite page. Both have nonnegative symmetric kernels and are positive semidefinite as operators. The latter condition is separate: for the [actual grid](2026-12-03-actual-wilson-positive-grid-full-signed-source.md), the temporal SU(2) prefix has positive type, its convolution commutes with Gauss projection, and spatial square-root dressing is a congruence. The exact discrete grid evaluates the continuous approximant including its nonzero spectrum. In the comparison below assume |A'-A|≤δ A pointwise, Nδ≤1/4, and Z=Tr(A^N)>0. Do not use a vacuum rescaling; it cancels from the frequency differences.

Retain the actual bounded signed path source F, with M=sup|F| including all running coefficients. Write N=2d, B=A^{g_L} G A^{g_R}, with genuine source-free guards g_L,g_R≥m≥1 and ℓ=d−g_L−g_R≥1. The trimmed ℓ-step block G retains the entire source unchanged at its true placement. Require p_G=N/ℓ to be an even integer. For example take ℓ=N/4 and g_L=g_R=N/8 on a commensurate page with that available blank space; one reserved blank at each end of G still suffices for evaluation of its polynomial approximant. Asymmetric outer guards also work. The mesh time is a, assume am bounded below when using a mesh-uniform norm. No claim that every sourced page admits these placements.

For E_i=−a^{-1}log λ_i of A on positive eigenvalues, define μ(f)=Z^{-1} Σ_{ij}|B_ij|² f(E_i−E_j); null legs vanish by the guards. Use Fourier convention f(ω)=∫ e^{-ivω} \hat f(v)dv. Let K(f)=∫(1+|v|/(am))|\hat f(v)|dv be finite; C_c^3 is sufficient. Then
\[
|\mu(f)-\mu'(f)|\le C N\delta M^2 K(f).
\]
Same period, original source, all common energies. Positivity gives full-spectrum upper/lower brackets on sharp annuli from smooth brackets with their stated K cost. For fixed compact template width η, K is O(1+(amη)^{-1}) by scaling; abrupt cuts or unknown mass between brackets are not paid away.

## The real-power budget, including the imaginary perturbation

1. **Exact original-cycle bounds.** For non-selfadjoint H with |H(x,y)|≤c A^j(x,y), and p=N/j an even integer, expand Tr[(H*H)^{p/2}] in its p alternating kernels. Taking absolute values gives ≤c^p Tr A^N, by symmetric nonnegative domination, not Schatten monotonicity for general real p. All kernels here are bounded on the finite Wilson page, so the cycle integrals exist; the inequalities also hold on finite discrete pages. Thus ||A'−A||_N≤δ||A||_N and ||A'||_N≤(1+δ)||A||_N. Also ||G||_{p_G}≤M||A||_N^ℓ and ||G'−G||_{p_G}≤CℓδM||A||_N^ℓ by positive path telescoping with the same F, regardless of its sign. For X=A^m and Y=A'^m derive ||X−Y||_{N/m}≤Cmδ||A||_N^m by integer telescoping and Schatten Hölder.

2. **A divided difference for two real guards.** At x,y>0 the divided difference of z↦z^{2+iu} is
\[
x^{1+iu}+y^{1+iu}+x^{iu}\sqrt{xy}\,h_u(\log(x/y)),\quad
h_u(s)=\frac{1-e^{-ius}}{2\sinh(s/2)}.
\]
At x=y>0 use the continuous value h_u(0)=iu. At a zero endpoint the residual vanishes, which agrees with the original divided difference; the zero-zero difference is zero. The exact identity h_u(s)=i∫_0^u e^{-ivs} s/[2\sinh(s/2)]dv (oriented for u<0) implies ||\hat h_u||_1≤C|u|. Indeed the base function is in H¹, so its Fourier transform is in L¹ by Cauchy–Schwarz with (1+ξ²)^{-1}; a modulation only shifts that transform.

   In the mixed eigenbases of X,Y the source of the difference is Δ=X−Y, and the preceding divided difference multiplies the mixed entries of Δ. The residual therefore is a Fourier integral of X^{1/2+iu+it} Δ Y^{1/2-it}; its endpoint terms are X^{1+iu}Δ and ΔY^{1+iu}. Complex powers with positive real part vanish at zero. The imaginary factors are norm-one on supports and can be extended by the identity on null spaces. Hölder with reciprocals m/(2N),m/N,m/(2N) shows
\[
\|X^{2+iu}-Y^{2+iu}\|_{N/(2m)}
 \le C(1+|u|)\|X-Y\|_{N/m}\max(\|X\|_{N/m},\|Y\|_{N/m}).
\]
This is not an operator-norm bound for log A. The identity on mixed eigenvectors and the absolute Schatten-integrability of the right side justify the full compact-operator equality; no invertibility assumption. For w≥2m an integer, factor A^{w+i m u}=A^{w-2m}X^{2+iu}. Telescoping the integer factor and using Schatten Hölder gives ||A^{w+i m u}−A'^{w+i m u}||_{N/w}≤CNδ(1+|u|)||A||_N^w for the needed w≤N. At w=2m the integer factor is just I.

3. **Close at the original period.** For Fourier parameter v set u=v/(am). The integrand for μ(f) is Z^{-1}Tr[G* A^{2g_L+i m u} G A^{2g_R-i m u}]. Its spectral sign is e^{-iv(E_i−E_j)}. Apply Hölder after telescoping the four factors. Their real orders are ℓ,2g_L,ℓ,2g_R and sum to N exactly, so each term divided by Z costs at most CNδ M²(1+|u|). The partition comparison Z'/Z=1+O(Nδ) is from the original N-cycle positive kernels; both normalized integrands are bounded by M². Fourier integration proves the bound. No global bound on a shorter period is invoked.

The grid has the usual exponential spatial size; this analysis does not reduce the matrix dimension. Its finite-page error no longer worsens just because a gapped unused spectator increases the shorter/longer heat ratio. The raw signed M² and volume dependence of δ remain explicit. No control is established on the true μ mass in a shrinking frequency shell, the ambient exterior-mean covariance, the full physical trace under refinement, or its missing inverse moment. The [tuned compact near-doublet](2026-12-06-wilson-periodic-seam-inverse-moment-obstruction.md) is not excluded by this estimate. Applying the same proof at incommensurate placements would require a justified factorization of G or an independently paid non-even Schatten estimate; do not assume pointwise domination gives one.

**Verification.** Separate internal referee checked the exact divided difference (including mixed eigenbases and null spaces), the necessity and existing Wilson proof of operator positivity, the alternating nonselfadjoint cycle, original normalization, frequency sign and physical scope. [Reproduce the 104056 finite diagnostics](verify-native-original-period-schatten-bohr-comparison.mjs); it is not simulation or external peer review.
