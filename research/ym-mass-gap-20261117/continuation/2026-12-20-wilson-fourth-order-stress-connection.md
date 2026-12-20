# The fourth-order scalar mark has no moving-band connection debit

Track A C/D1 · December 20 UTC. This is an exact perturbative reduction for the original anisotropic compact Wilson transfer on a fixed even periodic cubic slice at fixed positive electric coupling. It removes one previously uncomputed fourth-order term in the marked band. It does not bound the missing coefficient or close an infrared moment.

## 1. The second-order frame connection vanishes

Keep all conventions of the [unchanged scalar mark calculation](2026-12-20-wilson-plaquette-band-stress-selection.md). Thus T=exp(sV/2) Kβ exp(sV/2), D=L T, L=−β∂β−s∂s; P is the unperturbed first plaquette-band projection, λ its positive isolated eigenvalue, and U=P_s P(P P_s P)^(-1/2) the canonical isometry on Ran P. Use the exact center sign flip on the even lattice; H=U*TU and B=U*LU are even in s. Write U=P+sW+s²Z+O(s³), where P identifies the domain with its initial image and P W=0. Canonical polar transport makes P*U positive, so the isometry relation gives P*Z=−W*W/2. Consequently the coefficient of s² in B is exactly

    B₂ = ½[W*L₀W − (L₀W)*W],       L₀=−β∂β.

In particular the terms from −s∂s cancel by normalization; no unknown Z is left. Differentiating the invariant spectral space at s=0 gives
    W=(λ−Kβ)^(-1) Q (VKβ+KβV)P/2 = fβ(Kβ) Q V P,
    Q=1−P,   fβ(k)=(λ+k)/(2(λ−k)).
Both fβ(Kβ)Q and its β derivative are selfadjoint and commute. Indeed the electric convolution stays diagonal in the same link representations under β variation, including after imposing Gauss invariance. Equivalently, the derivative is obtained by differentiating the real scalar multipliers on the common electric decomposition. The first-band isolation provides a neighborhood of β where these multipliers and their derivatives are bounded on Q. Thus W*L₀W is selfadjoint, and B₂=0. Parity and B(0)=0 now give **B=O(s⁴)**, not only O(s²). Since H=λI+O(s²), the exact identity U*DU=L H−[H,B] gives **[H,B]=O(s⁶)**. This conclusion uses the symmetric Wilson halves and the common electric eigenbasis; a generic moving scalar-eigenspace with parameter-dependent eigenvectors does not allow the same step.

## 2. A single intrinsic fourth-order test

Let H=λI+s²(dI+J Adj)+s⁴C+O(s⁶), with J>0 as in [the actual hopping calculation](2026-12-20-wilson-magnetic-plaquette-band-hopping.md). Subtract the affine function of H matching the terms through s², with slope c=−2−βJ'/J. The operator remainder is then

    s⁴ R + O(s⁶),       R= −(4+β∂β)C − c C
                         = −J (2+β∂β)(C/J).

For distinct adjacency eigenvalues α≠α′, let Eα,Eα′ be the corresponding fixed projections. The spectral blocks of the actual transfer with second-order labels α,α′ converge in norm after transport to these projections (apply finite-dimensional isolated spectral perturbation to (H−λI−s²dI)/(s²J)). Dividing the distinct-block marked operator by s⁴ therefore converges to Eα R Eα′. The positive-frequency midpoint factor converges to 1/(λ√V_s) in the same convention. Both assertions concern entire blocks, not a freely rotating vector within one degenerate block.

For these quadratic-splitting pairs, fourth-order cancellation holds on a β interval **if and only if** each Eα(C/J)Eα′ is β^(-2) times a constant operator on that interval. This is a test on the actual fourth-order hopping, rather than a second evaluation of the stress operator. It says nothing about splits inside one repeated adjacency eigenvalue; their frequencies can be smaller than s²/h.

## 3. Exact limit of what the cancellation implies

Positive transfer, parity, the scalar symmetry on a multiplicity-two block, and a hard vacuum gap do not force R to vanish. For a two-branch comparator use vacuum eigenvalue one and independent block H=(1/2)I+s² diag(0,1)+s⁴[[0,1],[1,0]], at 0<|s|≤1/2, and D=−s∂s H. One can give the two branches identical symmetry labels, and the sign symmetry acts as −I on the band. H lies strictly between 0 and I; the vacuum is uniformly isolated. Nevertheless [H,D]_12=2s⁶ exactly and the absolute off-diagonal D entry in the true energy basis is 2|s|⁴/sqrt(1+4s⁴). The energy difference is asymptotic to 2s²/h. At any fixed period N there is positive forward thermal weight and the band's inverse-fifth term diverges like |s|^(-2) as s tends to zero at fixed h, up to finite nonzero N- and h-dependent factors. This is not a Wilson lower bound, not a vacuum divergence, and not evidence against a physical gap. It falsifies an argument from the second-order cancellation alone. The midpoint factors stay finite here and do not cure the divergence.

At fixed regulator and for well-separated second-order labels, the actual Wilson band's vacuum-relative thermal weight carries a uniform exp(−γNh) factor for sufficiently small s and some γ>0, because the unperturbed whole band is strictly above the simple vacuum. The vacuum-normalized heat trace denominator is at least one, so no small-full-heat-trace assumption is needed for this limited upper bound. At fixed spatial size and h the quadratic-splitting inverse-fifth contribution is at most a finite constant times |s|^(-2) exp(−γNh). One can pay this piece along γNh≥(2+ε)log(1/|s|), but this is neither fixed original-period control as s→0, control of unresolved degenerate splits, nor volume or physical-coupling uniformity. The Maxwell and hidden-state obstructions remain in force; neither the real low-energy stress spectrum nor the physical source calibration follows from a selected isolated band.

**Verification:** analytic differentiation and polar transport; the [exact arithmetic replay](verify-wilson-fourth-order-stress-connection-2026-12-20.mjs) checks 65,703 normalization, commutator and positive-comparator assertions without solving the full Wilson spectrum. Main, companion, and manuscripts unchanged. Next test only if decisive: compute an actual connected component of Eα(C/J)Eα′ whose coupling dependence can disprove fourth-order cancellation, or pivot to a source-weighted physical comparison rather than extend finite-band Taylor orders.
