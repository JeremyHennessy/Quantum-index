# Bounded charged overlap removes the partner-cell cost in the original midpoint resonance

December 21 UTC · Track A C/D1 · actual compact SU(2) spatial Wilson Hamiltonian, continuous time, all original Gibbs energies. The [previous charged midpoint bound](2026-12-21-wilson-thermal-charged-midpoint-resonance-debit.md) paid an artificial number of external partner cells \(\eta/r\). The actual *charged* interval moves with their midpoint, so the gains can be charged to the true local fourth moment without that factor. This pays a strictly wider absolute increment range, not spatial coherence or the complete inverse fifth.

## 1. Keep the exact source, shrink nothing by discarding external states

Use the original \(H=aK+\kappa W\), \(D_\alpha\) a unit link derivative, \(\rho_B=e^{-BH}/Z_B\) on the physical Gauss subspace, and the centered window of the original signed scalar \(S\). Each strictly positive-frequency entry of \(S=(aK-\kappa W)/\sqrt V\) is exactly \((6\sqrt V)^{-1}\sum_\alpha[[H,D_\alpha],D_\alpha]\). Use the actual skew-adjoint derivative into its tail-adjoint sector; an auxiliary electric eigenvalue is never used as a physical energy. Let \(M_{\alpha,r;ij}\) insert the same smooth \(\chi((E_b-(E_i+E_j)/2)/r)\) into the exact charged intermediate sum. The external shell is \(\eta\le E_i-E_j\le2\eta\) with \(0<r\le\eta\), all common absolute energies included. Let \(p_j\) be the incoming original Gibbs weight.

The new bound is
\[
 \left(\sum_{\eta\le E_i-E_j\le2\eta}
     (p_j-p_i)|M_{\alpha,r;ij}|^2\right)^{1/2}
 \le C_\chi e^{B\eta/2}\sqrt{\min(1,B\eta)}\,r
        \big(\operatorname{Tr}\rho_B(D_\alpha^*D_\alpha)^2\big)^{1/2}.
\]
The missing factor \(\sqrt{1+\eta/r}\) is genuinely removed, not traded for volume, a different Gibbs trace or a narrower external shell.

## 2. Move the charged slots with the actual midpoint

Partition external energies into cells \(I_u=[ur,(u+1)r)\) with centers \(c_u=(u+\frac12)r\). On an allowed pair \((u,v)\) choose \(Q_{uv}\) in the charged sector to be the spectral projector on the interval of radius \(2r\) about \((c_u+c_v)/2\). This includes every intermediate energy capable of contributing under the exact cutoff (the pair midpoint moves by at most \(r/2\) inside the rectangle). The actual coefficient \(E_i+E_j-2E_b\) still vanishes at the exact individual midpoint, not at the center of the larger rectangle. As in the preceding note, the Fourier representation of the smooth compact function \(-2x\chi(x)\) factors between the two external cells and this charged projector, with absolute Fourier weight \(C_\chi r\). Retain **both** projected Schatten terms, instead of bounding them by the unprojected local terms immediately. Define
\[
  Y_u=D_\alpha P_{I_u}\rho_B^{1/4},\qquad
  \alpha_{uv}=\|Q_{uv}Y_u\|_4^2,\qquad
  b_{uv}=\|Q_{uv}Y_v\|_4^2 .
\]
The corresponding doubly heat-weighted rectangular Hilbert–Schmidt norm is at most \(C_\chi r\sqrt{\alpha_{uv} b_{uv}}\), by factorization of each Fourier mode through the *same* \(Q_{uv}\). The energy Möbius phases commute with these projections so their unitary norms cost nothing. The exact outer shell mask is a contraction in Hilbert–Schmidt norm, and returning to the incoming weight costs at most \(e^{B\eta/2}\) before detailed balance. This calculation keeps singular or degenerate energy cells, not just generic distinct levels.

For fixed \(u\) the charged interval centers advance by \(r/2\) as \(v\) runs, hence at any charged energy at most nine such closed intervals overlap. Because these are spectral projections of the same charged Hamiltonian,
\(\sum_v Q_{uv}\le9I\); similarly in a fixed column. For each positive compressed factor \(A_{uv}=Y_u^*Q_{uv}Y_u\),
\[
 \sum_v \alpha_{uv}^2
   =\sum_v\operatorname{Tr}A_{uv}^2
   \le\operatorname{Tr}\!\left(\sum_v A_{uv}\right)^2
   \le 81\operatorname{Tr}(Y_u^*Y_u)^2 .
\]
The first inequality uses \(\operatorname{Tr}(A_{uv}A_{uv'})\ge0\), not positive off-diagonal source correlations; the second uses the eigenvalue order for the two positive operators, not an invalid Loewner claim after squaring. The dual estimate \(\sum_u b_{uv}^2\le81\|Y_v\|_4^4\) follows by fixing the other end. Summing the block squared costs then uses
\(\sum_{uv}\alpha_{uv}b_{uv}\le(\sum\alpha_{uv}^2)^{1/2}(\sum b_{uv}^2)^{1/2}\le81\sum_u\|Y_u\|_4^4\).
Finally the prior pinching/thermal arithmetic-mean calculation gives
\(\sum\|Y_u\|_4^4\le\operatorname{Tr}\rho_B(D_\alpha^*D_\alpha)^2\).
Finite external cutoffs justify the block calculation, then drop them by monotone positive sums. This proves the asserted bound even if arbitrarily many high common-energy bands contribute.

## 3. Paid radius and genuine exterior obstruction

The existing local Wilson exponential label moment gives \(\big(\operatorname{Tr}\rho_B(D_\alpha^*D_\alpha)^2\big)^{1/2}\le C\kappa\) for \(a=(2\kappa)^{-1}\), sufficiently large \(\kappa\), and periods \(B\ge B_0>0\). At fixed period and spatial regulator, \(r=\eta^{2+\epsilon}\) now gives squared inverse-fifth error per component \(O_{\chi,B,\kappa}(\eta^{2\epsilon})\) on dyadic shells. The earlier \(r=\eta^{3+\epsilon}\) requirement was a byproduct of counting external cells without paying attention to the charged overlaps. At the borderline \(r=\eta^2\) the bound pays a constant per scale, not summability; a dyadic factor in \(r\) whose square is summable is enough.

The result is exact for this part of the connected allowed source; using triangle to sum spatially retains the explicit \(\sqrt V\) cost for the normalized rest mark. Orthogonality of the charged sectors by itself cannot remove this cost: in a finite abstract model take two common neutral vectors \(u,v\) and distinct orthogonal charged vectors \(w_x\). Use a skew derivative \(D_x\) mapping both \(u,v\) to the same \(w_x\), with reverse entries fixed by skew adjointness. Give the \(w_x\) equal intermediate energies within the charged cutoff but offset from the midpoint. Every returned matrix element between \(u,v\) has the same sign and magnitude. Thus these paths add linearly even while the outward charged images are mutually orthogonal. This is a control on the incorrect inference, not a claim that Wilson realizes those matrices. Removing the spatial volume cost needs a real neutral connected bound or cancellation. The full bandwidth, original physical calibration and isotropic continuum remain open.

[Reproduction](verify-wilson-charged-midpoint-bounded-overlap-2026-12-21.mjs) verifies 11,561 exact interval-overlap, positive Gram, coherence and dyadic arithmetic assertions. The charged phases, original Wilson identity, detailed balance and all-energy inequality are analytic; no truncation or assumed gap supplies them.
