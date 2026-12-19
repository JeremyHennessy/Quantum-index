# Wilson signed boundary mark: an exact stationary subtraction and the first surviving kinetic coefficient

December 19, 2026 UTC · Track A C/D1 · actual compact SU(2) Wilson transfer on a fixed finite periodic spatial regulator. Two results: an exact time-centering correction for the unchanged signed two-step mark, and an ordered anisotropic limit in which its leading term is stationary and the first nonstationary coefficient is kinetic. Neither is a calibration of the isotropic continuum stress.

## 1. Exact boundary identity, including the magnetic half weights

Let W be the sum of spatial Wilson plaquette deficits, V the spatial site count, and \(\beta_s,\beta_t>0\) the spatial and temporal couplings. Use one-step transfer \(T=M K M\) in the physical Gauss space, \(M=e^{-\beta_s W/2}\); \(K\) is the product of normalized temporal single-link convolutions \(e^{\beta_t \cos\theta}/\int e^{\beta_t\cos\theta}\,dU\), followed by gauge projection (which commutes with the gauge-invariant operators, and is the identity on this space). We keep the original heat around the two-step insertion. Omit \(1/\sqrt V\) in all displayed operator identities; both sides use it if the full mark does. Temporal normalization only subtracts its mean under a single unmarked link convolution, an exact scalar times \(T^2\); this has no nonzero Bohr entries and leaves connected correlations unchanged.

Let \(\mathcal J\) be the magnetic site mark \(\beta_s W\) minus one half of each neighboring temporal mark, integrated in the actual Wilson slab (the [preceding dense slice result](2026-12-19-wilson-signed-slice-contact.md) has already removed the interior innovation). Define \(D=\beta_t\partial_{\beta_t}-\beta_s\partial_{\beta_s}\). Differentiating \(K\) gives the **negative centered temporal deficit** (by the definition of the convolution normalizer). Differentiating the two factors M gives \(+\beta_s(WT+TW)/2\) in \(DT\). The magnetic part of the anticommutator is \(\beta_s(TWT/2+(WT^2+T^2W)/4)\), whereas the original magnetic site mark is \(\beta_s TWT\). Thus the exact placement identity is
\[
 \boxed{\mathcal J=\tfrac12\{T,DT\}-\tfrac{\beta_s}{4}[T,[T,W]].}
\]
It is valid also at equal isotropic couplings as an identity for the indicated anisotropy derivative. In the eigenbasis \(\lambda_i=e^{-hE_i}>0\), divide the correction entry by the symmetric slab weight \(\lambda_i\lambda_j\). Its coefficient is \(-(\beta_s/2)(\cosh(h\omega)-1)W_{ij}\), \(\omega=E_i-E_j\). For \(|h\omega|\le1\) it has magnitude at most \((\beta_s/2) h^2\omega^2|W_{ij}|\). Squaring at inverse fifth converts this *one exact correction's* cost to an inverse-first magnetic weight on that band. No bound for the remaining derivative or uniform physical inverse-first input is assumed here. In particular this observation is not an upper bound on the original kernel divided by a small loop average.

## 2. What survives on the ordered Hamiltonian path

Fix \(B=\kappa W\), \(\kappa>0\), and now take the distinct anisotropic path \(\beta_t=1/h,\ \beta_s=h\kappa\). Then along this path \(DT=-hT'\) exactly. On one link let \(A\) have character-basis eigenvalues \((m^2-1)/2\) for \(m=2j+1\). On the lattice take A to be their sum (an electric Casimir with this clock convention). The exact normalized eigenvalue is \(I_m(1/h)/I_1(1/h)\), by the SU(2) character formula and Bessel recurrence. On smooth vectors,
\[
 K=I-hA+\tfrac{h^2}{2}(A^2-A)+O(h^3),
 \qquad
 K'=-A+h(A^2-A)+O(h^2).
\]
For clarity these are Sobolev-loss remainders at fixed lattice, not operator-norm assertions. A direct justification: use the Fourier integral with probability density proportional to \(e^{(\cos\theta-1)/h}\) on \([-\pi,\pi]\). With a fixed small interior cutoff, Gaussian rescaling gives
\[
 E\theta^2=h+\tfrac12h^2+O(h^3),\quad
 E\theta^4=3h^2+4h^3+O(h^4),\quad E\theta^6=15h^3+O(h^4).
\]
The coefficients follow from the correction \(h x^4/24\) and Gaussian moments, with exponentially small exterior under the original integral and polynomial times a Gaussian dominating the remainders (one may first restrict to \(|x|\le h^{-1/8}\)). Differentiating by the original score \((1-\cos\theta)/h^2\) gives \(1+h+O(h^2)\) and \(6h+O(h^2)\) for the first two moments' derivatives. Taylor-expand \(\cos(m\theta)\) through degree four with remainder \(\le C m^6|\theta|^6\); its score-covariance debit is \(C m^6 h^2\), using \(E|\theta|^8=O(h^4)\). This bounds the quotient and derivative errors uniformly with polynomial \(C(1+m^6)\) loss, since \(E\cos\theta\) stays above \(1/2\) at small h. The resulting coefficient is \(I_m/I_1=1-(m^2-1)h/2+(m^4-4m^2+3)h^2/8+O((1+m^6)h^3)\), agreeing with [DLMF §10.40](https://dlmf.nist.gov/10.40). Taking finite tensor products and multiplying by smooth M preserves such estimates with a finite Sobolev loss; constants can depend on the fixed regulator, and there is no all-volume estimate.

Writing \(H=A+B\), the symmetric placement gives \(T=I-hH+h^2(H^2-A)/2+O(h^3)\), \(T'=-H+h(H^2-A)+O(h^2)\). The exact time-centering double commutator contributes \(O(h^3)\) on smooth vectors since \(T-I=O(h)\) with loss and \(\beta_s=h\kappa\). Let \(Q(T)=-(I-T)+\frac32(I-T)^2\), an exactly stationary bounded polynomial of the original transfer, with **zero matrix elements between distinct transfer energies**, without approximation. Combining before taking any absolute values yields
\[
 \boxed{\quad \mathcal J+Q(T)=\frac{h^2}{2}A+O(h^3)
       \quad\text{on smooth vectors at a fixed spatial regulator.}\quad}
\]
Indeed the first two powers of \(\mathcal J\) are \(hH+h^2(A-2H^2)\); the first two of the polynomial are \(-hH+h^2(2H^2-A/2)\). No division by a transfer eigenvalue was used in obtaining this expansion. The earlier unmarked spatial-slice residual does not capture this kinetic coefficient.

## 3. What the result rules out

The leading \(hH\) of this particular signed anisotropic mark is stationary to the displayed order; it cannot supply a nonstationary physical benchmark without checking source convention and normalization. The next coefficient is not generally stationary with respect to \(H\): on the gauge-invariant constant, \([A,B]1=A B\ne0\) because the nonconstant gauge-invariant plaquette sum has nonzero kinetic Casimir. Between distinct eigenvalues of limiting \(H\), \(A_{ij}=-B_{ij}\). Thus a stationary subtraction does not remove the genuinely interacting magnetic source at the next order. In transverse Maxwell the corresponding electric and magnetic nonstationary entries are also opposite, and the residual can carry the usual soft scalar shell; neither the algebra nor this asymptotic yields a gap. No transfer eigenvector convergence, volume-uniform remainder, bound on correlated exteriors, isotropic weak-path matching, inverse fifth, or dense-family threshold follows.

Next: do not optimize clock artifacts further. Obtain an interacting estimate of the surviving normalized magnetic/current response, or rigorously transport a source estimate to the isotropic physical scaling without replacing the signed kernel by a stationary direction.

[Exact replay](verify-wilson-boundary-clock-subtraction-2026-12-19.mjs): 2,200 integer assertions for the Bessel ratio polynomial and noncommuting transfer/centering coefficients. These supplement the analytic argument and do not simulate the Wilson low spectrum.
