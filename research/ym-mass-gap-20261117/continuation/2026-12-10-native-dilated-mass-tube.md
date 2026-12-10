# Dilated native stress tube with bounded spacelike response and polynomial readback cost

December 10, 2026 UTC · Track A D1, priority A2 · exact base 1ab98334cac6dfe6e1404510495b92e74d0b8b39.

**Result.** At the price of probing spatial momenta of order \(\sqrt\delta\) instead of a fixed nonzero annulus, the actual original-period native mixed-stress clock can resolve an invariant squared-mass shell of order \(\delta\) with a multiplier bounded on the **entire** forward spectrum. It preserves the exact cancellation of the equal-energy term and pays the reverse image. For polynomial-in-\(\delta\) accuracy the original physical period and largest required time lag are \(O(\delta^{-1/2}\log(1/\delta))\), while the joint time/space readback cost is only **polynomial in \(1/\delta\)**. No weighted spacelike envelope, exact finite-period cone or uniform heat trace is used. The price is an explicitly weaker vacuum source weight and a moving spatial test at scale \(\delta^{-1/2}\). The surviving native weight is not bounded by constructing the readout.

This is a different path from decreasing the constants of the [fixed-momentum endpoint filter](2026-12-10-cone-endpoint-clock-obstruction.md), whose exterior amplification can overwhelm the true Gibbs spacelike weight even with eventual cone support; see the [exact thermal control](2026-12-10-thermal-spacelike-endpoint-charge.md). It also improves the exponential condition number of the [whole-interval fixed-annulus readback](2026-12-10-native-mixed-annular-wrap.md) by changing the energy and momentum scales together. The polynomial acquisition cost does not assert that the existing ordered native limit has the required uniform finite-mesh accuracy.

## 1. The actual mixed clock is not replaced or rescaled physically

Keep exactly the signed normalized native packets \(X=P(v_0)\), \(Y=-P(v_\Theta)\) on their original \(h\)-step compact Wilson transfer, with \(ah=1\) and one vacuum-normalized original period \(Mh\). Use the original trace denominator. As in the fixed-annulus report, for the signed mixed forward measure \(\mu_{XY}\) and the equal-energy term \(D_{XY}\), the original separated covariance has the exact form
\[
 C_{l+1}^{XY}(x)=\int\cos(p\cdot x)\,D_{XY}(dp)
   +\int (r^l+r^{M-2-l})\cos(p\cdot x)\,\mu_{XY}(dr,dp)
\]
with \(r=e^{-\omega}\) and \(\omega>0\) in the existing physical time unit. This retains both orientations, all common thermal energies, and all signs in the original forward coefficient. The measure's total variation is paid by the previous separated anchor \(H=\sqrt{C_1^{XX}(0)C_1^{YY}(0)}\) on the qualified pages; no coincident bound is inserted.

For \(0<\delta\le1\) let \(k=\sqrt\delta\), \(J=\lceil k^{-1}\rceil\), \(A=Jk\in[1,2]\). Choose a fixed nonnegative smooth radial cutoff \(\chi(v)\le1\), supported in \(1<|v|<2\) and positive on a closed subannulus. We only multiply by \(\chi(p/k)\). Use monomials of the **clock variable** \(z=r^J\) while keeping the same original packets, original period, original \(r\), and the actual time lags \(l+1=Jj+1\); no different transfer kernel or new probability law is used.

When \(p=kv\) and \(s=\omega^2-|p|^2\) is nonnegative, \(z=\exp(-A\sqrt{|v|^2+s/\delta})\). For a fixed \(v\) in the support, the four endpoints of the nested windows \(s/\delta\in[1/2,1]\subset[1/4,2]\) have positive absolute separations in \(z\), uniformly in \(A\in[1,2]\) and \(1\le|v|\le2\). Negative \(s\) at this momentum has \(z\) **above** the entire padded window. These statements follow from monotonicity and the compact parameter ranges, without invoking cone support in the lattice law.

## 2. A positive bounded forward test and an explicit same-period wrap budget

Take the lower and upper transition thresholds in \(z\) at
\[
 z_L(v)=e^{-A\sqrt{|v|^2+3/2}},
 \qquad z_U(v)=e^{-A\sqrt{|v|^2+3/8}},
\]
strictly inside the two margins. Let \(M_n(b)\) be the probability of a strict majority of \(n\) successes for Bernoulli parameter \(b\), with odd \(n\). Set
\[
 F_v(z)=M_n\!\left(\tfrac12+\tfrac{z-z_L(v)}4\right)
        M_n\!\left(\tfrac12+\tfrac{z_U(v)-z}4\right).
\]
For \(z\in[0,1]\) the inputs lie in \([1/4,3/4]\), and \(F\) lies in \([0,1]\). The compact separation gives a fixed positive distance from \(1/2\) for each relevant Bernoulli parameter on either side of the margins. By [Hoeffding's elementary bounded-sum bound](https://doi.org/10.1080/01621459.1963.10500830), \(F_v\ge1-Ce^{-cn}\) on the inner shell, and \(F_v\le Ce^{-cn}\) outside the outer shell, including the **whole** forward spacelike region in this moving annulus. The masked region between the margins may contain actual weight; no negligibility is claimed.

To get an exact zero at \(z=1\), choose fixed \(b_0<1\) above the shell (for example \(e^{-1}\)), \(\ell=(1+b_0)/2\), \(d=1-\ell>0\). Use the same cutoff
\[
 B_{2n}(z)=\sum_{j=0}^{\lfloor 2n\ell\rfloor}\binom{2n}j z^j(1-z)^{2n-j},\qquad Q_v=F_v B_{2n}.
\]
It is in \([0,1]\), loses at most \(e^{-c'n}\) on the shell, and vanishes at \(1\). Expand \(Q_v(z)=\sum_{j=0}^{4n}a_j(v)z^j\); zero-pad exact smaller degrees as needed. The total signed observable is the cosine Fourier-weighted sum of the *literal* original lags \(1+Jj\) with polynomial coefficients \(\chi(v)a_j(v)\). The static term is exactly canceled for each \(p\) separately because \(\sum_j a_j(v)=0\). At the actual period \(M\) the reversed term is \(r^{M-2}Q_v(1/z)\), with the same \(\chi(v)\).

To see the bound without assuming good thermal occupation, the monomial coefficient sum of \(F_v\) is \(\le C_1^n\) uniformly in \(v\); this follows directly from the two binomial sums and submultiplicativity of coefficient sum. The reciprocal cutoff obeys
\[
 |z^{2n} B_{2n}(1/z)|\le 2^{2n}(1-z)^{2nd}.
\]
For \(M\ge2+J(4n+\lceil\lambda n\rceil)\) with fixed \(\lambda>0\), the absolute reverse is thus at most
\[
 C_2^n z^{\lambda n}(1-z)^{2dn}.
\]
Choose \(\lambda\) so \(C_2(2d/(\lambda+2d))^{2d}\le1/2\). Maximization at \(z=\lambda/(\lambda+2d)\) proves a uniform \(2^{-n}\) bound. If \(M-2\) is not divisible by \(J\), the remaining original factor \(r^e\), \(e\ge0\), only helps. At \(r=0\), all reverse monomials vanish by the strictly positive blank guard. All measured lags used are admissible on those pages. This gives a signed original-period error \(Ce^{-c_0 n}H\) for the reverse and the forward weight outside the padded shell (separately). Holding \(c_0>0\) fixed yields \(n=O(\log(1/\epsilon))\) for total envelope error \(\epsilon H\). In particular, since \(Q\) is bounded on the entire real \(r\) interval, no large bound on unphysical external values of a forward polynomial is needed. The potential near-null timelike thermal transitions are still in the window and are not priced here.

## 3. Uniform time **and space** kernel norm

Submultiplicativity also controls the spatial test, rather than assuming a uniform Fourier-transform bound. Extend the cutoff-weighted coefficients \(A_j(v)=\chi(v)a_j(v)\) by zero. On the fixed annulus, the thresholds and their derivatives through order four are uniformly bounded for \(A\in[1,2]\). For a \(z\)-polynomial use the coefficient sum of its \(v\)-derivative suprema with weights \(1/\alpha!\), \(|\alpha|\le4\). The product rule makes this norm submultiplicative. Each affine Bernoulli parameter and its complement have bounded norm; summing the binomial weights in the majority bounds the norm by \(C_3^n\). Taking both factors, the common cutoff, and the fixed \(\chi\) still gives
\[
 \sum_{j=0}^{4n}\sum_{|\alpha|\le4}\|\partial_v^\alpha A_j\|_1\le C_4^{\,n+1}.
\]
In particular \(|\check A_j(y)|\le C(1+|y|^2)^{-2}\sum_{|\alpha|\le4}\|\partial^\alpha_v A_j\|_1\) by applying \((1-\Delta)^2\) in the inverse Fourier integral. The inverse Fourier kernel for \(A_j(p/k)\) is \(k^3\check A_j(kx)\). Its spatial \(L^1\) norm and the weighted lattice sum \(a^3\sum_{x\in a\mathbb Z^3}|k^3\check A_j(kx)|\) carry no negative power of \(k\), uniformly when \(ak\le1\), by comparison with the integrable three-dimensional envelope. These are all actual readback coefficients.

On a finite physical \(P\)-periodic transverse lattice, periodize that kernel in space and sample the periodization with cell weight \(a^3\). Summing its absolute values over one lattice period cannot exceed the above full-lattice sum. Its discrete Fourier coefficient at each principal momentum \(p\) is \(\sum_{z\in\mathbb Z^3} A_j((p+2\pi z/a)/k)\) by Poisson summation. With \(2k<\pi/a\) all alias terms except zero vanish, so it is exactly the desired \(A_j(p/k)\). This pays the product of time- and space-readback norms uniformly in transverse volume and mesh; it does not assume a translation-invariant pointwise estimate for a moving continuum source. The usual Fourier transform and Poisson identity are classical; compare [Stein–Shakarchi, Chapter 5](https://press.princeton.edu/books/hardcover/9780691113845/fourier-analysis).

At accuracy \(\epsilon=\delta^\gamma\) for fixed \(\gamma>0\), \(n=O_\gamma(\log(1/\delta))\), and hence \(C_4^{n+1}\) is polynomial in \(1/\delta\), not \(\exp(c/\sqrt\delta)\). This is an explicit improvement in the tolerance needed of a future unfiltered estimate. The actual lags and period remain \(O_\gamma(\delta^{-1/2}\log(1/\delta))\), with just \(O_\gamma(\log(1/\delta))\) sampled times. An approximate covariance family with uniform per-sample error \(\eta\) in this stated time/space norm therefore pays at most \(C_4^{n+1}\eta\). A fixed physical transverse box can miss the entire annulus when \(kP\) is too small; no such box is used to infer the continuum shell lower. One can hold each \(\delta\) fixed through the already qualified ordered limits; doing the limits jointly would require actual rates across increasing real-space distances and retained volumes.

## 4. Exact normalization debit and the remaining physical inequality

In the assessed continuum tensor with the existing matched profile and \(F(0,0)\ne0\), the mixed kernel is the [spin-zero annular weight](2026-12-10-annular-stress-spin-separation.md) \(q^2/(3s)\) times \(\sigma(ds)\,d^3p/(2E)\), times the positive anchoring and smear factor. It is nonnegative in the vacuum, not asserted for finite-temperature signed data. On \(p=kv\) and \(s/\delta\) in either of the stated windows, \(q\asymp k\), \(E=\sqrt{q^2+s}\asymp k\), \(q^2/s\asymp1\), and \(d^3p=k^3d^3v\). The source factor after spatial integration is therefore between \(c\delta\) and \(C\delta\) for all sufficiently small \(\delta\); a uniform lower constant follows by using a subannulus on which \(\chi>0\). The inner polynomial response is nearly one and the other continuum forward weights are nonnegative in the massive channel. In the fixed nonzero annulus the source factor was instead of order \(\delta^{-1}\). The new readout trades two powers of \(\delta\) in source conditioning for removal of the amplified spacelike term and the polynomial readback norm.

Concretely, for each fixed \(\delta\), under the inherited ordered convergence premises, the qualified forward readout in the limit bounds \(c\delta\,\sigma([\delta/2,\delta])\) from below, up to the declared original-period reversal error if not yet taken to infinity. A **sufficient new dynamical estimate** on that readout is \(O(\delta^{7/2+\eta})\), for any \(\eta>0\), or a summable dyadic replacement after multiplication by \(\delta^{-7/2}\). Errors must be paid on the same scale: choose \(\epsilon H\) smaller than that budget and supply a separate actual native convergence bound if trying a simultaneous finite-regulator schedule. The exact periodic construction and fixed-test ordered limits neither prove the dynamical estimate nor provide a low-band bound at a moving finite regulator.

The Ward-only \(\sigma(ds)=c\,s^{3/2}ds\) positive stress control in the [translation-generating phase mixture](2026-12-03-translation-generating-ward-phase-mixture-falsifier.md) gives nonzero shell response of order \(\delta^{7/2}\) and no extra power. Thus the new timing, bounded spacelike multiplier and data conditioning do not by themselves beat Ward. A massless hidden state without trace overlap is still invisible. In the free canonical massless comparator the general suppression of spacelike *readout* follows from the deterministic multiplier bound regardless of the thermal density calculated earlier. No Wilson control of the actual timelike forward band, no common gap, and no originality claim follow.

**Verification.** [Fixture](verify-native-dilated-mass-tube.js) checks exact polynomial/period algebra on independent signed spectra, actual normalized shell scaling, and the inverse-coefficient transition estimates. It passed 1,836 exact signed-clock assertions and 26,445 numerical checks, including an independent periodized-sinc test against the exact Fourier convolution density (maximum error below 3.8e-8). The constants in the asymptotic filter degree are not optimized. The proof is algebraic and analytic; the fixture is not outside review or a Wilson experiment.
