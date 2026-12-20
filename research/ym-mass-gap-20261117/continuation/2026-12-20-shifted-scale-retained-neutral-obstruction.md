# Shifted conditional sweeps retain a normalized neutral band across microscopic scales

Track A C/D1 · base `30d1e65c62cb3d4127a30b262c1db8aa5b12939e` · finite original-law Hilbert-space inequality and exact four-dimensional transverse Maxwell falsifier. A sweep means composing conditional expectation operators of one fixed law. It is **not** Wilson physical time, a renormalization map, or a change of measure.

**Finding.** Two shifted tilings, or an entire dyadic ladder of such tilings, cannot produce a uniform contraction of the original long-wave quadratic field by iterating perfect interior equilibration while retaining the exterior. At mesh a, wavenumber bounded by K in physical units, and fixed number of sweeps per scale through maximal physical block width h, the retained full scalar band has relative overlap at least 1−C K²h². If h shrinks under refinement, this tends to one, not zero. This is a limitation of a specific compositional mechanism, not a Wilson spectral lower bound.

## 1. Exact signed two-source ledger for any original law

In real L² of the **same original probability** (in particular the finite compact Wilson Gibbs law), let P_j be projection onto the actual retained exterior sigma field at step j. These projections need not commute, and their sigma fields need not be nested. Put u_0=f, u_j=P_j u_(j−1), K=P_m…P_1 and

    S_f = sum_j ||(I−P_j)f||²
        = sum_j E Var(f | exterior_j).

Do not substitute conditional variances under independent approximating laws. With x=⟨f,f−Kf⟩, z=||f||²−||Kf||², orthogonal telescoping gives

    z = sum_j ||(I−P_j)u_(j−1)||²,       2x = z + ||f−Kf||².
    ⟨g,f−Kf⟩ = sum_j ⟨(I−P_j)g,(I−P_j)u_(j−1)⟩.

Thus |⟨g,f−Kf⟩|² ≤ S_g z. Taking g=f and using z≤2x yields x≤2S_f (including x=0), z≤4S_f and

    |⟨g,(I−K)f⟩| ≤ 2 sqrt(S_f S_g).

Center f,g to read this as a signed covariance comparison, with all cross terms retained and no translation, positivity of entrywise correlations, or support assumptions. Independently: in the telescoping pairing use the unmodified g, not P_j g as an approximation; the difference u_(j−1)−u_j lies exactly in the orthogonal complementary subspace. This matters for overlapping shifted scales. The estimate goes in the **retention** direction for original source components with small cumulative innovations. Small innovations are not evidence for small exterior correlations.

## 2. Actual transverse Gaussian control with collars, not independent exterior redraws

On the periodic four-dimensional lattice, take four independent noncompact scalar potentials modulo constants with covariance L^(-1) for the nearest-neighbor positive Laplacian L. Read only dA. Its law is unchanged by transverse projection because d kills gradients: this is the standard gauge-fixed representation of noncompact Maxwell field strength (cf. [Cao–Sheffield, arXiv:2406.19321](https://arxiv.org/abs/2406.19321)); use the Dirichlet orthogonal Gaussian Markov decomposition as in [Sheffield, §2.6](https://arxiv.org/pdf/math/0312099). No identification of the four independent auxiliary potentials with four physical polarizations. The harmonic constant modes are omitted and do not contribute to dA.

At each scale choose any collection of boxes with side lengths ≤H, separated by at least one retained layer, and condition on all auxiliary exterior potentials **relative to a retained reference vertex**. This well-defined augmented exterior may retain more than physical field strength alone. Modulo constants, the omitted subspace is represented by functions zero on the exterior, so the residual covariance is exactly the direct sum of Dirichlet inverses for the boxes. There is no artificial mean-zero constraint on each box. The pin can be chosen separately at each step: specifying exterior differences determines the same conditioning independently of its reference vertex. Origins can shift arbitrarily between steps. A one-coordinate Dirichlet sine bound gives L_D≥4/(H+1)² in each box; masses, when present in the separate scalar comparator, only strengthen it.

Take any normalized real Gaussian linear functional in the first chaos built from lattice Fourier modes with 0<λ(k)≤Λ, e.g. low Fourier components of dA. Its test vector v (including its four potential components) has ||v||²≤Λ Var(A(v)), by diagonalization of the full original covariance. The residual Dirichlet energy of the test vector is therefore

    Var(A(v)|exterior) = sum_B ⟨v_B,L_B^(-1)v_B⟩
                      ≤ ε Var(A(v)),   ε = (H+1)²Λ/4.

Restriction to every box is paid together by sum_B ||v_B||²≤||v||². This removes all volume and box-count factors even on overlapping *successive* tilings. In first-chaos language, with R the exterior projection, its Gram on the low subspace is bounded below by (1−ε)_+ I. Gaussian conditional expectation maps a Wick quadratic tensor T to (R⊗R)T: expand into independent inside and exterior components and Wick-center the constants. Because the first-chaos restricted Gram is ≥(1−ε)_+ I, the squared second-chaos norm retained is ≥(1−ε)_+² times the input norm (diagonalize the restricted Gram and multiply all pairs of eigenvalues). This works for arbitrary signed coefficients and growing band dimension. Consequently for any such original centered quadratic f of norm one,

    ||(I−P)f||² ≤ 1−(1−ε)_+² ≤ 2ε.

More explicitly a conjugate pair ±k nonexceptional under negation in one plaquette orientation gives two normalized real quadratures X,Y of the field strength. Their translationally invariant power f=(X²+Y²−2)/2 is centered and of norm one. The lost first-chaos Gram D is positive with D≤ε I, so exact second-chaos loss is tr D−tr(D²)/2. This gives an independent formula checking both the squared norm and its factor. Choose k along lattice direction 1 and F_12, so |e^(ik_1)−1|²=λ(k); Parseval shows f has coefficient 2 in the raw sum over x of :F_12(x)²: in lattice units with unitary Fourier transform. It is a real, zero-total-momentum, gauge-invariant quadratic channel, not a hidden gauge degree or an arbitrarily injected external scalar. The estimate extends to the whole band-restricted quadratic component, but **not** to arbitrary ultraviolet components of the full scalar. This magnetic component is not the identically zero conformal trace of free Maxwell.

## 3. Physical-scale accounting and the changed strategy

Write k=a p on each prescribed physical torus or each larger torus, |p|≤K. Then Λ≤a²K². For h_j=a(H_j+1) the normalized overlap debit is at most

    1−⟨f,Kf⟩ ≤ sum_j (K_phys h_j)² .

Here K_phys denotes the wavenumber limit, distinct from the operator K. The bound also applies unchanged after multiplication by any physical source renormalization if written relative to the squared input norm. Two shifted tilings per dyadic scale cost at most (8/3) K_phys² h_max²; the bound is independent of relative shifts, refinement depth and torus volume. This exact geometric sum covers arbitrarily fine terminal refinement. In particular any bounded multiplicity of sweeps at physically shrinking widths (including powers of log(1/a)) leaves essentially all the original band's overlap. A proof using this mechanism alone needs either changes at scales comparable to the physical wavelength, or sweep multiplicity large enough that the *sum* of squared widths is not small; simply shifting to remove every original collar is insufficient. Both conditions are necessary for the proposed generic mechanism, not sufficient for Wilson or even Maxwell decay.

The result differs from [the separated-plane Maxwell harmonic logarithm](2026-12-17-maxwell-exterior-three-harmonic-log.md): that result attributes the original distant two-point statistic to one suitably chosen exterior per pair. This result controls a **single product of arbitrary noncommuting shifted-scale projections** on the same original low-band signed vectors, with a quantitative physical-width budget. It also works for mass m>0 in the local massive Gaussian scalar benchmark: replace Λ by a²(K_phys²+m²) for the first-chaos argument. Thus poor microscopic sweep contraction is compatible with an independently nonzero physical gap. It is not enough to infer masslessness, nor a universal necessary criterion for a proof of mass generation. No high/common-energy pair was discarded from any claimed Wilson spectral estimate: none is claimed. Log-soft, hidden states, coherent curvature, signed-cycle, rare-field and raw-perimeter controls remain binding. In particular the calculation does not identify an auxiliary sweep eigenvalue with a positive transfer frequency, modify the normalization of the physically signed Wilson source, or establish the inverse-5/2 moment.

The next attempt should target the **actual connected transfer of the retained band**, e.g. by an interacting physical-shell comparison which couples the retained predictors before taking the cutoff limit, not another packing or alternate collar calculation. The [replay](verify-shifted-scale-retained-neutral-obstruction-2026-12-20.mjs) gives 16,018 exact assertions on noncommuting projections, non-diagonal second-chaos Gram matrices, and a Dirichlet line comparison. The analytic proof, not those finite assertions, gives the uniformity.
