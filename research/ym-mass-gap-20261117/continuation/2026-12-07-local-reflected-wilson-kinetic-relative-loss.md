# An exact source-relative inequality for softening a reflected Wilson seam

December 7 UTC · Track A C/D1. This replaces the global weak-coupling comparison with a deformation on just the selected temporal plaquettes of one reflection seam. It works in the compact theory, with the full interacting Wilson factors and literal signed mark on each half. It is useful only when an actual electric *form budget of the propagated source* can be paid; it does not assert a gap or identify electric labels with physical energies.

## Local kinetic domination at every electric label

At the seam choose a finite set J of spatial links for which the temporal price coefficient changes from β_e to κ_e β_e, 0<κ_e≤1, with κ_e β_e≥2. All unselected coefficients and all magnetic/intra-half factors are unchanged. Normalize each central convolution to have trivial-representation eigenvalue one. The discarded normalization factors multiply every integral by the same positive constant and cancel in connected expectations. On SU(2) link label n≥0 the normalized eigenvalue is λ_n(t)=I_(n+1)(t)/I_1(t), by the ordinary character integral on a temporal plaquette. These convolutions commute with the endpoint gauge projection and act diagonally on the simultaneous link irreducible labels; they are positive operators. There is no presumed commutation with the magnetic action on a half.

For completeness, take g_ν(t)=t I'_ν(t)/I_ν(t). The [modified Bessel equation and positive series](https://dlmf.nist.gov/10.25) give t g'_ν=t²+ν²−g_ν² and g_ν≥ν for integer positive ν. For f=g_(n+1)−g_1,

    t f'=n(n+2)−(g_(n+1)+g_1)f.

For n≥1 compare with zero and n from their small-t limits. At the upper constant the vector field is nonpositive because g_(n+1)+g_1≥n+2 (alternatively the positive integrating-factor solution bounds f by n). Thus 0≤f≤n. Since g_1(1)≥1 and the barrier t−1 has strictly smaller derivative than its Riccati vector field, g_1≥t−1 for t≥1. For t≥2 compare f with 3n(n+2)/t: it begins above f at 2 and its derivative lies above the f vector field at contact since −3/t≥1−6(t−1)/t for t≥2. Consequently

    0≤log[λ_n(β_e)/λ_n(κ_e β_e)]
       ≤ 3 n(n+2)(κ_e^(-1)−1)/β_e.

Label zero is exact. Let H be the full normalized kinetic operator on the seam, L its softened version, restricted to gauge invariants. For the bounded joint spectral multiplier

    D_J = min(1, Σ_(e∈J) 3(κ_e^(-1)−1) n_e(n_e+2)/β_e)

one obtains the quadratic-form order 0≤H−L≤H D_J. Tensor products, projection and unchanged half magnetic factors require no expansion in β. The electric quantity in D_J is only a comparison charge, not a Hamiltonian energy.

## Pay the connected source, not just the empty seam

Use a time-reflected open slab, including any reflected boundary vector or free ends, such that each half without a mark produces the same real gauge-invariant seam amplitude a. Inserting the full signed local score within that half produces b. The mark does not cross or change with the seam being deformed; its reflected partner in the other half has amplitude b by definition. Integration gives the exact connected covariance

    C_M=||b−c_M a||_M² / ||a||_M²,
    c_M=⟨a,M b⟩/⟨a,M a⟩,  ||v||_M²=⟨v,Mv⟩, M=H or L.

In particular retain nonlinear, signed and exterior contributions within both amplitudes. Suppose Z=||a||_H²>0 and W=||y||_H²>0, where y=b−c_H a. If W=0 both covariances vanish. Put α=||a||_(H−L)²/Z, η=||y||_(H−L)²/W and γ=|⟨a,(H−L)y⟩|²/(ZW). Positivity gives γ≤αη, and L has strictly positive eigenvalues in the physical subspace at finite positive softened coefficients, so α<1. Completing the square in the softened inner product, not subtracting approximate means, gives

    C_L/C_H = (1−η)/(1−α) − γ/(1−α)².

This holds however small the original C_H is. Bound α≤⟨a,H D_J a⟩/Z and η≤⟨y,H D_J y⟩/W. If both retained charges are ≤ε<1/2, then |C_L/C_H−1|≤ε/(1−ε)+ε²/(1−ε)². There is no division by an external vacuum-line approximation and no total-variation budget over a growing box. Only the normalized conditional seam amplitudes for the chosen links must be controlled. This is a sufficient local compact estimate for a deformed seam, not an estimate of those charges without qualifications.

## Actual positive kernel control and scope

Small α cannot replace a source estimate. On one spatial cycle take a constant a and a nontrivial gauge-invariant character of the cycle holonomy for y (a normalized bounded version suffices). They are orthogonal and y has the same charge n on all cycle links. So α=γ=0 and C_L/C_H=λ_n(κβ)/λ_n(β) when softening just one temporal plaquette. At fixed 0<κ<1 this ratio tends to zero with n: the positive Bessel series bounds I_(n+1)(κβ)/I_(n+1)(β)≤κ^(n+1). This is an actual compact Wilson kinetic seam with no magnetic half interactions required for the negative control, not a counterexample for the native local stress. The same reasoning applies to positive harmonic kernels and does not isolate mass generation.

The next meaningful estimate would bound the ratio ⟨y,H D_J y⟩/⟨y,Hy⟩ for the actual retained normalized source and for separated perturbations, with the denominator on its own scale, not just boundedness of the unmarked boundary or high-mode deletion. The proof pays no periodic exterior or native stress inverse moment.

**Verification:** two direct derivations of the centered formula (orthogonal projection and explicit Gram determinant); 2,048 exact rational checks on reflected diagonal forms and 10,000 numerical Bessel diagnostics using the positive series. The Riccati barrier and exact form inequality, not the diagnostics, cover all couplings and labels.
