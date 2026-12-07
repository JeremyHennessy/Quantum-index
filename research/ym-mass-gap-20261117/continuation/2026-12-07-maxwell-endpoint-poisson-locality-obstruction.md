# A sharp Maxwell obstruction to a source-local endpoint primitive

December 7 UTC · Track A C/D1. The [magnetic Wilson endpoint estimate](2026-12-07-wilson-magnetic-endpoint-coboundary-gain.md) would help at physical scale if the complete signed endpoint were a local, uniformly charged vacuum-time coboundary. That cannot follow just from the gauge-invariant quadratic field-strength symbol or signed electric/magnetic balancing: in the genuine transverse Maxwell comparator, every nonzero signed combination below has an inverse time-difference primitive, but no bounded-integrable quasi-local bilinear kernel can realize or even cancel its leading soft component. This is an actual vacuum time-difference result, not a stochastic update or loop equation.

## Fixed compact spatial smearing and exact soft weight

Use free transverse Maxwell on \(\mathbb R^3\) in vacuum Fock space, \(H=d\Gamma(|p|)\), one color. Take real \(f\in C_c^\infty(\mathbb R^3)\) with \(\widehat f(0)\ne0\), and the centered fixed-time field-strength Wick insertion
\[
 V=e^{-t_0H}\int f(x)\big(\alpha:\mathbf E(x)^2:+
                           \beta:\mathbf B(x)^2:\big)\,dx\,\Omega,\qquad t_0>0 .
\]
Here \(\alpha,\beta\) are source coefficients, not lattice couplings. Positive-time dressing avoids the ultraviolet norm problem and is also applied to prospective primitives. The tested source is a nonzero quadratic field-strength endpoint; it is **not** the vanishing classical Maxwell stress trace. Nor does compact smearing impose exact zero total momentum.

Use creation amplitudes \(-i\sqrt{|p|/2}\epsilon\) and \(-i\sqrt{|p|/2}\widehat p\times\epsilon\) for the two real fields, with measure \(d^3p/(2\pi)^3\). The vector is entirely two-photon. For the direction cosine \(c=\widehat p\cdot\widehat q\), take transverse bases respectively along the common plane normal and perpendicular to it. Mixed polarizations give zero; the same-polarization amplitudes, apart from a common momentum factor, are \(\alpha+\beta c\) and \(\alpha c+\beta\). Hence their squared sum has angular integral \((4\pi)(2\pi)(8/3)(\alpha^2+\beta^2)\). The signed electric–magnetic cross term cancels in the leading angular **integral**, not pointwise. This directly verifies no nonzero coefficient choice can eliminate the leading soft component for this compact smearing, without selecting only favorable polarizations.

The two-creation norm has Wick factor 2, field factors \(rs/4\) for \(r=|p|,s=|q|\), and freeze \(|\widehat f(p+q)|^2 e^{-2t_0(r+s)}\) to \(|\widehat f(0)|^2(1+o(1))\) uniformly on \(r+s\le b\). The radial integral is \(\int_{r+s\le b}r^3s^3\,dr\,ds=b^8/1120\). Consequently
\[
 \|\mathbf1_{(0,b]}(H)V\|^2 = C_f b^8(1+o(1)),\qquad
 C_f=\frac{|\widehat f(0)|^2(\alpha^2+\beta^2)}{6720\pi^4}.
\]
These exact constants use the stated Fourier convention. Smearings with \(\widehat f(0)=0\), exact zero total momentum, or setting one physical component identically to zero are distinct cases. In particular the total Maxwell Hamiltonian has no two-creation vacuum contribution; that cancellation does not apply to a nonconstant local energy smearing.

## What any time primitive must carry

Fix physical lag \(\tau>0\), \(L_\tau=I-e^{-\tau H}\). On the orthogonal complement of the vacuum, a solution \(L_\tau G=V\) has unique spectral components \(G=L_\tau^{-1}V\); it exists in norm because the soft inverse-square integral converges and positive-time dressing controls large energies. The additional \(1/(\tau(r+s))\) in amplitude gives
\[
 \|\mathbf1_{(0,b]}(H)G\|^2 =
 \frac{4\,C_f}{3\tau^2}b^6(1+o(1)).
\]
For example use the change \(r+s=t,r/t=u\) in the radial integral: division by \(t^2\) changes \(1/1120\) to \(1/840\). This is an exact obstruction despite the existence of a finite-norm solution. Finite positive-time norm, or a finite weak inverse moment in a comparator, does not establish a local bounded primitive or a gap.

For comparison take any fixed-time gauge-invariant bilinear Wick form built out of \(E,B\) and finitely many spatial derivatives with an absolutely integrable kernel in its two spatial positions (a finite measure is also allowed, to include a diagonal local Wick square smeared by \(f\)). Any additional nonnegative derivative powers only improve its soft momentum order. The two-photon creation profile is bounded by \(C\sqrt{rs}\) when \(r+s\le1\), because every admitted spatial Fourier kernel is bounded there. This covers finite-range and exponentially localized kernels of this class. Positive-time dressing preserves that bound. Such a candidate has soft norm squared \(O(b^8)\), and \(L_\tau\) makes it \(O(b^{10})\). The exact primitive requires order \(b^6\), and the residual \(V-L_\tau G_{\rm local}\) retains the **same leading \(C_f b^8\)** by the Cauchy–Schwarz bound on the cross term. The same conclusion holds for any broader class whose two-photon projection satisfies the same bounded kernel estimate, whether or not additional sectors are present. A scale-dependent candidate fitting the leading term must pay at least order \(b^{-1}\) in its low Fourier-kernel bound at scale \(b\); bounded norm at fixed physical lag is not evidence of such locality.

## What this rules out, and the next test

The true Maxwell vacuum-time operator changes physical energy, not elementary electric occupations. The failure comes from neutral soft pairs, not ultraviolet normalization or a coincident subtraction. It falsifies a fixed reference local symbol / generic signed-balancing argument for closing the Wilson endpoint using a uniformly bounded local primitive. It does not establish failure of a genuinely nonperturbative Yang–Mills-specific identity or say that the actual Yang–Mills stress tensor has the Maxwell diagnostic's pair form factors. It also does not control high common energy at the original thermal period. Do not solve the Wilson inverse by assuming a gap, and do not infer one by replacing the native signed source with a comparator. The next interacting test should look for a *source-specific disappearance or quantitative suppression of the neutral soft form factor*, or explicitly charge a nonlocal primitive by its long-range energy. The remaining mass-gap objective is unchanged.

[Exact polarization fixture](verify-maxwell-endpoint-poisson-locality-obstruction.mjs): 54,003 rational assertions, including a separate cross-product polarization sum, exact angular quadrature for the degree-two polynomial and the two radial constants. The uniform soft estimates are analytic.
