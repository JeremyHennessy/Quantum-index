# The actual signed Wilson stress connects distinct neutral quadratic windows

December 22 UTC · A2/C/D1 · actual compact SU(2) Wilson Hamiltonian in electric units, ordered temporal limit. Fixed even periodic spatial sides at least six; sufficiently high finite equal carrier \(n\), then small \(g\) at that fixed regulator. No continuum-scale claim.

**Result.** For the equal-label root, the complete quartic coefficient \(B=W A_4W\) does not commute with the actual quadratic splitting \(F=b_DX+a_DY\) for all sufficiently large \(D=n+1\). For the pure \(X^2\) coefficient of the complete quartic,
\[
                    \liminf_{D\to\infty}D^4 c_{X^2}(D)\ \ge\ 1/576.
\]
But commuting with \(F\) would require \(c_{X^2}=(b_D/a_D)^2 c_{Y^2}=O(D^{-6})\) by the [exact original-square calculation](2026-12-22-wilson-neutral-root-quartic-second-step.md). Hence at each such fixed label and box there exist distinct full spectral windows centered at the separated quadratic energies, and projected root vectors in those windows, with a nonzero leading \(g^4/\sqrt N\) coefficient of the **original signed stress**. The proof does not assume positivity of four-hit amplitudes, identify a specific pair of windows, or control their entire spectral rectangle.

## 1. Crossed plaquette with the two inactive links retained

By [the canonical linked and tensor-rank selection](2026-12-22-wilson-neutral-root-quartic-second-step.md), \(X^2\) can come only from the individual fourth powers of the two crossed quadrants. Fix one such face. The two inactive links have no other active carrier at their common outer vertex. Their product is one loop-coordinate bridge with representation \(m\) on each of the two links; it contributes \(2m(m+2)\) to K, **not** \(m(m+2)\). The two root edges carry weights \(p,q\), initially \(n,n\); the external legs at the two other vertices have fixed weight n. The chosen root pair spin \(l\) is preserved by that one face, and its highest weight at the root is \(2l\). Thus for each allowed triple \((p,q,m)\) the invariant tensors at the three vertices have multiplicity one. This identifies the one-face cyclic subspace after contraction with the spectator network, up to immaterial magnetic multiplets. The ordinary Clebsch–Gordan triangle labels are those of [NIST DLMF §34.2](https://dlmf.nist.gov/34.2).

The fundamental trace changes \((p,q,m)\) by \((\epsilon,\delta,\tau)\) with all signs in \(\{\pm1\}\). We need only its modulus. For labels \(u,v\) with external highest weight \(w\), the probability that the two incident post-fusion labels take signs \(e,f\) at that vertex is
\[
 R_{u,v;w}^{e,f}
   =\frac{\alpha_{u,e}\alpha_{v,f}-ef\, [w(w+2)-u(u+2)-v(v+2)]/8}
          {(u+1)(v+1)},\qquad
 \alpha_{u,+}=(u+2)/2,\quad \alpha_{u,-}=u/2 .
\]
Indeed tensor the normalized original trivalent state with the normalized spinor singlet and apply the two spinor-coupling projections. The single Pauli means vanish, and the singlet two-Pauli contraction gives minus the dot product of the two incident spins. The joint projected trivalent invariant has multiplicity one, so the number is exactly squared overlap, including zero for a forbidden triple. The triangle around the face, with the two old zero links represented by the bridge, has squared matrix element
\[
 |V_{p+\epsilon,q+\delta,m+\tau;\,p,q,m}|^2
 =8\frac{(p+1)(q+1)(m+1)}
           {(p+\epsilon+1)(q+\delta+1)(m+\tau+1)}
      R_{p,q;2l}^{\epsilon,\delta}
      R_{p,m;n}^{\epsilon,\tau} R_{q,m;n}^{\delta,\tau}.
\]
The dimension factors are exactly the ratios from normalizing each independent Haar matrix coordinate after the multiplication. Each of the three vertex contractions of the fundamental trace is an unnormalized spinor invariant of norm \(\sqrt2\); the squared scalar prefactor is therefore eight. Using self-dual spinor bases on inverse links changes phases but not this formula. At \(m=0,\tau=+\), the two outer probabilities are \((p+\epsilon+1)/(2(p+1))\) and its q counterpart. The displayed formula becomes exactly the previously derived two-hit probability \(R_{n,n;2l}^{\epsilon,\delta}\), an independent check of the normalization.

## 2. Fourth-order recursion and the bounded-detuning paths

At fixed \(l,D\), subtract the initial kinetic energy. With \(p=n+r,q=n+s\) the detuning is
\[
             \Delta_{r,s,m}=2D(r+s)+r^2+s^2+2m(m+2).
\]
For high D no different label reachable within four hits is at zero detuning: when \(r+s\ne0\), the term linear in D dominates the bounded rest; otherwise the nonnegative remaining terms vanish only at the initial label. Therefore the scalar one-face fourth coefficient on the original state is the usual reduced-resolvent expression
\[
 e^{\times}_4
 = \left(\sum_i\frac{|V_{i0}|^2}{\Delta_i}\right)
   \left(\sum_i\frac{|V_{i0}|^2}{\Delta_i^2}\right)
   -\sum_{j\ne0}\frac{1}{\Delta_j}
               \left|\sum_i\frac{V_{ji}V_{i0}}{\Delta_i}\right|^2 ,
\]
where \(i\) and \(j\) are the one-hit and two-hit points. To remove any assumption about distant accidentally equal bare energies, restrict the conserved one-face sector temporarily to the finite label diagram reachable in at most four hits. The zero eigenspace in this restricted sector is simple; expansion of its scalar self-energy gives the displayed formula. In the whole-shell frame the \(00\) coefficient is unchanged, because every coefficient word through order four is made of functions of the diagonal K interleaved with at most four copies of this same face multiplier. Both products and frame normalization terms agree on the complete reachable diagram, and any outside piece of an intermediate projector has zero matrix element on these words. The spectator shifts cancel from every denominator. This uses the finite diagram to evaluate an exact coefficient, not to approximate finite-coupling transfer.

Now send \(D\to\infty\) with \(x=l(l+1)/D^2\to \xi\in[0,1]\). At each step the number of labels is fixed and all matrix entries are bounded by two. Points with \(r+s\ne0\) have diverging detuning and make an \(o(1)\) error in the displayed formula. The remaining one-hit states are \((r,s,m)=(1,-1,1),(-1,1,1)\). Each has detuning 8 and first-hop squared matrix element \(x/2\), exactly from \(R_{n,n;2l}^{+,-}\). The remaining two-hit states must have \(m=2\): if \(m=0\) both exterior trivalent constraints force \(p=q=n\), the excluded initial state. Thus the second point is \((r,s,m)=(2,-2,2),(-2,2,2),(0,0,2)\), with detuning 24,24,16.

For the route from one balanced one-hit point to a balanced two-hit point the root probability tends to \(\xi/2\). At each outer vertex \(m=1\to2\); for the active leg with first sign \(e\) and second sign \(e'\), its local \(R\) tends to \((3+ee')/8\). This follows by substituting \(u=n+e,v=1,w=n\) in the formula above. The prefactor tends to \(16/3\). Hence the second-hop squared modulus tends to \(2\xi/3\) if the two active signs are continued, or \(\xi/6\) if both reverse. The first case has exactly one bounded-detuning path into each of \((\pm2,\mp2,2)\), so the two leading walk terms have no sign ambiguity. For \((0,0,2)\) the two paths each have squared product \(\xi^2/12\) before the first denominator. The square of their sum can range at most from zero to \(\xi^2/3\). No phase dependence has to be neglected, bounded by a positive transfer contribution, or guessed from a sign convention.

Consequently, for each of the stated scaling sequences, the distance of \(e^{\times}_4\) from the following interval tends to zero:
\[
 k_0\,\xi^2\le e^{\times}_4+o(1)\le k_1\,\xi^2,\qquad
 k_1=\frac1{512}-\frac1{2304},\qquad k_0=k_1-\frac1{3072}.
\]
Here \(1/512\) is the normalization product, the two continued routes cost \(1/2304\), and the uncertain interference can cost at most \(1/3072\). Even maximal coherent cancellation/augmentation in this actual two-path contribution is covered.

## 3. Interpolate a pure coefficient without computing the relative phases

The one-face operator is a quadratic polynomial in \(X=l(l+1)\) by the two-leg tensor-rank classification. Therefore in the variable \(x=X/D^2\) its second divided difference is exactly \(D^4 c^\times_{X^2}\). Take three allowed integer spin sequences \(l=0\), \(l=\lfloor D/\sqrt2\rfloor\), and \(l=n\). Their x values tend to \(0,\frac12,1\). Values are uniformly bounded in the one-face calculation, so the limiting interpolation weights give
\[
 \liminf D^4c^\times_{X^2}\ \ge\
       2(k_0-2 k_1/4)=2k_0-k_1=1/1152.
\]
This only uses the upper endpoint of the interval at \(x=1/2\), and the lower at \(x=1\); it is rigorous irrespective of how the phase varies with l or D. Both crossed quadrants have the identical coefficient by the root symmetry. No other quartic term can supply \(X^2\), so their sum proves the result.

For \(n\ge2\) the six-operator expansion is unique. If B commuted with F, the [Jacobi argument](2026-12-22-wilson-neutral-root-quartic-casimir.md) would put it in the span of \(I,F,F^2\), forcing the ratio of the two pure square coefficients above. That is incompatible with the distinct large-D orders. Thus some \(u_L^*Bu_{L'}\ne0\) for different eigenvectors of F. The [full-window signed source formula](2026-12-22-wilson-neutral-root-stress-channel-tail.md) gives the leading entry \(4g^4u_L^*Bu_{L'}/\sqrt N +O_{N,n}(g^5)\) between their true disjoint-window projections. For these fixed \(n,N\) it is genuinely nonzero for sufficiently small nonzero g. Nothing here assumes that every window is occupied at fixed physical temperature, that the active vectors are full energy eigenvectors, or that the window width or amplitude is uniform on the isotropic refinement path.

**Verification and limit.** [Exact fixture](verify-wilson-neutral-root-true-signed-transition-2026-12-22.mjs) checks fusion probabilities, the two-link detuning, and a completely phase-agnostic finite-lattice rational interval over all short paths and three interpolation points. In particular negative intermediate detunings are not sent to an absolute-value energy in the self-energy. This is a finite-regulator **lower** witness of surviving signed neutral mixing, not the sought upper bound on all normalized near-zero-frequency stress weight. Ordinary period, population of full thermal windows, fixed physical separations, inverse moment, continuum existence and the common physical threshold still require independent estimates. The next useful test is a quantitative spectral rectangle or a population-weighted use of this channel, not another selection rule for the same coefficient.
