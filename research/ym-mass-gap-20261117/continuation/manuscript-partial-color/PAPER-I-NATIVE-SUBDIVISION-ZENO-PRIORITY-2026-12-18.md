# Paper I priority audit: finite native deletion is not Zeno subdivision

December 18, 2026 UTC · Track B manuscript, with a Track A retained-stress warning. The exact original-period Wilson deletion argument and the quantum Zeno product formula have **different hypotheses, targets, and limiting orders**. In an explicit three-level positive semigroup, the original-step spectrum, blank factors and a bounded signed two-point function are preserved, but subdividing and applying the same cut ever more often changes both the low spectrum and that same source. A precise positive form test identifies what extra information would be needed to make a subdivision claim. No claim of mass gap or definitive priority.

## 1. The closest product-formula comparison

[Exner–Ichinose, Theorems 1.1–1.2 and equations (1.2)–(1.7)](https://arxiv.org/pdf/2012.15061#page=2) start from a fixed nonnegative self-adjoint \(H\) and an orthogonal projection (their \(P\), our keep \(Q\)), with \(H^{1/2}Q\) densely defined. The constrained generator is the form \((H^{1/2}Q)^*(H^{1/2}Q)\), restricted to the retained space. Their principal theorem gives **strong, locally time-uniform real-time** convergence of repeated projected evolution to this generator, and the moving-projection version needs the additional convergence in (1.4) with the same \(H\). Its conclusion identifies the constrained dynamics, not agreement with the unprojected spectrum or a Gibbs numerator normalized by the old partition. For the finite matrices below the imaginary-time formula follows directly by Taylor expansion and ordinary matrix powers at fixed \(H,Q\); we do not cite the real-time theorem as if it were a trace-norm or signed imaginary-time result.

[The frozen Wilson Theorem 2](MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion) instead obtains interacting small angles and a same-original-period Schatten bound for actual compact isotropic \(SU(2)\) midpoint projections, including simultaneous proper-subset color constraints. It fixes the Wilson time step, a signed observable with original stencil clearance and the original period. It never inserts interpolated fractional kinetic substeps as new physical midpoints. [Draper–Gupta §3.2, especially (47c)–(48)](https://arxiv.org/html/2610.23681v1#S3.SS2) provides original site-seam measurements, not a subdivision theorem. [Knyazev–Argentati Theorems 2.3–2.4](https://arxiv.org/pdf/math/0701784#page=7) cover the positive-matrix principal-angle consequence already attributed in the [relative low-band audit](RELATIVE-LOW-BAND-PRIORITY-2026-12-10.md), not the interacting Wilson small-angle input or source clearance.

A product formula alone cannot enforce Wilson-type small angles, even before geometry: at fixed \(H=\operatorname{diag}(0,1,2)\) retain only the last two levels. The formula works exactly but the native ground state is eliminated. Conversely the next example satisfies the abstract consequences of strong native suppression without preserving its original physics upon repeated fine subdivision.

## 2. An exact three-level signed falsification

For \(a=1/n\), let \(H_a=\mathrm{diag}(0,1,a^{-5})\), \(A_a=\exp(-aH_a)\), and \(Q_a\) retain \(e_1\) and \(q_a=\sqrt{1-p}\,e_0+\sqrt p\,e_2\), \(p=a^4\). Reject \(P_a=I-Q_a\). This is a common Hamiltonian/transfer semigroup at each regulator, not an arbitrary different dynamics at intermediate times. On the original first two levels the squared deleted angle is exactly \(p\); for any \(\ell\ge1\) and any Schatten exponent,
\[
 \|P_a A_a^\ell\|_{S_s}=\sqrt{p+(1-p)e^{-2\ell a^{-4}}},
\]
since it has rank one. Division by the appropriate power of \(Z_N\) cannot worsen this (\(Z_N\ge1\)). Thus even the abstract same-period blank estimate has polynomially small norm at every native eligible blank. The one-step compression has projected energy
\[
 E(a,1)=-a^{-1}\log\!\left(1-p(1-e^{-a^{-4}})\right)\asymp a^3,
\]
and leaves the energy-1 state intact. Over any fixed original physical period the native repeated compression preserves the ordered low energies and the normalized Gibbs trace asymptotically. This is all consistent with the familiar elementary eigenlevel and trace estimates in the manuscript.

If each **original** step is divided into \(m\) equally long pieces and \(Q_a\) inserted between pieces, the tilted mode has exact physical energy
\[
 E(a,m)=-\frac{m}{a}\log\!\left[1-p(1-e^{-a^{-4}/m})\right]
 \asymp a^4\min(m/a,a^{-5}),
\]
uniformly in integer \(m\ge1\), by \(x\le-\log(1-x)\le x/(1-x)\) and the elementary bound for \(1-e^{-x}\). Thus \(m=o(a^{-3})\) still gives vanishing change; \(m\sim c\,a^{-3}\) gives \(E(a,m)\to c\), and \(m\to\infty\) at fixed \(a\) gives the exact Zeno energy \(p a^{-5}=a^{-1}\). After resetting the projected vacuum the low gap tends to 1 in the native comparison and diverges in the Zeno comparison. Repeated use of a fixed admitted native cut is therefore not free license to subdivide a physical step.

The same discrepancy is visible with a bounded, sign-indefinite operator held fixed in all comparisons: \(S=|e_0\rangle\langle e_1|+|e_1\rangle\langle e_0|\). It couples the two original low states. Restricting it to the keep space replaces its off-diagonal amplitude by \(\sqrt{1-p}\). At physical period 1 and half-period separation the signed trace on the kept two-level space is
\[
 \frac{\operatorname{Tr}(S_Q e^{-H_Q/2}S_Q e^{-H_Q/2})}{\operatorname{Tr}(e^{-H_Q})}
 =\frac{2(1-p)e^{-(E+1)/2}}{e^{-E}+e^{-1}} .
\]
Native \(E=E(a,1)\to0\), matching the original result \(2e^{-1/2}/(1+e^{-1})\); Zeno \(E=a^{-1}\) makes it tend to zero. This is also true when using the common original \(Z\) to normalize the native test in the vanishing-error limit. The limiting zero for a Zeno numerator divided by original \(Z\) holds as well, because the numerator itself tends to zero. Reordering the vacuum cannot rescue this two-point comparison. For integer \(n\) use the even subsequence to put half-period on a native integer step. The example is not a claim about Wilson cutoff data, any continuum source, or how a hidden physical gauge-singlet behaves. It demonstrates nonimplication even with a fixed signed source and strong original-step estimates.

## 3. What would make the form comparison legitimate

Let \(H\ge0\) and let \(V_i\) be the complete finite ordered prefix through energy \(E_i\), below any essential spectrum relevant to the min–max comparison. Denote its projection by \(\Pi_i\), and assume \(Q=1-P\) takes \(V_i\) into the form domain. Let \(H_Q\) be the self-adjoint retained operator for the closed densely defined form \(v\mapsto\|H^{1/2}v\|^2\) on the keep space. Put
\[
 \epsilon_i=\|P\Pi_i\|<1,\qquad
 \eta_i=\|(H-E_i)_+^{1/2}P\Pi_i\|^2 .
\]
Since \((H-E_i)_+^{1/2}v=0\) on \(V_i\),
\[
 \langle Qv,(H-E_i)Qv\rangle_{\rm form}
 \le \|(H-E_i)_+^{1/2}P v\|^2 .
\]
Divide by \(\|Qv\|^2\ge(1-\epsilon_i^2)\|v\|^2\), and use the \(i+1\) dimensional image for min–max. For degenerate energy cutoffs the prefix dimension counts the entire degeneracy and the statement applies to its final index (or any chosen invariant prefix with repetition). On ordered energies
\[
 0\le E_i^{(Q)}-E_i\le\frac{\eta_i}{1-\epsilon_i^2}.
\]
After resetting each vacuum, the difference of the two errors lies between minus the upper vacuum bound and the upper level bound, not their sum. The two-level vacuum subblock of the example attains the upper bound exactly: \(\eta_0=p(1-p)a^{-5}\). The new quantity is an *energetic* omitted tail: a small \(\|P\Pi_i\|\) alone cannot establish it, and if \(P\Pi_i\) does not map into the form domain the formula cannot even be applied. This gives a concrete applicability check on the proposed effective dynamics. Any actual Wilson use would have to verify this energetic leakage for the physical operator, the genuine cut, and the required limit order; it still would not establish a signed dynamical trace from energies alone.

## Decision

The abstract constrained product, min–max and finite-matrix identities are established mathematics or elementary consequences. The finite-step versus Zeno separation is a useful explicit falsification, not a manuscript priority claim. Exner–Ichinose do not supply the finite original-window Wilson proper-subset estimate, and the latter does not supply their Zeno conclusion uniformly across changing physical regulators. The physically relevant potentially distinct theorem remains the interacting uniform Wilson proper-color midpoint estimate together with the original signed-period comparison, not the generic act of projecting an evolution. No worldwide priority finding; readiness B.

[Internal fixture](verify-paper-i-native-subdivision-zeno-2026-12-18.mjs) checks 22,905 finite arithmetic, subdivision and signed-source inequalities; the asymptotic statements and min–max result are proved above. No changes to the frozen manuscript.
