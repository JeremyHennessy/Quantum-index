# The actual conditional Wilson law retains the coherent scalar signal

December 12, 2026 UTC · Track A C/D1 · base 960727c766e6a7a318efa50ec9330acb4ad64555 · research only.

**Result.** Integrate any plaquette-disjoint set of links in the actual isotropic compact Wilson measure. On a prescribed smooth-curvature *retained exterior*, the exact conditional mean of the literal fixed calibrated stress stencil preserves its leading coherent response after subtracting the flat conditional response. The relative error is \(O(a+\beta^{-1})\) at any point with nonzero calibrated leading curvature, including simultaneous logarithmic clocks. The bound integrates all compact fluctuations on the removed links and does not remove their antipodes. For the true six-face action of a single integrated link, the entire first conditional bias is a constant and disappears after flat subtraction; its error improves to \(O(a^6+a^4\beta^{-2})\) in bare units. A genuine individual-face check shows why the extra cancellation cannot simply be promoted to every stencil. This measures a coherent mode that survives conditional averaging. It does not estimate its mass or correlations in the actual exterior law.

## 1. Exact conditional kernel and a differentiated compact estimate

Let \(E_*\) be any set of links such that a plaquette has at most one selected link; it can be dense on the whole periodic page, with the usual nonaliasing plaquettes. Condition on \(\mathcal H\), all retained link matrices, in the original isotropic \(SU(2)\) Wilson law. Each selected link \(e\) has a sum \(B_e\) of six oriented unit staples, with \(\rho_e=|B_e|\), \(M_e=B_e/\rho_e\) for nonzero resultants. The exact original conditional law is a product because every term touches at most one selected link. Its factor is \(U_e=M_e V_e\) where \(V_e\) has density proportional to \(e^{\kappa_e\operatorname{Re}V_e}\) on \(S^3\), \(\kappa_e=\beta\rho_e\). This is the full compact heat bath, including large excursions. No positivity for a signed flux projection is asserted.

Only the bounded stencil of a fixed local source and the staples of its selected links enter its conditional mean, so all estimates below are uniform in the global size of \(E_*\). Near the flat exterior, all those \(\rho_e\ge3\), and the maps from the finitely many retained link variables to \(\rho_e,M_e\) have uniform derivatives. On a single unit sphere write \(x=1-\operatorname{Re}V\); its probability density is proportional to
\[
 x^{1/2}(2-x)^{1/2}e^{-\kappa x}\mathbf1_{[0,2]}(x).
\]
For a smooth test \(\phi\), conditional on \(x\) the angular average around \(M\) has expansion, uniformly in \(M\),
\[
  \mathcal M_x\phi(M)
   =\phi(M)+\tfrac{x}{3}\Delta\phi(M)+O(x^2)\|\phi\|_{C^4}.
\]
Indeed average the geodesic Taylor formula: odd tangential terms vanish, the quadratic term is \(\theta^2\Delta\phi/(2\cdot3)\), and \(\theta^2=2x+O(x^2)\). The bound extends to \(0\le x\le2\) using compactness. Derivatives in \(M\) are handled by invariant frames/left translation of \(\phi\); for the \(C^k\) version use \(C^{k+4}\) seminorms. The Laplacian here is the unit-sphere Laplacian with nonpositive spectrum.

Let \(Z(\kappa)=\int_0^2 x^{1/2}(2-x)^{1/2}e^{-\kappa x}\,dx\). Expanding \(\sqrt{2-x}=\sqrt2(1-x/4+O(x^2))\) near zero, with full tail beyond a fixed positive \(x\) instead bounded exponentially, gives
\[
   \mathbb E_\kappa x=-(\log Z)'=\frac{3}{2\kappa}-\frac{3}{8\kappa^2}+O(\kappa^{-3}).
\]
The stated remainder can be differentiated any fixed finite number of times with one extra inverse power per derivative: insert the corresponding monomial under the Laplace integral and use division by the same positive \(Z\). In particular \(\mathbb E x^j\le C_j\kappa^{-j}\). For an \(x\)-remainder bounded by \(C x^2\), differentiation of its normalized integral \(j\le2\) times in \(\kappa\) costs \(O(\kappa^{-2-j})\), by the moment bounds and the quotient rule. These are full compact integrals, not a spherical-cap model.

Combining gives the one-factor expansion
\[
 T_{\beta\rho}\phi(M)
 =\phi(M)+\frac{1}{2\beta\rho}\Delta\phi(M)+\mathcal R_\beta(\phi;M,\rho)
\]
with \(\mathcal R_\beta=O(\beta^{-2})\) in any fixed \(C^k\) norm in \(M\) and with up to two \(\rho\) derivatives, uniformly for \(3\le\rho\le6\) along the undeformed law (or a fixed neighborhood of that interval when taking the derivatives). This follows from \(\partial_\rho^j=\beta^j\partial_\kappa^j\). For a fixed number of active stencil variables, tensor the kernels and keep the first correction in one factor at a time. Product and chain rules bound the remainder in \(C^2\) of the retained local variables by \(C\beta^{-2}\); mixed corrections from two factors are \(O(\beta^{-2})\) by the same smooth estimates. Denote by \(M(U_{\mathrm{ext}})\) the configuration using the retained links and the selected mode links \(M_e\). The result for any fixed smooth invariant stencil is
\[
 \mathbb E_\mu[\Psi\mid\mathcal H](U_{\mathrm{ext}})
 =\Psi(M(U_{\mathrm{ext}}))+\frac{G(U_{\mathrm{ext}})}{2\beta}
       +R(U_{\mathrm{ext}}),\quad
 G=\sum_{e\in E_*\cap{\rm supp}(\Psi)}\rho_e^{-1}(\Delta_e\Psi)(M),\quad
 \|R\|_{C^2}\le C\beta^{-2}.                                  \tag{1}
\]
All three terms are equivariant as appropriate under lattice gauge rotation: staple modes transform as their links, norms are invariant, and the link metric is bi-invariant. In particular \(G,R\) are invariant under simultaneous global conjugation. Their first differentials at flat identity vanish, since the tangent representation of the retained links is a direct sum of adjoints with no invariant linear functional. This cancellation is essential: using a mere \(O(\beta^{-2})\) absolute remainder would not control a physical \(O(a^4)\) response.

## 2. What really survives in the retained mean

Take any fixed smooth connection in a physical neighborhood of a source and its stencil, with bounded local curvature and covariant derivatives sufficient for the following expansions. It may be non-Abelian. Use a local radial gauge about the source site; all links in the fixed enlarged stencil have logs \(O(a^2)\). Write \(U(A)\) for its actual parallel transports and \(U_{\rm ext}(A)\) for their retained part. Compare with flat retained links \(1\) in the same conditional **law**, not with a delta law on active links.

For a selected \(e\) in direction \(\mu\), start each adjoining plaquette at \(e\) and orient its remaining boundary accordingly. In the \(U_e(A)\) frame the two staple transports for every other direction \(\nu\) have the opposite first log coefficients \(\pm a^2 F_{\mu\nu}\) and \(O(a^3)\) remainder (all color transport basepoints agree to this order). The sign is the oriented area on the two sides of the link. Therefore
\[
  U_e(A)^{-1}M_e(U_{\rm ext}(A))=1+O(a^3),\qquad
  6-\rho_e=a^4\sum_{\nu\ne\mu}|F_{\mu\nu}|^2+O(a^5).             \tag{2}
\]
For the norm, sum the real parts \(1-\tfrac12 a^4|F|^2+O(a^5)\) and use the \(O(a^3)\) imaginary sum. No commutation was assumed; commutators of the \(O(a^2)\) local logs do not affect these leading powers. The constants are from a fixed local stencil.

The actual \(\Psi\) has first differential zero at the flat point, also by global color. Thus replacing the actual links by their modes changes the smooth-path evaluation by \(O(a^5)\): the gradient is \(O(a^2)\) in this local chart and the change is \(O(a^3)\). Both \(G(U_{\rm ext}(A))-G(1)\) and \(R(U_{\rm ext}(A))-R(1)\) start quadratically; (1) and \(\log U_{\rm ext}=O(a^2)\) give respective bounds \(C a^4\) and \(C a^4\beta^{-2}\). It follows that
\[
 \mathbb E[\Psi\mid\mathcal H](U_{\rm ext}(A))-\mathbb E[\Psi\mid\mathcal H](1)
 = a^4 Q(F(A)) + O(a^5)+\frac{G(U_{\rm ext}(A))-G(1)}{2\beta}
                     +O(a^4\beta^{-2}),                       \tag{3}
\]
where \(Q\) is the [actual calibrated curvature coefficient](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) of the fixed scalar \(\Psi\). Restoring the exact trace \(\Theta=\alpha_{a,p}+a^{-4}b_{a,p}\Psi\) yields \(b_{a,p}[Q(F)+O(a+\beta^{-1})]\). This is a relative statement after factoring the **same** possibly scale-dependent \(b_{a,p}\); it needs no lower bound on \(b\) and no absolute \(o(1)\) claim when \(b\) is large. Where \(Q(F)\ne0\) the leading coherent signal survives this exact averaging in the simultaneous scaling. Bounded physical \(L^1\) smearing of prescribed smooth sources inherits the same absolute error in units of \(b\); no relative assertion is made if the signed smeared leading response cancels.

For two separated supports containing disjoint active link sets, conditional source covariance is exactly zero in the selected-product law; their original complete covariance is exactly the covariance of the two retained means. Equation (3) identifies what those means do on smooth exterior fields, not the probability or long-distance correlations of such fields in the real retained marginal. No conditional corridor contraction was silently promoted to ambient mixing.

## 3. Complete star versus an individual face

For one integrated \(e\) let \(S_e=\sum_{p\ni e} h_p=6-\langle U_e,B_e\rangle\), \(h_p=1-\operatorname{Re}U_p\). At its aligned mode \(M_e\), \(\Delta_e S_e=3\rho_e\), since linear coordinates on unit \(S^3\) have Laplacian \(-3\). Thus the first correction in (1) is **exactly** \(3/(2\beta)\) for the complete star, independent of the retained configuration. Write \(m(\kappa)=\mathbb E_\kappa\operatorname{Re}V\). The exact conditional mean is \(6-\rho_e m(\beta\rho_e)\), so
\[
  \mathbb E[S_e\mid\mathcal H]
      =6-\rho_e+\frac{3}{2\beta}-\frac{3}{8\beta^2\rho_e}
           +O(\beta^{-3})
\]
with a \(C^1\) bound on the last error as a function of \(\rho_e\ge3\). Subtracting the flat conditional value now gives the stronger equality
\[
 \big(\mathbb E[S_e\mid\mathcal H](U_{\rm ext}(A))-\mathbb E[S_e\mid\mathcal H](1)\big)
     -S_e(U(A))=O(a^6+a^4\beta^{-2}).                          \tag{4}
\]
Indeed the exact deterministic difference \(S_e(U(A))-(6-\rho_e)=\rho_e\|U_e(A)-M_e\|^2/2=O(a^6)\), and the remaining centered bias is \(O(|6-\rho_e|\beta^{-2})\). The corresponding formula for a full bare action of a plaquette-disjoint elimination has first correction \(3|E_*|/(2\beta)\), since each hit face is counted exactly once, and unhit faces are unchanged. Per-star errors on smooth fields may be summed with the physical measure factors actually chosen, not with a guessed normalization.

In a genuine commuting local constant-field control set the three plaquette angles on the pairs of staples equal to \(\pm a^2 f_\nu\), so \(M_e=U_e\) exactly and \(\rho_e=2\sum_\nu\cos(a^2 f_\nu)\). For one face of curvature \(f_p\) the first conditional correction after flat subtraction has coefficient
\[
 \frac{a^4}{\beta}\left(\frac{\sum_\nu f_\nu^2}{24}-\frac{f_p^2}{8}\right).
\]
This follows from \(3[\cos(a^2 f_p)/\rho_e-1/6]/(2\beta)\) and is not zero generically; the six-face sum cancels it exactly at the level of the \(1/\beta\) coefficient. The enhanced (4) therefore cannot be assigned to the actual composite pinned \(\Psi\) without checking its specific \(G\). When the modes align exactly, the \(\beta^{-2}\) coefficient for the bare star is nonzero in general and comes from \(-3(1/\rho_e-1/6)/(8\beta^2)\).

## 4. Decision and verification

This bypasses the [conditional Poincaré mechanism's limitation](2026-12-12-wilson-conditional-link-innovation.md) only in the sense of **identifying the retained coherent response**, not bounding its fluctuations. Heat-bath elimination and a local spectral gap cannot suppress a coherent input's leading physical scalar by resampling one family. Even the exact first-order scalar bias cancellation for a complete star leaves its original classical action signal. Real nonflat thermal fields at the logarithmic clock are not uniformly within the \(O(a^2)\) smooth chart used for (2), so (3) is not a Taylor substitution into the complete retained Gibbs law, and is not uniform under arbitrary numbers of successive blockings.

The exact compact angular estimate did not censor tails when computing the conditional mean, but an ambient weighted estimate must still bound how often and how strongly retained collective and exceptional fields carry this response. This does not evade the Maxwell or log-soft control (both admit coherent curvature), hidden low physical states, perimeter normalization, or the actual [finite diffusive window](2026-12-12-wilson-log-free-source-crossing.md). Next seek a source-weighted **covariance** bound on the retained coarse coherent component jointly with actual fast fluctuations, or use the normalized signed physical two-point response. No auxiliary-to-physical spectral identification, inverse-\(5/2\) advance, or gap proof.

**Verification and attribution.** The original compact staple kernel is the same one in the [whole checkerboard result](2026-12-12-wilson-checkerboard-staple-incidence.md). The Laplace scale is classical (compare the [DLMF fixed-order Bessel asymptotic](https://dlmf.nist.gov/10.40)); above we use explicit normalized moment derivatives for the local remainder, not an undifferentiated polar approximation. [Independent arithmetic diagnostics](verify-wilson-retained-coherent-response.mjs) construct actual ordered noncommuting quaternion path products, check the opposite staple transport, mode deficit and resultants, and check the radial bias and unequal face correction. They support the proof and are not a simulation of the ambient retained law, independent external peer review, or a mathematical priority claim.
