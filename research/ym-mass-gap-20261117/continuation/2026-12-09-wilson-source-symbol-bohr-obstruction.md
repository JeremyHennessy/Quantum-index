# Matching the smooth stress symbol does not match an actual Wilson Bohr band

December 9 UTC · Track A C/D1. Keep the exact compact SU(2) Wilson law, finite original period, and two genuine moving physical bands of the [three-face strip](2026-12-08-full-wilson-force-collapsing-bohr-band.md). For an arbitrary fixed real polynomial f of the plaquette half trace, the leading **zero-momentum, cubic-scalar** interband matrix element of its full spatial-plus-temporal one-step mark is exactly its **adjoint Haar coefficient**. Powers of the plaquette price can vanish to any prescribed smooth order and retain this coefficient. This separates smooth-action calibration from dynamic source matching in a true compact Wilson transfer, not only in a comparison model.

## 1. Full four-direction insertion, unchanged action

Use the periodic side-seven spatial cube and original transfer T(s,b)=M_s K_b M_s, M_s=exp(sV/2), V=sum of the spatial half traces. Gauge projection is as in the [positive Wilson transfer construction, pp. 283–292](https://bib-pubdb1.desy.de/record/396349). Take fixed sufficiently small b>0, s>0 decreasing to zero, fixed lattice spacing a and fixed original temporal period of at least four steps. P is the entire isolated kinetic eigenspace at k=k_1(b)^8. The earlier cluster proof shows it consists exactly of eight link labels 1 and all other labels 0 (highest-weight conventions, including every admissible Gauss intertwiner). For s>0 use the true spectral subbands R_±(s) whose first-order slopes are ±k/8, not electric labels. The separation of all corresponding energy pairs is s/(4a)+O_b(s²/a); their common energy does not have to be close to the vacuum.

Write W_f=sum of f(r_p) over spatial plaquettes on a slice. Define the full one-step insertion
\[
J_f(s,b)=\{W_f,T(s,b)\}/2+M_s L_{f,b} M_s.
\]
Here L_{f,b} is the sum of kinetic kernels obtained by marking exactly one temporal plaquette with f of its half trace. Equivalently, use the plaquette factor exp(b r+εf(r)) for the kinetic kernel, and differentiate at ε=0 while keeping its original scalar normalization. Using a differentiated normalization instead changes only a multiple of T. In temporal gauge within one slab each time-like plaquette corresponds to one spatial link convolution, followed by the usual Gauss projection. f is central and real, so the marked convolution is self-adjoint and diagonal in the original link Fourier labels. No separate modification to the Wilson law is used in a correlation: ε is only a device for defining the insertion. The one-step allocation of magnetic terms (half on each boundary) is the symmetric allocation of an ordinary four-direction plaquette density; summing over the original period counts each plaquette once. The two-time reflected spectral test uses the same symmetric slab mark and the same unmarked T, without a detached site term or replacement thermal period.

If each central temporal kernel has eigenvalues k_j(b)>0 and its marked kernel has eigenvalues ℓ_j(f,b), then
\[
P L_{f,b} P
=k\big[8\,\ell_1/k_1+(3\cdot7^3-8)\ell_0/k_0\big]P .
\]
This is a scalar on the **whole** kinetic cluster, including the neutral configurations outside the two strip orbits. Consequently it has zero unequal-band entry in the s→0 limit. Subtract the displayed bracket times the full T if desired; this never changes an unequal-energy matrix element. Analyticity in s and norm convergence of the complete subband projections then give O_b(s) for the remaining temporal interband block. There is no claim that the unscaled temporal diagonal scalar is small as b↓0.

## 2. Spatial leading coefficient, with all translations and rotations

Let A and B be the unit strip vectors: A is the product of end-face fundamental unit traces; B is the outside fundamental unit trace. Let A_sym and B_sym be the independently normalized equal sums of their distinct translates and cubic rotates. On the side-seven torus there are 6·7³ members in either orbit. Their parity supports are distinct; only the middle plaquette can toggle either representative into the full eight-fundamental cluster, and it sends the representative into the opposite orbit. Therefore u_±=(A_sym±B_sym)/sqrt(2) are real zero-momentum, cubic-scalar unit vectors in the ±1/8 eigenspaces of PVP. Their moving-band vectors are obtained by projecting u_± with R_±(s) and normalizing. The full transfer is spatially invariant, so these vectors stay in the invariant scalar subspace. They need not be single eigenvectors inside the bands.

For each f(r_x), its even part preserves every link parity. Its odd part toggles exactly the boundary of x. No toggle connects two different members of the same A orbit or two members of the same B orbit, by the preceding full-cluster check. Thus the two diagonal expectations in A_sym,B_sym are exactly the ones in single supported representatives even for f that is not a polynomial of definite parity. If a face has an unoccupied edge, integration in that edge gives the class Haar mean β_f=∫f(r)dg, independently of the rest of the integrand A² or B². The only entirely occupied faces in either representative are the two end faces of A. Their expectation is ∫χ_1(g)^2 f(r) dg (unit norm for the independent spectator end loop). Using χ_1²=1+χ_2, where χ_2=4r²−1,
\[
\langle A_\mathrm{sym},W_fA_\mathrm{sym}\rangle-
\langle B_\mathrm{sym},W_fB_\mathrm{sym}\rangle=2\,\widehat f_2,
\quad \widehat f_2=\int f(r)\chi_2(g)\,dg.
\]
The cross entries cancel in ⟨u_−,W_f u_+⟩ by reality and self-adjointness. The s=0 magnetic insertion restricted to P is exactly k PW_fP. Combining the full temporal mark, we obtain
\[
 k^{-1}\langle u_-(s),J_f(s,b)u_+(s)\rangle
       =\widehat f_2+O_{b,f}(s).
\]
Every operator used is bounded for fixed geometry and b, and R_±(s) extend analytically in s on the complete perturbed cluster after taking out kI and dividing the remainder by s. This justifies the stated error with internal degeneracies. For f=1 or f=r the constant is zero. For a nonzero Fourier coefficient the complete interband Hilbert–Schmidt norm is bounded below at fixed b, since it bounds the displayed unit-vector matrix element. In an eigenbasis the positive forward thermal window contains squared matrix elements with positive weights comparable to strictly positive constants on these separated bands at fixed original period, a, b and volume. Centering the mark or discarding exact zero frequencies cannot remove the resulting Θ(1) band contribution as s→0. The constants need not be uniform in b, a, volume or period; in particular the fixed-period weight can be very small for large common energy.

## 3. Arbitrarily high classical order can still give order-one band weight

For an integer p≥1 choose f_p(r)=(1−r)^p. With Haar-distributed SU(2), x=(1−r)/2 has beta(3/2,3/2) law; the density follows from the first coordinate of the uniform three-sphere. Under multiplication by f_p the normalized tilted law is beta(p+3/2,3/2). Integrating χ_2=3−16x+16x² gives the exact contrast
\[
\widehat{f_p}_2
 =\frac{2^p(3/2)_p}{(3)_p}\,
   \frac{3p(p-1)}{(p+3)(p+4)} .
\]
In particular p=2 gives 1/4; every p≥2 gives a genuinely nonzero constant. On bounded smooth fields 1−Re U_p=O(a^4), so the complete local plaquette companion f_p contributes O(a^(4p)), or O(a^(4p−4−o(1))) even after the native trace's known prefactor envelope. It can preserve any finite list of classical Taylor coefficients by taking p large enough. For example compare the two hypothetical four-direction marks for f=r and f=r+c(1−r)^2, c≠0: identical order-four smooth symbol after removing constants, but different limiting scalar Bohr entries, differing by c/4 at fixed b. The factor O(a^4) for the smooth correction after engineering normalization is not a bound for its matrix element in the genuine Wilson measure. This is a counterexample to inferring a Bohr suppression factor from finite classical matching plus full plaquette orientation symmetry. It does not say the fixed literal stencil is any of these altered marks.

There is also an exact site-centered realization, so the effect is not an artifact of assigning spatial terms to slabs. At a site, take the average of the four plaquettes anchored at its signed corners in each of the six coordinate planes. Under spatial summation at time t, the spatial component is W_f at t and the temporal component averages half the marks from [t−1,t] and [t,t+1]. Put E_f=M_s L_(f,b) M_s. With the ordinary two-step support centered at t, this is the marked operator
\[
 J_f^{\mathrm{site}}=T W_f T+(E_f T+T E_f)/2 .
\]
The equality follows from grading the three possible placements of the mark before gluing, not from identifying a site mark with a different operator at nonzero s. At s=0 its P block is k²(PW_fP plus a scalar). After dividing by k² the same exact leading adjoint matrix element and O_b(s) bound hold. The original period and plaquette counting are identical for this comparison.

## 4. Falsification, limitations and decision

- The mark is a four-direction density, and the nonzero transition is between gauge-invariant spatial zero-momentum cubic scalars in the *complete* bands. The time-like terms have been included and do not produce a hidden leading cancellation; keeping only the spatial mark would not establish this.
- This is anisotropic fixed-geometry perturbation and positive-frequency **thermal** weight, not the isotropic logarithmic-coupling continuum limit or a vacuum threshold. Different normalized stress shapes at fixed periods are not themselves evidence of a mass gap. Maxwell, logarithmically improved gapless spectra and hidden low-energy weight remain relevant. Nonzero response here is consistent with the coherent-neutral obstruction and does not imply a long-distance power law in the physical model.
- All coefficients use the same exact compact ensemble and no rare-event/vacuum approximation. Smooth curvature, kinetic label restrictions, ordinary total variation, and perimeter attenuation cannot substitute for an estimate of the complete original source. There is no claim that p≥2 terms necessarily survive at physical running.
- The pinned [section data, Local.lean lines 84–89 and 103–147](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Local.lean#L84-L147) specify a polynomial evaluation and impose a finite derivative matching condition in `Projects`. Our symmetric corner companion leaves that *finite jet test* unchanged in grade four (or any fixed grade smaller than 4p); it need not leave the chosen evaluated polynomial, the matching terminal maps or other analytic hierarchy conditions unchanged. The counterexample therefore targets a step that uses only classical section matching, not a stronger hypothesis we have not checked.
- The [actual native trace](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) is a specific fixed signed polynomial Ψ, not a freely chosen plaquette density modulo high jets. Do not change it. The next decisive test is to evaluate its actual finite stencil contraction across the spectral subbands (or give a source-specific physical-norm bound on the defect), including temporal and spatial pieces and the full normalized period. Do not infer the result from the bare action marks. The inverse-5/2 moment and common physical threshold remain unpaid.
- The [exact arithmetic and full-orbit fixture](verify-wilson-source-symbol-bohr-obstruction.mjs) checks the Haar coefficients via independent Catalan moments, 4,235,364 support checks across both 2,058-member orbits, and 65 exact Haar orders and spatial diagonal contrasts (executed script SHA-256 `2540c0446a6d8814fcedac43609906e772c8cfdc8ccf8e9d6c5ee6b695f87de8`). It is not a substitute for the analytic marked-kernel argument; separate mathematical referee pending. No frozen manuscript or production change.
