# Compressing the bare electric reference creates a false soft stress line in an extensive gapped Wilson system

Track A · native C/D1 · December 20, 2026 UTC. Test a second concrete candidate for the [coherent-residual inequality](2026-12-20-native-coherent-residual.md): keep the full free electric transfer, enforce the interacting vacuum orthogonality by ordinary Hilbert-space compression, and use the result as a hard reference. It fails on a product of genuine interacting Wilson squares at fixed native period, with the exact volume-normalized original signed midpoint source. This failure is a reference artifact; the actual vacuum gap is fixed. It is not a connected-box counterexample.

## 1. An exact vacuum/source overlap on one interacting square

Use the physical Gauss-invariant SU(2) square, native transfer T=WKW, W=exp(sx/2), β>0 fixed, h=1/β, x=tr(U_p)/2, and electric polar frame from the [frozen magnetic reference test](2026-12-20-wilson-frozen-magnetic-reference-falsification.md). In this frame write v_s=U*Ω_s for the actual unit vacuum and (w_s=Lambda_s^{-1/2}U^*T^{-1/2}Pi JOmega_s) for the same centered signed midpoint vector. The common β source factor can be restored throughout and has no effect on scaling. Let u=1 be the bare Haar vacuum and q=(I_2(β)/I_1(β))^4∈(0,1). The exact previous first-order calculation gives
```
v_s = u + s √q x/(1−q) + O(s²),
w_s = −s q^(−1/2) a x + O(s²),
a = (1+q)/2 + βq'/(1−q) > 0.
```
All expansions use this same Hilbert space. Set c=⟨u,v_s⟩ and d=⟨u,w_s⟩. Positivity and continuity give c>0 for small s; the nonzero derivative orthogonal to u gives c<1 for all sufficiently small positive s. Exact centering ⟨v_s,w_s⟩=0, not subtraction of the Haar mean, then gives
```
d = −⟨v_s−u,w_s⟩ = s² a ||x||²/(1−q) + O(s³) > 0.
```
Thus the discarded Haar direction carries a second-order coefficient of the actual native signed source. The analytical justification and original normalization are those of the preceding exact polar-frame calculation; no directional truncation is added.

## 2. True product system and proposed compressed electric comparison

Take N disconnected identical interacting squares at the same native time spacing and coupling. In the electric frame the vacuum is v=v_s^⊗N, Haar vacuum u_N=u^⊗N, and the centered volume-normalized source is exactly
```
w_N = N^(−1/2) Σ_i v_s^⊗(i−1) ⊗ w_s ⊗ v_s^⊗(N−i).
```
Indeed the derivative of the tensor transfer is the sum of single derivatives with T in the other slots. Applying the true midpoint factor contributes √Λ_s for each unmarked slot, and division by √(N Λ_s^N) gives this normalization. Centering subtracts the vacuum component of each term. It preserves the signs and clock. The summands are orthogonal, and hence ||w_N||=||w_s||, ⟨v,w_N⟩=0, ⟨u_N,w_N⟩=√N c^(N−1)d. The true normalized transfer tensor product has the same nonvacuum gap as the one-square vacuum-relative transfer (one excitation in one factor), so its inverse fifth for these sources stays uniformly finite.

Use the exact bare electric bounded generator A=(I−K^⊗N)/h. Its kernel is precisely u_N and on u_N^⊥ it is between δI and BI with δ=(1−sup_(n≥1)q_n)/h>0 and B=1/h independent of N. This follows directly from the one-factor spectrum (q_n) and positivity, including all spin labels. Compress A to v^⊥ by Π_v A Π_v, where Π_v=I−|v⟩⟨v|. This is exactly the generator of the compressed electric reference Π_v K^⊗N Π_v on that subspace. Put C=⟨u_N,v⟩=c^N and v_⊥=v−C u_N.

For fixed s and all sufficiently large N, the compressed reference has a unique eigenvalue μ∈(0,δ/2): it is the zero of
```
F(t) = −C²/t + S(t),   S(t)=⟨v_⊥,(A|_(u_N^⊥)−t)^−1 v_⊥⟩ .
```
Indeed F is continuous, strictly increasing, from −∞ to a positive value at δ/2 for C small, since ((1−C²)/B≤S(t)≤(1−C²)/(δ−t)) there. The vector e_raw=(A−μ)^−1v lies in v^⊥ at the root and solves the compressed eigen-equation. There cannot be two independent soft eigenvectors since their span includes a vector in u_N^⊥, where the lower bound δ holds. Also
```
(δ/2) C²/(1−C²) ≤ μ ≤ B C²/(1−C²).
```
Thus hard support does not follow from simply compressing away the physical vacuum: the compressed reference has an exponentially soft remainder of the *different* Haar vacuum.

## 3. The unchanged signed stress actually sees the false soft line

The bare-vacuum component of e_raw is −(C/μ)u_N. Its orthogonal remainder has norm at most 2/δ. With e=e_raw/||e_raw||, it follows that
```
|⟨w_N,e_raw⟩| ≥ (C/μ)√N c^(N−1)|d| − (2/δ)||w_s||.
```
The first term is at least const_(h,s)√N, while the second is fixed. Hence the hard-space remainder cannot cancel this signed observation once N is sufficiently large. The corresponding upper estimate uses the opposite triangle inequality. Norms of e_raw satisfy C/μ≤||e_raw||≤ C/μ+2/δ. Consequently
```
|⟨w_N,e⟩|² ≍_(h,s) N c^(2N),
μ ≍_(h,s) c^(2N),
reference inverse-fifth contribution ≍_(h,s) N c^(−8N).
```
If measured with the true native log convention of this reference, its frequency is −log(1−hμ)/h≍μ, so the conclusion is identical. There is no real corresponding soft state in the exact system. A vanishingly small overlap does not make inverse-weighted leakage harmless.

## Decision

Reject bare electric reference compressed onto the interacting vacuum complement as a source-dark construction at growing volume. The magnetic-only and this electric-compression failure have different mechanisms (actual reference threshold edge versus false remnant of a different vacuum); do not add more uncalibrated bare reference variants. A unitary vacuum identification or a rigorously paired form can remove this particular spurious direction, but it does not by itself control the complete long-time signed residual, the connected interacting Wilson response, the spatial continuum, or the finite-temperature near-degeneracies. Reassessment: return to a native vacuum-preserving connected mechanism whose conditional and exterior parts can be bounded together, or establish a local/source-weighted control for an exact dynamical comparison before treating it as physical.

This is distinct from the [unweighted linkwise center projection](2026-12-19-wilson-haar-even-endpoint-loss.md), which loses the actual source under a different projector, and the abstract isospectral comparison, which changes source visibility without an explicit tensor Wilson vacuum. The exact argument uses an extensive gapped control and does not contradict Maxwell or hidden-state obstructions.

[Exact replay](verify-wilson-compressed-electric-vacuum-false-soft-line-2026-12-20.mjs): 10,328 rational assertions for Stieltjes bracketing and tensor overlap scaling, not an actual numerical Wilson spectrum.
