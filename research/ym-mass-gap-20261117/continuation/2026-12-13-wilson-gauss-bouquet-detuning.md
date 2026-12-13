# Original-time compact SU(2) bouquet: center-neutral hot lines down to zero, but a uniform inverse-moment debit

December 13, 2026 UTC · Track A C/D1 · Exact base 269f9fe485a394a72f600f8842a776ac28b5a3f9 · Research only.

**Result.** An actual positive compact Wilson transfer with a *single shared Gauss projection* has a strictly gapped vacuum, but its bounded, center-even signed insertion has nonstatic positive Bohr lines approaching zero at every finite original period. The complete positive low-detuning weight, including arbitrary numbers of hot gauge-singlet spectator loops, is nevertheless superfactorially small in the inverse detuning. Hence its original-period inverse-frequency moments of every fixed order are finite, and on a logarithmic clock its entire bounded low-detuning budget vanishes faster than any mesh power. This separates a quantitative two-leg estimate from a false strict finite-period spectral-exclusion claim using explicit compact character channels, not manufactured matrix energies. The model is a temporal Wilson control, with no spacelike magnetic plaquettes. It cannot estimate the bulk interacting stress.

## 1. Exact original transfer and the source

Use two equal spatial Wilson circles of length L≥3 meeting at one vertex, and optionally M−2 additional length-L circles meeting only there. Use the time product of this graph and an original periodic N-step time circle, step a, period B=Na; attach the actual temporal plaquettes for every spatial edge, and no purely spatial faces. Every circle interior is bivalent. Quotient there to obtain the M holonomies; the remaining Gauss projection is **simultaneous conjugation** on all M of them. Work in the complete physical space L²(SU(2)^M)^SU(2) with probability Haar. This is not separate singlet projection of each circle. Each temporal Wilson kernel is convolution with e^(βRe U) and the Haar Gauss projections commute with it. The direct Weyl integral against χ_n(θ)=sin((n+1)θ)/sin θ gives I_n−I_(n+2); dividing by n+1 and using the Bessel recurrence gives an eigenvalue proportional to I_(n+1). Convolution on each of the L edges and bivalent projection therefore gives, after vacuum normalization,
\[
 T|_{\mathbf n}=\prod_{i=1}^M\lambda_{n_i}^{L},\qquad
 \lambda_n=I_{n+1}(\beta)/I_1(\beta),\qquad e_n=-a^{-1}\log\lambda_n,\quad
 E_{\mathbf n}=L\sum_i e_{n_i}.
\]
Equivalently multiply the normalized kinetic eigenvalues of the individual edges, with their labels equated by bivalent intertwiners. This is the graph version of the [physical positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349). In the full Gauss space the block multiplicity is
\[
 d_{\mathbf n}=\int_{SU(2)}\prod_i|\chi_{n_i}(g)|^2\,dg .
\]
For two loops it equals min(n₁,n₂)+1 by the multiplicity-one Clebsch–Gordan rule on each End(V_n). In particular the trace is not the trace of the one class-character vector in each block. Positivity of the central probability kernel gives λ_n≤1; strict ordering follows below. Vacuum multiplicity is one and the first physical excitation is L e₁>0.

The real multiplication F=χ₂(U₁)χ₂(U₂) takes both signs, is bounded by 9, and is center even on each circle. It also commutes with Gauss. An arbitrary additive scalar, including its actual thermal mean, has no effect on any nonzero Bohr line. Clebsch–Gordan on the entire Peter–Weyl block restricts each of the first two labels to n↦n or n±2 (some channels absent at the bottom), and the spectator labels are unchanged. Use the actual positive one-sided original Gibbs measure
\[
 W(I)=Z_M^{-1}\sum_{E_v-E_u\in I}e^{-B E_u}|\langle v,F u\rangle|^2,\qquad Z_M=\mathrm{Tr}\,T^N .
\]
All labels and all physical intertwiners are present. Replacing the forward Gibbs factor by the reflection-midpoint one on positive frequencies only multiplies each weight by e^(−Bω/2).

## 2. A true label-selection estimate on both energy legs

Let r_j=I_(j+1)/I_j and c_n=e_(n+2)−2e_(n+1)+e_n. [Baricz, Expositiones Mathematicae 33 (2015), §§1–2, (1.1) and (2.3)](https://arxiv.org/pdf/1202.4853) gives for ν≥1
\[
 \frac1{\beta+2\nu+1}<
 1-\frac{I_{\nu-1}I_{\nu+1}}{I_\nu^2}<\frac1{\nu+1}.
\]
At ν=n+2, using x≤−log(1−x)≤x/(1−x) yields
\[
 [a(\beta+2n+5)]^{-1}\le c_n\le[a(n+2)]^{-1}.
\]
The positive central Haar kernel gives r₀=I₁/I₀<1 directly by the cos integral; the same strict Turán inequality at ν≥1 makes r_j strictly decreasing. Set D(n)=e_(n+2)−e_n. Then D(0)≥c₀, D is increasing and D(n+1)−D(n)=c_n+c_(n+1).

If the first two label moves have the same sign or only one moves, the nonzero absolute frequency is at least L D(0). For opposite moves, use their lower endpoints p,q: the absolute frequency is L|D(p)−D(q)|. If p=q it is exactly zero, not a tiny positive line. Otherwise at least one positive curvature is paid. For K=max of the two initial active labels, no final active label exceeds K+2. The result for **all permitted nonzero entries**, including all spectator states and even if some actual entries vanish, is
\[
                      |\omega|\ \ge\ \frac{L}{a(\beta+2K+11)}.       \tag{1}
\]
Thus a nonstatic line of size ≤δ forces K≥(L/(aδ)−β−11)/2. This statement uses the common exact Wilson Bessel dispersion. Arbitrary coupled magnetic energies need not satisfy it.

## 3. Hot debit in the normalized ensemble, uniform in the number of spectators

For any fixed spectator label list s, the positive character integral and |χ_n|≤n+1 give
\[
 d_{\mathbf n}\le(n_1+1)^2(n_2+1)^2d_{\mathbf s},\qquad
 1\le Z_M/Z_{M-2}\le
     \left(\sum_{n\ge0}(n+1)^2\lambda_n^{LN}\right)^2 .              \tag{2}
\]
Here Z_{M−2} is the same transfer with just the spectator loops, with Z₀=1. The lower inequality uses trivial active labels. There is no bound imposed on the standalone spectator heat trace. For integer j≥1 the positive series for I_j gives
\[
 r_j=\frac{\beta}{2(j+1)}
   \frac{\sum_{k\ge0}(\beta^2/4)^k/[k!(j+2)_k]}
        {\sum_{k\ge0}(\beta^2/4)^k/[k!(j+1)_k]}
 \le \frac{\beta}{2(j+1)}.
\]
Consequently λ_n≤2^{−(n−ceilβ)_+}; also λ_n≤(β/n)^{⌊n/2⌋} for n≥2β+2, by retaining the last ⌊n/2⌋ ratios and bounding all earlier ones by 1. In particular the right side of (2) is ≤C(1+β)^6 for LN≥1.

For p≥0, δ>0 let J=max(0,ceil((L/(aδ)−β−11)/2)). In a row with max label K, (1) bounds a surviving coefficient of ω^(−p); the sum of squared row entries is ≤81 even after projecting to the selected frequencies. By (2) and the actual Gibbs sum,
\[
 \int_{(0,\delta]}\omega^{-p}\,dW
 \le 81\sum_{n,m\ge0,\ K=\max(n,m)\ge J}
 (n+1)^2(m+1)^2\lambda_n^{LN}\lambda_m^{LN}
 [a(\beta+2K+11)/L]^p .                                             \tag{3}
\]
For each K the two-label polynomial sum is at most 2(K+1)^5. For J≥2β+2 use the simpler λ_K≤2^{−K/2} to conclude, for fixed p,
\[
 \int_{(0,\delta]}\omega^{-p}\,dW
 \le C_p (a/L)^p(1+J)^{5+p}\exp[-c\,LBJ/a].
\]
One proof is to leave e^(−(log 2)LN K/4) to sum the polynomial tail and use the remaining quarter at J; constants can be decreased to a universal c. The factorial version replaces the exponent by −c LBJ log(J/β)/a in the same range (J/β≥2). These estimates hold for the full forward Gibbs sum, uniformly in M; they apply also with fixed polynomially growing source renormalizations. At fixed physical B, L and logarithmic β, any fixed bounded δ has J of order a^(−1) and the estimate tends to zero faster than any mesh power. At fixed a,β,B each moment of the strictly positive low-frequency part is finite, including cases where the exact plateau is large. This is an estimate in ω, **not the native annular variable s**.

## 4. Genuine low lines, not merely a lower bound on what could occur

For n≥2 choose the active singlet product χ_(n+1)⊗χ_(n+2) going to χ_(n+3)⊗χ_n. These are honest normalized physical states and their matrix entry is exactly 1. Tensor them with any physical spectator invariant vector; these subspaces sit isometrically inside the full shared-conjugation physical space. The transition has
\[
 0<\omega_n=L[D(n+1)-D(n)]\le 2L/[a(n+2)].
\]
Its contribution to W({ω_n}) is at least
\[
 C^{-1}(1+\beta)^{-6}(\lambda_{n+1}\lambda_{n+2})^{LN},
\]
by summing over the *entire* spectator Gauss subspace and using (2), not by setting the spectators to their vacuum. Thus **no strictly positive finite-period support threshold exists** even though this vacuum is gapped. For n=ceil(2L/(aδ))+2 in the small δ range, the elementary lower bound I_(j+1)≥(β/2)^(j+1)/(j+1)! and I₁≤e^β gives a lower weight of the form exp[−C L²B/(a²δ) log(L/(aβδ))] with polynomial prefactor (absolute constants for β≥1 and L/(aδ) large compared with β+1). This agrees in scale, not constants, with the factorial upper. At large n and fixed β the positive series also gives h_n=1+O_β(1/n) and adjacent curvature bounds above guarantee the constructive sequence tends to zero; no asymptotic substitution is needed in (1)–(3).

## 5. Decision and limitations

Exact contact or plateau subtraction cannot remove these nonzero center-neutral transitions. Conversely, proving that hot pairs approach zero does not by itself falsify the missing inverse moment: this compact example has an explicit, uniform source-weighted debit. The bound is not a consequence of the positive vacuum gap, nor of merely putting auxiliary representation labels below a cap. Its decisive input is the exact discrete convexity of the physical dispersion *in the transitions selected by the mark*; the spectator normalization cancels rather than assuming the global heat trace is small. There is no such label-difference rule for the complete magnetic Wilson transfer or the complete calibrated scalar stress. Do not substitute this tube action, product character mark, center sectors, or ω for the unchanged four-dimensional observable or its annular spectral coordinate. The [fixed-dimensional gapped thermal negative control](2026-12-12-local-gapped-vacuum-neutral-control.md), [Maxwell](2026-12-11-lattice-maxwell-positive-shell-coarea.md), log-soft spectra and hidden-state controls remain applicable; none has the hypothesis (1) for the native source. No inference is made from small absolute to relative normalization, or from projection to loss of coherent rare means.

The next physical test should ask for a **source-weighted joint transition estimate** on the actual compressed magnetic block, not strict detuning exclusion or a further bare kinetic-label argument. The full normalized retained late covariance, inverse-5/2 moment, null exclusion and common continuum gap remain open.

[Fixture](verify-wilson-gauss-bouquet-detuning.mjs) independently computes positive Bessel series, explicit transfer differences and exact integer Haar multiplicities, including the n=p strict-plateau distinction and uniform spectator normalization checks. These check the finite formulas, not a referee or a Wilson continuum computation.
