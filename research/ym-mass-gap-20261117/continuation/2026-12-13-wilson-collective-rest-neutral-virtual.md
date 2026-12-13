# Collective Wilson rest stress: an exact neutral virtual source and a volume-uniform band debit

December 13, 2026 UTC · Track A C/D1 · exact base a84b4742e6d232574c104508cfbb09f8289c2a83 · original ordered Wilson Hamiltonian, original Gibbs period.

**Result.** The full signed zero-spatial-momentum rest cell per plaquette, not just its nonzero electric grades, has an original-law band bound of quartic order in the magnetic coupling down to frequencies of order \(g^2/\Delta\), with no global small-coupling assumption and no discarded common thermal energies. An explicit local neutral virtual operator accounts for the complete leading source in a window above that crossover. The proof is an exact finite commutator identity on the actual compact gauge Hilbert space; it does not define a replacement dynamics. It neither pays arbitrarily soft frequencies nor yields connected volume scaling, the native isotropic moving-cone trace, or a mass gap.

## 1. Setup and the literal measured source

Use the actual \(H=K+gV\) in the time-continuum-first limit on a fixed finite spatial SU(2) Wilson graph. Above the Gauss projection \(K=\Delta\sum_e w_e C_e\) is the sum of link Casimirs (\(C_e\) eigenvalues \(j(j+2)\), integer \(w_e\ge1\)), and \(V=\sum_{p\in\mathcal P}V_p\) is the genuine bounded spatial Wilson plaquette multiplication. Real bounded positive plaquette weights can be absorbed in \(V_p\). Write \(N=|\mathcal P|\ge1\), \(v=\max_p\|V_p\|\), and \(D=\max_p\#\{r:r\cap p\ne\varnothing\}\), including the plaquette itself. Intersection is of link supports. On ordinary bounded-degree lattices \(D\) is a fixed local constant. There is **no** bound on \(gNv/\Delta\) in the identities. On the full physical Hilbert space \(Z_B=\operatorname{Tr}e^{-BH}\) is finite at every original \(B>0\).

The zero-momentum cell considered here is the complete signed ordered rest source \(S=K-gV=2K-H\) in the units of the [prior finite-cluster proof](2026-12-13-wilson-rest-kinetic-cluster-selection.md). The explicit normalization in this result is \(S/N\), a density under coherent addition. For \(J=[\epsilon,\Omega]\subset(0,\Delta/2]\) define the genuine band seminorm
\[
 \|A\|_{J,B}=\left(\frac1{Z_B}\sum_n e^{-BE_n}
        \sum_{E_m-E_n\in J}|A_{mn}|^2\right)^{1/2}.
\]
Use exact eigenpairs of \(H\) after Gauss, with no cutoff or kinetic-cluster assignment. This positive oriented weight includes all hot inputs. The balanced midpoint norm is at most this one on the positive band. A different physical source normalization must be paid separately (including any powers of the mesh); no connected spatial variance estimate follows by multiplying this density bound.

## 2. Exact local charge elimination through the neutral correction

Let \(\tau_t(A)=e^{it K/\Delta}Ae^{-itK/\Delta}\), with \(2\pi\) period. Define the strong bounded maps
\[
 {\cal E}A=\frac1{2\pi}\int_0^{2\pi}\tau_t(A)\,dt,\qquad
 \Gamma A=\frac1{2\pi\Delta}\int_0^{2\pi}i(t-\pi)\tau_t(A)\,dt,\qquad
 b=\frac{\pi}{2\Delta}.
\]
Then \(\|\Gamma A\|\le b\|A\|\), \({\cal E}\Gamma A=0\), and \([K,\Gamma A]=(I-{\cal E})A\). The sign is fixed by the Fourier integral: on grade \(r\ne0\) its multiplier is \(1/(r\Delta)\). On the algebraic spans of K eigenvectors, the last equality is a matrix equality with a bounded right side; for a vector in \(D(K)\) use the square-summability of the matrix equation or closedness of K to extend it to operator-domain equality. \({\cal E}A\) commutes with K and preserves its domain. Strong integrals preserve gauge invariance and the same local link support upstairs because K is a sum of one-link generators. This is not an expansion in a finite electric-energy cutoff.

Set
\[
 V_0={\cal E}V,\quad T=V-V_0,\quad B_1=\Gamma V,\quad
 U_2=\tfrac12{\cal E}[T,B_1],\quad L_2=[B_1,V_0]+U_2,\quad
 L_3=-\Gamma[V,L_2].
\]
Here \(B_1\) is skew adjoint, \(L_2,L_3,U_2\) are self-adjoint, and \(U_2\) is neutral. The second order condition \([K,L_2]=[V,V_0]\) is exact. Crucially the neutral part of the third-order commutator vanishes only with the second-order neutral correction:
\[
 {\cal E}[V,[B_1,V_0]]
 ={\cal E}[T,[B_1,V_0]]
 =\tfrac12[{\cal E}[T,B_1],V_0]=[U_2,V_0].
\]
Proof: expand \([T,[B_1,V_0]]=[[T,B_1],V_0]+[B_1,[T,V_0]]\) and use
\(0={\cal E}[K,[B_1,[B_1,V_0]]]\).
All commutators used in this identity have bounded K-commutator when counted there; this follows by the derivation rule on \(D(K)\), \([K,B_1]=T\) and \([K,V_0]=0\). Although the smooth V need not have a bounded first derivative commutator with K, no such estimate is used. The neutral term gives \({\cal E}[V,U_2]=[V_0,U_2]\), and hence \([K,L_3]=-[V,L_2]\).

Define the self-adjoint bounded perturbation of K on \(D(K)\)
\[
 Q=K+gT+g^2L_2+g^3L_3.
\]
On the physical spectral vectors of H, the exact identity is
\[
                    [H,Q]=g^4[V,L_3].
\]
One may interpret the cancellation as an identity of commutator forms: \([K,T]+[V,K]=-[K,V_0]=0\) to first order. On each eigenvector it is also literal, since smooth Wilson multiplication preserves the compact elliptic domain and \(K\psi_n=E_n\psi_n-gV\psi_n\) belongs to that domain. This verifies the relevant products without a bounded K assumption. Gauss restriction is reducing. There is no series convergence, infinite construction or spectral cutoff. The neutral term is not entrywise positive: for an original K-shell projector \(P_\lambda\), a second calculation in the exact kinetic basis gives
\[
 P_\lambda U_2P_\lambda=P_\lambda VQ_\lambda(K-\lambda)^{-1}Q_\lambda V P_\lambda,\qquad Q_\lambda=1-P_\lambda,
\]
with opposite signs for excursions below and above \(\lambda\). This agrees with the formerly global-cluster virtual operator, but is a local commutator construction on the complete gauge space.

## 3. The full scalar readout in the original ensemble

Write \(A_2=[V,B_1]-L_2\), so \({\cal E}A_2=U_2\). Using \(T=[H,B_1]-g[V,B_1]\), the following identity in the original spectral window is exact, discarding only the diagonal H term (not any K label):
\[
 (S-2g^2U_2)_{mn}
 =2Q_{mn}-2g\omega (B_1)_{mn}
    +2g^2((I-{\cal E})A_2)_{mn}-2g^3(L_3)_{mn},\qquad
 \omega=E_m-E_n\in J .
\]
Pay \(Q\) by its residual: \(\|Q\|_{J,B}\le |g|^4\|[V,L_3]\|/\epsilon\). The other three terms are exactly nonzero-grade sources. They are paid by the [local charge estimate](2026-12-13-wilson-local-charge-low-band.md), as a root-band inequality before averaging: for a bounded local term \(W\) whose support is a union of \(k\) plaquettes,
\[
 \|(I-{\cal E})W\|_{J,B}\le c_\perp |g|\,k Dv\,\|W\|/\Delta,\qquad c_\perp=4\pi/\sqrt3 .
\]
The estimate applies to each actual commutator term, including its original signed coefficients, and has no volume hypothesis. Multiplication by \(\omega\) costs at most \(\Omega\) on this band.

For reproducible local accounting, for each sum use density of the sum of norms of its exhibited terms. \({\cal E}\) and \(\Gamma\) never expand support. A diameter assumption is not needed: commuting one further plaquette through a term of at most \(k\) plaquettes picks at most \(kD\) terms, multiplying this density bound by \(2kDv\). Thus the support count and respective density bounds are
\[
 B_1:(1,bv),\quad U_2:(2,2Dbv^2),\quad L_2:(2,4Dbv^2),
 \quad A_2:(2,6Dbv^2),\quad
 L_3:(3,16D^2b^2v^3),\quad [V,L_3]:(4,96D^3b^2v^4).
\]
For example \(U_2=\tfrac12{\cal E}[T,B_1]\) uses a bound \(2v\) for a term of T; the third-order inverse uses the density for \([V,L_2]\) with \(k=2\). The triangle inequality of the two-leg band norm is taken before any limit. Consequently
\[
 \begin{split}
 \left\|\frac{S-2g^2U_2}{N}\right\|_{J,B}
 \le{}&\frac{192D^3b^2v^4|g|^4}{\epsilon}
       +\frac{2c_\perp D b v^2 |g|^2\Omega}{\Delta}\\
     &+\frac{24c_\perp D^2 b v^3 |g|^3}{\Delta}
       +\frac{96c_\perp D^3 b^2 v^4 |g|^4}{\Delta}.
 \end{split}
\]
Also \(\|2g^2U_2/N\|_{J,B}\le4D b v^2g^2\). The first term scales as \(g^4/(\Delta^2\epsilon)\). At bounded local \(v,D\), \(|g|/\Delta\to0\), and \(\epsilon\gtrsim g^2/\Delta\), the complete squared rest density bound is \(O(g^4/\Delta^2)\), uniform in N and original B. In the stronger window \(\epsilon\gg g^2/\Delta,\ \Omega=o(\Delta)\), the approximation error is \(o(g^2/\Delta)\) as an **absolute** band norm. It is not a relative bound if the actual virtual source is even smaller. No whole-cluster separation in the interacting H was used, so allowed many-body exact spectra may overlap in the kinetic lattice spacing. This is a filter-independently derived statement on the literal positive spectral measure, not an auxiliary electric-mode cutoff.

## 4. Verification, precedence and limitations

[Exact rational fixture](verify-wilson-collective-rest-neutral-virtual.mjs) checks the quartic commutator, the complete original-source identity, repeated-grade adverse cases, and a separate direct signed resolvent for every entry. Removing \(U_2\) breaks third-order cancellation in 39 actual arithmetic test matrices with repeated grades. Genuine single compact Wilson four-edge-loop character entries supply 27 checks of the virtual diagonal with denominators of both signs; finite matrix sections are only arithmetic checks and their outer states are not used for those diagonals. The estimate itself follows from bounded local operators on the complete rotor space. [Abanin–De Roeck–Ho–Huveneers, §§3.1–3.3, Theorems 3.1–3.2](https://arxiv.org/pdf/1509.05386#page=9) supplies the integer-charge prethermal comparison and extensive approximate conservation framework; no novelty claim for that machinery. Here the independently checked addition is the explicit finite normal form for this signed compact-Wilson source and its original all-energy oriented spectral bound, not a new prethermalization theorem.

This does **not** establish that the surviving neutral virtual operator has harmless small-gap physical matrix elements. The [exact clock-matched Wilson comparator](2026-12-13-wilson-matched-clock-virtual-response.md) shows why leading calibration alone cannot remove a real virtual magnetic signal, on a different specified ray and source. A strictly massless test need not violate a quartic bound on this finite weak-magnetic rest window, which cannot itself imply mass generation. Log-soft and hidden low-energy spectra can concentrate below the crossover where the first term diverges. For an extensive gapped comparison the proof makes no small partition assumption, but that does not yield connected susceptibility scaling. The genuine neutral, coherent, rare-normalization, perimeter and Maxwell controls therefore remain necessary. The actual interaction-volume-uniform result advances the signed rest direction in the stated band only. Next decisive step is a genuinely frequency-sensitive estimate for \(U_2\) or nonperturbative connected control of the collective sector at native parameters, including common hot near-degeneracies; not another algebraic redefinition of the paid grades. The inverse-\(5/2\) stress moment, null exclusion and continuum threshold remain open.
