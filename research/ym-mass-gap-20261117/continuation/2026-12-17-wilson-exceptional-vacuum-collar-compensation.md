# The Wilson exceptional vacuum source admits a three-power compensated collar bound

December 17 UTC · Track A C/D1. Actual compact SU(2) Wilson spatial Hamiltonian and original vacuum at a fixed regulator. The [previous patch estimate](2026-12-17-wilson-local-excess-stress-hessian-debit.md) controlled a local exceptional curvature term with no physical frequency factor. The following gives a genuine inverse-fifth estimate for a **compensated** part of the original magnetic representative. The correction is forced, has an explicit collar support, and is not discarded.

## 1. The actual interacting Dirichlet floor

Let A=H−E₀, a=(2κ)⁻¹, Ω=ψ the true normalized vacuum on the full compact product of link spheres. For a specified fixed-cardinality set S define D_S=W−min_{q_S}W as before, and take the cylinder O={D_S>τ/4} for fixed τ>0. If the high event is empty the claimed contribution is zero. Choose smooth gauge-invariant multiplication cutoffs β and χ, 0≤β,χ≤1: β supported in D_S≥τ, χ supported in D_S≥τ/2 and identically one on a neighborhood of the support of β, with derivative support in the collar τ/2≤D_S≤τ. One concrete construction is to heat-smooth D_S on only the fixed incident link stencil to sup error <τ/100, then use one-variable cutoffs with strict level margins. The finite product heat semigroup preserves gauge invariance because gauge transformations are isometries; derivatives to any fixed order admit uniform bounds over the compact fixed stencil for fixed τ. This construction does not assume the conditional minimizer is smooth.

Adjoin all differentiated stencil links of χ to the active set J which contains S. Its size remains bounded in terms of the patch geometry. The original split above the exact exterior bottom E_J gives
`A ≥ −aΔ_J + κD_J − (E₀−E_J)`.
The normalized compact lift already proves the debit E₀−E_J≤C κ^(1/3)log(2+κ)^(2/3) independently of surrounding volume. Since D_J≥D_S, for κ sufficiently large the Friedrichs Dirichlet operator A_D on O satisfies
`A_D ≥ g I − aΔ_J` in forms, where g=κτ/8, interpreting the derivative term on Dirichlet form vectors. Dirichlet form vectors are extended by zero from O. This step uses the full interacting Hamiltonian; it is not a cell Hamiltonian with a frozen exterior or an electric truncation. Gauge invariance of O and H preserves the Gauss space.

## 2. A real transition estimate with exact collar balance

For a bounded plaquette packet P of fixed size set M_P=(2κ/√V)Σ_{p∈P}w_p, the original rest-source normalization, and let f=β M_P Ω. Its norm satisfies
`||f|| ≤ C κ V^(−1/2) exp(−cκ)`
by the already proved weighted heat estimate on the actual exceptional event. Use ordinary vacuum expectations; no thermal-to-vacuum conversion is implicit. Set u_i=A_D^(−i)f for i=1,2,3 and b_i=[A,χ]u_i extended by zero outside O. On the interior A u_i=u_(i−1), u_0=f, distributionally. These u_i are smooth in the interior by elliptic regularity; smooth compact interior cutoff χ ensures χu_3 is in the domain of A³. There is no boundary regularity assumption on O. The multiplier commutator is `[A,χ]=−a(Δχ+2 ∇χ·∇)`, since the magnetic potential commutes with χ. Thus each b_i is exactly supported in the collar. Its propagated terms below stay smooth and supported in that configuration-space collar, since A is a local differential operator in link variables (this is not real-time support).

The exact localized identity is
`A³(χu_3)= f + b_1 + A b_2 + A² b_3.`
It follows by three applications of the product rule, with χ f=f. The familiar one-resolvent geometric identity is the precedent (e.g. [Germinet–Klein, Eq. (2.36)](https://www.math.uci.edu/~mathphysics/preprints/winter2012/FGerminet_AKlein.pdf#page=14)); the input here is the compact Wilson conditional excess and vacuum-relative exterior floor. No claim of an original abstract resolvent identity.

Write f_comp for the left side. Its **actual physical** vacuum-to-excitation spectral weight on [η,2η] is at most
`||1_[η,2η](A) f_comp||² ≤ (2η)^6 g^(−6)||f||²`.
The whole positive inverse-fifth integral of this compensated source on (0,1] is at most `g^(−6)||f||² ≤ C κ^(−4) V^(−1)e^(−cκ)`, after adjusting constants. Indeed if dν_v is the physical A spectral measure of v=χu_3, dν_{f_comp}=ω⁶dν_v; on (0,1] its inverse-fifth integral is ∫ω dν_v≤||v||². There is no infrared division estimate for an arbitrary unbalanced f. A two-power compensation would leave an inverse-first debit for v, so the third inverse here is substantive.

The actual collar terms also admit separate operator-to-vector budgets, without differentiating f in all spectator links. The Dirichlet floor yields
`||u_i||≤g^(−i)||f||,  a||∇_J u_i||²≤<u_i,A_D u_i>≤g^(1−2i)||f||².`
With ∇χ supported in J this gives `||b_i||≤C_τ κ^(−i)||f||`. Consequently on a real shell the **actual original exceptional vector** differs from the negative leading collar vector by at most
`||1_[η,2η](A)(f+b_1)||≤ C_τ[ηκ^(−2)+η²κ^(−3)+η³κ^(−3)]||f||`.
If retaining the first two collars too, the error gains a second power; retaining all three gives the cubic bound above. This is an exact signed balance on one localized configuration cylinder, not an estimate for a connected covariance of many collars. Because the angular/exterior law is not replaced, the result makes explicit where the ordinary-edge debt has moved.

## 3. Limit and falsification

There is no proof that b₁ alone has an inverse fifth or that different patch collars cancel when summed. Even a gapped exterior floor plus a tiny source norm is not enough: a positive spectral line of weight ε₀² at arbitrarily small positive ω satisfies that absolute norm bound but contributes ε₀²ω⁻⁵. This is compatible with the established log-soft and Maxwell controls. No approximate spectrum, perimeter-relative normalization, or replacement of the retained space is used. Fixed-size small-excess coherent regions, arbitrary common thermal energies, physical refinement and the full normalized trace remain unpaid. The exact remaining issue is now the connected contribution of the leading collar and ordinary retained source, not whether the high-excess piece can be given a frequency power when compensated. Do not label the artificial corrected component as the original complete source or take an uncontrolled sum over all patches.

[Independent Laurent fixture](verify-wilson-exceptional-vacuum-collar-compensation-2026-12-17.mjs): 47,836 exact commutator, nesting and inverse-power checks. The analytic Wilson floor and Dirichlet regularity are not simulated.
