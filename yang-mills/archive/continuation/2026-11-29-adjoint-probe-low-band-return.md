# A centered adjoint Wilson probe regains the lowest transfer band

2026-11-29 UTC. Exact finite-volume perturbation at zero spatial Wilson coupling, with arbitrary positive temporal Wilson coupling. This concerns an adjoint **autocorrelation with a positive spectral measure**, not the previously analyzed signed mixed correlator. It does not use an isotropic or spatial continuum limit.

Use the [Wilson transfer convention](https://doi.org/10.1007/BF01614090) and finite cubic spatial tori with all side lengths at least six, as in the [fundamental-band Hessian](2026-11-27-wilson-transfer-plaquette-gap-hessian.md). The gauge-invariant transfer is T(v)=exp(vV/2) K exp(vV/2), V=Σ_p Tr(U_p)/2, with K the temporal convolution normalized at the constant. Let t>0 be its temporal coupling; write q=(I₂(t)/I₁(t))⁴ and h=(I₃(t)/I₁(t))⁴. The lowest non-vacuum energy band at v=0 is the isolated q cluster of T, spanned by orthonormal f_p=χ₁(U_p), where χ_j has spin j/2. The adjoint trace O_p=χ₂(U_p) acting on the constant is the normalized vector g_p with eigenvalue h<q. Distinct g_p are orthogonal: even for edge-neighbors the two face holonomies are conditionally independent Haar after fixing any common edge, since all remaining paths have disjoint edges and independent Haar.

Let ψ₀(v) be the normalized positive vacuum, Λ(v) its eigenvalue, U(v)=T(v)/Λ(v), and P(v) the Riesz projector on the continuation of the q cluster. For any fixed real coefficients c_p let O_c=Σ_p c_p O_p, and define the exact vacuum-centered source
$$
a_c(v)=\big(O_c-\langle\psi_0(v),O_c\psi_0(v)\rangle\big)\psi_0(v).
$$
All perturbation statements below fix t and the torus unless indicated otherwise.

## Positive low-band weight

The derivative of the projected source is
$$
\left.\frac{d}{dv}\big[P(v)a_c(v)\big]\right|_{v=0}
=A_t\sum_p c_p f_p,\qquad
A_t=\frac14\left(\frac{q+h}{q-h}+\frac{1+q}{1-q}\right)>0 .
$$
In particular the first-band weight is v² A_t² Σ c_p²+O(v³), positive for every nonzero array and sufficiently small nonzero v. The leading linear map is full rank on the plaquette-indexed cluster; this does not establish full physical Hilbert-space totality.

To see the formula, T'(0)=(VK+KV)/2. The moving vacuum contributes ψ₀′(0)=(1+q)/(4(1−q)) Σ_r f_r. Its matrix element against f_s after O_p is zero unless r=s by link-center parity. If s≠p, Haar independence of the two face holonomies then gives zero since Eχ₂=0; if s=p, E[χ₁²χ₂]=1 by χ₁²=1+χ₂. Thus the contribution is the second positive term in A_t. The derivative of the scalar centering is in the vacuum line at zero and is killed by P(0). In fact P(v) kills the subtracted vector along ψ₀(v) at each v.

For the moving band, the Riesz projector derivative maps any h-eigenvector g into P(0)T'(0)g/(q−h), even if the h eigenvalue is itself degenerate. In ⟨f_s,Vg_p⟩ only insertion r=s is possible by parity. For s≠p the product again vanishes by Haar independence; for s=p the result is 1/2. This gives the first positive term in A_t. The two contributions add; using a fixed vacuum or a fixed first-band projector omits a term. No spatial excitations are removed by setting t large in this identity.

## How a small spectral weight changes decay

For nonzero c and positive integer n put C_v(n)=⟨a_c(v),U(v)^n a_c(v)⟩. For every sequence v→0, n=n(v)→∞ with n=O(log(1/|v|)) at fixed t and torus,
$$
\frac{C_v(n)}
{\|c\|_2^2\, [\,h^n+v^2 A_t^2 q^n\,]}\longrightarrow 1 .
$$
At v=0 the whole observable sees h^n only. For each fixed small nonzero v it has nonzero spectral mass in the q cluster, so its large-time exponential rate is instead set by the largest eigenvalue of U(v) in that cluster on which the source has weight. That eigenvalue is q+O(v); no simplicity or overlap with a particular eigenline is asserted. Comparing the two displayed terms locates the crossover at n≈2 log(1/(|v|A_t))/log(q/h). This is a joint small-v and moderate-time asymptotic, not an all-time approximation replacing the perturbed band by q.

Proof: use orthogonal spectral projectors near q and h, and the exact vacuum projector. Compactness gives isolation of every positive eigenvalue of K. The h cluster has weight ||c||₂²+O(|v|) and all its normalized eigenvalues are h+O(|v|); the q cluster has the weight above and eigenvalues q+O(|v|). Uniformly over n in the stated range, these yield the two terms with relative errors o(1). The remaining (vacuum-free) vector has norm O(|v|) since at zero it is entirely in the h cluster. The remaining spectrum is at most q−δ for some fixed δ>0 and is positive, so its contribution is O(v²(q−δ)^n), negligible relative to v² q^n when n→∞. Positivity also shows why omitting a low band cannot be justified by its small bare weight when the time grows.

For any fixed positive integer delay m, the same proof gives the two-time positive difference C_v(n)−C_v(n+m) with leading denominator ||c||₂²[(1−h^m)h^n+v²A_t²(1−q^m)q^n]. The spectral multiplier 1−x^m removes the vacuum exactly but is strictly positive on both bands. Thus the small low-band weight survives even in the positive-difference observable; the crossover shift is only a fixed additive time offset at fixed t,m. This is the finite-transfer counterpart of the phase-mixture positive difference, not a bound on the continuum packet.

## Large temporal coupling coefficient and limits

The [fixed-order Bessel expansion](https://dlmf.nist.gov/10.40) gives q=1−6/t+O(t⁻²), h=1−16/t+O(t⁻²) and hence A_t/t→2/15. Thus the slope of the vacuum-centered band overlap with respect to the scaled spatial parameter γ=tv has a nonzero anisotropic limiting coefficient. This is a limit of derivatives at zero. The neighborhood and error terms above are not controlled uniformly in t, volume, or the isotropic choice v=t. Neither the adjoint plaquette source nor this bare transfer scale has been identified with the matched stress-trace packet. The requisite large-separation estimate after the prescribed ultraviolet and volume limits remains open.

Numerical check only: in the one-plaquette class-function basis with 30 characters, direct matrices for K and χ₁ multiplication evaluated the exact moving vacuum and centered autocorrelation. Across t=2,10,100,1000 and γ=10⁻³,10⁻⁴ the ratio of the low-band weight to (vA_t)² differed from one by <5×10⁻⁸; near the crossover the two-term correlation ratio differed by <2×10⁻⁷. This is a regression check, not a substitute for the full-torus identities.
