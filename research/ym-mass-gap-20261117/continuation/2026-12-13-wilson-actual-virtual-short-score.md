# The literal Wilson neutral virtual term has a short-bridge rare-field divergence

December 13, 2026 UTC · Track A C/D1 · exact base 341f970cea424bbf8847f51226f6a7d0ffbc6704. One genuine compact open Wilson square after ordered time refinement; full Gauss-singlet space, original period, no electric cutoff.

**Result.** The actual neutral virtual operator \(U_2\), not an arbitrary bounded comparator, has a nonzero short-time kernel between opposite central holonomies. In this model its exact thermal bridge score is not uniformly integrable, and its \(r>1\) moments have an explicit asymptotic at the original Gibbs period, for every fixed finite \(g\ge0\). This rules out directly reusing the bounded-score or an unweighted clipping argument for \(U_2\) even on this physical square. It does not infer a diverging physical inverse moment or a cancellation failure for the full stress on a connected torus.

## 1. Original Gauss square and exact neutral kernel

The physical Hilbert space of one open four-edge square is the class function space of its loop holonomy. Fix any spanning tree, and integrate its Haar gauge variables; the remaining gauge at the root conjugates the holonomy. This gives the isometric class measure \(d\mu(x)=(2/\pi)\sin^2 x\,dx\) for the class angle \(x\in[0,\pi]\). In the orthonormal basis \(\chi_j(x)=\sin((j+1)x)/\sin x\), one spin \(j\) traverses all four links. Thus
\[
 H=K+gV,\quad K\chi_j=4\Delta j(j+2)\chi_j,\quad V=1-\cos x .
\]
The scalar one in \(V\) is immaterial to \(U_2\), but keep it in the actual Gibbs operator. This is the original compact [Kogut–Susskind](https://doi.org/10.1103/PhysRevD.11.395) ordered Hamiltonian; the fundamental character multiplication \(2\cos x\,\chi_j=\chi_{j+1}+\chi_{j-1}\) uses \(\chi_{-1}=0\). See also [D’Andrea–Bauer–Grabowska–Freytsis, physical one-plaquette radial equation (79)](https://scoap3-prod-backend.s3.cern.ch/media/files/84451/10.1103/PhysRevD.109.074501.pdf#page=25) for the known single-square reduction. No small-\(g\) assumption is needed for the square's score comparison.

Use the literal \(U_2=\tfrac12\mathcal E[V-\mathcal EV,\Gamma V]\) from the [Wilson normal form](2026-12-13-wilson-collective-rest-neutral-virtual.md#2-exact-local-charge-elimination-through-the-neutral-correction). Because \(K\) has simple rank-one eigenspaces in the physical class space, \(U_2\) is diagonal. Its diagonal is the signed sum over actual adjacent oscillator colors:
\[
 u_j=\frac{1}{16\Delta}\left(\frac1{2j+3}-\frac{{\bf1}_{j\ge1}}{2j+1}\right)
     =-\frac1{32\Delta}\frac1{(j+1)^2-\tfrac14}
       +\frac{{\bf1}_{j=0}}{16\Delta}.
\]
In particular the vacuum boundary changes the sign and may not be dropped. Under \(f(x)\mapsto\sqrt{2/\pi}\sin x\,f(x)\) the first term is the Dirichlet resolvent of \(-\partial_x^2-1/4\) on \((0,\pi)\), multiplied by \(-1/(32\Delta)\). The Green kernel is \(2\sin(x_</2)\cos(x_>/2)\), found by matching the two zero-boundary solutions at the unit derivative jump. Conjugating back to the original probability Haar class measure yields the complete signed kernel
\[
 {\sf U}(x,y)=\frac1{16\Delta}
             -\frac{\pi}{128\Delta\,\cos(x_</2)\sin(x_>/2)} .
 \tag{1}
\]
Here \(x_<=\min(x,y)\) and \(x_>=\max(x,y)\). This is locally continuous away from the same-end corners, and integrable in absolute value with \(\mu(dx)\mu(dy)\). Most importantly the opposite-corner limit is
\[
 {\sf U}(0,\pi)= {\sf U}(\pi,0)= u_*=\frac{8-\pi}{128\Delta}>0 .
\]
The vacuum correction and the signs in (1) are part of the original neutral mark.

## 2. Exact original Gibbs endpoint score, with no rare-field omission

Let \(K_t^H(x,y)\) denote the class kernel of \(e^{-tH}\). Assign the two short pieces length \(\ell\) and set \(s=8\Delta\ell\), the dimensionless total free heat time. Fix the original period \(B>0\) and \(g,\Delta\). Put
\[
 D_\ell=K_{2\ell}^H,\quad
 N_\ell(x,y)=(e^{-\ell H}U_2e^{-\ell H})(x,y),\quad
 F_\ell=N_\ell/D_\ell.
\]
The exact original unmarked endpoint probability is \(Z_B^{-1}D_\ell(x,y)K^H_{B-2\ell}(y,x)\mu(dx)\mu(dy)\). The positive complement kernel is continuous and bounded above and below at \(B-2\ell\to B\), including central angles; this follows from compact heat smoothing and the bounded potential. The short kernel \(D_\ell\) differs relatively from the free class heat kernel by \(1+O(g\ell)\), uniformly even at its smallest values, by the positive Feynman–Kac weights. In a pair of small opposite caps, \(N_\ell\) is bounded uniformly and converges to (1) there locally uniformly, including the corners. In detail, use half-heat concentration on the two caps, where (1) is bounded and continuous; if one half leaves a slightly larger cap, the sharp compact heat upper supplies a factor polynomial in \(s^{-1}\) times \(e^{-c/s}\). Multiply with the integrable absolute kernel (1). Everywhere the operator Cauchy bound alone gives \(|N_\ell|\le C_\Delta s^{-3/2}\), since the free full group diagonal bounds the averaged class diagonal.

Take fixed opposite caps small enough that (1) is positive there. Their unmarked mass tends to zero exponentially in \(1/s\), but their contribution to \(\mathbb E[F_\ell^+]\) remains bounded below: integrate \(N_\ell K^H_{B-2\ell}/Z_B\) on these caps, cancelling the true denominator. As the overall signed expectation is the original trace expectation of \(U_2\) and finite, centering by it does not remove this obstruction. This is source-specific failure of uniform integrability under the **actual** Wilson path integration, stronger than just exhibiting one adversarial fixed exterior.

## 3. Sharp moment exponent and polynomial power

Let \(r>1\) denote a moment order for this score, not a physical inverse-frequency exponent. Define
\[
 a(v,w)=\frac12\int_{-1}^1 L\!\left(\sqrt{v^2+w^2+2t v w}\right)dt,\qquad
 L(z)=\frac{2\pi\sinh(\pi z/2)}{z},\quad L(0)=\pi^2,\quad C=\sqrt\pi/4 .
\]
Then under the exact original endpoint law,
\[
 \mathbb E|F_\ell|^r\ \sim\
 \frac{2(2/\pi)^2 |u_*|^r K^H_B(\pi,0) C^{\,1-r}}{Z_B}
 \left(\int_0^\infty\!\!\int_0^\infty v^2w^2 a(v,w)^{1-r}\,dv\,dw\right)
  s^{\,6+\frac52(r-1)} e^{(r-1)\pi^2/(4s)} .
 \tag{2}
\]
The coefficient is finite and strictly positive. This is a different polynomial from the preceding arbitrary-mark center-flip case: the numerator for \(U_2\) has a finite, nonzero opposite-corner kernel, and both radial endpoints must be integrated.

To verify (2), average the genuine full-group heat over conjugation of one endpoint at fixed class. If its relative axis cosine is \(t\) then the cosine of the distance is \(\cos x\cos y+t\sin x\sin y\); under Haar conjugation \(t\) is uniform on \([-1,1]\). For \(x=sv,y=\pi-sw\), the distance to antipodality divided by \(s\) tends to \(\sqrt{v^2+w^2+2tvw}\). The two nearest heat images from [the verified compact calculation](manuscript-partial-color/PAPER-I-SHORT-BRIDGE-SCORE-PRIORITY-2026-12-13.md#2-exact-free-reference-constant-and-sharp-interacting-scale) therefore give
\[
 D_\ell(sv,\pi-sw)\sim C s^{-5/2} e^{-\pi^2/(4s)} a(v,w).
\]
The \(v^2w^2 s^6\) factor comes from the two probability Haar measures at the two central points. The two orientations of the caps have equal constants by self-adjointness. The finite-\(g\) potential affects \(K_B^H\) and \(Z_B\) in the coefficient; it does not change the short-kernel asymptotic, and is not dropped from the original trace.

For domination in the caps put \(z=\pi-y\) and \(x,z\le\delta\), with \(\delta\) fixed small. On the half of orientation cosines \(t\ge0\), the distance to antipodality is between \(\max(x,z)\) and \(x+z\): use \(\cos x\cos z-t\sin x\sin z\le\min(\cos x,\cos z)\) and the triangle inequality. The reviewed [Nowak–Sjögren–Szarek, Thm. 1](https://arxiv.org/pdf/1802.09385#page=1) then bounds the orbitally averaged kernel from below, after the stated rescaling, by \(c(1+v+w)^{-1}e^{\pi(v+w)/8}\). Since the numerator is uniformly bounded on the caps, the integrand is dominated by \(C'\,v^2w^2(1+v+w)^{r-1} e^{-(r-1)\pi(v+w)/8}\). Off both cap pairs, \(|x-y|\le\pi-\delta\); a fixed positive-measure cone of nearly aligned axes has distance at most \(\pi-\delta/2\) (rotate the axis by an angle at most \(\delta/2\) and use path length \(\le\delta/2\)). That uniform lower for the averaged kernel, together with the polynomial global bound on \(N_\ell\), makes the off-cap contribution exponentially smaller. There is no claim of replacing that exact calculation by a source-independent clipping constant.

## 4. Controls and decision

The [portable verifier](verify-wilson-actual-virtual-short-score-2026-12-13.mjs) checks 65 original-Haar Green inversions, 36 independent orbitally averaged heat values against the class-character heat, and 36 corner-rescaled heat and neutral insertions with the true free \(U_2\) coefficients. These are numerical formula checks, not a simulation of interacting paths or the basis of the finite-\(g\) proof. Prior mathematical ingredients include classical Dirichlet Green functions, the SU(2) character/Poisson heat formula ([Fegan, Prop. 2.1](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-18/issue-4/The-fundamental-solution-of-the-heat-equation-on-a-compact/10.4310/jdg/1214438176.pdf#page=3)), and the sharp sphere heat estimates. The specific nonzero neutral kernel and its original-period moment are the scoped observations here.

At \(g=0\), \(U_2\) commutes exactly with \(H=K\). This model has **no positive-frequency \(U_2\) line at all** even though (2) diverges. Thus a rare bridge-score divergence is not evidence of diverging Bohr weight. At \(g>0\) the result is still about \(U_2\)'s signed thermal representation, not the total physical stress: other exact terms could cancel or the signed source could have a separate spectral estimate. The prior connected long-block strong-coupling band remains valid. Two successive short-block attempts have now run into this precise obstruction, first for generic bounded marks and then for an actual neutral term. Pivot to a genuinely spectral or jointly canceled treatment rather than shrinking positive bridge blocks or clipping isolated scores. No control of lower-than-crossover bulk energy differences, physical continuum normalized stress, inverse-\(5/2\) moment or common mass gap follows.
