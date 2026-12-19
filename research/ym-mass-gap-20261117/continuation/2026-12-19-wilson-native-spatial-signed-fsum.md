# The spatial Wilson mark and the complete signed first moment at the original step

December 19 UTC · Track A C/D1 · actual compact SU(2) Wilson transfer, original integer thermal period N≥2, all common energies. The [native temporal score proof](2026-12-19-wilson-native-score-fsum.md) now has a spatial counterpart. At fixed couplings the volume-normalized complete two-step signed first moment on dimensionless differences (0,1] is bounded independently of spatial volume and N. This is not an inverse moment or a continuum claim.

## 1. Swap the exact magnetic and kinetic factors, not the state

Put A=kW, M=exp(−A/2), K the normalized temporal convolution at z>0, T=MKM and X=K^(1/2)M²K^(1/2)=UTU*, with the same original [positive physical transfer](https://bib-pubdb1.desy.de/record/396349). Use the genuine spatial mark R=A/sqrt(V) in the T frame; R commutes with M. For Z=Tr T^N, f(θ)=Tr T^(N−1) exp(iθR) T exp(−iθR)/Z has the same exact positive spectral double-commutator −f''(0) described in the temporal proof, now with spatial entries R_fi in the T eigenbasis.

On finite-spin vectors put R_±=K^(∓1/2) R K^(±1/2), P=(R_++R_-)/2 and Y=(R_+−R_-)/(2i). Swapping the outer factor yields the exact counterpart

    −f''(0) = Tr[(X^N/Z)(2i[P,Y]−4Y²)].

Indeed [R,[R,T]]=M[R,[R,K]]M, and conjugating the middle expression by K^(−1/2) on both sides gives R_+²+R_-²−2R_+R_-. The trace identity M T^(N−1) M=K^(−1/2) X^N K^(−1/2) is used only as a finite-spin/form identity. It does not give a bounded inverse convolution; the local weighted estimates below justify passage to the original smoothing trace. The 4Y² term is its true positive collective square, not a sum of separate source variances.

## 2. Pay the nonuniform inverse heat factors locally

For the normalized Wilson coefficient k_m=I_m(z)/I_1(z), the [exact score increment](2026-12-19-wilson-native-score-fsum.md) makes I_(m+1)(z)/I_m(z) increasing in z for fixed m. Its limit at infinity is one, so the ratio is at most one. The [Bessel recurrence](https://dlmf.nist.gov/10.29) then gives

    1 ≤ I_m/I_(m+1) = 2(m+1)/z + I_(m+2)/I_(m+1) ≤ 1+2(m+1)/z.

An original plaquette multiplier shifts at most four link labels by one. For each fixed shift, distinct initial joint label subspaces have orthogonal targets. In R_± the potentially unbounded half-ratio factors act **only** on the plaquette's four links; the exterior factors cancel exactly because K is a link product on the ambient space before restricting to Gauss. A product of two such shifted terms therefore has at most eight half ratios, each bounded by the square root of 1+C(m_max+3)/z, where m_max is the largest starting label of the union of the two plaquettes. All products remain finite-shift. If the two plaquettes are disjoint their contribution to [P,Y] vanishes identically.

For an overlapping pair, bound the coefficient magnitude by C(1+(m_max+3)^4/z⁴). The starting and final labels differ by at most two on each link, so the same weight in final coordinates is comparable by an absolute factor. Apply 2uv≤u²+v² on each shift between orthogonal blocks and sum the bounded number of shifts. The resulting quadratic form of 2i[P,Y], per overlapping pair before the k²/V normalization, is bounded in absolute value by

    C [1 + z⁻⁴ Σ_(l in union) (1+C_l)²],

where C_l=−Δ_l in the quaternion metric, with eigenvalue m²−1. This derivation does not replace an interacting matrix element by a raw absolute trace norm of K^(−1/2). The polynomial weighted shifts preserve smooth cores; original K smoothing supplies the finite traces, also for the square of Y, at every finite volume. The signed cross terms are discarded only through the exact *negative* collective square, not through factor independence.

## 3. Local kinetic fourth powers in the original cyclic law

For a local link operator G_l=(1+C_l)² commuting with K and Gauss, cyclicity gives Tr_G(X^N G_l)=Tr_G((e^(−A)K)^N G_l). Insert the derivatives on exactly one temporal kernel, not on both neighboring spatial multipliers. This can be seen by cyclically commuting G_l through the adjacent K and applying the differential kernel before identifying the boundary endpoints. Gauss projection is Haar averaging, and all other kernels and statistical action weights in this trace are nonnegative. With a=Re tr(U)/2 on the one temporal link and D_l=1−a, the normalized single-link k_z kernel is proportional to exp(za); the independent scalar normalizer is unaffected by the spatial derivatives. The quaternion identities Δa=−3a and |∇a|²=1−a² give

    |(1−Δ)^2 exp(za)| / exp(za) ≤ C (1+z⁴D_l²+z³D_l+z²+z)
                                  ≤ C (1+z)^4.

For example Δ exp(za)=b exp(za) with b=−3za+z²(1−a²); Δ² exp(za)/exp(za)=b²+2z∇b·∇a+Δb. Thus ⟨G_l⟩_(X^N/Z)≤C(1+z)^4 uniformly in volume, period and spatial coupling. The sharper displayed bound with actual D_l moments is valid when a separately proved temporal-plaquette estimate is available; no such estimate is assumed here.

There are O(V) overlapping plaquette pairs with bounded multiplicity per link. The k²/V factor, the previous local shift form and the original-law moment give

    0 ≤ −f''(0) ≤ ⟨2i[P,Y]⟩_(X^N/Z) ≤ C k² (1+z⁻¹)^4.

The same bound pays 4⟨Y²⟩, separately or jointly with −f''(0). No global heat trace ratio, high-spin cutoff or absolute-volume eigenvalue is introduced. As in the temporal proof, 1−e^(−(N−1)δ)≥(1/2)(1−e^(−Nδ)) and 1−e^(−δ)≥(1−e⁻¹)δ on 0<δ≤1 turn this into the volume-uniform positive commutator first moment for the actual spatial mark at the original step.

## 4. Complete regulator-level mark and boundary

Write F^±_fi=R_fi ± cosh(δ/2)(U* S_total U)_fi/sqrt(V) for the original full two-step entries (with the normalized temporal score sign as specified in the transfer identity). In the same true Gibbs pair space, the norm from weights w_i(1−e^(−Nδ))δ satisfies the triangle inequality, so either complete signed first moment on (0,1] is at most

    C [k²(1+z⁻¹)^4 + (k+k²)e^(Ck)],

using the exact original temporal estimate and cosh(δ/2)≤cosh(1/2). The full signed entries and their normalization are preserved; no beneficial interference is assumed. To turn dimensionless δ into physical frequency uses 1/h, and physical trace calibration may need further factors. The original continuum problem asks for very different infrared weights, so this volume-independent first moment does **not** close D1, and applies within the available finite regulator/source conventions. The exact Maxwell and gapless controls prevent treating it as mass generation. The next decisive step is a genuine RF/soft-shell upper bound on the retained magnetic/temporal cross contribution or a theorem using actual connected propagation, not further uncalibrated first moments.

[Independent fixture](verify-wilson-native-spatial-signed-fsum-2026-12-19.mjs): 26,449 exact conjugation and shift-majorant checks and 220 separate floating Bessel-ratio identities. Operator-domain, positive-kernel trace and all-volume statements are supplied by the analytic proof, not the fixtures.
