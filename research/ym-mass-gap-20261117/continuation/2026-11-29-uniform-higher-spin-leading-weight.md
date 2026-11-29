# Matching leading coefficient for higher-spin Wilson window weight

Research only, same finite open cubic boxes, fixed spatial spacing, normalization, and parameter range as [the preceding filter theorem](2026-11-29-uniform-higher-spin-window.md). For every fixed j≥2 and 0<η<1, let J=(6−η,6+η). Uniformly for all boxes and face placements, large enough t and small enough 0<|g| with independent thresholds, the exact centered plaquette weight satisfies
     
    ||1_J(E)a_j||² =
        |g|^(2j−2) [A(j,t)/t^(j−1)]²
        + O_(j,η)(|g|^(2j−1)(1+log(1/|g|))^(2j−1)).
     
Here A(j,t) is the exact one-face coefficient of [the local all-spin calculation](2026-11-29-all-spin-plaquette-low-band.md). This is a local spectral-weight expansion in a fixed window, not a statement that the interacting spectrum in that window is an isolated band, nor a continuum estimate.

## A filter with no zero in the target window

Keep the same finite spin caps and k=floor(t/10), X=U^k, q=x_q as in the preceding note. Every intermediate vector is gauge invariant, so a nonempty support has degree at least two at each incident vertex, and therefore at least four edges. Use only the empty multiset and the multisets with at least four edges in the cap, discarding the target four fundamental labels. For every remaining nonempty entry the limiting free energy is ≥7.5: five or more edges each cost ≥1.5, and four edges not all fundamental cost ≥8.5. Hence the corresponding finitely many x_i stay a positive distance from the whole closed interval in the X-variable corresponding to J for t sufficiently large. The empty entry x_i=1 stays separated as well. The normalized polynomial
     
    W(x)=∏_i ((x−x_i)/(q−x_i))^j
     
has uniformly bounded coefficients, W(q)=1, and |W(x)|≥c_(j,η)>0 throughout the window. This construction needs no spacing between nuisance roots, only their separation from the window and q.

## Weighted and unweighted mass

At each fixed box and t, the local vector W(X)a_j has no Taylor coefficients below j−1, and its degree-(j−1) coefficient equals [A(j,t)/t^(j−1)] χ₁(U_p). Indeed the residue argument on the finite spin compression agrees with replacing W by the holomorphic function equal to W near q and zero near every nuisance node through order j−1. The result is W(X) times the continued free q projection applied to a_j to that order. The projected vector first starts at order j−1 by the edge-spin argument and its leading free vector is left unchanged by W(X(0)). Multiplication by (X−q) then annihilates this coefficient, so (X−q)W(X)a_j starts at order at least j. No full spectral separation at nonzero g uniform in volume is used here.

Apply the preceding note's uniform stationary moment expansion to the squared norms of both these vectors. Their moments use only polynomials of fixed degree in X and bounded local observables. The first squared norm has the stated leading coefficient and a remainder O(|g|^(2j−1)(1+log(1/|g|))^(2j−1)), by choosing m=2j−1. The second is O(|g|^(2j)(1+log(1/|g|))^(2j)), using m=2j and positivity. Let P=1_J(E). Outside J, |X−q|≥c_η in the scalar calculus, so the weighted mass outside J is bounded by c_η^(-2)||(X−q)W(X)a_j||².

Inside J, |1/W(x)^2−1|≤C_(j,η)|x−q| by the derivative bound and the absence of zeros throughout the interval. Integrate this inequality against the weighted spectral measure and use Cauchy–Schwarz: the difference between ||Pa_j||² and ||P W(X)a_j||² is at most C ||W(X)a_j|| ||(X−q)W(X)a_j||. This is O(|g|^(2j−1)(1+log(1/|g|))^j), which fits the displayed remainder. These estimates remove the weight without narrowing the target window or exchanging a fixed-g and small-g limit. In particular the coefficient tends to the known positive Hamiltonian one-face constant squared as t grows.

No uniform bound over all j, excitation-band isolation, spatial continuum construction, or external-review claim follows.
