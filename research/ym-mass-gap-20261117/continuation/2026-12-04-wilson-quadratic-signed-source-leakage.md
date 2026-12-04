# Quadratic leakage for resolved full signed Wilson source windows

December 4, 2026 UTC. Track A C/D1. The [logarithmic ordinary-cut theorem](2026-12-03-wilson-log-electric-cutoff-low-band-signed-windows.md) estimated the change of source weights by a first-order operator-norm and packet-norm comparison. For quadratic observations of the same fully signed packet, the compression loses two powers of the small leakage, not one. This yields an explicit stronger error for shrinking Bohr windows inside bounded absolute energies; it is not an upper estimate on the original spectral weight.

## Actual original operator and packet

Work on the qualifying finite isotropic Wilson page of the previous theorem. A is the positive vacuum-normalized transfer. P is the reviewed electric compression, Q=1−P, T=PAP, and λ=||T||. Use its established ||QA||≤δ<1/4. Let H be the full reflected signed half-source (original coefficients, all supports, and genuine blank clearances) at unchanged period N=2L. Define Z=Tr A^N, K=PHP and Z_T=Tr T^N. Use the verified original source bounds ||H||_HS≤q√Z and ||QH||_HS,||HQ||_HS≤qδ√Z, and the genuine trace deficit 0≤Z−Z_T≤Nδ² Z with Nδ²≤1/2. The latter does not follow just from operator-norm leakage and is explicitly reused. For the compressed energies use T/λ; if the compressed K is normalized in the same units, both its square and the partition function pick up the same factor λ^(-N). Thus K with denominator Z_T is the consistent compression. No signs are replaced by their absolute envelopes.

First, for m≥1, ||QA^m P||≤δ directly from QA·A^(m−1)P; the adjoint bound is the same. Multiplying in blocks yields ||P A^mP−T^m||≤mδ², since each returning path to the P corner costs a factor from each off-diagonal side. If u is a normalized true eigenvector at vacuum eigenvalue one, Pu is nonzero; otherwise ||Au||≤δ would contradict its eigenvalue. With C=QAQ, the block eigenvalue equations give
```
(1−T)Pu = P A Q (1−C)^(-1) QAP Pu.
```
Consequently 1−λ≤δ²/(1−δ) by the Rayleigh quotient. For S=A^m,S'=(T/λ)^m on P, the two contractions T,T/λ have power difference at most m(1−λ). This proves
```
||PSP−S'|| ≤ C mδ²,      ||QSP|| ≤ δ .
```
This controls the measured corner without identifying individual eigenvectors or excluding degeneracies.

## Quadratic block comparison for smooth filters

For a bounded self-adjoint generator L and orthogonal projection Π, let D be the block diagonal part of L, and E=L−D its off-diagonal part. In Duhamel's formula the first-order term of Π(e^(iL)−e^(iD))Π vanishes after replacing the right evolving factor by the block-diagonal one. Inserting Duhamel a second time for that right factor gives
```
||Π e^(iL) Π − e^(iΠLΠ)|_Π|| ≤ ||E||²/2 ,
||(1−Π)e^(iL)Π|| ≤ ||E|| .
```
The simplex 0≤r≤s≤1 has area 1/2; all evolution operators are unitary. Apply this with Π:X↦PXP on the Hilbert space of Hilbert–Schmidt operators and L=u S_left+v S_right. Left and right self-adjoint multiplications commute, independently of H. The off-block norm is O((|u|+|v|)δ); the projected generator differs from u S'_left+v S'_right by O(mδ²(|u|+|v|)). Let φ be a bounded real two-variable test with finite absolute Fourier moments K_j=∫(|u|+|v|)^j |φ̂(u,v)|, j=0,1,2. Integrating these bounds yields an O(δ²[mK_1+K_2]) corner-filter error and O(δ K_1) off-block-filter norm.

Write H=K+R with R orthogonal to the PHP corner in HS and ||R||_HS≤2qδ√Z. In the measured quadratic form, the cross terms pay both the packet leakage and the filter leakage. The R/R term pays δ²||φ||∞, with no eigenbasis choices. The denominator mismatch then gives
```
|μ_H(φ; S) − μ_K(φ; S')|
 ≤ C q² δ²[(m+1)K_1 + K_2 + (1+N)||φ||∞],
```
where μ for the original is the matrix-element-square test with conjugate delays encoded by S and denominator Z, and for the compression uses Z_T. This is a direct improvement of the earlier resolved-window comparison for the same positive square of a signed source. It is not a comparison of general signed mixed products without their own bounds.

## Explicit shrinking Bohr windows

Choose real smooth g of the S-axis, supported in a compact subset away from zero, and smooth real h of compact support agreeing with −log(x)/(am) on the positive spectral support of g. Use m so am stays in a compact subinterval of (0,∞). The one-variable block argument gives corner errors O((m+1)δ²) and off-block errors O(δ) for g(S),h(S); constants can be uniform in am. The weighted packet H_g=g(S)H g(S) still has P/Q leakage O(qδ√Z). Its P corner differs from K_g=g(S')K g(S') by O(q(m+1)δ²√Z): any factor leaving P has to return, paying either two g off-blocks or a g off-block together with an H leak.

For a fixed smooth compact test χ, measure χ((E_i−E_j−ω₀)/ε) with |g(e^(-amE_i))g(e^(-amE_j))|² in the weight. Here h supplies the exact physical energies where g is nonzero. Apply the one-dimensional Fourier block comparison to h(S)_left−h(S)_right, with projected generator built from h(S'). No angular units or auxiliary update frequencies are used. Rescaling Fourier moments costs exactly ε^-1 and ε^-2, and the center shift ω₀ contributes only a phase. For 0<ε≤1 the bound is
```
C_(g,h,χ) q² δ² [(m+1)(1+ε^-1) + ε^-2 + N+1],
```
uniform in ω₀. At fixed physical delays, with m,N=O(a^-1) and polynomial shrinkage ε=a^γ, the growing cost is O(a^(-max(1+γ,2γ))). The existing exponential characteristic tail allows this to be paid, to any fixed polynomial absolute precision, by choosing its logarithmic electric cutoff sufficiently strong on the qualifying logarithmic-coupling pages (and carrying the stated q). This does not establish relative precision for arbitrarily tiny windows or identify any absolute amount of near-zero-frequency weight in the continuum.

Only a fixed bounded absolute-energy envelope is covered. High common energies, the missing normalized stress inverse moment, uniform physical source propagation, and a positive threshold remain open. The argument is compatible with Maxwell and hidden soft spectra. Independent internal referee checked the block estimate, trace normalization and explicit width dependence; [5,616 exact rational matrix fixtures](verify-wilson-quadratic-source-leakage.mjs) check corner powers and signed quadratic observations. Their no-single-crossing parity checks are auxiliary, not a proof or a computation of the actual Wilson spectrum.
