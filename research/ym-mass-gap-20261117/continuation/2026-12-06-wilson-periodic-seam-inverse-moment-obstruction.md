# Exponential vacuum agreement does not pay the inverse moment in an actual compact Wilson family

December 6, 2026 UTC · Track A C/D1 · base 92a393c0b61ec446ce39bf823610aa06f26bd66f.

The [gapped doublet control](2026-12-06-local-transfer-score-superclose-thermal-doublets.md) was not itself Wilson. The [actual local Wilson seam comparison](2026-12-06-wilson-local-thermal-vacuum-seam-transfer.md) pays Euclidean covariance rather than singular spectral tests. We now show in a **compact, fully coupled positive Wilson family** that even uniform exponential agreement with the vacuum at every short Euclidean lag does not imply uniform integrability of the original-period positive inverse-fifth Bohr weight. The graph is fixed and the couplings run in a specially tuned anisotropic sequence; this is not the native isotropic stress source.

## Actual compact graph and a bounded differentiated mark

Use three consecutive square plaquettes in an open SU(2) spatial ladder and periodic time with even period N. Use the physical gauge-invariant space of the entire ladder and fix one temporal coupling β, chosen sufficiently large but thereafter constant. The normalized one-step operator before vacuum rescaling is \(T=B K B\), with K the product of normalized central Wilson kinetic convolutions restricted to the gauge-invariant space and B the spatial half action. The kinetic factors and B leave that space invariant. Omit scalar one-link normalization factors since they cancel in the periodic law and in vacuum-relative ratios.

Give the outer faces weights \(\beta\gamma,\beta(\gamma+t)\) and the middle face weight \(\epsilon\). The thermal problem always keeps \(\epsilon>0\); first analyze a reference at \(\epsilon=0\). Let \(h_L,h_R\) be the actual face prices \(1-\tfrac12\Re\operatorname{Tr}U_p\). Use the fixed local real scalar mark \(F=h_L h_R\). It is also the literal mixed second derivative, relative to the original slice weight, with respect to the two spatial coefficients independently at one common time slice (not the mixed derivative of a normalized partition). It has norm at most four at every N. Neither a projected designed observable nor the physical stress trace is being substituted.

The disjoint outer plaquettes use disjoint links. Class functions of their two holonomies independent of the connecting links form a reducing subspace when \(\epsilon=0\): K gives the two independent fourfold central convolutions and both spatial weights act by multiplication there. Product Haar pushes to the two independent holonomy Haars on this subspace. The full transfer remains positivity improving, since its original kinetic density and the weights are everywhere positive and compact. The product of the two strictly positive radial ground functions is itself a positive full eigenfunction and therefore the full unique vacuum. This does not assert that the remaining Hilbert space is a product or discard it from Z.

## Two reference energies and positive restoration without isolation assumptions

For one outer square, label the first nonvacuum radial ratio \(r_1(\gamma)\) and normalized real vacuum and first eigenfunctions \(\varphi_0,\varphi_1\). The [uniform compact-square result](2026-12-06-wilson-square-periodic-all-bohr-tail.md) gives that this level is simple on a fixed compact positive interval of \(\gamma\), after fixing β large. The limiting radial ratios are strictly ordered and the first is the nonconstant function \((\sqrt{1+\gamma}-\sqrt{\gamma})^4\). The same result gives a nonzero vacuum-to-first overlap for \(\beta\gamma h\) uniformly in that interval by weighted convergence, so \(m(\gamma)=\langle\varphi_0,h\varphi_1\rangle\) is bounded away from zero for this fixed β (sign immaterial). The finite β family is analytic in \(\gamma\) in operator norm and its isolated radial ratio is differentiable. Values at distinct endpoints differ for sufficiently large β by uniform convergence. Hence choose an interior \(\gamma_0\) with \(r_1'(\gamma_0)\ne0\). This uses neither derivative convergence nor any simplicity in the other gauge sectors.

Use \(t_N=e^{-N^2}\) and set the **actual positive middle coefficient** \(\epsilon_N=t_N^2\). The two reference normalized eigenvectors \(u,v\) are the product states with first radial excitation on the left and on the right respectively. Their reference eigenvalues \(x_N=r_1(\gamma_0)\) and \(y_N=r_1(\gamma_0+t_N)\) stay strictly between zero and one. Their difference has magnitude between \(c t_N\) and \(C t_N\). Also \(|\langle u,Fv\rangle|=|m(\gamma_0)m(\gamma_0+t_N)|\ge c_F>0\).

Let \(A_N=T_N/\|T_N\|\) be the genuine vacuum-normalized restored transfer. Changing the middle weight by \(\epsilon_N\) costs \(O(\epsilon_N)\) in operator norm by bounded multiplication and changes the top eigenvalue by at most the same order, with a positive uniform lower bound on that eigenvalue. Thus the normalized ratio change is also \(O(\epsilon_N)\). Take disjoint intervals of width radius \(c' t_N\) about \(x_N,y_N\), with \(c'\) small relative to the lower separation, and the **full** physical spectral projections \(P_x,P_y\) of \(A_N\) on them. Then
\[
\|(1-P_x)u\|\le \frac{\|(A_N-x_N)u\|}{c't_N}=O(t_N),
\qquad \|(1-P_y)v\|=O(t_N).
\]
Only the spectral theorem is used: there are no minimum spacings from other eigenvalues or eigenvector matching requirements. Consequently \(\|P_x F P_y\|_{\mathrm{HS}}\ge |\langle P_xu,F P_yv\rangle|\ge c_F/2\). These two blocks are in a compact interval of strictly positive finite vacuum-relative energies \(E=-\log\lambda\) on the unit physical clock. Every energy difference crossing them has one fixed orientation and absolute value comparable to \(t_N\), by the mean-value theorem for \(-\log\). The rest of the spectrum is not deleted.

## Contrasting limits on the original periods

The family \(A_N\) stays in an operator norm neighborhood of the compact strictly positive reference at \((t,\epsilon)=(0,0)\). The full vacuum is simple and the next normalized ratio is at most some \(r<1\), uniformly for all late N. The Hilbert–Schmidt norm is uniformly bounded: K is bounded and Hilbert–Schmidt on the fixed finite graph at fixed β, the B factors are contractions, and the top eigenvalues stay bounded away from zero. Thus for integers \(k\ge2\), with \(P_0\) the actual vacuum projection,
\[
\operatorname{Tr}[(1-P_0)A_N^k]\le C r^{k-2}.
\]
In particular \(Z_N=\operatorname{Tr}A_N^N=1+O(r^{N-2})\). For every integer \(0\le g\le N/2\) the **original-period** reflected two-time correlation is \(\operatorname{Tr}(A_N^g F A_N^{N-g}F)/Z_N\), before subtracting the square of the original periodic mean. Replace only the long arc by \(P_0\). Positivity of the ordered squared entries bounds the omitted trace by \(\|F\|^2\operatorname{Tr}[(1-P_0)A_N^{N-g}]\). For the mean, the analogous single arc costs \(C\|F\|r^{N-2}\), including the ordinary partition normalization. Therefore the two connected correlators, periodic and its **same-coupling** vacuum at lag g, agree within \(C r^{N/2-2}\) uniformly on this whole lag range.

In contrast, write the genuine balanced positive-period measure as
\[
\nu_N=\frac1{Z_N}\sum_{E_i>E_j} e^{-N(E_i+E_j)/2}|F_{ij}|^2\,\delta_{E_i-E_j}.
\]
On the two restored bands the common energies are uniformly bounded, their weights therefore at least \(c e^{-CN}\), and their positive detunings at most \(C t_N\). The crossed matrix lower bound proves
\[
\int_{(0,1]}\omega^{-5}\nu_N(d\omega)\ \ge\ c \exp(5N^2-CN).
\]
All this mass comes from excited-to-excited transitions; the vacuum and its gap are genuine throughout. With \(s=\omega^2\) this is exactly the analogous inverse-5/2 exponent, **not** an identification with Yang–Mills invariant-mass \(\sigma\). Already restricting both endpoints to a fixed bounded positive energy window gives the obstruction. Even exact Euclidean seam convergence and a global purity bound cannot supply the missing joint low-frequency estimate from convergence rates alone. This does not disprove taking a rigorously justified vacuum limit before testing singular weights, nor does it assert such a counterexample at fixed couplings, for a hypercubic continuum limit, or for the complete native stress source.

Separate internal referee verified the actual physical subspace, the positive restoration and the common-period comparison. [Fixture](verify-wilson-periodic-seam-inverse-moment-obstruction.mjs) reports 2,764 diagnostics, including finite-cutoff radial numerical cross-checks and integer-scale checks; these are not the proof. No gap proof, manuscript change or release.
