# The actual massive scalar trace has a sharp joint thermal-clock threshold

December 9 UTC · Track A D1/C · gapped extensive control, not Yang–Mills. The [previous finite-period scattering calculation](2026-12-07-scalar-thermal-scattering-gapped-control.md) fixes nonzero spatial momentum before taking small frequency. Here the **literal improved stress trace**, smeared on a fixed bounded spacetime window with nonzero total source, sees a shrinking spatial-momentum region. Compute its full low-frequency thermal shape and the sharp logarithmic growth of the period needed for a **resolved** inverse-seven dyadic sum. This gives an attainable benchmark for source-local thermal control without replacing the original period by a vacuum trace. No corresponding estimate for the interacting native source is established.

## 1. Trace, clock and connected spectral normalization

Consider the four-dimensional free real massive scalar, mass m>0, infinite spatial volume (obtain its thermal state by the periodic-box Gibbs limit) and original physical Euclidean period B. With signature +--- and the [Callan–Coleman–Jackiw improvement](https://doi.org/10.1016/0003-4916(70)90394-5), the canonical trace is `−:(partial phi)^2:+2m²:phi²:`; the improvement contributes `(1/2) box :phi²: = :(partial phi)^2:−m²:phi²:` on separated matrix elements. Thus the true trace for our convention is Theta=m²:phi²:, or 2m² W for W=:phi²:/2. Additive vacuum and thermal constants or equal-energy matrix elements do not enter the tested positive frequencies. The vacuum trace has first threshold 2m by the quadratic creation rule, while the model's physical gap is m. All fields and products use canonical spatial Fourier normalization d³p/(2pi)^3. We use the original **forward** Gibbs orientation, with the lower energy initial state for omega>0; the thermal midpoint weight multiplies its contribution by exp(−B omega/2).

Use the same fixed real time-even compact spacetime smearing pattern as in the [native separated-source limit](2026-12-04-native-ordered-bohr-limit-fixed-frequency-certificate.md), but apply it to this free trace. Its Fourier–Laplace multiplier is F(omega,qvec), where F is continuous and bounded uniformly in qvec for |omega| bounded and F(0,0) is the nonzero spacetime integral. These properties alone suffice. Optional fixed positive time anchoring multiplies the resulting density by exp(−b_0 omega) and leaves all leading results below unchanged. No zero-frequency difference or spatial-monopole erasure is used.

For 0<omega<2m only annihilation–creation scattering contributes. In a periodic box, summing other mode occupations cancels the normalized Gibbs factors mode by mode; at the endpoints of a transition p→p+q the result is n_B(E)(1+n_B(E+omega)). The matrix element of W has modulus 1/(2 sqrt(E(E+omega))). After taking the box limit on fixed positive frequency tests the scattering density relative to d omega d³q/(2pi)^3 is
```
h_W(B;omega,q) = (16pi² q)^(-1)
                 integral_(E_-(omega,q))^infinity n_B(E)(1+n_B(E+omega)) dE,  q>omega,
E_-(omega,q) = [q sqrt(1+4m²/(q²−omega²))−omega]/2.
```
It is zero for q<omega; the boundary is irrelevant to the density. Derive this by taking the polar axis along q: the Jacobian of E(p+q)−E(p) with respect to cos(theta) is |p|q/(E+omega), and |p|d|p|=E dE. The allowed polar angles give the stated E_-. The box-to-integral step on bounded positive frequency bands follows by ordinary Riemann approximation with the thermal tail in E; the final momentum's energy differs by at most the upper band edge, so its volume at fixed E grows only polynomially. This is the actual local KMS spectral measure with no inference from the global box partition. Define
```
g_B(omega) = 4 m^4 integral |F(omega,qvec)|² h_W(B;omega,|qvec|) d³q/(2pi)^3.
```
It is the full smeared positive-frequency trace density in this interval. No density at omega=0 is asserted for a possible plateau atom.

## 2. A full joint asymptotic at finite clock resolution

Let B→infinity and omega≥0 with u=B omega in a fixed bounded interval (interpret omega=0 by its right density limit). Then, uniformly for bounded u,
```
g_B(u/B) = [m^5 |F(0,0)|²/(2pi^4)] B^(−2) exp(−mB) [ Phi(u) + o(1) ],
Phi(u) = exp(u/2) (u/2) K_1(u/2),   Phi(0)=1.                  (1)
```
The midpoint convention has instead profile (u/2) K_1(u/2). This is a shape for frequencies on the **thermal clock**, not the invariant-mass variable of vacuum reconstruction.

For the proof put q=z/sqrt(B); the radial spatial factor after the polar Jacobian is q dq = z dz/B. For every fixed z>0 and any u_B→u,
```
 B(E_-(u_B/B,z/sqrt(B))−m) -> z²/(8m)+m u²/(2z²)−u/2.
```
This follows by Taylor expansion at fixed z, using omega/q=u_B/(z sqrt B). It is not used uniformly near z=0. The exact thermal tail is trapped between exp(−B E_-)/B and this same lower bound times (1−exp(−B E_-))^(−2); the relative factor tends uniformly to one since E_- >= m−omega/2. For domination on all q>omega use the stronger inequality E_-(omega,q)>=sqrt(m²+q²/4)−omega/2. For B>=1 the scaled exponent B(sqrt(m²+z²/(4B))−m) is bounded below by c_m min(z²,z) by rationalizing the square root. Thus z exp(−c_m min(z²,z)) dominates up to a constant on the whole radial range for bounded u. The lower domain z>u_B/sqrt B tends to zero; dominated convergence and continuity of F give the scaled integral. Uniformity follows by the same proof along all subsequences u_B→u in the compact interval and continuity of its limit.

Finally the radial limit equals
```
integral_0^infinity z exp(−z²/(8m)−m u²/(2z²)+u/2) dz
  = 4m exp(u/2) integral_0^infinity exp(−x−u²/(16x)) dx
  = 4m Phi(u).
```
The last equality is the standard [modified Bessel integral](https://dlmf.nist.gov/10.32.E10); at zero it follows without special functions. The second B^(-1) in (1) comes from the exact energy tail, not an assumed density prefactor. The contributing momenta have magnitude of order B^(-1/2): restricting q to any fixed positive annulus misses the leading contribution. Likewise q=0 exact plateau removal does not delete this shrinking nonzero-momentum region.

## 3. A sharp cooling schedule for resolved inverse-seven shells

Measure frequency in a fixed reference unit. Take Omega_j=2^(−j) and increasing periods B_j→infinity with B_j Omega_j→0, as is true for every logarithmic schedule below. The number to pay on each original period is the **resolved** shell, not an inverse moment all the way to zero:
```
I_j = integral_[Omega_j/2, Omega_j] omega^(−7) g_(B_j)(omega) d omega .
```
Applying (1) uniformly on this shell gives
```
I_j ~ [ (2^6−1)/6 * m^5 |F(0,0)|²/(2pi^4) ] *
         Omega_j^(−6) B_j^(−2) exp(−m B_j).                    (2)
```
Therefore for m B_j = 6 log(1/Omega_j) + gamma log log(1/Omega_j) + O(1), the resolved sum converges **if and only if gamma>−1**. Bounded O(1) offsets alter multiplicative constants but not this threshold. At gamma=−1 it diverges harmonically. More precisely adding eta log log log(1/Omega_j) at gamma=−1 gives convergence iff eta>1. Leading logarithmic rates above 6/m suffice, while rates below 6/m fail, within this schedule regime. A fixed positive period always fails the unregulated inverse-frequency test by the earlier positive scattering density off the exact diagonal. In the vacuum limit the trace weight on these same sufficiently soft bands is simply zero. This is a concrete illustration that the order of limits matters even for the literal trace of a strictly gapped theory.

## Decision for the Wilson program

A fixed physical period does not support a uniform infrared weighted sum solely because the source is local, correctly normalized, gapped in the vacuum, or has had its exact plateau removed. Conversely a local **quantitative resolved** estimate can pay the moving periods without a small global heat trace. Fixed-q bounds should be tested against the shrinking momentum region in (1); infinite-volume and period limits cannot be replaced by scanning a single nonzero spatial Fourier mode. Equation (2) is a comparator benchmark for the existing [sequential inverse-seven criterion](2026-12-04-native-ordered-bohr-limit-fixed-frequency-certificate.md), not an asserted sufficient logarithmic schedule for Wilson. No interacting isolated-particle picture, Boltzmann factor, joint low-frequency/momentum bound, or uniform Wilson rate has been proved. At the native coupling the positive coherent trace weight and the retained exterior covariance remain the target; the benchmark only constrains admissible inference from thermal data.

[Verification](verify-massive-stress-thermal-clock-threshold.py): six independent Bessel integrals, 36 thermal density pages with a Gaussian test multiplier (a diagnostic convenience), and 12 joint logarithmic-period shell checks. Largest relative error on the high-period density pages about 0.446%. The analytic proof does not assume a Gaussian smearing or rely on numerical integration. Internal verification only; no independent referee, originality verdict, manuscript or mass-gap change.
