# Dressed Wilson Schur lift at nonzero common energies

Track A C/D1 · base `42d82f69acc764cfc2e8361f5843213a443677ad` · genuine spatially regulated compact SU(2) Wilson Hamiltonian (continuous time, finite periodic spatial lattice on the physical Gauss space). We retain the unchanged signed source and original clock on **each chosen positive common-energy window**. The first source dress cancels the linear graph-invariance error. The payoff is a quadratic error in bandwidth at fixed regulator, not suppression of the retained neutral source, not a finite-step isotropic time result, and not a proof that all thermal windows can be summed.

## 1. Use the actual Wilson compression, with a nonzero native anchor

Retain notation and form-domain statements from [actual quadratic clock leakage](2026-12-20-wilson-factorial-quadratic-clock-leakage.md) and [two-way vacuum source-window transport](2026-12-20-wilson-two-way-schur-source-window.md). In particular K=H−E₀ has its original vacuum subtraction, Q=Q_n is the actual high-spin cut on the fixed link patch, P=I−Q and ||B=QKP||≤J. Fix E≥0 with

    D=Q(K−E)Q≥d=a n(n+2)−J−E>0,

and use A=P(K−E)P, S=A−B*D⁻¹B, G=I+B*D⁻²B, M=G⁻¹ᐟ² S G⁻¹ᐟ². We do not reset the physical clock to zero: the reduced physical clock in this comparison is E+M, and all comparisons of transition energies use the original anchors. S is closed and lower bounded (bounded Schur term); G is bounded invertible. The induced gauge-invariant operators live on the same physical Gauss space and the cut preserves the kinetic domain. Use P and Q as inclusions when sums from the two subspaces occur.

Write U=(P−Q D⁻¹B)G⁻¹ᐟ² and C=D⁻¹B G⁻¹ᐟ², with QU=−C in eliminated coordinates. The usual isometric lift obeys

    (K−E)U−UM = (Q+P B*D⁻¹)C M.

The first native source dress is the bounded map J₁=−Q D⁻² B G⁻¹ᐟ². Define L=U+J₁ M on Dom M, not on unrestricted retained states. Since (K−E)J₁=−(Q+P B*D⁻¹)C, the actual two terms cancel:

    (K−E)L−LM = −J₁ M².                                  (1)

This equality acts on Dom M²; every compressed bounded energy-window vector is in the needed domain. The resolvent D⁻¹ maps into Dom D and the off-diagonal is bounded, so J₁ products have the stated domain. This is the first energy derivative of the ordinary Schur graph, consistent with standard [Feshbach intertwining](https://pnp.mathematik.uni-stuttgart.de/iadm/Griesemer/GriHas.pdf#page=3), but (1) uses a single fixed positive-metric clock at E, not a distinct on-shell effective operator for each eigenvalue.

## 2. Forward transport of the unchanged original source: remove the linear amplitude error

Let F=1_[E−b,E+b](K) be viewed as the inclusion of its whole spectral subspace, H_b=F*(K−E)F, X=P F, Y=Q F and V=G¹ᐟ² X. Denote t=||Y||. Shifted block equations give exactly the earlier quadratic residual (the shift does not affect B):

    R=MV−VH_b=−G⁻¹ᐟ² B*D⁻²Y H_b²,    ||R||≤J d⁻² t b².

The old lift U has a linear error F−UV=Q D⁻¹Y H_b. Solving the eliminated block equation one step more and then using R yields

    F−LV = Q D⁻²Y H_b²−J₁ R,
    ||F−LV|| ≤ (1+J²/d²) (t/d²)b² =: ε_b.                (2)

The retained source is **L₁* O L₂**, not U₁* O U₂ and not the bare retained O. For any original bounded source O (including the signed bounded magnetic representative with its original normalization at the fixed regulator), use (2) at two possibly distinct anchors E₁,E₂ and any original unit vectors v,w in their bands. Replacing both leg vectors by L_i V_i changes their actual bilinear matrix element by at most

    ||O|| (ε₁+ε₂+ε₁ε₂),

by inserting and subtracting one full source leg at a time. This is for a matrix element and an explicit source norm, **not** an uncounted trace over independent vectors. Extending to an unbounded electric insertion without a qualified representative requires a separate form-domain and weighted-norm estimate. Neither the direct terms nor the interference between the two dressed legs is removed. One may use the stated metric pullback instead of setting V*V=I: in general V is not isometric, though LV differs from an isometry by ε_b on the specified band. Renormalizing V by bare L² would reintroduce an O(b t²/d) debit and is not done here.

## 3. Reverse transport and a same-period comparison without a common-energy phase loss

Write R_b=1_[−b,b](M) and t'=||QU R_b||. From (1),

    ||[(K−E)L−LM]R_b|| ≤ b²t'/d.

The required small high-spin norms are not arbitrary auxiliary labels. The actual one-shell Wilson bound [factorial occupation](2026-12-19-wilson-factorial-local-spin-tail.md) gives t≤2^(−(n−N+1)) for any starting N with a N(N+2)≥E+3J+3b, in the explicit weaker geometric form (J>0; take N≤n). For the reverse norm first use the **undressed** U and its original exact residual (before the cancellation): on each Q_j, the separated Sylvester equation has left floor a j(j+2)−J−E and right upper endpoint b, while its extra residual is at most c b t' with c=sqrt(1+(J/d)²). Since Q_n≤Q_j, absorb that term as in the cited two-way theorem. For d≥J and N as above, this gives t'≤2^(−(n−N+1)) with no rank factor. When J=0 the couplings, forward error and reverse t' vanish for these separated windows. No lower spacing inside the band or small β is required for these statements at a fixed spatial regulator.

At real time s, Duhamel using the original unitary groups gives

    ||(exp(isK)L−L exp(is(E+M))) R_b|| ≤ |s| b²t'/d.       (3)

In particular, at resolution time |s|≤c₀/b the error is O(b t'/d), with no phase cost proportional to E. The band can be centered at E>0 even in a many-state thermal spectrum. The result is unchanged by a constant shift of both clocks, as tested explicitly.

For heat damping, insert F₂=1_[E−2b,E+2b](K) on the original side. Both bounded-band semigroups are legitimate for all s≥0. Duhamel on those bands instead gives

    || exp(−sK) F₂ L R_b − F₂ L exp(−s(E+M)) R_b ||
         ≤ exp(−sE) s exp(2sb) b² t'/d.                   (4)

The common large energy is carried by the original Boltzmann factor rather than bounded by exp(sE). This is a **within-window, same-period matrix** estimate. Its proof never uses a full heat trace small in volume. The discarded original off-window part itself obeys ||(I−F₂)L R_b||≤2 b t'/d by two separated Sylvester integrals, above and below the enlarged band. In the forward direction ||(I−R_(2b))V||≤2J t b/d² by the two gaps and the previous R; the exact dimensions or ranks of either bands need not be controlled for these operator estimates. One must not substitute larger windows before taking an uncontrolled trace and call the result a relative Boltzmann mass bound.

## 4. What changed and what stays open

A slight nonzero common-energy or neutral-sector comparison can now keep the **original** matrix, original time units and both signed source legs at quadratic transport accuracy. This is stronger than using a vacuum-only graph or throwing away the linear difference on each source leg separately. It does not assert that any window contains small absolute original weight. As E extends through high common thermal energies the cutoff floor explicitly increases; no global per-window counting bound or volume-uniform weighted sum is proved. A proof of the unchanged low-frequency scalar signal still needs an interacting **upper** estimate in the retained sector, including near-degenerate pairs and the correlated exterior. Physical a-dependence, full isotropic finite-step transfer, inverse-5/2 moment, null exclusion and dense-state spectral threshold are unpaid. The construction preserves rather than rules out low spectral weight in Maxwell, logarithmically gapless and hidden-neutral comparators. The pointwise operator estimate does not claim a finite thermal inverse moment for a gapped extensive system.

The [replay](verify-wilson-dressed-common-energy-schur-lift-2026-12-21.mjs) uses 90 rational four-by-four noncommuting fixtures and 5,400 exact equality entries. It uses the similar unretimed clock G⁻¹ S to avoid numerical square roots. It checks the dressed residual, the complete band reconstruction error identity, native clock shifts and source-matrix contraction. It is not a simulation of compact Wilson dynamics. [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) supplies the Hamiltonian framework. No general Schur/Feshbach novelty or physical proof is claimed.
