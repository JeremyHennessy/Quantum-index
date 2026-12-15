# The two Wilson action responses cannot both be removed by retiming

December 15, 2026 UTC · Track A C/D1 negative control · base 40c7cbb3cbd5d5c442f4489c04e5ed566a71fa63.

**Result.** On the genuine compact SU(2) Wilson transfer of an open spatial square, at every temporal coupling \(\beta>0\) and every nonzero spatial coupling \(\kappa\), no nonzero linear combination of the full electric and magnetic action derivatives is purely diagonal in physical transfer energy, even after adding any diagonal clock or vacuum correction. This is an exact finite-regulator obstruction on the entire Gauss-invariant Hilbert space. It is physical original-period nonstatic weight, not a bound near zero frequency, a claim about the continuum-normalized scalar stress, or a mass-gap result.

## 1. Exact compact transfer and physical readout

On the four-link square Gauss reduction leaves the conjugacy class of the plaquette holonomy. The physical inner product is normalized Haar; the orthonormal basis is \(\chi_n\), \(n=0,1,\ldots\), and \(W=\chi_1/2\) is multiplication by \(\cos\theta\). Fusion gives \(W_{nj}=\tfrac12\mathbf1_{\{|n-j|=1\}}\) with no negative index. The true site transfer is \(T=A B A\) with \(A=e^{\kappa W/2}\) and
\[
   B\chi_n=b_n\chi_n,\qquad b_n=\big[I_{n+1}(\beta)/I_1(\beta)\big]^4 .
\]
Indeed single-link convolution against \(e^{\beta\cos\theta}\) acts by the character integral divided by \(n+1\); Haar measure \((2/\pi)\sin^2\theta\,d\theta\) gives \((I_n-I_{n+2})/(n+1)=2I_{n+1}/\beta\). Normalize by the trivial eigenvalue. All four links in the square Gauss loop carry the same representation, so the four link convolution factors multiply. This fixes the action and includes all electric labels. See the [original Wilson transfer construction](https://bib-pubdb1.desy.de/record/396349) and the [Bessel series](https://dlmf.nist.gov/10.25.E2). These are method attributions, not a priority determination.

For any fixed positive temporal step \(a\), \(T\) is positive injective and trace class; \(A^{\pm1}\) are bounded. The exact one-step action mark is \(P=u\partial_\kappa T+v\partial_\beta T\); the magnetic derivative differentiates both half-slices and the electric derivative differentiates all four live convolution factors. At even original period \(N\ge4\), \(Z=\operatorname{Tr}T^N\), the genuine oriented positive-frequency vector is \(T^{N/2-1}P/\sqrt Z\) on \(E_j>E_i\), with \(E_j=-a^{-1}\log\tau_j\) and energy difference unaffected by scalar vacuum normalization. The insertion is not replaced by a midpoint approximation. Scalar derivative of the normalization multiplies \(T\) and has no strict positive-frequency part.

## 2. Exact obstruction at every finite nonzero magnetic coupling

Put \(M=A^2\). The off-energy-degeneracy question is precisely whether \([T,P]=0\). No inverse of \(B\) is needed. Direct differentiation and multiplication give the bounded-operator identity
\[
 A^{-1}[T,P]A^{-1}
 = (u/2)[BMB,W]+v(BMB'-B'MB).
\]
Primes here vary the temporal coupling only. The actual matrix elements of \(M\) are
\[
 M_{ij}=I_{|i-j|}(\kappa)-I_{i+j+2}(\kappa).
\]
This follows directly from Haar integration of the two sine characters with the Wilson plaquette factor. It is an exact Gauss-invariant matrix, not an entrywise positive ansatz.

Inspect its conjugated commutator between indices \(n,n+1\), \(n\ge1\). Divide that single scalar entry by the strictly positive \(b_nb_{n+1}\); this is not an unbounded operator conjugation. Its magnetic and electric coefficients, respectively, are
\[
 \frac14\left[
 \frac{b_n}{b_{n+1}}M_{nn}
 +\frac{b_{n+2}}{b_{n+1}}M_{n,n+2}
 -\frac{b_{n-1}}{b_n}M_{n-1,n+1}
 -\frac{b_{n+1}}{b_n}M_{n+1,n+1}\right],
 \qquad
 M_{n,n+1}\left(\frac{b'_{n+1}}{b_{n+1}}-\frac{b'_n}{b_n}\right).
\]
At fixed finite \(\beta>0\), the absolutely convergent series gives \(I_{n+1}/I_n\sim\beta/(2(n+1))\). Also \(\partial_\beta\log I_j=j/\beta+I_{j+1}/I_j\); hence the electric difference tends to \(4/\beta\). The large-order terms at fixed \(\kappa\) vanish, so
\[
 n^{-4}(\text{magnetic coefficient})\longrightarrow
 \tfrac14(2/\beta)^4[I_0(\kappa)-I_2(\kappa)]>0,
 \quad
 \text{electric coefficient}\longrightarrow 4 I_1(\kappa)/\beta .
\]
The strict positive first constant follows by integrating \(1-\cos(2\theta)\) against the strictly positive Wilson weight; \(I_1(\kappa)\ne0\) for \(\kappa\ne0\) by its odd signed series. The two asymptotic orders cannot cancel for any constants \(u,v\): divide by \(n^4\) to force \(u=0\), then take the undivided limit to force \(v=0\). The high character calculation proves linear independence of commutators; it does **not** identify those character levels with physical low energy.

## 3. What this means for an actual thermal measurement

At fixed \(\beta,\kappa,a,N\), there are two distinct ordered positive-frequency pairs whose two weighted evaluation rows are independent: otherwise their common kernel in the two-dimensional coefficient space is nonzero, all strict off-energy entries vanish by self-adjointness, and the proved injectivity fails. Degenerate-energy entries are not counted. For the two rows the weight is the exact \(Z^{-1/2}\tau_i^{N/2-1}\), with no cut on common energies. The sum of their two squared amplitudes is bounded below by \(c_{\beta,\kappa,a,N}(u^2+v^2)\), where \(c>0\) can be taken as the squared smallest singular value of those weighted rows. This does not select two distinct frequencies or upper bound their size. The \(n^{-4}\) limit neither locates those pairs nor makes \(c\) uniform. Any added energy-diagonal term, including actual scalar retiming \(N\) reweighting or a function of \(T\) added to the one-step mark, cannot cancel those entries. A separate parameter-dependent rotation of the measured operator would be a source change, not a scalar retiming.

At \(\kappa=0\), \(B'\) is diagonal in the very same basis as \(T=B\); the statement correctly fails for a purely electric mark. The earlier [signed compact rotor separatrix control](2026-12-12-wilson-rotor-rescaled-separatrix.md) instead obtains low unscaled weight for specified mismatch in an anisotropic limiting rotor. The current result does not limit \(\beta,\kappa\) or use a separatrix, and concerns deletion of **all** original native nonstatic weight. Neither result determines the low-frequency response in a Wilson physical refinement limit. Gapped systems with noncommuting couplings also pass nonstaticity; Maxwell, logarithmically improved gapless spectra, hidden neutral states, coherent curvature, rare relative amplification and Wilson-loop perimeter loss are not excluded. A useful cancellation can still be band-, geometry-, or source-specific. The negative result removes only the universal strategy of making the full two-action native source stationary by a constant admixture and diagonal clock correction. It buys no inverse moment and does not justify reducing the source to a single action component.

**Verification.** The algebra above is on the infinite compact physical space. The [separate numerical check](verify-wilson-one-plaquette-retiming-2026-12-15.mjs) computes native matrix elements by independent Haar quadrature, verifies both congruences by explicit matrix multiplication and the exact character formula, and checks scaled limits and the \(\kappa=0\) negative control: 300 Haar entries, 600 commutator entries, 72 asymptotic cases and 12 zero-coupling controls. These tests do not certify numerical physical gaps. No external review.

**Next:** test a cancellation or direct norm bound in a positive low-energy band for the complete calibrated observable with both action terms and the actual exterior contribution. Do not optimize this fixed square or try further universal diagonal retimings.
