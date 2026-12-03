# A rank-stable local contrast for the signed Wilson cross-cut source

Track A. The [finite Ky Fan test](2026-12-03-native-signed-cross-cut-ky-fan-bound.md) is only a one-sided global certificate; diagonal changes can inflate it. This uses a window-local subtraction that exactly removes such changes and whose digitization error does not have a rank multiplier, provided the same two spectral windows can be certified. It is not an estimate of infrared smallness.

## A false positive in the genuine compact Wilson model

Use the [actual compact 2D Wilson circle](2026-12-03-compact-2d-plaquette-source-bohr-control.md) with L spatial links and D true steps on the original blank. Write λ_n=r_n^(LD) for its transfer spectrum. For a local single-plaquette multiplication mark Re Tr U/2, the signed half-kernel is diagonal: B_n=λ_n h_n. Differentiate its exact normalized character coefficient, keeping the unmarked vacuum normalization fixed. For the inserted plaquette the ratio is
```
h_n=∂β log(I_(n+1)(β)/β)=n/β+I_(n+2)(β)/I_(n+1)(β).
```
At fixed β>0, large-order Bessel asymptotics give h_(n+1)/h_n→1 and λ_(n+1)/λ_n→0. This follows directly from the Bessel series, whose leading term is (β/2)^ν/Γ(ν+1) times 1+O_β(1/ν), and its derivative recurrence. Subtracting any scalar mark does not change these limits. Let rank r=n+1 and t_n=2/h_n for n large. In the pencil T−t_n B the diagonal value at label n is −λ_n, and at n+1 it is asymptotically −λ_(n+1)>−λ_n. In the Ky Fan variational sum for the minus test, replace label n by n+1; in the plus test use the original rank-r subspace. The combined excess is at least λ_n−(2h_(n+1)/h_n−1)λ_(n+1)>0, even for arbitrarily small t_n. Yet **every** off-diagonal matrix element is zero. This countercontrol concerns growing absolute-energy rank; it does not assert close physical Bohr gaps in this 2D model.

## Remove the false mechanism, with two-sided finite bounds

Fix two disjoint finite physical spectral windows P,Q of T=A^D on opposite sides of one cutoff. Use either selfadjoint part B of the exact signed half-kernel W as in the prior note. Compress to H_W=Ran(P+Q) and choose a scalar cut transfer value λ*. Write
```
D₀=(P+Q)(T−λ*)(P+Q),  B_d=PBP+QBQ,
Y=D₀+t B_d,           E=t(PBQ+QBP).
```
Here Y is block diagonal and E block offdiagonal in exactly the declared windows. For μ>0 put f_μ(x)=sqrt(μ²+x²) and
```
L_μ(Y,E)=Tr[f_μ(Y+E)−f_μ(Y)]  (trace only on the selected windows).
```
The first derivative at E=0 vanishes since f_μ'(Y) is block diagonal. In an eigenbasis at any intermediate point the trace Hessian weights |E_ij|² by the divided differences of f_μ', with diagonal limits f_μ''. These are between 0 and 1/μ globally; if ||Y||+||E||≤μ, they are at least 2^(−3/2)/μ along the path. Integrate with weight 1−s. As ||E||₂²=2t²||PBQ||₂², this proves
```
2^(−3/2) t² ||PBQ||₂²/μ  ≤  L_μ(Y,E)  ≤  t² ||PBQ||₂²/μ .
```
There is no diagonal reordering term, global Ky Fan rank, or division by a microscopic gap. If E=0 the contrast is exactly zero at arbitrary tilt, including in the actual 2D control above. The two Hermitian parts retain both orientations of the original signed W by the same parallelogram identity as before. Normalize after the two-block calculation by the original Z_N.

## Perturbation bounds without a rank factor

On identified identical windows, write HS norm as ||·||₂. With Y fixed and two offdiagonal E,E', the spectral expansion in eigenbases of the two matrices proves ||f_μ'(U)−f_μ'(V)||₂≤||U−V||₂/μ. Along the segment E_s the derivative tested on E'−E can subtract f_μ'(Y) exactly. Integrating yields
```
|L_μ(Y,E')−L_μ(Y,E)| ≤ (||E||₂+||E'||₂)||E'−E||₂/(2μ).
```
With E fixed and two block-diagonal Y,Y', integrate the derivative along their join using
```
f_μ'(x)=(2/π)∫_0^∞ x/(x²+μ²+s²) ds .
```
For v=sqrt(μ²+s²), x/(x²+v²) is the half sum of the two resolvents at ±iv. The resolvent difference contains one linear offdiagonal term (its trace against the diagonal direction Y'−Y is zero) and the second-order remainder R_Y E R_(Y+E) E R_Y, of trace norm at most ||E||₂²/v³. Since ∫_0^∞v^−3 ds=1/μ², this gives
```
|L_μ(Y',E)−L_μ(Y,E)| ≤ (2/π)||E||₂²||Y'−Y||/μ² .
```
These compare two probes *on common windows*. They do not prove hard energy-window projections stable across approximants if their endpoints contain unresolved spectral weight. Covers or separately certified windows are still needed to turn this into a physical split test.

Both estimates and the comparison constants passed [384 finite tests](verify-native-pinched-spectral-contrast.mjs) and independent internal review. The contrast is equivalent up to constants to the desired local cross weight, so it supplies a stable way to test a proposed interacting bound, **not** that bound. The actual interacting problem is to control this source weight inside nearly degenerate neutral windows or use a distinct physical mechanism; no third angular or global-tilt variation pays it. Missing inverse moment and mass gap remain open.
