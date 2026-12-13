# The full signed additive Wilson source has an all-temperature threshold on actual magnetic bouquets

December 13, 2026 UTC · Track A C/D1 · exact base b458f1a8b2b64fa8d68a768ad7525a60c5ba2e05. Original time step, fixed compact coupling range, full shared Gauss law, actual positive transfer. This is a source-support theorem on a special Wilson graph, not a gap proof for Yang–Mills.

**Result.** On genuine magnetic squares meeting only at the common vertex, the complete additive signed temporal/spatial action response cannot make a positive transition below a fixed threshold. The threshold does not depend on the number of petals, the original Gibbs period, or the common excitation energy. In contrast, the known joint two-petal mark has hot transitions accumulating at zero in the same actual compact model. The distinction comes from which energy differences the *source* can connect, not from static small covariance or a small global Gibbs rank.

## 1. Literal signed action source and the full Gauss space

Take \(m\) actual four-link square boundaries meeting only at their common vertex, with all four links around each face, all temporal Wilson weights on its four links, and the actual nonzero spatial Wilson action on every square. This is the [exact original-period bouquet](2026-12-06-isotropic-root-bouquet-original-period.md), not a growing cubic embedding. Allow independent \((\beta_j,\gamma_j)\) in a single compact rectangle \(0<\beta_-\le\beta_j\le\beta_+<\infty\), \(0<\gamma_-\le\gamma_j\le\gamma_+<\infty\), including any compact subrange of isotropy \(\gamma_j=\beta_j\). Keep physical time step \(a>0\) and \(B=Na\). The rooted Haar reduction on each edge-disjoint four-cycle gives \(T_j=M_jD_{\beta_j}M_j\) on \(L^2(SU(2))\), with
\[
 M_j(g)=\exp[\gamma_j\cos\theta(g)/2],\qquad
 D_{\beta_j}\big|_{\mathrm{PW}\,n}
       =\lambda_n(\beta_j)I,\qquad
 \lambda_n(\beta_j)=\big[I_{n+1}(\beta_j)/I_1(\beta_j)\big]^4 .
\]
The common Gauss projection \(P=\int C_u^{\otimes m}\,du\) is not a product of radial projections. It commutes with \(T=\bigotimes_j T_j\); the original density uses \(T\) restricted to \(\operatorname{Ran}P\) and its actual \(Z_N\). Irrelevant positive scalar normalizations of local Wilson densities shift log energies and add a multiple of \(T\) to an action derivative, which is purely static.

For the complete one-step signed logarithmic action variation, use the exact marked operator
\[
 S=\sum_{j=1}^m T_1\otimes\cdots\otimes
    \big[(\beta_j\partial_{\beta_j}-\gamma_j\partial_{\gamma_j})T_j\big]
       \otimes\cdots\otimes T_m .
\]
This is the actual sum over temporal minus spatial terms at that native step, with both connected spatial half-weights included. Reversing the sign convention or taking fixed coefficients on the temporal and spatial derivatives does not alter the conclusion. The unnormalized density derivative has the same nonstatic support. This is neither the product of two distinct marks nor an arbitrary mixed response of several petals. Multiplication of the completed operator by the conventional overall physical normalization, moving commuting unmarked transfer powers before or after it, or subtracting the mean changes no positive support. All spectral assertions below use the actual log clock \(E=-a^{-1}\log\mu\) of the whole product, not an electric label.

## 2. Strict repriced gaps in every one-petal angular sector

Under a single conjugation \(C_u\), Peter–Weyl \(V_n\otimes V_n^*\) contains one copy of each integer angular momentum \(l=0,\ldots,n\). In \(g=(\cos\theta,\sin\theta\,\hat\omega)\), the \(l\) sector can be represented by a spherical harmonic of degree \(l\) times \((\sin\theta)^l\) times a polynomial in \(x=\cos\theta\). The orthogonal polynomial degree is \(n-l\); the radial measure is proportional to \((1-x^2)^{l+1/2}dx\). This follows from the \(S^3\) Laplacian separation or directly by the [Gegenbauer recurrence](https://dlmf.nist.gov/18.9). Multiplication by \(x\) is a symmetric Jacobi matrix \(J_l\) on \(n\ge l\), with zero diagonal and strictly positive neighboring entries (positive leading coefficients). Its norm is at most one. Thus in the radial multiplicity factor,
\[
 T_l=e^{\gamma J_l/2}\operatorname{diag}(\lambda_n:n\ge l)e^{\gamma J_l/2}.
\]
The angular carrier is an identity, not removed.

For a proof of simplicity in infinite dimension, take exterior power order \(r\ge1\) on the radial factor. In the basis of strictly ordered \(r\)-tuples from \(n\ge l\), the additive exterior generator \(d\Gamma_r(J_l)\) moves any one slot by one step if the site is vacant. The slot cannot pass another slot in one step. Consequently every surviving coefficient is positive, with no exterior sign. The graph is connected by sliding each ordered tuple to the packed left-hand tuple. The bounded operator \(d\Gamma_r(J_l)\) has nonnegative entries, so the exponential at every \(\gamma/2>0\) has strictly positive entries by its path series. Functoriality (or differentiating the bounded exponential) gives \(\wedge^r e^{\gamma J_l/2}=e^{(\gamma/2)d\Gamma_r(J_l)}\). The intervening compound diagonal has positive entries, so \(\wedge^r T_l\) is compact, positive self-adjoint and strictly entrywise positive. Its top eigenvalue is simple: any real maximizing vector can be replaced by its absolute value, strictness forbids two nonzero values of opposite sign, and a nonzero nonnegative eigenvector is strictly positive. Two such orthogonal top eigenvectors are impossible. The largest product eigenvalue of \(\wedge^r T_l\) would have multiplicity at least two if the \(r\)-th and \((r+1)\)-st eigenvalues of \(T_l\) tied. All radial \(\mu_{l,n}\), indexed decreasingly starting at \(n=l\), are therefore simple. This is the compact radial use of the standard exterior Jacobi mechanism ([Schwarz, 1970](https://msp.org/pjm/1970/32-1/pjm-v32-n1-p20-p.pdf)); the numerical fixture is not a proof of simplicity.

The bare \(\lambda_n\) decrease strictly ([Soni's Bessel inequality](https://doi.org/10.1002/sapm1965441406)). The positive nonzero spectra of \(M D M\) and \(D^{1/2} M^2 D^{1/2}\) agree by exchanging the two factors of a compact operator and its adjoint. Thus ordinary eigenvalue min–max gives
\[
 e^{-\gamma}\lambda_n\le\mu_{l,n}\le e^{\gamma}\lambda_n,\qquad
 \log(\mu_{l,n}/\mu_{l,n+1})
    \ge 4\log(2(n+2)/\beta_+)-2\gamma_+ .
\]
The second inequality follows termwise from the positive [Bessel series](https://dlmf.nist.gov/10.25.E2): \(I_{n+2}/I_{n+1}\le\beta/[2(n+2)]\). Pick an explicit \(n_0\) making this lower bound at least one for all \(n\ge n_0\). For the remaining finitely many pairs \(0\le l\le n<n_0\), the exact radial positive gaps are continuous in the compact parameters. Indeed \(M\) is norm-continuous and \(D\) is the uniform norm limit of finite diagonal sequences by the same factorial ratio bound. Strictness then gives
\[
 \delta=\min\{1,\min_{0\le l\le n<n_0}
             \min_{(\beta,\gamma)\ {\rm in\ the\ rectangle}}
                  \log(\mu_{l,n}/\mu_{l,n+1})\}>0 .
\]
Existence and high-mode part are rigorous; no claimed numerical enclosure of the finite minimization. The separation is between true log transfer energies inside an angular sector, not between different \(l\)'s.

## 3. Why the all-hot physical band is empty for the additive source

Simultaneous conjugation acts only on the angular carriers in the decomposition by \(l_1,\ldots,l_m\). Its invariant space is the tensor product of their unchanged radial multiplicity factors with the invariant subspace of their angular carriers. This includes nonradial angular singlets and does not turn their Gibbs law into a product. The \(l_j\)'s reduce \(T_j\) and its actual two derivatives, because conjugation is parameter independent. After the shared projection, every contribution to \(S\) acts as identity on the angular invariant carrier, diagonal on all spectator radial eigenvectors, and may change **one** radial level in one preserved \(l_j\). A nonstatic matrix element therefore has \(|E_b-E_a|\ge\delta/a\). The argument holds in an adapted spectral basis and hence on the full spectral projectors even when sums of energies across different configurations coincide. Frequencies cannot be reduced by cancellation against spectator energy changes, because those changes are absent at this insertion.

Every original-period spectral weighting with the same operator support therefore has zero mass on \(0<|\omega|<\delta/a\), including the two-leg and oriented forms. The exact static atom need not be zero and is not in this conclusion. For any finite original-period positive measure of this source, every positive inverse-frequency power is thus finite with the direct factor \((a/\delta)^p\) times the positive total weight. Finite path-mark thermal expressions at legitimate insertion separations involve the original compact Wilson density, not a common-energy truncation.

## 4. Mandatory controls and scope

- The [actual magnetic two-square hot construction](2026-12-13-wilson-magnetic-hot-clock.md) operates at the same fixed positive couplings and retains true soft lines with a joint mark. It can transfer one radial level up and the other down, canceling their individual frequencies. No contradiction: the additive complete one-step derivative cannot connect those pairs. This is a limitation of selecting a local *observable*, not a spectral gap for the full thermal Liouvillian.
- The [actual shared-edge protected crossing](2026-12-13-wilson-protected-crossing-soft-rest.md) breaks precisely this independently angular, unchanged-spectator mechanism and can carry soft complete-rest weight. The present result cannot be extended by treating a shared link as if it were a shared vertex. Even a finite graph region with other coupled edges at bivalent vertices is not this reduction.
- Nothing here controls \(\delta\) when the compact coupling rectangle is removed, supplies the complete renormalized stress marker on the connected four-dimensional theory or proves its inverse-\(5/2\) moment. Maxwell, log-soft and hidden angular/neutral channels are not excluded by a gap in one additive observable. The finite-coupling scalar budget is fixed and no claim of scientific priority is made.

[Executable internal check](verify-wilson-bouquet-additive-source-threshold-2026-12-13.mjs) verified 75 positive compound graphs, 1,017 exterior-exponential minor comparisons by independent determinant and path routes, 300 Bessel ratios, 30 high-mode cutoff tests, and a 4,096-pair product support fixture retaining all exact single-radial energy differences and rejecting all 3,456 multi-slot differences. Finite computations corroborate the mechanism; the compact argument establishes the threshold. No external review.
