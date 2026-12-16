# Actual compact Wilson soft-shell response is not bounded by its rest channel

December 16 UTC · Track A D1 · base 5d7b7c50adfebe0e5c059751920f816ad0475d3d. A scoped falsification of momentum-zero domination, not a weak-physical-coupling or stress-gap finding.

**Result.** For the actual homogeneous ordered-time compact SU(2) Hamiltonian on sufficiently large even cubic tori, take g=L⁻¹⁰ and one period B=40 log L for every momentum channel of that same model. There is a positive shell \(I_L\) of frequency \(\asymp g^2L^{-4}\) and a genuine nonzero source momentum \(k\asymp L^{-1}\) such that
\[
 0 \le \frac{\mu_{B,0}(I_L)}{\mu_{B,k}(I_L)}\le C L^{-8+o(1)}.
\]
Here \(\mu\) is the strictly positive **commutator** weight of the complete signed Wilson cell, in cell units. All common energies remain in the sum and the Gibbs normalization is identical. Thus nonnegativity of the inverse spatial Fourier kernel of the soft-shell measure, which would imply maximum at rest, fails even in the exact Wilson model. This does not rule out a timelike-cone inequality: this sequence is **spacelike**. It does not compare the entire unfiltered midpoint difference, which also sees higher transition frequencies.

## 1. Cancel the quadratic dispersion without a new symmetry assumption

Use \(H=K-gW\), dropping its scalar and then shifting the true ground energy to zero; write \(V=L^3\). Work with the exact physical one-plaquette continuation of K=6, its canonical box isometry and Fourier conventions in the [full rest-source exclusion](2026-12-14-wilson-even-torus-rest-window.md). Its effective Hamiltonian is a scalar minus \(g^2\Gamma(p)^2/168\) plus a uniform error \(O(g^4V^4)\). Here \(\Gamma\) is real symmetric, with zero diagonal and off-diagonal entries \(c_\ell=2\cos(p_\ell/2)\) on complementary slot \(\ell\). This uses the actual sign of the compact Hamiltonian, not an unsigned entry comparison at finite g. The earlier strong-coupling dispersion method is credited to [Münster](https://www-library.desy.de/preparch/desy/postpr/1985/desy85-007.pdf); the comparison below uses the same specified original Gibbs state for both momenta.

At p=0 the simple upper eigenvalue of \(\Gamma\) is 4 with unit eigenvector \(\mathbf1/\sqrt3\); the other two are −2. For \(\delta c_\ell=c_\ell-2\), \(s=\sum_\ell \delta c_\ell\), the first-order shift is \(2s/3\) and the quadratic shift is \((\sum_\ell \delta c_\ell^2-s^2/3)/18\), by the complementary eigenspace gap 6. Thus
\[
 \lambda_\Gamma(p)^2=16-\tfrac43 |p|^2+
       \tfrac1{18}\sum_\ell p_\ell^4+\tfrac1{54}|p|^4+O(|p|^6).
\]
Independently insert the Taylor coefficients in the exact cubic \(x^3-(\sum c_\ell^2)x-2c_1c_2c_3=0\); the coefficients agree. For θ=2π/L select \(p=(3,0,0)\theta\), \(p'=(2,2,1)\theta\). Both are allowed on sufficiently large even tori, have squared length \(9\theta^2\), and are not related by the cubic group. Their fourth-coordinate sums differ by \(48\theta^4\). Follow in each momentum fiber the simple lowest-energy branch associated to the largest eigenvalue of \(\Gamma^2\) near p=0. The true difference is
\[
 \omega_L=E(p')-E(p)=g^2\theta^4(1/63+o(1))>0,
\]
since \(g^4V^4=o(g^2L^{-4})\) for \(g=L^{-10}\). This is the difference of two true interacting energies, not the effective approximation taken as the actual line. Put \(k=p'-p\) (or its negative in the opposite Fourier convention), \(\eta_L=3\omega_L/4\) and \(I_L=[\eta_L,2\eta_L]\). The whole interval lies strictly below \(g^2/(1050 L^2)\) for large L.

## 2. The same complete signed cell has a nonzero moving line

The literal site electric mark distributes each of a pair’s incident link energies equally to its two endpoints, so on each plaquette \(P_6\) the kinetic term of \(\sqrt V S(k)\) is 6 times the four-corner Fourier average. In centered face coordinates this is diagonal with entries \(6\cos(k_i/2)\cos(k_j/2)\) for the two face directions. The simple fiber eigenvectors of both compressed true Hamiltonians tend to \(\mathbf1/\sqrt3\): perturb the leading \(\Gamma^2\) simple branch, since the remainder divided by \(g^2\) is \(o(1)\). The canonical Riesz identification differs from identity by \(O(gV)\) in the graph norm of K on the first band; integrate \(K(z-K)^{-1}gW(z-K+gW)^{-1}\) on the fixed isolated contour, then use the near-identity inverse square root. Applying the unbounded electric Fourier cell to this error costs only that graph norm, because \(\|K(k)v\|\le\|Kv\|\) for the normalized coefficients before division by \(\sqrt V\). The full bounded magnetic contribution to \(\sqrt V S(k)\) has norm \(O(gV)=o(1)\). Therefore the true transition has \(|S(k)_{p'p}|=(6+o(1))/\sqrt V\). Translation phases change only its phase. This calculation uses the complete signed source; the kinetic term is essential at nonzero momentum.

## 3. Bound every remaining rest contribution at the same period

The actual first-band rest exclusion applies, since \(L^{-10}\le cL^{-7}\). No transition touching the entire first band (at **any** internal momentum) contributes to \(I_L\). Nor can the isolated vacuum contribute: it is separated by the compact large-electric gap, which here follows simply from \(\|gW\|=o(1)\) and the bare gap. Apart from 0 and the entire K=6 band, \(K\) has energies at least 6.5 on the physical Gauss space: the support-cycle argument gives no excitations between 0 and 6 and all energies lie on the half-integer grid. The corresponding shifted true high energies obey \(E\ge E_*=6.5-O(gV)\) by min–max; the selected lower moving endpoint has \(E_a=6+O(gV)\).

Set \(B_0=4\log L\). In the complete tensor link space a link heat trace for \(K_e\) is \(1+O(e^{-3B_0/2})\) by its actual \((j+1)^2\) multiplicities and Casimir \(j(j+2)/2\). Thus
\[
 1\le Z(B_0)\le e^{O(gVB_0)}
       (1+O(e^{-3B_0/2}))^{3V}\le C .
\]
This uses the tensor trace only as an upper and keeps the physical Gauss trace \(Z(B)\) in both signals. At rest, exact positive-frequency matrix elements equal those of \(2gW/\sqrt V\), since the difference is the total Hamiltonian and scalars. Its squared operator norm is \(O(g^2 V)\). Summing over all actual high initial energies gives
\[
 \mu_{B,0}(I_L)\le
 \frac{C g^2 V}{Z(B)}\,e^{-(B-B_0)E_*} Z(B_0)\min(1,2B\eta_L).
\]
In contrast the single selected moving pair gives
\[
 \mu_{B,k}(I_L)\ge \frac{c}{V Z(B)}
             e^{-BE_a}\big(1-e^{-B\omega_L}\big).
\]
The ratio of the two detailed-balance factors is bounded absolutely (indeed \(B\omega_L\to0\)). The remaining quotient is at most \(C g^2 V^2 e^{BE_a-(B-B_0)E_*}=CL^{-20+6+26-20+o(1)}\). This is not a claim of uniform cooling when the global heat trace is extensive: the argument explicitly uses the named logarithmic cooling path. At a fixed L the low pair is a real thermal line; it need not remain after taking the vacuum limit first.

## 4. What is falsified

Finite Fourier inversion defines a real even signed spatial kernel from the shell masses, since the Hamiltonian and signed scalar respect inversion. If every spatial coefficient were nonnegative, \(\cos(k\cdot x)\le1\) would force \(\mu_{B,k}(I_L)\le\mu_{B,0}(I_L)\). The explicit ratio proves that some coefficient is negative on this exact Wilson sequence. This is a failure of *spectrally filtered spatial positivity*; it does not assert failure of reflection positivity or of unfiltered plaquette inequalities. The bound uses high excitations in the genuine rest trace, unlike a one-line demonstration from selected incoming states alone. The massless/Maxwell and gapped thermal controls already warn against taking a finite-period inverse moment before a valid uniform limit. This example gives a Wilson-specific reason not to transfer the known rest pressure bound to all momentum by a positivity shortcut. Continue with the interacting full two-time response in the physical timelike and calibrated regime; correlated exterior means, rare amplification and the inverse-5/2 moment are still unpaid.

[Fixture](verify-wilson-rest-domination-counterexample-2026-12-16.mjs): 953 independent cubic-expansion, rank-one perturbation and cooling-power checks; these do not replace the compact spectral and state-counting proof.
