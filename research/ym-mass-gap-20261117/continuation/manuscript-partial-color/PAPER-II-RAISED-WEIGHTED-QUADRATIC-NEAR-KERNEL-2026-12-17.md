# Quadratically many unstable directions in the raised and positively weighted eleven-cut frame

Track B · exact base 97949a8577d9af5fed352ba96fe525edfa1e9b21 · additive proof companion; manuscript and readiness B unchanged.

**Theorem.** Use Paper II B.2's actual eleven cuts at literal quarter, on highest weights (X,Y,a,b,c,d)=(n,n,n+2δ,n,n,n+2ε), with q=floor(n/8), 0≤δ,ε≤q. Give each cut e an arbitrary strictly positive weight w_e, possibly n-dependent, and set F_w=sum_e w_e P_e on the actual invariant space. For every fixed 0<γ<log(9/7)/4 there are c_γ,C_γ>0 and n_γ independent of both raises and all weights such that at least c_γ n² **strictly positive** eigenvalues of F_w are at most C_γ n exp(-γn)||F_w|| for n≥n_γ. More explicitly the count is at least (d_n+1)(n-5q-2+2max(δ,ε)), with d_n=floor(θ n) for a sufficiently small fixed θ>0 selected below. One can replace the factor ||F_w|| in the upper estimate by min(w_Xb,w_Xc). This is a metric statement about the actual nonzero spectrum, not a dimension change or a physical energy estimate.

## 1. Pair concentration in a whole polynomial subspace

Choose the unraised active triple (X,b,c), total spin j=n/2, with P=P_Xb, Q=P_Xc. In this Racah multiplicity space the Q-basis nodes are x_i=i(i+1)/(n(n+1)), i=0,...,n, and squared spin-zero amplitudes p_i=(2i+1)/(n+1)². The degree-q P-range is exactly the set of vectors with coordinates U_(0i) G(x_i), deg G≤q, by the [prior actual Racah row and recurrence](PAPER-II-ADJACENT-CUT-HEUN-PRIORITY-AND-CHEBYSHEV-2026-12-17.md). Keep both triple recouplings in the original SU(2) norm.

Fix 0<α<1/8 and d=floor(θn), with 0<θ<min(α/8,1/8). For all sufficiently large n, d≥1. Put u=x_(q+1) and
    G(x)=T_(q-d)((2x-1-u)/(1-u)) h(x),   deg h≤d.
This defines a (d+1)-dimensional subspace of P, since multiplication by a nonzero polynomial is injective and evaluation on n+1 distinct nodes is injective on degree≤q. All nodes omitted by Q have Chebyshev factor at most 1 in absolute value.

Pick the d+1 low nodes with indices i_l=ceil(αn/2)+l floor(αn/(4d)), 0≤l≤d. For large n they lie between αn/2 and αn, entirely within Q, have p_i≥α/(4n), and satisfy |x_(i_l)-x_(i_k)|≥α²|l-k|/(16d). Indeed the integer stride is at least αn/(8d), and i_l+i_k+1≥αn. On [0,1], the absolute numerator of each Lagrange basis polynomial is at most one, and its denominator is at least (α²/(16d))^d l!(d-l)!. Thus
    ||h||_[0,1] <= (32e/α²)^d max_l |h(x_(i_l))|.
Here we sum the actual basis bounds using 2^d/d! and d!≥(d/e)^d. No approximation of the Racah weights by a continuum norm is used.

Use A_α=arcosh[(1+1/64-2α²)/(1-1/64)]>0. At every selected low node the magnitude of the Chebyshev factor is at least c_α exp[(q-d)A_α]. In fact u=1/64+O(1/n), selected x_i≤α²+O(1/n), and arcosh is smooth at the fixed strictly exterior endpoint. Test the norm at the selected node maximizing |h| and bound the omitted norm by (sum p_i)||h||². Uniformly over this entire subspace, the squared leakage ratio is bounded by
    C_α n exp{ -2(q-d) A_α + 2d log(32e/α²) }.
As α↓0, A_α→log(9/7). Choose α and then θ small enough that
    A_α/4 - 2 θ [A_α + log(32e/α²)] > γ.
Floors cost only a fixed factor. The min-max principle applied to P Q P now supplies d+1 orthonormal eigenvectors v_i of P Q P with λ_i∈[1-C_γ n e^(-γn),1]. For n large, w_i'=Q v_i/sqrt(λ_i) are orthonormal and <v_i,w_j'>=δ_ij sqrt(λ_i). This latter diagonal relation is needed for the weighted full-frame count; bounding one chosen vector or multiplying individual estimates would not suffice.

## 2. The raised spectator and exact coordinate exclusion

The active triple is coupled to spectator triple (Y,a,d) at the same total j and then to the unique normalized singlet. This is an isometry between the product of the two multiplicity spaces and its image; there is no factor 2j+1. On the spectator multiplicity space take W to be the intersection of the three kernels of projectors onto
    J_Ya ≤ q,   J_Yd ≤ 2q,   J_ad ≤ 2q.
These pair projectors preserve the total spin, but need not commute. In each pair-coupled basis the intermediate spins occur once. Write Δ=max(δ,ε) and h_0=|δ-ε|. For Ya and Yd the allowed integers are Δ,...,n+min(δ,ε); for ad the range is h_0,...,n. This follows by intersecting the pair triangle with the triangle for coupling to the remaining carrier and total j. Spectator dimension is n+1-h_0 and the three low projector ranks are q-Δ+1, 2q-Δ+1 and 2q-h_0+1. Subtract their sum to obtain
    dim W >= n-5q-2+2Δ.
This is a lower bound, not a claim that their images are independent.

At a domain coordinate e the projection of the unweighted relation kernel lies in sum_(f≠e) (U_e ∩ U_f), by the actual degree-one exactness of the [B.2 matching complex](PAPER-II-ELEVEN-CUT-ASSEMBLED-B2-2026-12-16.md), not from pair dimensions alone. For Xb the four disjoint partners are Ya,Yc,Yd,ac; for Xc they are Ya,Yb,Yd,ab. The adjacent partners have zero intersection by the literal bracket powers at the common slot, also when a or d is raised. The disjoint partners Ya and Yd directly violate the chosen high masks. For Xb paired with Yc (or Xc paired with Yb), the remaining disjoint pair is ad; for Xb paired with ac (or Xc paired with ab), it is Yd. In either case the first two disjoint pair spins are at most q; total singlet forces their third pair spin to be at most 2q. The masks therefore yield orthogonality in the full invariant space even if the cross pair itself does not preserve the selected triple-spin fiber. Distinguish the cut Yd≤q from the required third-pair threshold Yd≤2q.

## 3. Weighted reduction and exact multiplicity

Use the full weighted addition map L_w(z)=sum_e sqrt(w_e) z_e with domain the orthogonal direct sum of the actual soft ranges. Its kernel is obtained from the unweighted kernel by invertible componentwise scaling. Therefore the exact coordinate-orthogonality argument stays true on (ker L_w)^perp for every choice of positive weights, not just symmetric ones. For each i and ψ∈W, place v_i⊗ψ/sqrt(w_Xb) at Xb and -w_i'⊗ψ/sqrt(w_Xc) at Xc, all other entries zero. Their domain norm squared is (1/w_Xb+1/w_Xc)||ψ||² and their image norm squared is 2(1-sqrt(λ_i))||ψ||². Over distinct i and orthogonal spectator vectors both domain and image vectors are orthogonal by the actual paired eigenvectors from §1. Consequently the whole (d+1)dim W-dimensional space has Rayleigh ratio at most
    2 C_γ n exp(-γn)/(1/w_Xb+1/w_Xc)
    <= 2 C_γ n exp(-γn) min(w_Xb,w_Xc).
The reduced operator L_w*L_w is strictly positive, so min-max counts only truly positive eigenvalues. Its positive spectrum agrees with F_w=L_w L_w*. Also ||F_w||≥min(w_Xb,w_Xc) since the two projected ranges here are nonzero. This is conditioning relative to the same weighted operator, not to an unweighted comparison. It does not require the weights to be bounded above or below across n.

## 4. Relation to existing results and limits

The [equal-label full-kernel lift](PAPER-II-ELEVEN-CUT-REDUCED-CONDITIONING-2026-12-17.md) certifies linear multiplicity at the endpoint rate, using one witness. The [unequal-frame bound](PAPER-II-UNEQUAL-FULL-FRAME-2026-12-16.md) gives an independent weaker exponential scale and a reweighting obstruction; the [near-sharp multiplicity note](PAPER-II-NEAR-SHARP-MULTIPLICITY-RATE-2026-12-16.md) gives a larger cubic count at a lower certified rate. These counts are not additive. The new tradeoff is quadratic multiplicity at every strictly subcritical rate up to log(9/7)/4, uniform on both actual raises and arbitrary scalar reweighting. It does not reach the endpoint for quadratic multiplicity.

[Grünbaum–Vinet–Zhedanov, §5 (5.11)–(5.34)](https://arxiv.org/pdf/1711.07862#page=11) treats the two spectral cuts of a bispectral pair, with the commuting Heun reduction. This applies to the active pair and is classical; it does not supply a third-pair orthogonality criterion for a weighted eleven-cut relation quotient. The [Maszczyk distributive-lattice theorem and corollary](https://arxiv.org/pdf/0811.3997#page=3) use distributivity to prove complex exactness; B.2 verifies its actual graph's relation condition, and neither exactness alone nor ordinary principal-angle algebra determines the exponent or count. No worldwide novelty or external referee verdict is asserted. Preserve the original paper, B.2 rank claim and its dependency scope. Do not extrapolate to all 25 cuts, enlarged thresholds, arbitrary labels, or physical excitation energies.

[Independent finite controls](verify-raised-weighted-quadratic-near-kernel-2026-12-17.mjs) recover the spectator ranks from literal doubled-spin triangles, inventory every eligible partner/remaining pair, directly check the finite interpolation geometry and exponential margin for one explicit parameter choice, and verify the weighted orthogonal min-max algebra. These are not substitutes for the characteristic-zero proof or for external review.
