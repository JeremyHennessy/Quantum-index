# A compact Wilson translation contact with its exact nonlinear remainder

December 11, 2026 UTC · Track A C/D1 · base e7701b79df715823e8372d88a16162e296cefae2.

**Result.** On the actual compact SU(2) site-slab law, a centered curvature variation gives a signed, endpoint-exact Ward comparison against a specific gauge-invariant bare stress current. The Haar divergence contributes a fixed plaquette term, and the error left after the contact cancellation is an explicit cube/transport remainder costing one extra power of thermal curvature. The error is not identically zero: three exact link directions already yield a nonzero cubic Taylor coefficient of the global variation. The bare current is **not** the selected physically normalized stress; identifying or pricing their difference is still required.

## 1. A local Wilson Gibbs variation and its Haar term

Use a nonaliasing four-dimensional periodic Wilson page, with isotropic action βS, S=Σ_p(1−Re P_p). Quaternions have the round unit S³ metric. Let F_ij(x)=Im P_ij(x) with both positive rooted orientations at x and F_ji=−F_ij. The gauge-covariant unitary shift T_i is Ad(U_i(x)) followed by the site shift, write D_i=T_i−1, and use d_U Y_(ij)=D_i Y_j−D_j Y_i. As in the [covariant gradient calculus](2026-12-08-compact-wilson-covariant-gradient-contact-reduction.md), the actual link derivative of S at (x,i) is (d_U*F)_i=Σ_j(1−T_j^−1)F_ij. A forward plaquette varies at that link as exp(tu) P, and a backward plaquette gives the opposite transported curvature. These are identities for the original link variables, including when a direction is temporal.

For a fixed direction ν and a deterministic signed site test f define

    Bν = (1+Tν^−1)/2,      δν = (Tν−Tν^−1)/2,
    Y^ν_i(x)=Bν F_iν(x),  V_(x,i)=f(x)Y^ν_i(x).

Both vector fields are real gauge-covariant tangent vectors, expressed using left Lie algebra coordinates at the link. The divergence of the forward F_iν with respect to the i-link is 3 Re P_iν(x): it is the link gradient of 1−Re P, and Δ Re P=−3 Re P with that link occurring once. The backward curvature Tν^−1 F_iν is the *negative* gradient of the incident backward face, so it has divergence −3 Re P_iν(x−eν). For i=ν, Y_i=0. Thus, with ∂^+_j f(x)=f(x+e_j)−f(x),

    div V = (3/2) Σ_(x,i≠ν) f(x)[Re P_iν(x)−Re P_iν(x−eν)]
          = (3/2) Σ_(x,i≠ν) ∂^+_ν f(x) h_iν(x),     h_iν=1−Re P_iν.       (1)

The last step uses periodic reindexing and the zero total of a discrete difference. On a proper [original site-slab body](2026-12-11-native-temporal-gauge-marked-core.md), take f with the full varied links and their Wilson stars strictly inside; include the current and residual stencils below in the same body. Conditional Haar integration by parts in every varied raw link then gives

    E[ div V − β⟨V,d_U*F⟩ | actual exterior ] = 0.                       (2)

This is a conditional identity against **arbitrary** retained exterior tests. It therefore gives a zero signed site-slab kernel, not just zero mean or a contact claim for a particular remote pair. No temporal gauge projection is inserted into the marked interior, no conditional independence of the two boundary variables is assumed, and no cutoff derivative of the normalized native section has been taken.

## 2. Separate the compensated current from exact compact curvature products

Define the transported remainder

    R_ijν = D_i Bν F_jν − D_j Bν F_iν + δν F_ij
          = Bν (D_i F_jν − D_j F_iν + Dν F_ij)
            + ( [T_i,Tν^−1] F_jν − [T_j,Tν^−1] F_iν )/2.                (3)

The second identity uses BνDν=δν. It is valid for repeated indices by antisymmetry (the expression then vanishes). The first term is the true covariant cube defect, not an assumption of linear Bianchi; the other two terms compare the two genuine orders of parallel transport around the relevant face. In particular all of them vanish for the linear transverse Maxwell curl and ordinary commuting shifts, not for general compact fields.

Set

    Q_jν(x)= Σ_(k≠j) ⟨F_jk(x), T_j Y^ν_k(x)⟩
              + (1/2) 1_(j=ν) Σ_(i<k) ⟨F_ik(x), Tν F_ik(x)⟩,
    J_jν(f;x) = ∂^+_j f(x) [β Q_jν(x)
                        − (3/2)1_(j=ν) Σ_(i≠ν) h_iν(x)].

To verify the direction and sign of each term, write
D_i(fY_j)=f D_iY_j + (∂^+_i f)T_iY_j and use d_U adjunction. In the result the δν term gives
Σ_x f⟨F,δν F⟩=−(1/2)Σ_x (∂^+_ν f)⟨F,Tν F⟩
by shifting the backward half and using isometry of transport. Thus (2) becomes the exact signed assertion

    E[Σ_(x,j) J_jν(f;x) | exterior]
       = −β E[Σ_(x,i<j) f(x)⟨F_ij(x),R_ijν(x)⟩ | exterior].             (4)

Neither the Jacobian term in (1) nor the broken-translation remainder in (3) may simply be declared contact on its own. The forward test differences and the positions of each shifted product are part of (4). For smooth weak fields Q has the sign of the negative conventional classical stress (for D_i and F conventions here); this is not a claim of quantum normalization, rotational improvement or a correspondence to a different centered divergence. [Del Debbio, Patella and Rago, §6, (6.1)–(6.6)](https://cds.cern.ch/record/1553659/files/art_10.1007_JHEP11_2013_212.pdf) already give curvature-driven lattice translations and the unremoved local breaking term and operator mixing. [Suzuki, §3](https://pos.sissa.it/256/002/pdf) explains why tree-level smallness is not a quantum Ward estimate. The present use is the explicit forward/backward Wilson stencil, half-difference divergence, and conditional estimate for this original-law contact, not a novelty claim for curvature-driven Ward identities.

## 3. Actual-law L^4 bound and a compact counterexample to exact cancellation

Let c_p=|1−P_p|. The covariant cube term in (3) is bounded pointwise by CΣ_(p,q nearby) c_p c_q. One proof writes the six based cube ratios as successive unit ratios of the six permutation transports; they telescope to 1. For factors 1+E_j the error after subtracting 1+ΣE_j is bounded by Σ_(i<j)|E_i||E_j| by telescoping and unit norm. Imaginary parts give the covariant cube formula, with transports not changing chord norms. A commutator of shifts in (3) is bounded by 2c_p times the norm of the transported input because the two paths differ by the based elementary holonomy, including for a backward step. Hence every term of ⟨F,R⟩ has a fixed local cubic chord bound for **all** compact fields, without excluding large curvatures or assuming independent links. On the actual compatible pages with the established [marked Wilson moments](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md), ||c_p||_12≤C β^(-1/2). Hölder, Minkowski and contraction under conditioning give

    || E[Σ_(x,j) J_jν(f;x) | exterior] ||_4
         ≤ C β^(-1/2) Σ_x |f(x)|.                                      (5)

The constant in the counting-norm statement depends on the fixed local incidence and moment constants, not on the size of the support, if the original one-face moment bounds are uniform there. More generally 12 can be replaced by 3p for L^p. This is a gain over the naive O(1) per site for β times two thermal curvatures. It is **not** an estimate small at fixed physical scale for an a^(−4)-normalized stress divergence. For example with the standard sampled a^4 weight and division by a in the divergence, assigning the bare tensor the scale a^(−4) yields from (5) only C a^(−1) β^(-1/2) Σ|f|. A logarithmic coupling does not convert this to a useful physical bound. No replacement of an actual conditional signed sum by independent signs, nor control of its source-weighted cancellation, follows from (5).

In fact the classical defect is not zero as a polynomial identity. For any spatial-coordinate labels 0,1,2 in three active directions of a cubic torus of side n≥3, take links U_i(x)=exp(t A_i(x)) with all A zero except

    A_0(0,0,0)=e_1,     A_1(1,0,0)=e_2,     A_1(1,0,1)=e_3,

where e_1,e_2,e_3 are orthonormal quaternion imaginary axes with e_1 e_2=e_3. For ν=0 and f=1 the order t² coefficient of Σ⟨Y,d_U*F⟩ is zero, but the order t³ coefficient is **−1/2**. The witness extends to four dimensions by repeating it in the fourth coordinate with that direction's links equal to one; the coefficient is multiplied by the number of fourth-coordinate slices. To reproduce without choosing a norm approximation, for the four oriented infinitesimal entries v_1,…,v_4 of each plaquette use F^(1)=Σv_i and F^(2)=Σ_(i<j)v_i×v_j; the scalar exp second derivative has no imaginary term. A backward shift changes the second coefficient to the shifted F^(2)−2 A_j(x−e_j)×F^(1)(x−e_j). These formulas give only one nonzero contribution to twice the total cubic coefficient, −1 at x=(1,0,0), i=2. Since all ∂^+ f terms vanish for constant f, (3) accounts for this exact defect. The constant test here is a check of the pointwise periodic algebra, not an exterior-conditioning claim for a body covering the whole torus. This exhibits coherent non-Abelian error, not a lower bound on the temperature or long-distance norm of the conditional native error.

**Decision.** The leading force's score has an exact local conditional removal, with a concrete current and an explicit, nontrivial compact remainder. The current's coefficient normalization, orientation/mesh shifts, and true renormalized mixing relative to the already selected native tensor remain unproved; the result cannot replace the native residual in the guarded Ward route. Nor does it pay the nonlinear remainder after physical normalization, the longitudinal stress moment, the inverse-5/2 weighted sum, or a physical gap. The free Maxwell control satisfies the quadratic cancellation, and the result is compatible with logarithmically soft, gapped thermal, rare, coherent, hidden-state and perimeter controls. Next match actual native signed stress to this exact contact current or pivot to a source-weighted estimate without this replacement; do not repeat generic contact algebra or infer ambient decay from this bound.

**Verification.** [Exact fixtures](verify-compact-wilson-translation-contact.mjs) check 2,430 noncommuting residual identities, 30 force/current/remainder identities and 30 signed divergence reindexings over two prime fields on explicit rational unit-quaternion link data. A separately implemented integer Taylor method validates the same sparse −1/2 witness without modular inference on sizes 3–6 and lists its sole cubic contribution. These check the finite algebra; no separate referee or continuum claim.
