# What finitely many positive-time Wilson correlations can certify about a threshold

**Scope:** finite measurements of a calibrated nonzero centered physical vector at fixed regulator. This supplements the [one-ratio test](./2026-12-01-contact-free-positive-time-spectral-test.md) and applies to the [stationary quotient band approximation](./2026-12-01-signed-boundary-quotient-packet.md). It makes no interacting continuum spectral claim.

Let A=e^(−hH), v=e^(−t₀H/2)ψ/√C(t₀), and m_j=<v,A^jv>=C(t₀+jh)/C(t₀), where C(t₀)>0, t₀>0, and h is a positive admissible delay. For a threshold s>0 put q=e^(−hs). Lower energies correspond to x=e^(−hE)>q. From exact m₀,…,m_(2n+1) form B_ij=m_(i+j+1)−q m_(i+j) for 0≤i,j≤n.

- A strict positive cᵀBc is the expectation of (x−q)p(x)², p(x)=Σ c_j x^j. Thus the actual packet has nonzero visible weight at E<s.
- If B is negative semidefinite, these same finite measurements admit a probability with support in [0,q]. Indeed take the compression J of A onto span(v,Av,…,A^n v). The matrix inequality is exactly J≤q on that span (a singular Gram causes no issue). J^jv=A^jv for j≤n. Degrees up through 2n are paired as inner products of these vectors; degree 2n+1 is paired with one intervening J, equal to the corresponding A pairing. The spectral measure of J at v supplies the compatible probability. This is the compressed [Gaussian quadrature construction](https://doi.org/10.1090/S0025-5718-69-99647-1). The endpoint x=0 can be interpreted as an exactly zero transfer eigenvalue and does not create low finite energy. No conclusion about actual unseen low-energy weight follows from compatibility.
- If actual weight lies in x>q, some finite degree eventually detects it: choose p=x^n, compare the positive contribution of an interval x≥q+δ of positive probability with at most q·q^(2n) negative contribution. This is not a uniform degree bound for an unknown small weight or threshold margin.

## Sensor error and a quantitative bracket

For p=T_n(2x/q−1), using [Chebyshev growth](https://dlmf.nist.gov/18.5), W=E[(x−q)p²] and U=(1−q)T_n(2/q−1)². If |W−w|≤η, then

    Pr(x>q) ≥ max(0,(w−η)/U),
    Pr(x≥q+δ) ≤ min(1,(q+w+η)/(δ T_n(1+2δ/q)²)),  0<δ≤1−q.

The polynomial contribution is between −q and zero for x≤q, nonnegative above, bounded by U globally, and at least the stated positive denominator above q+δ. Measurement intervals for individual moments can be propagated, but their monomial coefficients can be ill-conditioned. A direct quadratic pairing of the time-shift test avoids deliberately forming those differences from separate moments.

## Band replacement directly in probability

If ||ψ−ψ̃||≤ε, heat-evolving to time t₀/2 does not increase ε. Write u=e^(−t₀H/2)ψ, ũ similarly. For ε<||u||, the TV of the two normalized spectral probabilities is at most ε/||u||=ε/√C(t₀). Indeed the difference of the two normalized rank-one density matrices has half trace norm equal to the sine of their angle (diagonalize on their two-dimensional span). The sine is the distance from u to span(ũ) divided by ||u||. A spectral measurement cannot exceed that trace distance in its probability difference. Every bounded test therefore costs its oscillation times ε/√C(t₀), not an additional absolute monomial coefficient norm for the band error. For the above witness the oscillation is at most q+U. This bound applies to the same Hamiltonian at the same regulator; it does not compare two theories or create a lower bound on C(t₀).

Independently verified 800 moments of rank-n+1 compressions in 100 diagonal spectra using twice-reorthogonalized Krylov bases; largest residual 6.11×10⁻¹⁶. As a real fixed-graph benchmark, the [single Wilson square](./2026-12-01-isotropic-wilson-single-plaquette-spectrum.md) has limiting normalized positive-step moments (ρ²)^j and hence a rank-one limiting Gram, cleanly giving the sole visible lattice-step mode. Its norm at fixed positive physical time vanishes on refinement, so it does not meet the needed normalization in four dimensions.

**Decision:** use this certificate when an actual calibrated continuous packet supplies positive-time moments. It can falsify a proposed lower threshold or delimit low-energy weight, never certify a continuum gap from finitely many small ratios. Continue the connected-region or genuine collective-mode research to find the missing physical norm.