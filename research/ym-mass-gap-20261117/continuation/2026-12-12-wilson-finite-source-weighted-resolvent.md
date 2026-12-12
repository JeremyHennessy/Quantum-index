# Finite original-period Wilson collar comparison without a volume-wide clock norm

2026-12-12 UTC · Track A C/D1 · exact base 866c53d843d28df93d443ea6fffb1242b6629c12. Actual compact Wilson magnetic interpolation; continuum stress-shell upper bound remains open.

**Result.** A finite change of the actual spatial Wilson action can be compared on the original normalized positive collar by charging slice moments and a signed half-path response, without comparing ordered eigenvalues or bounding the operator norm of the difference of the two physical Hamiltonians. A genuine right blank guard is used. On all finite nonaliasing tori in one explicit strong-coupling regime the price of a dense uniform perturbation is its square-summed face coefficient, proportional to \(\sqrt V\) rather than \(V\). No global heat bound, low-grade cutoff or suppression of common hot states is needed for this comparison. The reference collar and the size of the actual deformation in the physical regime are separate debts.

## Actual geometry and result

Let \(T_\theta=e^{\theta W/2}T_0e^{\theta W/2}\), \(0\le\theta\le1\), on the common compact SU(2) physical site space, with the temporal Wilson kinetic action unchanged. \(W=\sum_{p\ {\rm spatial\ slice}}\Delta_p v_p\), \(v_p=\operatorname{ReTr}(U_p)/2\), is real, gauge invariant, and taken spatially translation invariant (the coefficient may depend on orientation). Use even original period \(N\); write \(Z_\theta=\operatorname{Tr}T_\theta^N\). The positive projected Wilson kernels give their trace as the full periodic Wilson law \(\mathbb P_\theta\), including the temporal gluing links, as in [Lüscher's construction](https://bib-pubdb1.desy.de/record/396349). Use the same geometry, momentum \(p\), and units along the interpolation. A native mark initially given only in midpoint coordinates must first admit its prescribed literal site-kernel readout; this is not inferred from a spectral match.

Let \(C_\theta\) be the complete signed \(m\)-step marked core of one such path observable \(F_\theta\). Use an actual packet \(P_\theta=T_\theta^\ell C_\theta T_\theta^r\), \(d=\ell+m+r\), with \(r>0\), and assume \(N\ge4\max(d,h+r)\). The mark may be complex for one Fourier mode. It and its explicit \(\theta\)-derivative have the same fixed core support and are taken continuously differentiable in the fixed-regulator bounded-path norm, not necessarily uniformly in regulator. The actual oriented marked vector is \(z_\theta=Z_\theta^{-1/2} T_\theta^{N/2-d}P_\theta\). If the original source has no actual right blank interval, this theorem does not supply one.

Let \(Q_\theta=\tanh(ah\omega/2)\) be the original relative clock on oriented Hilbert–Schmidt kernels, where \(\omega\) is the actual physical Bohr difference and \(a\) the time step. Use its original definition via the commuting left and right powers \(T_\theta^h\); keep \(h\) and \(a\) the same. In a fixed momentum channel choose \(b=\tanh(ah|p|/2)\), independent of \(\theta\). Let \(\mu_\theta\) be the positive spectral measure of \(Q_\theta-b\) on \(z_\theta\). For a fixed physical annulus with \(ah\) bounded below and above by positive constants, this collar restricts the actual timelike window up to fixed comparison constants; bounding the two-sided collar also bounds its positive portion. Put \(M_\theta=\|F_\theta\|_{L^4(\mathbb P_\theta)}\), \(D_{u,\theta}=\|W-\mathbb E_\theta W\|_{L^u(\mu_{\rm site,\theta})}\), \(D_\theta^*=\sup_{4\le u\le N/r}D_{u,\theta}\). This \(D_\theta^*\) is an actual Gibbs quantity, not a sup norm on the site configurations. Retain \(S_+(\xi)\), the sum of the actual \(W\) insertions on the positive half path, with half weights at its two seams. Set
\[
 A_\theta=\|\dot F_\theta\|_{L^2(\mathbb P_\theta)}
      + \left(\mathbb E_\theta[|F_\theta|^2\,|S_+-\mathbb E_\theta S_+|^2]\right)^{1/2}.
\]
For \(0<\delta\le1\), the following comparison holds with a numerical \(C\):
\[
 \sqrt{\mu_1([-\delta,\delta])}
 \ \le\ \sqrt{2}\left[
 \left(\int \frac{\delta^2}{x^2+\delta^2}\,d\mu_0(x)\right)^{1/2}
       +\int_0^1 \left(A_\theta+\frac{Ch}{\delta} M_\theta D_\theta^*\right)d\theta
                         \right].                                      \tag{1}
\]
The \(M_\theta\) in the clock debit can instead be any uniform-in-split \(S_s\) budget for the literal core, \(2\le s\le4\), as in the [guarded separated-copy result](2026-12-11-guarded-relative-clock-rare-directions.md). This replacement does not automatically pay \(A_\theta\). Physically normalized source slopes and rare-source overlaps cannot be dropped.

## 1. Same-period half-path comparison of the signed source itself

Let \(E=(x,y)\) be the configurations at the two seams cutting the period in half; \(U_\theta(x,y)=T_\theta^{N/2}(x,y)\). The endpoint density is \(u_\theta=U_\theta^2/Z_\theta\) since the kernel is symmetric. The other half is an independent reflected copy of the first **conditional on** \(E\) (it is not independent unconditionally). Site gauge gluing is already included in the positive kernel, so the same statement holds when the actual temporal links and all path marks are restored. Thus the marked vector as an actual kernel is
\[
 z_\theta(x,y)=\sqrt{u_\theta(x,y)}\,\mathbb E_\theta[F_\theta\mid E].
\]
Any explicit rescaling of a physical mark belongs to \(F_\theta\). Differentiating the positive half kernel and the original partition on the fixed finite torus gives
\[
 \dot z_\theta(x,y)=\sqrt{u_\theta(x,y)}\,
 \mathbb E_\theta[\dot F_\theta+
           F_\theta(S_+-\mathbb E_\theta S_+)\mid E].                    \tag{2}
\]
Indeed the logarithmic derivative of the full partition is \(2\mathbb E_\theta S_+\). The conditional score covariance and the covariance from the changing exterior mean both remain: the second term inside the expectation in (2) equals
\(\operatorname{Cov}_\theta(F_\theta,S_+\mid E)+
\mathbb E_\theta[F_\theta\mid E](\mathbb E_\theta[S_+\mid E]-\mathbb E_\theta S_+)\).
Jensen in the genuine two-seam marginal gives \(\|\dot z_\theta\|_2\le A_\theta\). This is a signed, weighted estimate; a small unmarked Hellinger error does not imply a small \(A_\theta\). As a check on the two contributions, the variance of the actual full score is \(2\mathbb E_\theta\operatorname{Var}_\theta(S_+\mid E)+4\operatorname{Var}_\theta(\mathbb E_\theta[S_+\mid E])\). No term arises from replacing the exterior by another law.

## 2. Spend the existing guard on a resolvent-filtered source

Set \(R_\theta=(Q_\theta-b-i\delta)^{-1}\), \(y_\theta=\delta R_\theta z_\theta\). Multiplication of a component with \(w=\log\lambda_i^h-\log\lambda_j^h\) by \(G(w)=\delta/(\tanh(w/2)-b-i\delta)\) has bounded \(S_s\) norm uniformly in \(b,\delta\) for \(2\le s\le4\). The limit at minus infinity has modulus at most one and its total variation is at most
\[
 \int_{\mathbb R}\frac{\delta\,du}{(u-b)^2+\delta^2}=\pi .
\]
Use the Stieltjes representation by half-plane masks of \(w\) and the [ordinary triangular-projection bounds](2026-12-11-native-wilson-original-period-magnetic-moments.md). This applies to a fixed momentum channel with scalar \(b\); no multiplier claim for an arbitrary variable matrix of centers is made.

The [exact guarded Wilson derivative](2026-12-11-guarded-relative-clock-rare-directions.md) has rows \(2F_{j/h}[W,F_{1-j/h}(\cdot)]\), with positive clock filters \(F_t\), half endpoint weights, and exactly \(h\) total row weight. Insert \(G\) on the right of the inner \(F_t\). Both are entrywise in the one transfer basis, so the old factorization moving **actual blank powers** is unchanged; the middle input is just multiplied by \(G\), before either multiplication by \(W\). The left factors use \(S_4\times S_4\); the right ones use \(S_{N/(N/2-r-j)}\times S_{N/(r+j)}\) with \(0\le j\le h\). The former exponent is in \([2,4]\) and the latter in \([4,N/r]\). Normalized Schatten bounds for the signed body come from [its actual conditioned kernel](manuscript-partial-color/ENDPOINT-LP-SIGNED-PERIOD-PRIORITY-2026-12-11.md), hence from at most \(M_\theta\) by conditional Jensen since \(4m\le N\). For the slice multiplier use the single-site bound there with \(W-\mathbb E_\theta W\), which does not alter the commutator. Thus
\[
       \|Q_\theta' y_\theta\|_2\le C h M_\theta D_\theta^*.              \tag{3}
\]
This is a bound on the **resolved** packet at the same \(\theta\), not a tangent bound estimated on the wrong base vector. All factors carry their own original partition normalization; no negative heat power is put on common hot states.

By the strong derivative of the true clock on its positive support and the bounded resolvent identity at each finite regulator,
\(\|\dot y_\theta\|_2\le\|\dot z_\theta\|_2+\|Q_\theta' y_\theta\|_2/\delta\). The finite Wilson multiplier is bounded for this differentiability argument only; its global supremum is absent from the estimate. One may first use the denominator regularization of the clock derivative and pass to the strong identity using uniform finite-regulator derivative bounds. For \(|x|\le\delta\), the squared readout modulus \(\delta^2/(x^2+\delta^2)\) is at least \(1/2\). Integration proves (1). A reference linear collar bound \(C_0(s+\rho)\) and a bounded total mass pay the first term squared by \(C(\delta+\rho)\): dyadically sum outside \(|x|\le\delta\) using geometric \(2^{-2k}\) weights. Nothing in this comparison gives that reference bound for an unmatched bare or stress source.

## 3. An explicit physical-Wilson input uniform in spatial volume

All plaquette coefficients along the interpolation may be bounded in absolute value by \(b_*<1/18\), with the genuine compact product Haar links on a nonaliasing periodic four-dimensional lattice. Let \(u_e(Y)\) denote the oscillation of \(Y\) when only link \(e\) is changed. For the conditional law of \(e\) when a different link \(f\) is changed, the log-density alteration before normalization has oscillation at most \(4\sum_{P\supset e,f}|\beta_P|\). Interpolate those two conditional densities. The derivative in TV is at most one quarter of the oscillation: for an integrable real random variable in a range of length \(s\), the mean absolute centered deviation is at most \(s/2\). Therefore the interdependence is bounded by the symmetric matrix \(C_{ef}=\sum_{P\supset e,f}|\beta_P|\) for \(e\ne f\), diagonal zero. Each link meets six plaquettes, each with three other links, so row and column sums are at most \(18b_*\).

For clarity, the classical Dobrushin bounded-differences argument (cf. [Külske](https://www.wias-berlin.de/publications/wias-publ/run.jsp?number=742&template=abstract&type=Preprint&year=2002) and [Chazottes–Collet–Redig, §5](https://arxiv.org/pdf/1610.06502)) works directly at this finite torus. Reveal links one at a time. To compare conditional expectations with only the current revealed link \(i\) changed, couple the two conditional Gibbs measures on the unrevealed set \(U\) by common random-scan single-site maximal updates, starting with the specified Gibbs marginals. The mismatch vector has update bound \(p\mapsto (1-1/|U|)p+(C_{UU}p+C_{Ui})/|U|\). Both marginals stay invariant, so in the limit the expectation comparison has bound \(u_i+u_U^\top(I-C_{UU})^{-1}C_{Ui}\le(u^\top(I-C)^{-1})_i\). The case \(U\) empty uses \(u_i\) directly. Conditional Hoeffding on the revelation increments therefore gives an exponential moment with exponent bounded by \(t^2\|u\|_2^2/(8(1-18b_*)^2)\). This argument averages the exterior, not a fictitious product replacement. Integration of the Gaussian tail shows \(\|Y-\mathbb E Y\|_s\le C_{b_*}\sqrt{s}\|u(Y)\|_2\) for \(s\ge2\); for complex marks apply it to the two real parts.

For \(Y=\sum_P b_P v_P\), \(\sum_e u_e(Y)^2\le96\sum_P |b_P|^2\) by the six-plaquette incidence above, Cauchy–Schwarz and four links per plaquette. Let \(k=(\sum_{p\ {\rm spatial\ slice}}\Delta_p^2)^{1/2}\). Then \(D_\theta^*\le C_{b_*}\sqrt{N/r}\,k\) and
\(\|S_+-\mathbb E_\theta S_+\|_4\le C_{b_*}\sqrt N\,k\).
Consequently the nonreference term of (1) is at most
\[
 C_{b_*}\!\int_0^1\!
 \left[\|\dot F_\theta\|_2+
 M_\theta k\left(\sqrt N+\frac{h}{\delta}\sqrt{N/r}\right)\right]d\theta . \tag{4}
\]
For a literal bare nonzero-momentum linear plaquette mark, including temporal and spatial contributions with their stipulated declared bare coefficients, the same concentration controls \(M_\theta\) by the square-summed spacetime source coefficients. Translation symmetry cancels the mean and any spatially constant normalization derivative at nonzero momentum. In particular, the \(V^{-1/2}\) spatial structure-factor convention in a fixed-width mark yields an \(O(1)\) cap when all other source coefficients remain bounded. This is not a claim of \(L^4\) control of the renormalized stress. A uniform per-face change \(\varepsilon\) at fixed period therefore costs \(O(\sqrt V|\varepsilon|)\) in (4), versus \(O(V|\varepsilon|)\) in a worst-case clock norm. The quadratic mass cost after squaring (1) is in the **integrated source/clock defect**. Large uniform \(\varepsilon\), the small-\(\delta\) amplification, and the weak-coupling regime are not controlled by this explicit specialization.

## Falsification and next step

The exact comparison can be applied to a trivial interpolation of a massless comparator and cannot exclude any original null or logarithmically soft weight. A smooth collar in a gapped extensive thermal model does not imply a vacuum threshold by this test either; nowhere was a global partition bounded. A hidden state orthogonal to the source stays unseen. Near-resonant transfer can move through the resolved bin, so the bound explicitly keeps the resolution cost. Coherent curvature and rare relative amplification are not removed by subtracting a common scalar: the term \(F_\theta(S_+-\mathbb E S_+)\) retains the signed-source normalization, exceptional overlaps and retained exterior means, and needs a new physical estimate beyond the strong-coupling cap. Perimeter attenuation cannot be used to bound this relative source term. Magnetic signs are not altered by entrywise absolute replacement. No claim of inverse-5/2 summability, null exclusion, existence, common threshold, originality or separate referee review.

**Next test.** Bound the actual connected, resolved neutral magnetic response at weak coupling (3) without replacing it by the whole slice fluctuation budget. In particular seek cancellation in a source/perturbation support mismatch with its retained exterior law; a \(\sqrt V\) average bound alone does not pay a physical annular collar.

[Independent finite arithmetic checks](verify-wilson-finite-source-weighted-resolvent.mjs): 54 signed glued derivative values with changing source, 6 conditional/ambient variance decompositions, 540 commuting and 432 noncommuting damped-clock derivative entries, 28 bounded-variation checks, 987 original guard exponent checks, and 3,744 nonaliasing periodic link incidence checks. These are separate finite controls and not a simulation of full Yang–Mills or external review.
