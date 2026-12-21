# A gapped curvature field reproduces the signed microscopic cone logarithm

December 21 UTC · Track A C/D1 · **quantitative negative control for interpreting the actual Wilson cone**. A positive signed ultraviolet logarithm, including its full angular tensor, is compatible with a fixed strictly positive physical vacuum gap. The cutoff is at physical distance of order the inverse mass, not within a shrinking cone.

## Claim

Take three independent free massive Proca fields of mass \(m>0\) on Euclidean four-space in the vacuum. Use their curvature two-forms \(F^a\), and the Wick-ordered score \(O_c=\frac12\sum_{\mu<\nu}c_{\mu\nu}\sum_{a=1}^3 : (F^a_{\mu\nu})^2:\) for fixed real \(c\ne0\). The score is an operator-valued distribution; below only separated Euclidean insertions and smeared vacuum vectors are used. Sample separated points at mesh \(a>0\) (the mesh is a readout grid, **not** a lattice discretization of the theory). For \(h=am\le1\), \(R\ge2\),
\[
 \sum_{t=1}^R t^4\!\sum_{|y|_\infty\le t/8}
       a^8\langle O_c(0)O_c(a(t,y))\rangle
 =\gamma(c)\log\min(R,h^{-1})+O_c(1).
\]
The error is uniform in the two cutoffs. The \(\gamma(c)>0\) is exactly the coefficient in the [original compact Wilson microscopic cone](2026-12-21-wilson-signed-microscopic-cone-log.md), not merely an exponent match. Against its Maxwell comparator, the difference of the two weighted cone sums through \(R\) is \(O_c((hR)^2)\) when \(hR\le1\).

The physical Proca vacuum transfer on the centered score has spectral support in energies \([2m,\infty)\). Indeed its one-particle energy is \(\sqrt{|\mathbf p|^2+m^2}\) on each polarization. Wick ordering leaves only the two-creation term on the vacuum, and the free Hamiltonian adds the two energies. The same threshold lower bound holds after projecting spatial momentum; physical smearing does not introduce a one-particle term. The covariant tensor follows from summing three on-shell massive-vector polarizations: the parent propagator is \((\delta_{\mu\nu}+k_\mu k_\nu/m^2)/(k^2+m^2)\) in Euclidean coordinates; antisymmetrizing each outer derivative annihilates the \(k_\mu k_\nu\) part exactly. Contact terms at the origin are never used. This vacuum argument is deliberately **not** a lower threshold for positive differences at finite thermal period.

## Uniform bound from a derivative heat kernel

Write \(r=|x|,\ n=x/r,\ z=mr\), and use the Gaussian Fourier transform:
\[
 G_m(x)=(4\pi)^{-2}\int_0^\infty v^{-2}e^{-m^2 v-r^2/(4v)}\,dv.
\]
For an independent specification of this flat-space kernel see the Schwinger representation in the [configuration-space renormalization paper](https://www.its.caltech.edu/~matilde/AlgRenormConfigSpaces.pdf#page=15); the calculation here uses no curved-space or perturbative theorem. Differentiate for \(r>0\), set \(u=r^2/(4v)\), and obtain
\[
 -\partial_i\partial_j G_m(x)
 ={1\over 2\pi^2 r^4}
    \int_0^\infty u e^{-u-z^2/(4u)}(\delta_{ij}-2u n_i n_j)\,du.
\]
With \(J_k(z)=\int u^k e^{-u-z^2/(4u)}du\), \(k=1,2\), the losses satisfy \(0\le k!-J_k(z)\le z^2(k-1)!/4\) by \(1-e^{-w}\le w\), and \(J_k(z)\le 2^{k+1}k!e^{-z/\sqrt2}\) by \(u+z^2/(4u)\ge u/2+z/\sqrt2\). In particular no short-distance logarithm is needed in the *derivative* error; the potential's undifferentiated infrared remainder is not a substitute for this step. Applying the four antisymmetric Kronecker contractions gives the curvature matrix \(P_m\). At \(m=0\), \(J_1=1,J_2=2\) yield exactly \(P_0=(\wedge^2 L_x)/(\pi^2r^4)\), where \(L=I-2nn^{\mathsf T}\). In any fixed matrix norm,
\[
 \|P_m-P_0\|\le C z^2r^{-4},\qquad
 \|P_m\|\le C e^{-z/\sqrt2}r^{-4}.
\]
Wick's theorem gives \(\frac32\sum_{p,q} c_pc_q(P_m)_{pq}^2\), with the square inside the signed form. Hence the score difference is at most \(C_c z^2r^{-8}\), and the absolute massive score is at most \(C_c e^{-\sqrt2 z}r^{-8}\). These are entrywise estimates before summing any possibly cancelling sign.

On the cone \(r\asymp at\). Summing the first bound up to \(\min(R,\lfloor h^{-1}\rfloor)\) costs \(C_c h^2\sum t=O_c(1)\), or \(O_c((hR)^2)\) wholly below crossover. The tail costs at most \(C_c\sum_{t>1/h}e^{-\sqrt2 ht}/t=O_c(1)\), by a monotone integral with \(u=ht\). The Maxwell part is \(\gamma(c)\log\min(R,h^{-1})+O_c(1)\) by the same smooth angular Riemann sum and signed Schur bound as the Wilson calculation. Replacing \(1/h\) by its integer part changes the log by at most \(\log2\).

## Independent calculation and decision

For an independent radial evaluation substitute \(u=(z/2)e^v\) and pair \(v,-v\) to obtain \(J_k=2(z/2)^{k+1}\int_0^\infty e^{-z\cosh v}\cosh((k+1)v)\,dv\), also matching [NIST DLMF 10.32.9](https://dlmf.nist.gov/10.32.E9). The [replay](verify-proca-microscopic-cone-crossover-2026-12-21.mjs) compares the two quadratures across 14 crossover arguments, checks the two analytic radial bounds numerically and checks angular contractions. Its 734,944 assertions are numerical sanity checks, not enclosures or an independent external review; the uniform result follows from the explicit heat inequalities.

Thus for fixed physical \(m\) and the existing logarithmic-coupling cone \(aR\to0\), the growing massless and strictly gapped sampled cone sums differ by \(o(1)\). The actual bare Wilson result separately controls its microscopic cone; the Proca calculation is **not** a Wilson law comparison at fixed physical scale or an identification of the physically normalized Wilson stress trace. It falsifies using the microscopic cone coefficient, even with the complete signed tensor and bounded accumulation error, as a decision rule for a positive infrared threshold or its absence. For the original interacting source, the fixed-physical-distance remainder, common thermal energies, weighted shell sum and dense-state threshold are still open. Stop optimizing this microscopic diagnostic. Next decisive test: get a non-Abelian estimate on blocks of fixed physical size in the actual retained two-source law; unlike the vacuum comparator, it must also control small *differences* of high common thermal energies.
