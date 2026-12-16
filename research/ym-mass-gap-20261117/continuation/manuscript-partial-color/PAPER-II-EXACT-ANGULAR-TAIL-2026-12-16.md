# Paper II: exact angular loss in the literal pair-cut tail

December 16 UTC · Track B · base 06635758268dd11664cac000aadd8764f0877815. Finite SU(2) representation geometry only. This strengthens the two-carrier input to the [near-sharp eleven-cut theorem](PAPER-II-NEAR-SHARP-MULTIPLICITY-RATE-2026-12-16.md), not a claim about physical Wilson energies.

Let \(u,v\) be unit spinors, \(a=|\langle u,v\rangle|\), and take the normalized coherent tensor \(u^{\otimes n}\otimes v^{\otimes n}\). The label \(J\in\{0,\ldots,n\}\) denotes the **spin** of the pair, not its highest weight. Let \(q=\lfloor n/8\rfloor\), \(m=q+1\), and \(f_j=(n!)^2/[(n-j)!(n+j)!]\) as in the existing literal-cut proof. For \(0\le a\le a_*<1/8\), uniformly for all sufficiently large \(n\), the squared rejected norm satisfies
\[
 \Pr_a(J\ge m)\asymp_{a_*}
 \frac{f_m(1-a^2)^n\,[(1+a)/(1-a)]^m}{\sqrt{1+ma}}. \tag{1}
\]
The exact ratio at \(a=t/n\), fixed \(t\ge0\), converges to
\[
  \frac{\Pr_{t/n}(J\ge m)}{f_m}\longrightarrow
  I_0(t/4)=\frac1\pi\int_0^\pi e^{(t/4)\cos\theta}\,d\theta. \tag{2}
\]
If \(a\downarrow0\) but \(na\to\infty\), then \(\log(\Pr_a(J\ge m)/f_m)/(na)\to 1/4\). Thus an \(O(n a^2)\) uniform exponent penalty cannot replace the previous linear tilt cost by improving the **raw coherent pair norm** alone. This does not prohibit improvement by actual Haar-projected joint rejection, sign cancellation or Gram estimates in the full frame.

## 1. Exact distribution by one highest-weight polynomial

Fix the first spinor up; the second is a superposition of down and up with modulus \(a\) for the up coefficient. Let \(k\) count up factors in its degree-\(n\) expansion. Distinct \(k\)'s have distinct total axial weight, so spin projection makes their squared weights add, not their amplitudes. In the unnormalized monomial basis each degree-\(n\) monomial \(u^{n-i}v^i\) has norm squared \(1/\binom ni\). Write \(d=n-J\). A highest vector of spin \(J\) is
\[
 (u_1v_2-v_1u_2)^d u_1^J u_2^J .
\]
Its squared norm is \(d!^2(J!)^2/(n!)^2\) times \(\sum_{i=0}^d\binom{J+d-i}{J}\binom{J+i}{J}=\binom{n+J+1}{d}\), by the binomial generating function. Apply the combined lowering operator \(J-k\) times. Only the term with zero \(v_1\) and all derivatives on \(u_2\) can hit the specified basis vector with the first carrier up. Its coefficient is \(J!/k!\); the squared lowering norm factor is \((J-k)!(2J)!/(J+k)!\). Thus the exact squared Clebsch–Gordan weight for \(k\le J\) is
\[
 c_{J,k}=\frac{(2J+1)n!(n-k)!(J+k)!}
 {(n+J+1)!(n-J)!\,k!\,(J-k)!}.
\]
It is zero for \(k>J\). Multiplying by the binomial probabilities and summing gives
\[
 \Pr_a(J=j)=\frac{2j+1}{n+j+1}f_j(1-a^2)^n
 P_j\left(\frac{1+a^2}{1-a^2}\right).
\]
Here \(P_j\) is the ordinary Legendre polynomial; the exact finite identity is \(P_j(1+2z)=\sum_{k=0}^j\binom jk\binom{j+k}k z^k\), with \(z=a^2/(1-a^2)\). This is the classical Jacobi expansion at parameters zero [DLMF §18.5(iii)](https://dlmf.nist.gov/18.5#iii). The coefficient agrees with the one-term specialization of the standard Wigner sum [DLMF §34.2](https://dlmf.nist.gov/34.2). Neither underlying identity is claimed original.

## 2. Sharp tail, including a shrinking cap

Put \(v=\log((1+a)/(1-a))\). The [classical Legendre integral](https://dlmf.nist.gov/14.12#ii) gives
\[
 e^{-jv}P_j(\cosh v)
  =\pi^{-1}\int_0^\pi[1-b(1-\cos\theta)]^j\,d\theta,
 \qquad b=(1-e^{-2v})/2\asymp_{a_*}a.
\]
Its upper bound is \(C/\sqrt{1+jb}\): use \(1-\cos\theta\ge2\theta^2/\pi^2\), \(1-y\le e^{-y}\), and the trivial upper 1. For the lower integrate only \(0\le\theta\le(1+jb)^{-1/2}\), where \(jb(1-\cos\theta)\le1/2\); Bernoulli's inequality bounds the integrand below by \(1/2\). The \(j=m\) term therefore gives the lower in (1). For \(j\ge m\), \(f_{j+1}/f_j=(n-j)/(n+j+1)\); multiplied by \(e^v\) it is uniformly bounded by \(\rho<1\) because \(a_*<1/8\). The prefactor \((2j+1)/(n+j+1)\) is between a fixed positive constant and 1 in this range, and the inverse square root only decreases. Sum the resulting geometric series for the upper. The statement uses the literal strict cutoff \(q+1\), not a rounded equality at \(q\).

For (2), at each fixed \(j=m+\ell\), expand the integral at \(a=t/n\): \(jv\to 2(t/8)\), \(j b\to2(t/8)\), and \((1-a^2)^n\to1\). The Legendre factor tends to \(I_0(t/4)\). Since \(\Pr_0(J\ge m)=f_m\) by telescoping and the tail beyond \(m+\ell\) is uniformly geometric relative to \(f_m\) (the \(m\)-term tilt stays bounded at fixed \(t\)), dominated convergence with these exact bare weights gives (2). Finally \(n\log(1-a^2)=O(na^2)\), \(mv=2ma+O(ma^3)\), and \(\log(1+ma)=o(na)\) in the growing window \(na\to\infty\), proving the positive linear slope. Equivalently the large-deviation rate at fixed \(a<1/8\), with \(x=m/n\), is
\[
 (1+x)\log\frac{1+x}{1+a}+(1-x)\log\frac{1-x}{1-a},
\]
up to subexponential factors. No assertion is made about the different turning regime \(a\approx x\).

## 3. What this changes in the manuscript

In the established coherent packing and null-repair argument, replace the prior band-one exponential-moment estimate for each equal-carrier raw pair by (1), then use the **same** Haar normalization, geometry and actual synthesis-kernel quotient. It gives an explicit cost in place of an unspecified \(C n a\); it does not cancel the polynomial losses incurred in passing through Haar normalization and a full multi-vector rejected Gram. In Bloch-sphere angle \(\vartheta\) from the antipodal direction, \(a=\sin(\vartheta/2)\), so the observed raw penalty is linear in small angle once \(\vartheta\gg1/n\). The endpoint profile thus tests a real prerequisite and rules out one proposed cap enlargement by using a quadratic raw tilt. The established linear-multiplicity exact endpoint and fixed-\(\gamma\) positive fraction are unchanged in scope.

Closest dependency: [Livine–Speziale §§3.1–3.2](https://arxiv.org/pdf/0705.0674) gives the coherent group projection and saddle, not an eigenvalue statement for the literal eleven cuts. The isolated pair law and Laplace-method corollary are direct consequences of classical SU(2) coefficients and Legendre polynomials, not a standalone novelty claim. The specific application distinguishes raw and group-projected costs; originality of the complete sharp-cut theorem remains unresolved. Readiness B, frozen manuscript unchanged. This result has no physical threshold interpretation. Track A still needs an actual dressed thermal or source-weighted estimate.

[Independent fixture](verify-paper-ii-exact-angular-tail-2026-12-16.mjs): exact integer polynomial spectral projectors of \(J_-J_++k(k+1)\) reconstruct the Clebsch–Gordan weights in each axial sector through \(n=16\); a separate Legendre recurrence checks the finite polynomial identity. Numerical angular integrals test the limiting profile but are not its proof.
