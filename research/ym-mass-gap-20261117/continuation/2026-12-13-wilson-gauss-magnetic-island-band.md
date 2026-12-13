# Exact original-period rest band on Gauss-coupled Wilson magnetic islands

December 13, 2026 UTC · Track A C/D1 · exact base 7dd6d0dd73397436d90a3db896a1c005c4767e6f. Ordered time-continuum, actual compact SU(2), research only.

**Advance.** The all-positive quartic rest-band bound no longer needs a total-volume restriction if the active magnetic terms separate into moderate connected components in the **shared-link** graph. The original kinetic terms, physical Gauss projection, both Gibbs legs and original normalization stay in place. A joint Gauss constraint at neighboring components' vertices need not factorize the Gibbs state. One may also keep genuinely large components: their face fraction pays an explicit quadratic rather than quartic debit. No bound at a fixed physical continuum separation or small positive-frequency power follows.

## 1. Actual torus operator and new bound

Keep the cubic spatial torus, sides at least four, of the [exact rounded-charge theorem](2026-12-13-wilson-exact-rounded-rest-band.md). There are N spatial links (and N possible spatial plaquettes). Let P be an arbitrary subset of the actual spatial plaquettes, each active term carrying coupling g>0; the omitted plaquettes have zero magnetic coupling. All links retain the exact electric term, and the complete original Gauss projection stays. Write x=g/Δ>0, κ=1/(2Δ), dimensionless h=k+xV with V=sum over P of (1−w_p), H=Δh, and S=Δ(k−xV), the complete signed rest source. Use the unchanged Gibbs period B≥48κ, true partition Tr_G exp(−BH), and the original balanced norm on J=(0,Ω], 0<Ω≤Δ/2. All common thermal energies stay.

Declare two faces adjacent when they share a link. For each connected component Y, let n_Y be its face count. For small fixed η>0 put P_small=sum n_Y over xn_Y≤η and P_large=sum over remaining components. For some absolute x₀,C,c>0, at 0<x≤x₀ and κg≤10⁻⁷,
\[
  \|S/\sqrt N\|_{J,B,*}^2
   \le C\Delta^2 e^{-2cB/\kappa}
          \left(x^4\,\frac{P_{\rm small}}{N}
                +x^2\,\frac{P_{\rm large}}{N}\right).                  \tag{1}
\]
In particular the strictly positive band remains quartic without a low-frequency floor, independently of the **number** of components, if all are small; the same total order holds if P_large/N=O(x²). Exact zero is excluded, not charged or discarded as a proxy for positive frequencies. Orientation costs the existing \(e^{B\Omega/2}\) in squared weight.

## 2. The physical spectral decomposition is not a product Gibbs approximation

Let L_Y be the link support of Y. L_Y are disjoint but may share vertices. For links not in any L_Y include single-link electric-only factors. On the original tensor-product Haar space, \(h=\sum_Y h_Y,\ h_Y=k_Y+xV_Y\), with the extra single-link summands understood. Each \(h_Y\) is a compact-rotor Hamiltonian on its links and commutes with the **full** site action, including the site rotation shared with other Y. Its spectral projections preserve the original Gauss subspace. All \(h_Y\) strongly commute; the joint eigenspaces are finite-dimensional, and a basis on the physical subspace can be chosen by diagonalizing the orthogonal Gauss projection jointly with their spectral projections. This involves no factorization of that projection. In finite volume the total actual heat trace is finite by bounded magnetic perturbation of the compact product rotor.

Write \(S=\sum_Y S_Y,\ S_Y=\Delta(k_Y-xV_Y)\). Let \(\lambda_Y(a)\) be the true dimensionless local energy of one joint physical eigenvector a. The matrix element of \(S_Y\) vanishes unless \(\lambda_Z(a)=\lambda_Z(b)\) for all \(Z\ne Y\). If two different marked components contribute to the same pair, every local energy is equal and so is the true total energy. Eigenvalue multiplicities are harmless because only spectral labels, not basis coordinates within an eigenspace, are used. For **any strictly positive set of actual total differences** this gives the exact orthogonal addition
\[
       \|S\|_{J,B,*}^2=\sum_Y\|S_Y\|_{J,B,*}^2 .                       \tag{2}
\]
The weight in every summand is still \(e^{-B(E_a+E_b)/2}/Z_B\) of the **full** physical Gibbs system. Single-link electric-only pieces are static. Equations (1)–(2) do not assert orthogonality at zero: the exact joint constraint can create cross-covariance there.

## 3. First pay the bound in the same interacting ambient law

The [thermal regeneration estimate](2026-12-12-wilson-thermal-bridge-regeneration.md#2-include-the-gauss-seam-in-the-weak-interaction-graph) uses nonnegative local bounds on incidence and log-factor oscillations. Deleting a magnetic factor deletes its debit, without changing the original temporal heat factors or vertex variables. The same majorant \(q_*=1/8\) thus holds, bounded by the same spatial geometry as on the unmodified cubic torus. In particular the [nonshrinking bounded operator score](2026-12-13-wilson-connected-rest-band.md#2-bounded-link-operators-have-exact-local-wilson-bridge-scores) and its [degree-j covariance estimate](2026-12-13-wilson-connected-exponential-rest-band.md#3-paying-growing-supports-in-the-original-connected-law) apply to marks on subsets of links. This is a centered two-mark bound in the **ambient** law, not a conditional variance with fixed common vertices. The classical comparison step is the same [Dobrushin framework, Theorem 2.4](https://arxiv.org/pdf/1308.4117#page=8).

To see exactly why the norm cost is \(\sqrt{n_Y}\) for a sum rooted in one component, assign its support terms to incident roots in \(L_Y\), at most \(4n_Y\) roots. In the squared midpoint norm the absolute connected covariance of the two opposite blocks is bounded by its same exponential time factor times a summable spatial kernel after paying the support radius of the terms, with sum taken over **all** possible second roots. Restricting to \(L_Y\) cannot increase this upper. Hence a fixed-degree rootwise estimate, or the prior growing-degree estimate with its \(D^j j!\) cost, has normalization \(1/\sqrt{n_Y}\) here. For one operator on the entire \(L_Y\), the exact bridge score has size at most \(C_1^{n_Y}\|R\|\) and support \(O(n_Y)\) coarse sites. Use the time distance bound (or the overlapping-anchor trivial bound); its support prefactor is at most a product of two support cardinalities, any remaining polynomial absorbed into an increased \(C_0^{n_Y}\). Thus
\[
      \|R/\sqrt{n_Y}\|_{J,B,*}
        \le C_0^{n_Y} e^{-cB/\kappa}\|R\| .                              \tag{3}
\]
All upper bounds on the band follow from the complete nonnegative midpoint weight after scalar centering. No one-copy heat-trace comparison is used. These estimates and the bounded rotor Hamiltonian inputs use the actual compact representation as in [Kogut–Susskind](https://doi.org/10.1103/PhysRevD.11.395).

For every component, \(S_Y=H_Y-2\Delta x V_Y\), where \(H_Y=\Delta h_Y\) is exactly diagonal in the joint basis. Apply the fixed-degree estimate to \(V_Y/\sqrt{n_Y}\): \(\|S_Y/\sqrt{n_Y}\|_{J,B,*}\le C\Delta x e^{-cB/\kappa}\). This directly pays each arbitrarily large component, with no floor and no silently suppressed term.

## 4. Round charges **locally**, without any global phase branch

For a small component define \(Q_{*,Y}=h_Y-(2\pi i)^{-1}\log e^{2\pi i h_Y}\) on its own rotor tensor factors. The exact local logarithm exists by the [holomorphic clock estimate](2026-12-13-wilson-exact-rounded-rest-band.md#2-exact-period-phase-with-a-holomorphic-bounded-remainder), with \(M_Y=\|V_Y\|\le2n_Y\), so \(x/r_Y\le32\pi xn_Y\le1/8\) for sufficiently small η. The kinetic sum on each component, even without the Gauss projection, is integer-valued; its free period unitary is exactly the identity. This argument makes no claim about a single branch for the global \(\exp(2\pi i h)\).

The stopped local charge \(q_{m,Y}=k_Y+\sum_{j=1}^m x^jQ_{j,Y}\) has exactly the local phase coefficients by the [formal Duhamel matching proof](2026-12-13-wilson-exact-rounded-rest-band.md#3-all-coefficients-match-the-stopped-connected-charge), since this proof is before the Gauss projection. Distinct component generators commute; no \(Q_{j,Y}\) includes an outside plaquette. Its relative error is a **bounded** \(R_Y=Q_{*,Y}-q_{m,Y}\) of operator norm \(\le C8^{-(m+1)}\). Both charges are gauge invariant. \(Q_{*,Y}\) is diagonal in the chosen physical joint basis, so its band vanishes exactly even when the global phase wraps and even at arbitrarily small positive true differences. This is a source-estimate identity, not reassignment of a physical energy to a kinetic label.

Choose \(m=\lfloor1/(4Dx)\rfloor\) with the factorial constant D in the prior proof and x₀ ensuring \(m\ge3\). Choose, for example, \(\eta\le\min(1/(512\pi),\log 8/[16D(1+\log C_0)])\). Equation (3) bounds the band of \(q_{m,Y}/\sqrt{n_Y}\) by \(Ce^{-cB/\kappa}e^{-(\log8)/(8Dx)}\). No inverse \(\omega\) appears. Now apply the [actual complete rest identity and charged recurrence](2026-12-13-wilson-connected-exponential-rest-band.md#4-keep-the-whole-signed-source-including-the-neutral-piece) within this component. In dimensionless units it reads, on unequal-energy pairs,
\[
 S_Y/(2\Delta)
   =q_{m,Y}-x^2Q_{2,Y}-\sum_{j=3}^m x^jQ_{j,Y}-x[k_Y,A_{1,Y}],
 \qquad A_{1,Y}=\Gamma_0 V_Y .
\]
The local \(k_Y\) eigenvalue difference in the commutator is not relabeled as a true Bohr difference; use \([k_Y,A]=[h,A]-x[V_Y,A]\) for these supported marks. The exact recurrence with \((\Omega/\Delta)\|\Gamma_0\|\le\pi/4\) supplies the extra order x for the charged families, after the displayed Bohr and magnetic prefactors as in the cited proof. The neutral order-two term has cost \(C x^2e^{-cB/\kappa}\); higher stopped orders pay \(C x^3e^{-cB/\kappa}\). None is discarded. Hence the small component's norm is \(\le C\Delta x^2\sqrt{n_Y}e^{-cB/\kappa}\). Substituting both component bounds into (2) proves (1).

## 5. Genuine Gauss coupling at the shared vertex, and what this rejects

Two genuine squares can touch at one vertex with no common link. Reduce their paths by Gauss at the bivalent vertices. Their holonomies \(A,B\) transform by **simultaneous** conjugation at the shared vertex. At each pair of electric labels \(j,k\), the physical multiplicity upstairs is
\[
    \dim\operatorname{Inv}\big[(V_j\otimes V_j^*)\otimes
                            (V_k\otimes V_k^*)\big]
      =1+\min(j,k)
\]
by the multiplicity-free SU(2) decomposition into labels \(0,2,\dots,2j\) and \(0,2,\dots,2k\). Only the product of separate classes would have multiplicity one. Already \(j=k=1\) yields a second physical state. At x=0 the thermal law of j,k can be written as a mixture over the common channel \(r\in[0,\min(j,k)]\): conditional on r, both label distributions are independent Boltzmann tails starting at r. Their conditional electric means rise strictly with r. Their actual cross covariance is therefore strictly positive, by the two-copy formula for the covariance of two strictly increasing functions of a common positive-weight random index. The same holds for two unequal strictly positive inverse-period weights. Bounded magnetic perturbations give continuity of these energy covariances at fixed lattice and positive period (dominate differentiated heat traces by a polynomial times a shorter-period free heat trace), so factorization is not restored simply by turning on small positive g. Thus the mechanism is exactly (2) at positive energies, not disappearance of exterior means or a product approximation. There can be genuine shared-edge two-face interactions **inside** a component, with the quartic sharp line of the [homogeneous two-face result](2026-12-13-wilson-homogeneous-quartic-rest.md). The global phase-wrapping control in the previous proof is compatible with local branches.

**Limits and pivot.** A fully active cubic torus has a single magnetic component. It only gets the quadratic debit from (1) once outside the previous size window. A linking face sharing r≥1 links with a former component fails to commute with its regional operator: on the physical constant vector, [h_Y,w_p]1 = [k_Y,w_p]1 = 3r w_p by the fundamental one-link Casimir, since the magnetic multipliers commute. Thus turning on even one such face invalidates the conserved regional-energy premise of (2); this calculation does not give a lower bound on the new positive spectral weight. Counting links or applying a small absolute perturbation alone does not replace the spectral orthogonality, especially near resonant hot pairs. Next: either control this actual source-specific cross-component *positive-band interference* with the linking faces present or stop using the local-charge mechanism for the fully connected bulk. Phase wrapping, soft gapless/logarithmic spectra, Maxwell, hidden states, coherent curvature, amplification of absolute errors and surviving shared Gauss channels remain valid controls. Even the admitted quartic total band does not pay the inverse-5/2 moment, the native isotropic continuum normalization, or a common gap. This narrower strong-coupling addition is not a scientific-priority claim.

**Corroboration.** [Fixture](verify-wilson-gauss-magnetic-island-band-2026-12-13.mjs), run separately: 441 exact Gauss multiplicities by weight subtraction, four original compact kinetic partition/covariance reconstructions by different sums, 1,459 joint-state pairs including 545 positive differences and 101 static interference witnesses, and 64 local tail balances. These are internal checks, not external referee verification.
