# Analytic momentum matrix for the complete first lattice band

At fixed spacing in the same untruncated SU(2) Wilson Hamiltonian, and with a possibly smaller nonquantified magnetic-coefficient window, the [complete first physical band](PHYSICAL-FIRST-BAND-TOTALITY.md) admits a real-analytic Hermitian matrix symbol in quasimomentum. Its size is r=binom(d,2) (one in d=2 and three in d=3). The statement concerns the matrix and the ordered energy branches are continuous; crossings may prevent common analytic eigenvalue labels in d=3. It does not establish that any branch is nonconstant, prove scattering, or take a continuum limit.

Use the outgoing-cell physical Banach coefficient space, the maps S_t and A_t=D+F, and the radius-1/2 contour γ around free energy 12 from the preceding note. For a basepoint y fix the weights
```text
r_y(J) = max_(j in J) |j−y|_1,   r_y(empty)=0,
W_y(J) = exp(a r_y(J) + b |J|),   a>0.
```
Choose a fixed correlation estimate from [Yarotsky Eq. (16)](https://arxiv.org/pdf/math-ph/0411042#page=9), with 0<ε_0<1 and support-size prefactor c_0 raised to the total size of the two supports. Take b≥log(max(c_0,1)). These constants can be selected before shrinking the coupling: use one fixed cluster parameter in Lemma 1, and its uniform expansion majorant in Eq. (16).

## Weighted contour estimates

For I nonempty, the connecting graph in [Eq. (14)](https://arxiv.org/pdf/math-ph/0411042#page=8) has each connected component meeting I if it contains a vertex required from J; any unnecessary components may be dropped. Each vertex of J outside I requires at least one edge per such vertex in a rooted forest, and a farthest vertex of J is at distance at most the graph length from some point of I. Therefore both `r_y(J)−r_y(I)` and `|J|−|I|` are at most d_(J;I). This also holds for J empty. The I empty column of F vanishes. The ratio of weights is at most exp((a+b)d_(J;I)). Now choose a *second* fixed parameter ε_1 small enough that ε_1⁻¹≥exp(a+b), and shrink the coupling so that (14) holds with this more demanding parameter in the same model. This order avoids trying to bound the first cluster constant by the second parameter.

Multiply the one-column estimate by W_y(J), sum, and use the local gap as before. On the corresponding weighted ℓ¹ space one obtains `||F u||_W≤C|t|||D u||_W` uniformly in y. D and its resolvent are block diagonal and have the same contour bounds as without weights; the same Neumann argument applies after shrinking |t| once more. For a normalized free plaquette coefficient u_y its support lies within a fixed radius of y and uses just three cells, so its weighted norm is uniformly bounded. The contour integrals of the resolvent and of z times the resolvent supply uniformly bounded weighted coefficient families for P_1 C_yΩ_t and K P_1 C_yΩ_t. More precisely, apply S_t to those two coefficient integrals, with the same contour sign as in the unweighted spectral projector. Intertwining holds by the preceding norm-independent identity and the continuous inclusion of the weighted space in the unweighted space.

## From locality to a momentum symbol

Let G be the Gram kernel of projected creators, and M the bounded energy matrix in the same frame (before orthonormalization). By P_1²=P_1 and self-adjointness,
```text
G_xy = ⟨ (C_x−ω_t(C_x))Ω_t, P_1 C_yΩ_t ⟩,
M_xy = ⟨ (C_x−ω_t(C_x))Ω_t, K P_1 C_yΩ_t ⟩,
```
where orientation labels are suppressed. For either right-hand vector expand in its weighted coefficient family. The scalar vacuum term vanishes against the centered left vector. Every other summand is the covariance of C_x* with a bounded creator on J. Let R=|x−y|_1. For r_y(J)≤R/2 its distance from the support of C_x is at least R/2 minus the fixed radius of the latter support. Equation (16) bounds this part by a constant times ε_0^(R/2) times the sum of the coefficient norms with factors c_0^|J|, absorbed by W. For r_y(J)>R/2, use the basic norm bound on a covariance and the exponential tail of the W norm. Both kernels therefore decay exponentially in R with uniform bounds for every pair of the finite orientation labels. Short distances only change the constant.

Translation covariance makes both kernels convolutions; their matrix Fourier series extend holomorphically to a strip about the real Brillouin torus by exponential summability. On the real torus G(k) is uniformly positive by the creator Gram bound (originally almost everywhere, extended everywhere by continuity). On a possibly narrower common strip it stays uniformly within a small perturbation of G(Re k). Its spectrum remains in an open right half-plane: the Hermitian part is still uniformly positive. A holomorphic matrix functional calculus there gives a holomorphic inverse square root, agreeing with the positive inverse square root for real k. The symbol of the orthonormalized band is
```text
H_1(k) = G(k)^(-1/2) M(k) G(k)^(-1/2).
```
It is real analytic and Hermitian on real momenta. Its ordered eigenvalues are continuous and are the exact lattice-band energies in the multiplication representation. This upgrades locality and regularity, not the small-coupling range, identification of a single propagating branch, or the continuum construction.
