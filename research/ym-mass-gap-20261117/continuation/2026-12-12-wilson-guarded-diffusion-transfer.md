# The complete original Wilson transfer survives confined diffusion at the diffusive guard scale

December 12, 2026 UTC · Track A C/D1 · base 0d99a1244c502f9934dd0d2c8ec555d50d9137e8 · research only.

**Result.** An arbitrarily long diffusion confined to a guarded time slab leaves **every supported matrix entry** of the original signed Wilson insertion unchanged. For sources a lattice distance d from its inactive edge, the full unconfined Wilson diffusion approximates this representative at time t with an explicit norm error of order \(t^{3/2}\exp[-c\min(d,d^2/t)]\) times its true gradient budget. Thus at fixed physical guard one may bound any original positive source Bohr window by the **full original-law** diffused source at \(t\asymp a^{-2}/\log(1/a)\), with an arbitrarily small prescribed absolute mesh error after calibrating the real source. Earlier exact discrete sweeps gave only order \(a^{-1}\) before reaching the guard. The unrestricted auxiliary semigroup is not itself a new path insertion. Its remaining late norm is not estimated here.

## 1. Exact preservation, without freezing the whole path or changing the transfer

Use the original isotropic compact four-dimensional SU(2) Wilson measure μ on a finite nonaliasing periodic lattice, generator \(A=\sum_e A_e=-\beta^{-1}\Delta+\nabla S\cdot\nabla\), and actual positive physical transfer \(T\). Pick a bounded smooth real gauge-invariant path source F whose stencil is inside an original h-step marked block, and choose strictly positive blank guards at both ends. The original periodic lattice has N>2h steps for the two reflected blocks, with disjoint support and genuine blank paths as in the [prior bath null](2026-12-10-native-wilson-bath-sweep-null.md). F may be the complete pinned scalar, including its electric and magnetic components and its exact cutoff normalization; do not replace it by a site or instantaneous mark.

Let S be a set of raw links inside that time block, such that their complete incident plaquette stars stay inside its guarded interior. Use \(A_S=\sum_{e\in S} A_e\) and \(P^S_t=e^{-tA_S}\), with the exterior held fixed. The Wilson drift inside S includes every true face meeting it. Given the exterior this is precisely its original compact conditional diffusion; each fiber is reversible and preserves the conditional Gibbs law. It is not run on a new marginal. If \(u_t=P^S_t F\), its exterior dependence is contained in the union of F's support and the stars of S: the fiber generator involves no other coefficients. Smooth dependence on exterior follows by differentiating the compact parameter-dependent heat equation, or by difference quotients and the contraction Duhamel formula used below. Gauge covariance of the conditional metric and Wilson weight preserves gauge invariance.

Reflect at the block's initial integer slice, writing \(\vartheta\) for path reflection. Active S and \(\vartheta S\) are separated by the declared blank guards and no plaquette meets both. Given the full complement of their union the two interiors are therefore independent in the actual original law, though each interior has all its genuine interactions. The observable \(R=F-u_t\) and its reflection are conditionally centered there, by fiber invariance and the separate supports. Thus
\[
 E_\mu[R\,\vartheta R]=0
 =Z^{-1}\operatorname{Tr}\big(T^{N-2h}L_R^\dagger L_R\big),
 \qquad Z=\operatorname{Tr}T^N .
\]
The second equality is the original guarded two-block transfer, with the adjoint for the opposite path orientation, not an assertion of positivity of R. Its right side is the squared norm of \(Z^{-1/2}L_R T^{(N-2h)/2}\). The range of the positive blank heat is dense in the positive spectral support E_+ of T. Consequently
\[
 \boxed{\quad E_+ L_F E_+=E_+ L_{P^S_t F} E_+\quad(t\ge0).\quad}        \tag{1}
\]
This extends the exact *supported* comparison to arbitrary diffusion time on the fixed slab without iterating an effective induced action. It applies separately to every permitted spatial translate. If one uses the fixed normal slab with every spatial translate, the spatial Fourier sum is the original one and carries no mask alias. Null transfer states remain null under the original positive blank guard.

## 2. A diffusive-time comparison in the full, undeformed L² law

Here and below \(S\) denotes the active set in subscripts, and the Wilson action is written \(S_{\rm W}\) inside derivatives. Draw the link graph joining links in a shared plaquette. Put \(\partial_{\rm in} S=\{e\in S:\exists j\notin S,\ e,j\text{ share a face}\}\), let X be the link support of \(dF\), suppose X⊂S, and let d>0 be its distance to \(\partial_{\rm in}S\) (restricted graph distance or the possibly smaller full graph distance). Write \(D=18\), the uniform row and column bound on cross-link Hessian block norms from the [original one-form estimate](2026-12-12-wilson-diffusive-covariance.md): each link meets six faces, each with at most three other links, and the mixed derivative on unit tangent vectors of a product of unit quaternions is at most one per face.

Conditioning the exterior only gives a compact product metric on active fibers. Active derivatives of \(u_t\) intertwine with the active Witten one-form operator \(A_{1,S}\) on the actual fibers. Its nonnegative form is the sum of active differential squares defined with the actual conditional density, then integrated over the genuine unchanged exterior. The active rough operator and Ricci term preserve link index, and the active Hessian has the same cross-block bound and incidence. The signed \(\cosh\) conjugation from the previous theorem works with no sign assumptions on the restricted Hessian. Thus for any \(0\le v\le t\),
\[
 \|{\bf1}_{\partial_{\rm in}S}\,d_Su_v\|_{2,\mu}
 \le e^{-\eta d+Dv(\cosh\eta-1)}\,\|d_SF\|_{2,\mu}
 \le e^{-L_d(t)}\|d_SF\|_{2,\mu},
 \quad
 L_d(t)=\min(d/2,d^2/(4Dt)),
\]
where \(\eta=\min(1,d/(2Dt))\) and \(\cosh\eta-1\le\eta^2\) on [0,1]. The bound treats derivative factor labels, not a cutoff on configurations.

The **outside** derivative is the missing bridge in using this as a source approximation. For \(j\notin S\), differentiation of the fiber equation gives, in a frame on the frozen factor,
\[
 (\partial_t+A_S)d_j u_t
   =-\sum_{e\in S}(\nabla^2_{j,e} S_{\rm W})\,d_eu_t ,
 \qquad d_j u_0=0.
\]
The outside derivative commutes with \(d_e,\Delta_e\) on the distinct product factors; the displayed term is the actual differentiated inside drift. There is no term containing a derivative with respect to the outside stochastic variable, because that variable was *not* updated in this equation. Acting componentwise with the fiber contraction on the outside cotangent factors and using the cross-Hessian block Schur bound gives
\[
 \|d_{S^c}u_v\|_{2,\mu}
     \le D v\,e^{-L_d(t)}\|d_SF\|_{2,\mu}\quad(0\le v\le t).           \tag{2}
\]
This includes correlated and rare exterior values; no product law between frozen and active fields was used.

Now set \(w_v=u_v-P_vF\), \(P_v=e^{-vA}\). It solves \(\partial_vw_v=-A w_v+(A-A_S)u_v\), \(w_0=0\). With \(\mathcal E_J(f,g)=\beta^{-1}\langle d_J f,d_Jg\rangle_\mu\), the full-law energy inequality is
\[
 \frac12\frac{d}{dv}\|w_v\|^2
  =-\mathcal E(w_v,w_v)+\mathcal E_{S^c}(w_v,u_v)
  \le \tfrac12\beta^{-1}\|d_{S^c}u_v\|^2.
\]
The outside derivative in (2) matters: applying a full smoothing estimate to \(P^S_v\) in outside variables would be unjustified. Integrating the displayed inequality gives
\[
 \boxed{\quad
 \|P^S_tF-P_tF\|_{2,\mu}
 \le \frac{D t^{3/2}}{\sqrt{3\beta}}\,
      e^{-L_d(t)}\,\|d_SF\|_{2,\mu}.
 \quad}                                                            \tag{3}
\]
All statements concern the fixed finite regulator first. The compact smooth core or a form approximation establishes the asserted norm control for the present smooth source; no infinite-dimensional product domain or uniform global auxiliary spectral gap is needed. The weighted antecedent is classical in spirit (compare [Shen–R. Zhu–X. Zhu on the lattice gauge semigroup](https://arxiv.org/abs/2204.12737)), but the boundary forcing estimate is for the selectively confined, degenerate process, not an assumed property of its unconfined counterpart.

## 3. Original source weight at fixed physical guard

For centered f and any nonnegative physical frequency/momentum weight bounded by the true oriented two-block reflected norm, (1) and Cauchy–Schwarz on the **original** reflected path give
\[
 \mu_F(\text{window})\le\|P^S_t f\|_{2,\mu}^2
       \le \left(\|P_t f\|_{2,\mu}
        +\frac{D t^{3/2}}{\sqrt{3\beta}}e^{-L_d(t)}\|d_S F\|_{2,\mu}\right)^2. \tag{4}
\]
This is the original source window with its occupations, including all common energies. Centering only changes the zero-difference scalar component. The unrestricted \(P_t f\) need not be supported in a physical block; it appears only in an ambient L² upper, and is **not** inserted into the physical transfer. Equation (4) refines the [previous guarded sweep bound](2026-12-10-native-wilson-bath-sweep-null.md), not the already-paid covariance interpolation: all supported transfer matrix entries are preserved by the confined representative before making the norm comparison, so this applies jointly to the measured positive spectral windows as well as to one separated covariance.

At fixed positive physical interior margin, select a slab satisfying freedom from its reflected image, X inside S, and \(d\asymp a^{-1}\). Take \(t=d^2/(4DM\log(1/a))\) for fixed M at fine a, giving \(L_d(t)=M\log(1/a)\). For the actual scalar \(F=\alpha+a^{-4}b_{a,p}\Psi\) or a fixed bounded mesh L¹ smear, the derivative cost is at most \(C a^{-4}|b_{a,p}|\) and \(|b_{a,p}|\le a^{-o(1)}\). With native β≥1, the norm error is \(O(a^{M-7-o(1)})\). Any prescribed mesh-power accuracy follows by choosing M, with no lower bound on b and no lost physical frequency. This is an absolute price at fixed output geometry, not a relative comparison at a tiny unknown signal.

**Limits and falsification.** A free Gaussian auxiliary mode with stiffness \(a^2(m^2+k^2)+O(a^4)\) survives at the declared \(a^{-2}/\log(1/a)\) window for both m=0 and m>0. For the four-dimensional transverse curl square the known Maxwell comparator attains the thermal squared \(t^{-4}\) tail; the stated window alone still allows the physical normalization to leave logarithms. Neither the enlarged auxiliary time nor exact reduction of contact/local pieces controls the shared retained Wilson law, the absolute low-positive stress weight, inverse-5/2 moment or common gap. This does not revive the tensor-product conditional power argument: it gives more genuine ambient evolution time, not a proof of decay. Next estimate the actual normalized source's late overlap, or use the now justified same-period physical window to test a Wilson-specific neutral suppression. Log-soft spectra, hidden states, coherent curvature, extensive gapped comparators, source amplification and magnetic signed cycles remain mandatory controls.

[Reproduction](verify-wilson-guarded-diffusion-transfer.mjs) uses independent periodic Fourier and confined Dirichlet sine modes in a stationary interacting Gaussian chain. It checks the exact preservation of conditional boundary means, the boundary derivative forcing, full-to-confined norm leakage at 270 grids/time points and nine massive/massless control modes. The actual compact non-Abelian statement rests on the product metric and the analytic original-law proof above, not that comparator or independent external refereeing.
