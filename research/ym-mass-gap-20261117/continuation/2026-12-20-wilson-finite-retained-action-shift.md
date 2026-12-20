# Finite dense shifts of the native retained Wilson action

Track A B/C/D1 · original isotropic compact SU(2) Wilson law on the periodic four-torus, each length a multiple of eight. This replaces the [integrated Hessian estimate](2026-12-19-wilson-retained-action-hessian.md) by a **finite source-weighted comparison** for the center-integration part of the retained action. It includes arbitrary coherent and dense link rotations, arbitrary affine sign fibers, and actual trace-zero crossings. It does not control the ordinary adjoint contribution or long-distance decay.

## Finite nonlinear difference without a smooth chart restriction

Let P be the original Wilson law, Q its projection to all SO(3) links, and S_eff the negative logarithm of the density of Q against product projected Haar (an additive constant is immaterial). Let S_abs(Q)=beta sum_p (1−|z_p|), with z_p=tr(U_p)/2 for any lift. Put Ucorr=S_eff−S_abs. For a sign-equivariant transformation Φ of the lifted links, mapping each fiber bijectively onto the target fiber, suppose |z_p(Φ L)−z_p(L)|≤h_p for every lifted configuration L. The intended example is simultaneous fixed right translations of any set of links on the full lattice. These are Haar preserving on both lattices and sign equivariant; a telescoping product bound gives h_p at most the sum of the quaternion chord lengths of the four link rotations. No commutativity of rotations, perturbative truncation, or exceptional ancestor hypothesis is used. Write h=max h_p<1, omitting unchanged faces.

Using the exact [periodic center lift](https://arxiv.org/abs/hep-lat/0009011), change the finite lift index by Φ inside the target density (no change of base integration variable is needed). If U=Ucorr(ΦQ)−Ucorr(Q), then
`exp(−U)=E_P[exp(−D) | Q], D=beta sum_p [(|z_p'|−z_p')−(|z_p|−z_p)].`
Each summand vanishes if z_p>h_p, including positivity of z'_p there; otherwise its absolute value is at most 2 beta h_p by the global Lipschitz constant of x↦|x|−x. In particular crossing z=0 is paid by an original low signed plaquette, and no common sign-coset chart for the endpoints is required. Thus
`|D|≤2 beta sum_p h_p 1_{z_p≤h}.`
From Jensen, |log E exp(−D)|≤log E exp(|D|) (the lower bound uses E|D|≤log E exp |D|). For any real r≥1 another Jensen gives
`E_Q exp(r |U|)≤E_P exp(2r beta sum_p h_p 1_{z_p≤h}).`

## Use the actual Wilson rare-event moment at finite amplitude

Color plaquettes by their anchor modulo four and their six orientations, K0=1536 colors. Within a color, the probability of simultaneous flags z_p≤h on any set J of distinct faces is at most u_h^|J|, where
`u_h=min(1,C beta^1536 exp(−beta(1−h))).`
Indeed shift the side-four blocks so all anchors of the chosen color lie one unit inside their respective tiles. The reflection-invariant block flag is that at least one strictly interior face satisfies the threshold; all-block dissemination forces ≥(1−h) deficit per block. The original partition lower bound and integer-plane reflections are exactly those in the [ambient sign bound](2026-12-19-wilson-ambient-sign-screening.md); compare the general chessboard argument in [Biskup, Theorem 5.8](https://arxiv.org/abs/math-ph/0610025). The constant is uniform in h∈[0,1). The colors need not be independent.

Expand the product of positive factors within each color using this joint bound, then use Hölder across the K0 colors. The result is
`E_Q exp(r |U|) ≤ exp B_r,`
`B_r=K0^(-1) sum_p log[1+u_h(exp(2r K0 beta h_p)−1)].`
This estimate depends on the size of the perturbed face set, not on an all-lattice requirement that no plaquette be exceptional. For a test weight F of either sign, q conjugate to r, this implies
`E_Q |F| |exp(±U)−1| ≤ ||F||_q (exp B_r−1)^(1/r),`
using (exp(x)−1)^r≤exp(rx)−1 for x≥0. Thus if R is the true retained density ratio at Q and R_abs=exp(−(S_abs(ΦQ)−S_abs(Q))), this bounds the actual relative discrepancy R/R_abs−1 against source weights in a stated norm. To bound an absolute multiplier difference, one must use weight |F|R_abs; that weight is **not** claimed bounded independently of the shift. When Φ is a fixed right translation, the same theorem holds for the inverse map with the same h_p, but those two average bounds are each under the actual unshifted Wilson marginal, not a pointwise or uniform conditional comparison.

When beta h→0 at fixed r, B_r≤C_r u_h beta sum_p h_p. For example, on a bounded physical four-volume, a certified uniform h_p=O(a^alpha), alpha>0, and beta=c log(1/a) give B_r=O(a^(c+alpha−4) polylog(1/a)); sufficient only if c+alpha>4. Nonuniform support or envelopes use the displayed actual sum. No such envelope or coupling slope is asserted for generic physical coherent configurations; even a vanishing bound must still pay the source norm/normalization. This is a quantitative finite estimate on the actual rare lift contribution across a dense change, not simply a vanishing derivative, a small total-variation claim, or evidence of small relative raw-loop error.

## Falsification and next step

[Exact replay](verify-wilson-finite-retained-action-shift-2026-12-20.mjs): 73981 exact checks, testing the piecewise-linear crossing cost and dependent-color moment calculation separately. The Wilson action and chessboard step are analytical, not numerical simulation. This bound contains no separation decay in the absolute-trace action, and the retained source could carry all the soft weight, as in Maxwell with no lift correction. It does not infer a gap from the estimated ratio, exclude log-soft and hidden channels, or pay long-time and physical normalization costs. Do not iterate center corrections alone: the next target is an interacting normalized connected estimate for the unchanged dominant retained action/source.
