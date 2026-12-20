# First native magnetic derivative of local Wilson cooling

Track A A2/D1, December 20 UTC. On the original periodic SU(2) Wilson transfer at fixed electric coupling, the full physical Gibbs and vacuum local expectations agree through their first magnetic derivatives in the cold limit, uniformly in spatial volume for fixed observable support. This is a derivative **at zero** spatial magnetic coupling, not an estimate on any interval of nonzero couplings or on the full signed stress detector.

## Setup and explicit bound

Use the torus, physical Gauss projection, electric transfer K, q_N and link eigenvalues t_j of [electric Gauss loop cooling](2026-12-20-wilson-electric-gauss-local-cooling.md). For a spatial plaquette p let V_p be multiplication by the real fundamental character, norm at most 2. Work with the native step T(s)=exp(s V/2) K exp(s V/2), V=Σ_p V_p, with no transfer root or approximation. Let ω_(N,s) be the normalized physical state T(s)^N/Tr T(s)^N and ω_(∞,s) its normalized top eigenvector state. The construction of positive physical Wilson transfer is classical; see [Lüscher, DESY-76-054](https://doi.org/10.3204/PUBDB-2017-12685). Here the derivative of the simple electric top is used only at fixed finite volume.

For bounded self-adjoint A supported on the finite link set F, let m_F be the number of plaquettes with all their links in F, r=t_1^4 and δ=Pr_(N,0)(at least one nontrivial link label in F). Take the entire bound to be zero when m_F=0. Then

    |∂_s [ω_(N,s)(A)−ω_(∞,s)(A)] at s=0|
      ≤ m_F ||A|| [2 N δ + 4 (1+r)/(1−r) (δ+r^N)].

Here δ≤min(1,C |F| q_N^4), independent of volume when 100 q_N≤1/2. In particular r^N≤q_N^4. The coefficient at fixed β therefore cools as O(m_F ||A|| (N+(1−r)^−1)|F| q_N^4). This also bounds the trace norm of the difference of derivatives of the two reduced states, by duality. No small global heat-trace assumption is needed.

## Proof

**Native clock and support.** At s=0, T′=(VK+KV)/2 and derivative of the denominator is zero by the center sign of any one plaquette edge. The numerator derivative divided by Z=Tr K^N is the sum over p and l=0,…,N of Tr(K^(N−l) V_p K^l A)/Z with endpoint weights 1/2 and all interior weights 1. These are exact product-rule coefficients. A linkwise center sign outside F fixes A and K, commutes with the Gauss projection and flips the contribution whenever that link lies on p. Thus only the m_F plaquettes survive. An ambient A can be averaged by gauge conjugation before compression, preserving F and not increasing its norm. Equivalently, all operators in the physical trace can be compressed to the Gauss space.

**Locally trivial endpoint versus its complement.** Let P project onto trivial representation on all links of F and Q=1−P. Both commute with K and Gauss. For p⊂F, PV_pP=0. In the kinematic space V_pP makes the electric plaquette vector χ₁ on the four links and leaves all other links unchanged; consequently K V_pP=r V_pP K, an identity that also holds after restriction to Gauss-invariant states. The terms with a P endpoint are exactly r^l c_p and r^(N−l) conjugate(c_p), with c_p=Tr(K^N P V_p A P)/Z. The compressed product is scalar on the spectator factor, so c_p=(1−δ)⟨Ω,V_p A Ω⟩ and the vacuum coefficient has modulus at most 2||A||. The use of all of F, not just the four links of p, is essential here: A can depend on spectator occupations inside F. Excited spectators outside F are included in the full normalized trace.

The weighted sum of r^l is S_N=(1+r)(1−r^N)/(2(1−r)). The vacuum derivative equals S_∞ times the sum of the two vacuum-oriented coefficients: differentiate the simple top-vector equation, using (T′Ω)_p=(1+r)V_pΩ/2 and (1−K)^−1 V_pΩ=V_pΩ/(1−r). Thus the two cross blocks differ by at most 4||A|| S_∞(δ_F+r^N), which is bounded by the stated conservative second term.

**Both endpoints locally excited.** For every l, use Schatten Hölder on the full physical trace with K^(N−l)Q, QV_pQ, K^lQ, QAQ. The two Schatten powers N/(N−l) and N/l multiply to the trace debit Tr(K^N Q), including l=0,N by operator norm at exponent infinity. Thus each term costs at most 2||A|| δ_F, and the sum of the native weights is N. No comparison of arbitrary vectors with imaginary-time evolved unbounded observables is needed, and high common spectator energies are retained.

## Negative controls and scope

Extensive, independent excited spectators cancel rather than requiring cold global trace. A local A involving spectator links inside F cannot in general be bounded by the four-link δ_p with the preceding argument: the P-block contraction can depend on their occupation. This is why the theorem explicitly uses δ_F. The central-sign restriction also does not persist at second order: two magnetic insertions on the same exterior plaquette already have even sign. A linked cancellation, not center parity alone, is required there. The function can agree through first order and still have an order-squared response; there is no uniform Taylor remainder here. Also the bound is not uniform in β or physical refinement; closeness of equal-time local states at a reference point entails neither low stress spectral weight nor a gap, and would not exclude Maxwell, critical logarithmic tails or hidden neutral states. The first inverse fifth, the common physical threshold, and the continuum limits remain open.

[Exact fixture](verify-wilson-electric-first-magnetic-cooling-2026-12-20.mjs) independently expands the noncommuting finite transfer derivative with integer arithmetic and compares it to the endpoint calculation, with a genuine both-excited transition and an extensive independent spectator factor (197,568 assertions). This checks the arithmetic and separation mechanism, not the infinite-dimensional Wilson theory or convergence.
