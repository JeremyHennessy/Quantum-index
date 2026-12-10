# The widened Wilson sheet's slow mode has a small native plaquette weight

December 10 UTC · Track A C/D1 · base 6f5439dff4f5e23cde8b11b71b33dcf2c5167149.

**Result.** The [widened compact Wilson sheet](2026-12-10-wilson-widened-sheet-slow-band.md) has a neutral band whose energy decreases as the sheet widens, but its low-band **boundary plaquette weight** is quantitatively small in the fixed-width-first weak-coupling limit. Write \(M=W+1\) even and take even \(L_3\asymp M\). Per two original time steps the lowest marked energy is \(4\pi/M+O(M^{-3})\); its squared-source spectral mass is
\[
  \left(\frac{216\pi^2}{121}+o(1)\right) M^{-4}L_3^{-2}.
\]
For any fixed \(A>0\), the entire band with energy \(\le A/M\) has mass \(O_A(M^{-6})\) when \(L_3\asymp M\). The same upper power holds for a bounded combination of finitely many true, unintegrated spatial plaquette marks at a single even slice. This identifies source suppression in the conditional control without falsely claiming its low energies are absent. It does not compare to the full physically normalized stress source.

## 1. Exact parity blocks, not an infinite-lattice ansatz

Use the previous exact orientation, partial elimination, Dirichlet walls \(y=0,M\) and \(z\) period \(L_3\), so the weak-coupling one-color even transfer has generalized stiffness \((\Delta,B)\):
\[
 D=\text{temporal spring diagonal},\qquad B=D(L_o+2D)^{-1}D,\qquad
 \Delta=L_e+2D-4B .
\]
The raw parity-mask rule makes a bond strong (spring 1) if one endpoint carries a selected direction-1 link, weak (spring \(5/6\)) otherwise. Along direction 1's U-sheet only the two parity labels 5 and 8 select such a link; there is exactly one marked parity among the four transverse classes on each time parity. For either spatial direction each row's forward and backward springs agree, since the two opposite neighbors have the same parity. Temporal springs are independent of the temporal step.

On an even-time spatial field extend across both fixed walls by an odd reflection and across \(z\) periodically. These extensions preserve the finite-sheet spring action on rows \(1\le y<M\); all reflected coefficient classes have the same parity. Consequently the exact finite fibers have the form
\[
 v(y,z)=a_{\alpha(y,z)}\sin(k_y y)e^{ik_z z},\quad
 k_y=\pi l/M,\quad k_z=2\pi m/L_3,\quad
 \alpha(y,z)=(y\bmod2,z\bmod2).
\]
Multiplying by a parity function replaces \(k_z\) by \(k_z+\pi\) or \(k_y\) by its complement \(\pi-k_y\). Thus choose \(0<k_y\le\pi/2\) and \(-\pi/2\le k_z<\pi/2\) with equality fibers interpreted as collapsed if some basis components vanish. The discrete sine and Fourier bases give exhaustion and orthogonality of these blocks. This is a finite sine transform combined with four Bloch components of the kind used for periodic graph Laplacians, not an appeal to an infinite continuum translation symmetry; compare the classical [periodic-graph fiber framework](https://arxiv.org/abs/1502.02989). At small nonzero \(k_y\) each parity has \(\sum\sin^2(k_y y)=M/4\) (the finite cosine sum on the even and odd sublattices), and each \(z\) parity has \(L_3/2\) entries. Thus the squared Euclidean/Laplacian form normalization is \(ML_3/8\) times the fiber normalization, with no fitted constant.

If \(C_{\eta,d}\) is the parity diagonal of spatial spring constants at time parity \(\eta=e,o\), and \(J_d\) the parity flip, the exact four-by-four spatial matrix is
\[
 L_\eta(k) = 2\sum_{d=y,z} C_{\eta,d}(I-\cos(k_d)J_d).
\]
Indeed \(J_d\) commutes with the corresponding \(C_{\eta,d}\), and addition of the forward/backward phases yields \(2\cos(k_d)\). Inverting the odd slice and taking \(B,\Delta\) in these fibers uses their true finite-shell blocks. At \(k=0\), \(\Delta(0)\) has simple kernel \(\mathbb R\,\mathbf1\), by form comparison with the connected four-parity Laplacian. Also \(B(0)\mathbf1=D\mathbf1/2\). Since both strong and weak weights are positive, on every fiber \(\nu(k)=\min\operatorname{spec}(\Delta(k),B(k))\ge c |k|^2\) in the chosen folded range: compare \(\Delta\) to the unweighted \(L_e\), whose smallest parity eigenvalue is \(2[(1-\cos k_y)+(1-\cos k_z)]\). The other bands are bounded away from zero near \(k=0\). This lower bound includes the collapsed endpoint restrictions by form comparison.

## 2. Acoustic dispersion and the exact slow-source coefficient

The simple generalized eigenvalue and its eigenvector have an even analytic continuation locally in \(k_y,k_z\); one can invert on the positive complement at \(k=0\) and use the scalar implicit equation there. With mean of \(a\) fixed to 1, \(a(k)=\mathbf1+O(|k|^2)\). To second order the eigenvalue variation is \( \mathbf1^\mathsf T\delta\Delta\,\mathbf1 /(\mathbf1^\mathsf T B(0)\mathbf1)\); perturbing the eigenvector or \(B\) affects only fourth order. In \(\Delta=L_e+2D-4D(L_o+2D)^{-1}D\), the derivative in \(L_o\) paired with constants equals \(\mathbf1^\mathsf T\delta L_o\,\mathbf1\) since \((L_o(0)+2D)^{-1}D\mathbf1=\tfrac12\mathbf1\). For each time parity and each spatial direction the four spring entries consist of two strong and two weak, with sum \(11/3\); the temporal diagonal has the same sum because the selected parity locations at even and odd time are distinct. Therefore
\[
 \mathbf1^\mathsf T B(0)\mathbf1=11/6,\qquad
 \nu(k)=4(k_y^2+k_z^2)+O(|k|^4).
\]
At fixed bounded aspect ratio the smallest energy is attained at \(k=(\pi/M,0)\) for sufficiently large \(M\). Indeed the fiber lower bound first localizes contenders to \(|k|\le C/M\); among them the second-order gap to any other frequency is bounded below by a fixed multiple of \(M^{-2}\), dominating the fourth-order errors. The per-two-step linear multiplier satisfies \(r(k)+r(k)^{-1}=2+\nu(k)\), so \(-\log r(k)=2|k|+O(|k|^3)\).

Normalize the generalized eigenvector \(v\) by \(v^\mathsf T Bv=1\) in the full transverse domain. At the exact boundary witness \(j=(1,1)\), the \(y=0\) raw exterior link is fixed, with its selected direction-1 edge preventing smoothing by a perpendicular integration. Thus \(F_\beta=\beta(1-\Re U_{t,1,1})\) is an original plaquette score, tending to \(|u_j|^2/2\). With the parity norm above, for the lowest mode
\[
 v_j^2 \sim \frac{48\pi^2}{11 M^3L_3},\qquad
 A_j=\frac{v_j^2}{\sqrt{\nu(4+\nu)}}\sim\frac{12\pi}{11M^2 L_3}.
\]
The latter is the coefficient of \(r^{|n|}\) in the one-color covariance at even lag \(n\). The exact three-color Wick identity for the centered square gives a weight \((3/2)A_j^2\) at multiplier \(r^2\), hence the stated constant at energy \(-\log r^2=4\pi/M+O(M^{-3})\). The prior band-location proof only showed the atom was present.

As a separate local-source check, take \(M\) divisible by eight, \(y=M/4,\ z=1\), and the raw \(1,2\) bond to \(y+1\) at an even slice. The \(y\)-even, \(z\)-odd direction-1 edge has parity 8, so the plaquette is strong and the full raw score tends to \(|u_{j+e_y}-u_j|^2/2\). Its slow mode difference has leading factor \(k_y\cos(\pi/4)\), with the alternating amplitude correction \(O(k_y^2)\). The scalar atom is therefore asymptotically \(54\pi^2/(121M^4 L_3^2)\). This uses a true plaquette difference, not a fictitious naked interior coordinate score.

## 3. Low band upper bound and limits of the result

At energy cutoff \(A/M\) in the Gaussian sheet, every linear mode that can occur in a centered quadratic source must have frequency \(|k|\le C_A/M\): two positive mode energies add in the Wick covariance and a low sum cannot contain a high mode. Only finitely many frequencies can occur under \(L_3\asymp M\), uniformly in \(M\), by the explicit momentum spacing; the optical branches are absent. For those modes a fixed boundary evaluation has size \(\le C|k|/\sqrt{ML_3}\) in the normalized slow mode. An interior spatial difference has the same bound, since the sine/exponential step gives \(O(|k|)\) and the parity variation of \(a\) is \(O(|k|^2)\). Uniform equivalence of \(B\) and the Euclidean norm justifies the normalization constants. By the linear Green denominator \(\sqrt{\nu(4+\nu)}\ge c|k|\), the covariance mass of each relevant linear mark is \(O_A((M^2L_3)^{-1})\). Squaring and summing the mode pairs gives \(O_A(M^{-4}L_3^{-2})\) for each quadratic mark. A finite signed combination uses the triangle inequality in the low-energy spectral norm, so the bound is also valid with both signs, without claiming cancellation. For the boundary witness and \(A>4\pi\), the exact atom gives a matching lower power.

The [prior compact weighted-transfer convergence](2026-12-10-wilson-widened-sheet-slow-band.md#3-nonzero-overlap-with-a-real-plaquette-then-compact-persistence) applies to the bounded-geometry spatial differences as well as the boundary witness. Consequently these are genuine sequential weak-coupling band weights of exact compact sheets, with cut endpoints chosen off the fixed-width limiting spectrum. One may choose a slightly larger limiting cutoff to bound a prescribed cutoff from above (and a strictly smaller cutoff for the displayed atom), then use separated spectral projection convergence. No rate uniform in width is provided, and no result at joint logarithmic refinement is implied.

The [fixture](verify-wilson-widened-sheet-source-charge.mjs) checks 32,221 exact mask, opposite-bond and coefficient assertions and 8,740 numerical assertions using independently applied real-space sine/Fourier modes and four-by-four calculations. At \(M=L_3=512\) the boundary scaled atom is about 17.61785, versus limit 17.61847. No separate referee. The basic Fourier and Wick mechanism is also available in the massless Maxwell control. Neither this source suppression nor the timing of the slow conditional band controls the true exterior's weights, connected exterior means, equal-period thermal transitions, or the previously identified physically normalized stress moment. The next decisive comparison must carry the native stress normalization and the actual ambient law; do not infer a mass gap from this conditional \(M^{-6}\).
