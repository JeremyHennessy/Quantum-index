# A quadratic small-frequency bound for the actual isotropic Wilson coupling tangent

December 11, 2026 UTC · Track A D1 · base 56f81f340a7f6d2b986995380e8cbe3701e67524 · research only.

**New estimate.** In a fixed even spatial SU(2) torus at sufficiently small positive Wilson parameter β, the full uniform one-step log-coupling score on the actual leading center-neutral plaquette band has positive-frequency thermal weight at most
\[
 C_{L,N}\beta^{4N+4}\Omega^2
\]
on every lattice-energy window \(0<\omega\le\Omega\le1\). No lower bound on the splittings is assumed. For the **complete** bare score, any fixed finite grade cutoff \(G\ge4\) gives
\[
 \mathcal W_{+}(\Omega)\le
 C_{L,N,G}\bigl[\beta^{4N+4}\Omega^2+\beta^{g_+(N-1)+4}\bigr],       \tag{1}
\]
where \(g_+\) is the first actual physical kinetic grade above \(G\), \(N\ge2\) is the unchanged integer period, and the valid small-β interval may depend on G and the spatial box. The tail in (1) is paid using its genuine original-period heat and has **no** Ω gain. This advances the [previous uniform-in-Ω bare-band estimate](2026-12-11-wilson-neutral-energy-plateau.md#4-actual-positive-near-null-packets-at-fixed-strong-coupling), not the physically normalized continuum stress.

## 1. Exact lattice regulator and source

Keep the three spatial lengths even and at least six. Work on the ordinary Gauss-invariant Hilbert space, in the simultaneous +1 electric-center character. Let \(T(\beta)=MKM\) with \(M=e^{\beta V/2}\), \(V=\sum_{\text{spatial }p}\operatorname{ReTr}U_p/2\), and \(K\) the true link kinetic operator, divided by its scalar vacuum normalization as in the [neutral energy calculation](2026-12-11-wilson-neutral-energy-plateau.md). Its multipliers are products of \(r_n=I_{n+1}(\beta)/I_1(\beta)\). The complete matched bare source is \(B=\beta\partial_\beta T\), including **both** temporal and magnetic terms. For positive eigenvalues \(\lambda_i\) and actual normalized site eigenvectors \(v_i\), write
\[
 E_i=-\log\lambda_i,\quad A_{ij}=\frac{\langle v_i,Bv_j\rangle}{\sqrt{\lambda_i\lambda_j}},\quad
 p_i=\lambda_i^N/\operatorname{Tr}T^N .
\]
The choice of common scalar shifts only diagonal/equal-energy terms. Let \(\mathcal W_+\) sum \(|A_{ij}|^2\) over distinct energies \(0<E_j-E_i\le\Omega\), with either forward \(p_i\) weights or their thermal log means, and optionally the native log dressing \(\phi(E_i-E_j)=(E_i-E_j)/(2\sinh((E_i-E_j)/2))\) squared. There is no heat-period substitution. Energies here are in lattice units; to express a physical frequency at fixed spacing a use \(a\,\omega_{\rm phys}\), without a claim of uniformity in a. All exact zero-energy blocks, including the neutral plateau, are expressly excluded.

## 2. Analytic peeling gives actual eigenvectors despite shrinking relative-grade gaps

At fixed finite box, the Bessel series for \(I_{n+1}/I_1\) is analytic through β=0 after cancelling β in numerator and denominator, on a small complex disk. Uniform compactness and norm analyticity follow from the factorial upper bounds on each link, uniform on any smaller disk and after the finite tensor product and invariant restrictions. The real positive operator \(K^{1/2}M^2K^{1/2}\) has the same nonzero spectrum as the site operator; it lies in positive form order between \(e^{-C_L\beta}K\) and \(e^{C_L\beta}K\) for positive β. Ordered eigenvalues of each fixed occupied grade g therefore lie within \([c_{L,g},C_{L,g}]\beta^g\) at sufficiently small β, and all later grades lie below \(C_{L,g'}\beta^{g'}\) for the next occupied grade \(g'>g\). Multiplicity of each grade is finite. In the chosen sector the first grades are vacuum 0 and elementary plaquettes 4; every occupied grade is even.

First isolate the analytic Riesz vacuum and straighten its projection by the analytic, real-unitary Kato transport \(\Gamma'=[P',P]\Gamma\), \(\Gamma(0)=I\). On the fixed complement the resulting operator is \(O(\beta^4)\) in norm for small **positive** β by the spectral bound. Since it is operator-norm analytic, its first four Taylor coefficients vanish; dividing by β⁴ has an analytic extension to zero. The next grade becomes a finite spectral cluster separated from zero. More explicitly, ordered eigenvalues and norm continuity of the rescaled compact operator identify exactly m grade-four eigenvalues approaching \(4^{-4}\), and all later eigenvalues go uniformly to zero. The limiting cluster is precisely the Haar grade-four space \(P_4\): the [actual plaquette midpoint estimates](2026-12-11-wilson-neutral-energy-plateau.md#2-isolated-actual-plaquette-band-and-complete-score) give \(v_i=P_4u_i+O_L(\beta)\) for each of these m site eigenvectors, and the first straightening tends to identity. As m is fixed this is operator-norm subspace convergence.

Riesz-isolate and straighten this cluster as well. Repeat for every occupied g up to the fixed G: after removing the preceding isolated analytic clusters, the norm of the original restricted transfer is \(O(\beta^g)\); divide by β^g at zero, and a finite positive block is separated from the remaining zero spectrum. To see the latter point with no assumption about eigenvectors, the fixed finite number of eigenvalues in this grade are uniformly bounded below and above after division, and the entire later sequence converges uniformly to zero; pass these inequalities to the norm limit by minimax. Ordinary one-parameter Hermitian analytic diagonalization (Rellich) in each straightened finite block now gives orthonormal analytic **actual site vectors** \(v_i(\beta)\) through zero, after restoring the transports, regardless of internal crossings. This is a finite-depth argument on a compact infinite-dimensional transfer, not a uniform diagonalization of the whole spectrum accumulating at zero. The relevant standard tools are [Kato, Ch. II §§4 and 6 and Ch. VII analytic perturbation](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1#page=122); the group grading and relative separation here come from the original Wilson law.

## 3. The even torus gains a power on the first band

Let \(J\) act by multiplying each positively oriented site link \((x,\mu)\) by the center sign
\[
 \xi_{x,\mu}=(-1)^{\sum_{\nu<\mu}x_\nu}.
\]
This is single-valued on an even torus and its coboundary is \(-1\) at every elementary spatial face (the \(\nu\)-edge for \(\mu<\nu\) picks up the extra sign after a unit \(\mu\) shift). \(J\) commutes with the gauge projection, fixed center-character projections and the linkwise central convolution. Consequently it sends \(V\) to \(-V\) and acts as \(-I\) on \(P_4\), whose vectors are the individual fundamental plaquette traces. Also \(r_n(-\beta)=(-1)^n r_n(\beta)\). Applying the central gauge transformation simultaneously at one color of the bipartite graph multiplies every link by \(-1\) and is trivial on physical invariants, so the total grade is even there and \(K(-\beta)=K(\beta)\). Therefore
\[
 T(-\beta)=JT(\beta)J,\qquad J^2=I.
\]

Riesz projections inherit this symmetry. Each of the two site transports at vacuum and grade four has \(\Gamma(-\beta)=J\Gamma(\beta)J\) on its underlying fixed invariant space: differentiate \(P(-\beta)=JP(\beta)J\) and use uniqueness of the transport ODE. Thus the straightened rescaled grade-four block is **even** in β, since the restriction of J to that limiting space is scalar. Diagonalize this analytic Hermitian block in the variable β², not in β. On restoring the original site transports choose the true eigenvectors to satisfy \(v_i(-\beta)=-Jv_i(\beta)\) for g=4. Inside this band \(\langle v_i,v'_j\rangle\) is analytic and **odd**, yielding
\[
 |\langle v_i(\beta),v'_j(\beta)\rangle|\le C_L|\beta|.
\]
It is the intra-band connection that is small; derivatives into other grades need not be small. The scalar action of J on the limiting band matters. A two-state even/odd mixed-parity block has a perfectly analytic covariant eigenframe but a nonzero constant connection.

## 4. Matched derivative and full original heat

Differentiating the original eigenvalue equation and testing against a distinct-energy \(v_i\) gives the exact signed identity
\[
 A_{ij}=\beta\,\frac{\lambda_j-\lambda_i}{\sqrt{\lambda_i\lambda_j}}\,
                   \langle v_i,v_j'\rangle
       =2\beta\sinh((E_i-E_j)/2)\langle v_i,v_j'\rangle .          \tag{2}
\]
The native log dressing cancels the hyperbolic factor exactly, leaving \(\beta(E_i-E_j)\langle v_i,v_j'\rangle\). Division by the splitting is never used; the construction also handles arbitrarily slow positive degeneracy approach. On the g=4 window the ordinary undressed score is \(O_L(\beta^2\Omega)\), using \(\Omega\le1\). Its original heat mass is \(O_{L,N}(\beta^{4N})\), proving the leading-band result. In every other fixed occupied grade \(g\ge6\) up to G the analytic connection is bounded, so the score is \(O_{L,G}(\beta\Omega)\) and that finite band's squared thermal weight is at most \(O_{L,N,G}(\beta^{gN+2}\Omega^2)\). This is bounded by the leading-band power for \(N\ge2\). At sufficiently small β, the energy distance between different resolved grades, and between the last resolved grade and the full tail, exceeds the window 1. The vacuum has no positive-frequency self pair.

To pay the entire unresolved tail, use the original exact bare readout
\[
 A_{ij}=\langle u_i,D u_j\rangle+\beta\cosh((E_i-E_j)/2)\langle v_i,V v_j\rangle ,
 \qquad D=\beta K^{-1}\partial_\beta K,
\]
where \(u_i=K^{1/2}Mv_i/\sqrt{\lambda_i}\) are the orthonormal midpoint vectors. Bessel bounds give \(\|DK^{1/2}\|\le C_L\beta^2\) on the physical sector: the vacuum multiplier derivative vanishes, the first nonzero grade is four, and the factorial label tail is uniform. Thus \(\|Du_i\|\le C_L\beta^2/\sqrt{\lambda_i}\), with the exact domains from \(DK^{1/2}\) bounded. Sum the squared row over \(|E_i-E_j|\le1\) by Bessel orthogonality. This costs at most \(C_L(\beta^4/\lambda_i+\beta^2)\). Thermal weights in that window are bounded by a constant depending only on fixed N times \(p_i\), and \(\operatorname{Tr}T^N\) is bounded below by the vacuum contribution. Ordered comparison with K and its polynomial label multiplicities/factorial tails give \(\sum_{\rm tail}\lambda_i^{N-1}=O_{L,N,G}(\beta^{g_+(N-1)})\) and \(\sum_{\rm tail}\lambda_i^N=O_{L,N,G}(\beta^{g_+N})\). Since \(g_+\ge6\), this pays (1), without assuming a cutoff in the thermal trace. With just G=4 and the entire leading-band width \(O_L(\beta^2)\), the leading observed positive part gains four β powers over the preceding size bound; the tail may dominate depending on fixed N. Increasing a fixed G buys an arbitrarily high **strong-coupling** power in the unapportioned tail, not interchange of G with \(\Omega\downarrow0\).

## 5. Limits and falsification

The suppression is specific to the derivative of the **same** actual interacting transfer along the parameter that is varied. It need not hold for an unmatched mark (compare the [local isotropic hot pair](2026-12-11-isotropic-wilson-hot-doublet.md)), an arbitrary two-source normalized stress, an uncapped infinite sum of physical grades, or weak coupling. Diagonal Gibbs means can survive exactly, even in the proved band. An analytic finite block may have nonzero frequencies tending to zero faster than any specified power in a family of models while (2) still suppresses its matched tangent. Standard gapless controls (Maxwell or logarithmically soft spectra), hidden states, and neutral transmission are therefore not excluded. The finite-volume proof gives neither a uniform weak-coupling connection bound nor the exact physical inverse-5/2 moment or a mass gap. The useful next question is whether an actual continuum-normalized source can be certified as such a matched derivative with an original-period **source-weighted** connection norm uniform in refinement; absolute eigenframe bounds for full hot bands are not assumed.

[Exact fixture](verify-wilson-even-torus-tangent-band.mjs): 6,312 torus plaquette sign checks and 18,936 link-period checks, 96 odd-wrap defects, 189 analytic connection/parity cases, 945 exact matched derivative matrix identities, and 13 scalar-parity counter-controls. The finite matrices verify algebra independently of the analytic explanation; they are not Wilson spectra or an independent external referee. Positive transfer is classical ([Lüscher](https://bib-pubdb1.desy.de/record/396349)), as is analytic diagonalization; the new scoped combination is the actual sign-equivariant ambient Wilson band estimate with its original heat remainder, not an originality or publication claim.
