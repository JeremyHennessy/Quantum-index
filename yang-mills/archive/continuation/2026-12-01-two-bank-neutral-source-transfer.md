# Two adjacent auxiliary banks preserve the real neutral source

This is an exact finite-regulator result for the actual stationary ordinary SU(2) Wilson transfer, not a rate claim. It avoids the [one-midpoint ambiguity](2026-12-01-midpoint-channel-smeared-nonidentifiability.md) without substituting a midpoint plaquette for a spatial or temporal physical insertion.

Let \(dH\) be product Haar on a spatial slice, \(W(x)\) its spatial Wilson weight, \(N\) the number of spatial links, and \(\gamma\) standard Gaussian on the collection of real four-vectors. In temporal gauge set
\[
A(g,x)=e^{-\beta N/2}W(x)^{1/2}\exp(\sqrt\beta\,g\cdot x).
\]
With these conventions \(T=A^*A\) is the ordinary kernel \(W(x)^{1/2}W(y)^{1/2}\exp(\beta x\cdot y)\). Let \(\psi>0\) be a normalized ground eigenfunction of \(T\) at \(\Lambda\); put \(\phi=A\psi/\sqrt\Lambda\). Thus \(AA^*\phi=\Lambda\phi\) and \(\|\phi\|=1\). Any overall Wilson action constant would cancel from the probability law. The spatial gauge symmetry sends g and x by the same orthogonal left/right transformations; centered gauge-invariant insertions stay in the physical sector.

## A genuine alternating Markov law

The stationary alternating process of slices \(X_j\) and banks \(G_j\) (the latter between \(X_j\) and \(X_{j+1}\)) has adjacent joint density \(\psi(x)A(g,x)\phi(g)/\sqrt\Lambda\) relative to \(dH\,d\gamma\), with reversible conditional links in both directions. Multiplying conditional densities and cancelling intermediate eigenfunctions gives the path law. Integrating a bank between two slices gives the usual stationary Wilson Doob transfer. Conversely, given a finite slice history, its internal banks are exactly the independent Gaussian midpoint observations \(G_j=\sqrt\beta(X_j+X_{j+1})+\zeta_j\). Thus this represents the actual augmentation, not a resampled model. The **full** banks alone also form a Markov chain (two steps of the alternating chain); the assertion does not apply to projections of a bank or to earlier reduced slab variables.

Between prescribed banks \(g_-,g_+\), the slice law is
\[
d\pi_{g_-,g_+}(x)
= \frac{W(x)e^{\sqrt\beta(g_-+g_+)\cdot x}dH(x)}
       {\int W(z)e^{\sqrt\beta(g_-+g_+)\cdot z}dH(z)}.
\]
In particular the ground state \(\psi\) cancels from this bridge. For any finite bank string, the slices interior to it are conditionally independent with these laws using their own adjacent banks. This remains true conditioning on all banks by the cylinder conditional identities and conditional expectation convergence.

For a spatial slice probe \(f\), let \(M_j(f)=\int f\,d\pi_{G_{j-1},G_j}\). For distinct j,k and square-integrable probes the equality
\[
\operatorname{Cov}(f(X_j),h(X_k))
=\operatorname{Cov}(M_j(f),M_k(h))
\]
is exact, **including when the two marks share one bank**. At coincidence the difference is the averaged conditional covariance on the slice and need not vanish. The identity holds with any fixed regulator-dependent normalization simply by linearity. It is not a reconstruction of the source's value on a single history. It preserves correlations because the true residuals on distinct slices have zero conditional cross covariance.

For a temporal bond insertion \(D(X_j,X_{j+1})\), its three-bank mark is the expectation using the product bridge laws of these two slices. In temporal gauge this includes spatially smeared temporal plaquette action. Two such marks preserve the original connected covariance exactly when their slice pairs are disjoint (\(|j-k|\ge2\)); a mixture of spatial and temporal pieces uses the same union-of-slices rule. This treats genuine magnetic and electric local action terms without replacing either by the midpoint action. It does not specify the presently unresolved coefficients and source matching of the pinned continuum stress representative.

## Spectral consistency check and limits

Equivalently, use the stationary operator \(Kf=\mathbb E[f(X_j)\mid G_j]\) with one bank, and \(P=K^*K\), \(L=KK^*\) in the marginal probability Hilbert spaces. For centered f, \(\langle Kf,L^m Kf\rangle=\langle f,P^{m+1}f\rangle\) for \(m\ge0\). Its spectral measure is literally \(\lambda\,d\nu_f(\lambda)\). Weighting by \(\lambda\) removes only the mass at zero and approaches one uniformly on \(\lambda\ge e^{-aE}\) for every fixed physical cutoff E. This is consistent with preservation of the low spectrum visible to the source, not a new lower bound on that spectrum; the bridge identity above has its own exact time placement and no one-step shift.

Exact integer cross-check used a three-state alternating kernel with raw symmetric matrix \([[7,2,3],[2,5,5],[3,5,4]]\), each row sum 12. Enumerating all 243 five-bank paths and taking bridge means, then separately summing the four-slice transfer marginal, matched the common-denominator numerators \(12049632\) for \(f(X_0)f(X_3)\), \(f=(2,-3,1)\), and \(-329020704\) for \(D(X_0,X_1)D(X_2,X_3)\), \(D(i,j)=2i-3j+ij\) on zero-based labels, denominator \(3\cdot12^8\). The signed asymmetric example does not require reflection symmetry. Agreement of product moments and of individual expectations gives the covariance identity.

The bottleneck is now a source-weighted mixing or spectral estimate for the **full-bank** chain, or quantitative spatial locality of these bridge responses at suitable scaling. Although the bridge has no vacuum factor, it is an interacting three-dimensional Wilson slice in a random two-bank external field. The bank transition itself still depends on the vacuum. One-link control, topological twist, and absence of contact noise do not prove decay of these neutral marks. Next: estimate a local source derivative in the two-bank bridge on a true-law good external-field region and identify what remains after all-source smearing.
