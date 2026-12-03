# Partition-ratio boundary qualification: a sharper certificate and its precision screen

**December 1.** Actual fixed-regulator Wilson transfer identities; not a measured purity, boundary weight, or a physical mass gap. This replaces the [global gauge-tree bound](2026-12-01-actual-wilson-gauge-tree-boundary-certificate.md) by a data-dependent pair of partition functions, then checks whether either resolves the scale of the pilot.

Use the same positive physical Wilson transfer T and open boundary vector v=M·1 as in the [actual open-time pilot](2026-12-01-wilson-open-time-pilot.md). Let Z_k=Tr T^k, O_j=⟨v,T^j v⟩, ρ_k=T^k/Z_k, w_b=T^b v/sqrt(O_(2b)). Two dimensionless ratios, with all common transfer normalizations canceled, are

    P=Z_(2k)/Z_k²=Tr ρ_k²,
    A=O_(2b+k)/(O_(2b) Z_k)=⟨w_b,ρ_k w_b⟩.

Neither requires the top eigenvalue normalization. For ε_b²=e, the squared nonvacuum weight of w_b, P≤p₀ where p₀ is the largest eigenvalue of ρ_k. The elementary inequality A≤1−P e already gives e≤(1−A)/P. There is a sharper screen using both lower and upper evidence on purity.

Let [P_L,P_U] be a certified purity interval with P_L>1/2 and A_L≤A with A_L≥1/2. Since P≤p₀²+(1−p₀)² and P≤p₀, the admissible p₀ lies in [ (1+sqrt(2P_L−1))/2, u ] where u=sqrt(P_U). On the excited subspace ρ_k is bounded above by 1−p₀, so A_L≤p₀(1−e)+(1−p₀)e. The function (p−A_L)/(2p−1) is increasing for p>1/2. Thus

    e ≤ (u−A_L)/(2u−1).

Reject inconsistent certified inputs (for example A_L>u); prefer this or the simpler bound, whichever is tighter with the actual intervals. Even with exact P, sqrt(P) can exceed p₀. The difference to the upper proxy need not be a boundary effect. This certificate cannot guarantee qualification merely by improving Monte Carlo errors.

## Precision compared to the source scale

The earlier unequal-buffer uniform covariance error, in the symmetric case and with the conservative vacuum-centered operator bound M=2 for the plaquette-average defect, gives

    error ≤ 4 [(2 sqrt(2e)+2e)/(1−e) + 8e/(1−e)²].

To certify an error no larger than 10⁻⁵, already the order of the tentative lag-two signal, this sufficient screen requires e≲7.82×10⁻¹³ (ε≈8.84×10⁻⁷). The sharper partition route then needs u−A_L no more than roughly 7.82×10⁻¹³ times (2u−1). This is a precision requirement of **the particular operator-only certificate**, not a necessary physical accuracy for the source error itself. Source-weighted estimates could have a far lower cost.

The two ratios correspond to exact rewiring of two temporal seams on common link Haar variables. For P, joining two k-period replicas by swapping seam destinations gives one 2k period. For A, switch an internal open bond and the closure of the periodic replica to splice the k slices between the same open ends. Ratios are then partition ratios of the respective rewired actions, not values of raw correlators. A separate internal exploratory L=4, β=2.5 forward/reverse direct-swap run saw no action-overlap: forward exponents ranged from about −691 to −527 and reverse-start action differences about 523 to 720. This rules out trusting the direct estimator in that pilot; it is not a rigorous rare-tail estimate or a measured ratio.

A staged positive bridge that replaces temporal factors one at a time has bounded step weights (absolute log change ≤2β), but bounded steps do not establish mixing or the above precision. With 6V=384 temporal factors switched in the two seams at V=64, there is no certified error budget for this operator-only gate. Therefore do not launch full staged calibration on this basis. Related prior methods: [Bennett](https://www.sciencedirect.com/science/article/pii/0021999176900784) and [replica ratio method](https://arxiv.org/abs/1001.2335).

[Fixture](2026-12-01-purity-open-overlap-fixtures.mjs) checked the two ratio bounds over 4,000 finite spectral examples and reproduced the numerical precision threshold. Separate internal review verified the admissible purity branch, monotonic bound and interpretation. **Next:** optimize the actual source-specific correction rather than demand whole-state overlap at an arbitrary operator norm. No purity or a vacuum lower anchor is measured yet.
