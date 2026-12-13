# Equal-weight compact Wilson rest source attains the quartic band bound

December 13, 2026 UTC · Track A C/D1 · exact base 23df839dede13a264c53202b3e9495a31e8b9873 · fixed spatial graph, ordered time-continuum, homogeneous two-face benchmark.

**Result.** On the actual two-square shared-edge SU(2) Hamiltonian with all link electric coefficients equal and both spatial Wilson couplings equal to \(g>0\), two actual reflection-even thermal states have a positive Bohr difference asymptotic to \(2g/\sqrt{10}\). The **complete** signed ordered rest mark between them has magnitude \((106489/9424800)g^2/\Delta+O(g^3/\Delta^2)\), where \(\Delta\) is the common one-link Casimir scale. This gives strictly positive weight of order \(g^4/\Delta^2\) in the original period and proves sharpness in order of the previously established quartic upper for genuine low bands in this homogeneous regime. No face is made weak relative to the other, no electric detuning is chosen, and no local-only or mirror-odd source is substituted. At fixed spatial graph and period this rules out an improved universal order, or a uniform inverse-frequency moment of order above four along \(g\downarrow0\). It does not rule out the required order \(5/2\), address frequencies parametrically below \(g^2/\Delta\), or solve the native continuum problem.

## 1. Full homogeneous Hamiltonian and the actual resonance

After the ordered time-continuum limit, work on the full Gauss space of two squares sharing one edge, not the nonreducing separate-class approximation. In the two exclusive length-three chains and the common link, the physical colors \((j,k,\ell)\) are triangle/parity-admissible with multiplicity one. Their electric energies equal
\[
 \Delta(3c_j+3c_k+c_\ell),\qquad c_j=j(j+2).
\]
This follows from the [collapsed-edge Haar formulation](2026-12-13-wilson-shared-edge-relative-propagation.md) with every original link coefficient equal to \(\Delta\). Let \(V=2-\chi_1(A)/2-\chi_1(B)/2\), \(H_g=K+gV\), and \(S_g=K-gV=2K-H_g\). One can subtract the scalar 2 from V in the spectral calculation, since it is diagonal at all g and cancels between the numerator and original partition; final Gibbs energies are those of the stated H. Let P be the *whole* kinetic projection with \(\lambda=96\Delta\). Its labels are
\[
 a=(0,4,4),\quad b=(1,4,3),\quad \bar a=(4,0,4),\quad\bar b=(4,1,3).
\]
For example \(j,k\le4\) by the energy bound \(3c_j\le96\), and \(\ell\le8\) by the Gauss triangle; enumeration in these finite limits gives exactly those four. Reflection of the actual graph exchanges the A and B chains and interchanges the barred labels, allowing phases chosen by reflection. The only off-diagonal P transitions of one plaquette are \(a\leftrightarrow b\) and \(\bar a\leftrightarrow\bar b\). Their magnitude \(1/\sqrt{10}\) also follows from the [earlier one-transition Haar fusion check](2026-12-13-wilson-rest-kinetic-cluster-selection.md#4-true-shared-edge-test-and-limitations); this is not yet a rest-source matrix element. In the **exactly reducing even reflection sector**, the first-order matrix of \(V-2\) on \(a_+=(a+\bar a)/\sqrt2,\ b_+=(b+\bar b)/\sqrt2\) has zero diagonal and that nonzero off-diagonal. Thus its two eigenvectors are balanced superpositions and the first-order splitting is simple. Reflection is a genuine \(H_g\) symmetry and preserves \(S_g\) for the equal weights.

## 2. Exact signed virtual paths through the full complement

Set \(R=(I-P)(K-\lambda)^{-1}(I-P)\), with both signs of the kinetic denominators, and \(W=P V R V P\). There is no two-state truncation in W. A fundamental plaquette changes the exclusive attached label and the shared label by \(\pm1\), preserving the other exclusive label. Two insertions cannot connect a to b, since \(j+k\) changes parity under each insertion; they cannot connect an unbarred to a barred vector, since one of the exclusive labels would have to change by at least three. Consequently W is diagonal on all four states, with \(\bar a,\bar b\) repeating the \(a,b\) values. Exact equality of the two values is the meaningful question: inequality implies that the neutral virtual matrix does not commute with the resonant first-order block.

For explicit actual matrix arithmetic on the collapsed theta graph, write \(j_0,\ell\) for the two touched old labels, \(k_0\) for the spectator, \(J=(j_0+\ell+k_0)/2\) and \(a_0=J-k_0,\ b_0=J-j_0,\ c_0=J-\ell\). For admissible moves \(++,+-,-+,--\) the local numerator is respectively \((a_0+1)(J+2),b_0(c_0+1),c_0(b_0+1),a_0(J+1)\). With new labels \(j_1,\ell_1\) and indicated numerator \(N_{\pm\pm}\), the squared matrix element of the normalized half trace is
\[
 \frac{N_{\pm\pm}^2}{4(j_0+1)(\ell+1)(j_1+1)(\ell_1+1)}.           \tag{1}
\]
One derivation couples the two touched binary spinors to a normalized fundamental singlet at each trivalent endpoint. The normalized old intertwiner is the Bargmann monomial of degrees \((a_0,b_0,c_0)\) with squared norm \(a_0!b_0!c_0!(J+1)!\). Multiplication/first transvection/double contraction on the two marked slots yields the four displayed local squared numerators over \(2(j_0+1)(\ell+1)\). The two endpoint amplitudes contribute the square of that probability to the transition square. Matrix-element orthogonality on the two normalized links adds the factor \((j_0+1)(\ell+1)/((j_1+1)(\ell_1+1))\): the two fundamental \(\sqrt2\) edge factors cancel the half-trace coefficient. These are the same endpoint formulas as in the [normalized compact-cube check](2026-12-13-wilson-casimir-resonant-magnetic-sign.md#2-signs-and-absolute-lower-including-a-phase-reconciliation), here with two actual endpoint joins after collapsing the paired chains. Alternatively contract the normalized Wigner coefficients in both endpoint slots; the script checks each value by that independent method.

The nonresonant exits, with electric denominator in units of \(\Delta\) and squared shape, are:
\[
\begin{array}{c|c|l}
 \text{input}&\text{face}&(\text{outgoing }(j,k,\ell);\;(K-\lambda)/\Delta;\;|\text{amplitude}|^2)\\ \hline
 a&A&(1,4,5);20;3/20\\
 a&B&(0,3,3);-36;1/4\quad (0,5,5);44;1/4\\
 b&A&(2,4,2);8;1/8\quad (2,4,4);24;3/40\\
 b&B&(1,3,2);-34;15/64\quad (1,3,4);-18;1/1600\quad(1,5,4);42;6/25 .
\end{array}
\]
The actual resonant return has denominator zero and is excluded by \(I-P\), not by a thermal cutoff. These lists are exhaustive by the multiplicity-free fundamental rule. Distinct faces do not reach the same outgoing triple from a fixed input. The signed computation gives
\[
 \Delta W_{aa}=\frac{247}{39600},\qquad
 \Delta W_{bb}=\frac{601}{34272},\qquad
 \Delta(W_{bb}-W_{aa})=\frac{106489}{9424800}>0 .
\]
In particular omitting the negative virtual returns would not be the same calculation. The signed **spectral** conclusion follows from this noncommutation; it is not an entrywise positivity claim about the full dynamics.

## 3. Exact true eigenpairs and original-period weight

At fixed graph, choose \(g/\Delta\) sufficiently small (for instance \(g\|V\|\le\Delta/8\) for the compensated resolvent expansion). The integer K spectrum separates the other full kinetic shells, so the actual spectral cluster is rank four and its even reflection sector rank two. Bounded compact perturbation gives the exact polar identification \(\Omega_g\) with P, with \(Q\Omega_g=-g RVP+O((g/\Delta)^2)\), \(Q=I-P\). The eigenvectors in the pulled-back even block tend to the balanced eigenvectors of \(PVP\), with \(O(g/\Delta)\) error because the first splitting of that finite block is simple. Its ordered true Bohr gap is
\[
                    \omega_g=2g/\sqrt{10}+O(g^2/\Delta).
\]
For the unbounded K, use the physical subspace equation
\[
 (K-\lambda)Q\Omega_g=Q\Omega_g(H_{\mathrm{eff}}-\lambda)-g QV\Omega_g,\qquad H_{\mathrm{eff}}=\Omega_g^*H_g\Omega_g,
\]
which shows \(\Omega_g^*(K-\lambda)\Omega_g=g^2W+O(g^3/\Delta^2)\). This avoids applying an operator norm to K itself. Offdiagonal unequal-energy entries of \(S_g\) are twice those of K. Transforming the diagonal \(W\) into the balanced first-order even eigenvectors gives magnitude
\[
   \big|\langle\psi_{\mathrm{hi}},S_g\psi_{\mathrm{lo}}\rangle\big|
       = \frac{106489}{9424800}\frac{g^2}{\Delta}
              +O(g^3/\Delta^2).
\]
For density per two faces, divide by 2. Even if an odd-reflection state shares one energy, the two even vectors give a legitimate lower in the basis-independent full spectral sum.

Use the *unchanged* Gibbs period \(\mathcal B>0\). The bounded perturbation, elliptic compact K and min–max give trace convergence \(Z_{\mathcal B,g}\to Z_{\mathcal B,0}>0\); no low-state-only partition is used. The selected oriented contribution at \(\omega_g\) to the complete source weight is
\[
 \frac{e^{-96\mathcal B\Delta}}{Z_{\mathcal B,0}}
 \left(\frac{106489}{9424800}\right)^2\frac{g^4}{\Delta^2}(1+o(1)).
\]
That lower is retained with the original centered source since a scalar centering is diagonal. A balanced midpoint also has the same asymptotic contribution by \(\omega_g\to0\). Thus the whole positive band near \(g\) cannot have weight \(o(g^4)\) at fixed \(\Delta,\mathcal B\); any uniform inverse-order \(p>4\) bound on this ordered homogeneous ray fails as \(g\downarrow0\). For \(p=5/2\), this particular line costs only order \(g^{3/2}\) and does **not** obstruct the sought improvement.

## 4. Verification and decision

[Reproduction](verify-wilson-homogeneous-quartic-rest.mjs) enumerates the whole kinetic shell, checks all 20 directed one-face departures of its four exact gauge channels in rational squared amplitudes and independently in normalized Wigner magnetic-number sums, and signs every nonresonant denominator. Unlike the [independently detuned boundary crossing](2026-12-13-wilson-protected-crossing-soft-rest.md), this computation has the exact same electric weight on each original link and one common plaquette parameter. It gives a physically realized benchmark for the quartic [rest-band upper](2026-12-13-wilson-collective-rest-neutral-virtual.md), rather than another local grade-zero example. [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395), the [NIST Wigner definitions](https://dlmf.nist.gov/34.2), and [Bravyi–DiVincenzo–Loss §3](https://arxiv.org/pdf/1105.0675) supply standard model and perturbative inputs; the exact normalized original-sector calculation above is the scope of the new result.

The comparator uses the ordered time limit, weak common magnetic ratio, a fixed finite graph and a hot kinetic shell. It does not furnish a tail estimate at native isotropic logarithmic scaling or at fixed physical spatial separation, a connected susceptibility bound, a proof of the inverse-\(5/2\) moment, exclusion on the light cone, or a physical threshold. It shows that simply imposing equal couplings and measuring the complete signed source does not make the virtual contribution vanish. The next useful target is the relation between source and frequency in whole classes of near-resonant physical shells or a genuinely connected low-band upper with native normalization, not another isolated finite coefficient.
