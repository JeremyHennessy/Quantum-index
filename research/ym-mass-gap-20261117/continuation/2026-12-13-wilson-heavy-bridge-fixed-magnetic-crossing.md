# A heavy Wilson bridge creates an order-one-in-detuning rest line with all magnetic strengths fixed

December 13, 2026 UTC · Track A, C/D1 · exact base dd319ec64f5c74d45e0fab97c155b2f5b6670bda. Internal ordered time-continuum compact SU(2) calculation on the genuine three-face graph. This is a **falsification of uniform soft suppression in this electric-anisotropy family**, not a native isotropic stress or continuum-gap result.

**Result.** On the same two corner-sharing squares and literal connecting square as the [heavy bridge construction](2026-12-13-wilson-heavy-bridge-neutral-rest.md), fix all three magnetic couplings equal to one sufficiently small number \(a>0\). Keep the eight old electric weights positive and bounded away from zero. Take the new bridge weight to \(\Lambda\to\infty\), with a bounded old electric parameter adjusted only by a fixed coefficient times \(\Lambda^{-3}\) around an explicitly proved exact crossing. There is a genuine positive-energy-difference line \(\omega_\Lambda\asymp_a\Lambda^{-3}\), but the amplitude of the **complete original signed rest** source tends to a positive constant, \(37a^2/3150+O(a^4)\). Its original Gibbs weight has a positive limit at every fixed period. Removing the small direct bridge insertion does not remove this line. No magnetic coupling tends to zero during the construction. **The Λ-dependent retuning is optional:** keeping every old coefficient fixed at the initial crossing still gives a strictly positive limiting weight, with the explicit mixing factor below.

## 1. The exact old neutral crossing

Use normalized Haar on the rooted loops, with all bivalent gauge reductions unchanged and the remaining Gauss action simultaneous conjugation. A single petal with total old electric weight \(D\) has
\[
    H_{\rm petal}=D C+a(1-x),\qquad x=\tfrac12{\rm Tr}\,U,\qquad C|_n=n(n+2).
\]
Under conjugation the eigenspace of degree \(n\) has one copy of each ordinary angular rank \(j=0,\ldots,n\), of dimension \(2j+1\). In that radial angular family \(x\) links only \(n\leftrightarrow n+1\), with normalization
\[
 b_{n,j}=\frac12\sqrt{\frac{(n-j+1)(n+j+2)}{(n+1)(n+2)}} .
\]
For instance write a normalized spherical harmonic as \((1-x^2)^{j/2}C^{j+1}_{n-j}(x)Y_j\); the three-term recurrence and its Haar normalization give the coefficient ([DLMF §18.9](https://dlmf.nist.gov/18.9)). The resulting one-dimensional radial eigenbranches near any fixed label are simple and analytic for small \(a\). After the exact scalar \(a\) is removed they are even in \(a\) by \(U\mapsto-U\); the second energy coefficient at \(n,j\) is
\[
    \frac1D\left(\frac{b_{n-1,j}^2}{2n+1}-\frac{b_{n,j}^2}{2n+3}\right),
\]
with the absent lower term zero. This is perturbation of the exact compact rotor, not an approximate continuum dispersion.

Give the two petals \(D_1=3,\ D_2=D\). At \(a=0,D=5\), the entire shared-root Gauss energy 24 consists of:
- \(u\): \((n_1,n_2)=(2,0)\), \(j=0\);
- \(v\): \((1,1)\) in the singlet of the two \(j=1\) vectors;
- \(z\): \((1,1)\), \(j=0\).

Indeed only \((2,0),(1,1)\) solve \(3c_{n_1}+5c_{n_2}=24\), and exactly one invariant joins the two copies of each common \(j\). All other kinetic energies are a positive distance away. In the old system each independent angular action persists because its own potential is class multiplication. The \(u,z\) product and \(v\) vector-singlet branches may be computed from the separate radial eigenvalues even though the **physical trace contains all neutral states**.

At \(D=5\), the second coefficients of the three branches, after the common \(2a\), are
\[
          u:\ -1/84,\qquad v:\ -4/225,\qquad z:\ +4/225 .
\]
The \(u-v\) difference is \(37a^2/6300+O(a^4)\) and its \(D\)-derivative at \(a=0,D=5\) is \(-3\). Thus there is an exact crossing \(D_*=5+37a^2/18900+O(a^4)\), by the implicit function theorem on the analytic **separate** branches. At that crossing the \(z\) branch is higher by \(8a^2/225+O(a^4)\). The rest stay separated by the old kinetic distance and relative-form plus bounded-potential perturbation. Fix this nonzero \(a\) hereafter. The exact crossing \(E_*\), with connector scalar \(+g\) included, has rank two. The full connector coupling \(g\) will be \(a\), not a second vanishing parameter.

Let \(U=V_{\rm old}+gI\). On the crossing subspace its off-diagonal element vanishes by the old separate angular actions; its two diagonal values differ by
\[
       \langle u,Uu\rangle-\langle v,Uv\rangle
        =37a^2/3150+O(a^4).
\]
Use Hellmann–Feynman **at fixed \(D\)** on the two analytic product branches, multiply the derivative by \(a\), then evaluate at \(D_*(a)\). Differentiating along the tuned crossing would incorrectly set this difference to zero. The connector scalar cancels in the difference.

## 2. The original bridge really mixes these two modes

Choose fixed positive root edge coefficients \(\Delta_1,\Delta_2\) (for example both 1). Any \(D\)-adjustment can be carried by an old non-root edge. The connecting square uses the original \(w=\tfrac12{\rm Tr}(u_1hu_2^{-1})\); the two new outer links have total electric coefficient \(\Lambda\). Its Haar compression was computed in the [original Schur calculation](2026-12-13-wilson-heavy-bridge-neutral-rest.md), with
\[
 \mathcal R_{12}=2\Delta_1\Delta_2\sum_i X_1^i X_2^i,\qquad
 \mathcal R=\mathcal R_{12}+\mathcal R_{\parallel}.
\]
The independent-angle-preserving \(\mathcal R_{\parallel}\) has no \(u,v\) entry. For fixed \(n\ge1\), \(X^i\chi_n=\sqrt{n(n+2)/3}\,\varphi_n^i\) in consistent real phases. In the first petal, the derivative from the radial eigenfunction near \(n=2\) into the \(j=1\) eigenfunction near \(n=1\) is
\[
  -\frac{a}{10D_1}
  +\frac{a}{5D_1}\frac{\sqrt{8/3}}{\sqrt6}
  +O(a^2)=\frac{a}{30D_1}+O(a^2).
\]
These are the two distinct first changes: radial \(2\to1\), and angular bra \(1\to2\); dropping either gives the wrong coefficient. In the second petal the radial eigenfunction near \(0\) contributes \(a/(6D_*)+O(a^2)\) to the \(j=1,n=1\) derivative; \(X\chi_0=0\), so no first-order bra term survives. Contracting the two vector carriers to the normalized Gauss singlet yields
\[
      r:=\langle v,\mathcal R_{12}u\rangle
        =\frac{\sqrt3\,\Delta_1\Delta_2}{90D_1D_*}a^2+O(a^3)\ne0 .
\]
This is a matrix element between actual old eigenvectors, not between chosen test functions that might have different physical frequencies.

## 3. Two exact compact reductions and the true frequency

Set \(\rho=1/\Lambda\) and change the old second petal weight to \(D=D_*+\rho^3 x_*\), to be fixed below. All old edge weights stay uniformly positive. Write \(A_*=K_{\rm old}(D_*)+U\) on the zero-bridge \(P\) space; \(P_*\) is the actual old rank-two projection. The first Feshbach map removes only nontrivial \(h\) with its exact resolvent, as previously:
\[
    F_E=A_\Lambda-E-g^2M^*R_E M.
\]
Its expansion on \(u,v\) through \(\rho^3\) is the proven right-iteration formula in (1) of the bridge report. All estimates are on fixed smooth old vectors; the remainder in its full \(P\)-column is \(O_a(\rho^4)\), using smoothness of \(w\) and three old derivative steps. The \(D\) shift is bounded in the same graph norms and requires no expansion in \(g\).

On a bounded energy neighborhood of \(E_*\), the second Feshbach map onto \(P_*\) exists: on its old complement \(A_*-E\) is invertible, the changed \(D\) term is \(O_a(\rho^3)\) relative to \(A_*+1\), and the first eliminated block contributes \(O_a(\rho)\) in operator norm. This gives a uniformly bounded inverse on that complement. The off-diagonal columns from \(P_*\) into that complement are \(O_a(\rho^3)\), because all lower-order terms are polynomials of \(A_*-E\) and the new \(D\) shift starts at order three. Thus the second Schur debit is \(O_a(\rho^6)\). Rank two of the full physical cluster follows independently from the same first Schur block inverse on a contour enclosing only \(E_*\), which converges in norm to the \(P\)-projected old resolvent. In particular no third candidate from \(z\) can be included at fixed \(a>0\).

For clarity, absorb the common scalar exactly through order three. Let \(\kappa=3(\Delta_1+\Delta_2)\) and \(b_E=E_*-E+\kappa\). The scalar function from the original expansion is
\[
 f_\rho(E)=E_*-E-\frac{g^2\rho}{12}
    +\frac{g^2\rho^2}{36}b_E
    -g^2\rho^3\left(\frac{b_E^2}{108}+\frac{g^2}{1152}\right).
\]
It has a unique real zero \(E_\rho=E_*+O_a(\rho)\) near \(E_*\), with slope \(-1+O_a(\rho^2)\). At \(E=E_\rho+\rho^3 e\) the full reduced real matrix is
\[
 \rho^3\left[x_*P_* C_{\rm tuned}P_*-\frac{g^2}{27}P_*\mathcal RP_*-eI\right]+O_a(\rho^4),
\]
uniformly for bounded \(e\). Here \(C_{\rm tuned}\) is the original link Casimir of the adjusted non-root edge; on the old petal it is its conjugation-invariant total-rotor Casimir. It has zero \(u,v\) entry and a diagonal difference \(-3+O(a^2)\), so a unique finite constant \(x_*\) makes the displayed two diagonal entries equal, **including** any diagonal part of \(\mathcal R_{12}\). The off-diagonal remains \(-g^2 r/27\). Schur eigenvalue correspondence, or continuity and inertia of the reduced real matrix, gives the two true levels with
\[
             \omega_\Lambda=E_{\rm hi}-E_{\rm lo}
              =\frac{2g^2|r|}{27}\rho^3+O_a(\rho^4)>0 .
\]
Indeed the two opposite sign crossings of the reduced eigenvalues occur within \(O_a(\rho)\) of their distinct scaled matrix roots; rank two excludes additional levels. The normalized eigenvectors approach the two equal mixtures of \(u,v\) with the signs determined by the real off-diagonal. Their \(h\)-excited components are \(O_a(\rho)\), and their old complement components tend to zero. These are exact physical eigenstates of the interacting three-face Hamiltonian with all three original magnetic strengths \(g=a>0\).

## 4. No uniform soft power for the complete signed source

Between unequal exact levels the original signed \(S=K_{\rm old}+\Lambda C_h-(U-gw)\) equals \(-2(U-gw)\) in matrix elements. This bounded representative permits passage to the actual normalized limiting eigenvectors. The \(P\) compression of \(w\) is zero; \(U\) has the unequal diagonal values already computed. Consequently
\[
 \lim_{\Lambda\to\infty}|\langle\psi_{\rm hi},S\psi_{\rm lo}\rangle|
     =|\langle u,Uu\rangle-\langle v,Uv\rangle|
     =37a^2/3150+O(a^4)>0 .
\]
In the [two-energy exact stress decomposition](2026-12-13-wilson-heavy-bridge-two-energy-gibbs.md) the direct relative-gradient term is only \(O_a(\Lambda^{-3})\) here; the order-one-in-detuning signal is already present in the angular-preserving term on the **mixed actual eigenstates**. This distinction is why the earlier absolute remainder debit cannot be used for a total source estimate.

Keep the original inverse temperature \(\mathcal B>0\) and \(Z_\Lambda={\rm Tr}_{\rm G}e^{-\mathcal B H_\Lambda}\). On this fixed graph min–max bounds the full eigenvalue sequence from below by a fixed compact rotor because all electric coefficients are bounded below and the magnetic potentials are nonnegative. For each fixed eigenvalue index, the block inverse at a fixed negative \(E\) converges in norm to the zero-bridge resolvent, whose compact nonzero eigenvalues are those of \(A_*\) shifted and inverted. Thus each fixed ordered energy converges, and the compact rotor heat trace dominates the complete sum. It follows that \(Z_\Lambda\to {\rm Tr}_{P}e^{-\mathcal B A_*}\), with **all** old Gauss states included. The balanced spectral weight of this ordered line therefore tends to the strictly positive number
\[
 \frac{e^{-\mathcal B E_*}}{{\rm Tr}_{P}e^{-\mathcal B A_*}}
        \left(37a^2/3150+O(a^4)\right)^2 .
\]
The forward weight has the same limit. Static subtraction cannot erase a strictly positive line, although at \(\rho=0\) the limiting two levels are equal. Any positive inverse-frequency power \(p\) has at least an \(a,\mathcal B\)-dependent positive multiple of \(\Lambda^{3p}\) along this family. This is a nonuniformity result, not a divergence claim at one fixed \(\Lambda\).

**Fixed-old-coefficient variant.** Set \(x_*=0\) instead, so that the old electric weights remain literally fixed as the new bridge gets heavy. Let \(d\) be the difference of the two diagonal entries of \(-g^2P_*\mathcal RP_*/27\) and \(b=-g^2r/27\ne0\). The two scaled eigenvalues now differ by \(\Omega=\sqrt{d^2+4b^2}>0\); the exact positive frequency is \(\Omega\rho^3+O_a(\rho^4)\). The limiting eigenvector mixing angle has \(|\sin(2\theta)|=2|b|/\Omega>0\). With \(U\) diagonal in the old basis, the original signed source amplitude is exactly \(|\Delta U|\,2|b|/\Omega\) in the limit, where \(\Delta U=37a^2/3150+O(a^4)\). Thus no \(\Lambda\)-dependent old tuning is required to obtain the nonuniformity; the optional correction only maximizes the displayed coefficient. The same exact heat-trace proof and \(\Lambda^{3p}\) inverse-moment lower bound apply, with the square of that factor.

**Verification and scientific boundary.** [Internal fixture](verify-wilson-heavy-bridge-fixed-magnetic-crossing-2026-12-13.mjs) obtains the key radial coefficients independently from Haar monomial moments, checks the exact second slope and both nonzero tangent contributions, compares two radial truncations at four couplings, and verifies 24 maximally mixed and 120 unretuned two-state controls. The complete infinite compact rotor, unchanged projection, actual eigenvalues and heat normalization are justified analytically above; the fixtures do not independently simulate the full three-face transfer. The ordinary [Feshbach theorem](https://arxiv.org/pdf/2105.02058#page=3) is prior. The previously known [weak-face control](2026-12-13-wilson-protected-crossing-soft-rest.md) used a magnetic coupling tending to zero. Here all magnetic face couplings are equal and fixed, but the electric ratio is unbounded and detuned. No claim concerns uniform comparable electric coefficients, isotropic refinement, or the calibrated annular trace variable \(s\). The signal survives neutral Gauss selection, exact static subtraction and the actual source sign without making an inference from small absolute error. Maxwell, logarithmically soft spectra, hidden-state, coherent-curvature and relative-normalization controls remain. The missing inverse-5/2 moment, null exclusion and common continuum threshold remain open. Next pivot to actual comparable electric coefficients or prove a normalized source bound with quantitative exclusion of this detuning mechanism. No general priority or external review is asserted.
