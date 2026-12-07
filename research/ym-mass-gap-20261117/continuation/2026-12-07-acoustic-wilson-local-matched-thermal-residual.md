# Local spatial–temporal matching leaves a thermal edge residual

December 7 UTC · Track A C/D1. A local balanced coupling derivative of the **actual compact Wilson transfer** cancels the leading $h^{-1}$ mode-hop amplitude of the earlier local spatial mark but leaves a nonzero $h^{-3}$ amplitude. In this strip the corresponding original-period positive inverse-fifth cost is at least $c_{g,N}h^4$ in the ordered limit. Even allowing arbitrary width-dependent tuning of the one local temporal multiplier cannot eliminate that lower bound across two selected bands. This is not the four-dimensional normalized stress trace.

## Actual derivative and ordered chart

Use the [same Wilson chain](2026-12-06-isotropic-adjacent-path-full-log-score.md), with $h$ even and center face $i=h/2$. Differentiate its original spatial coupling with log velocity one and each original temporal link-plaquette coupling on the two neighboring paths with log velocity $c/2$. All other velocities are zero; couplings are positive along the differentiation. Set $J_\beta$ to the resulting one-step derivative at fixed raw fields divided by the unmarked top transfer value. Differentiation of a normalization contributes only a transfer multiple and cannot affect unequal endpoints. This is a particular local score, not a physical stress normalization claim.

In Gaussian face coordinates let $Q=gBB^\top$, $B$ the adjacent path-difference matrix, $W$ the projector onto center face, and $P=gB\,\mathrm{diag}(v)\,B^\top$ with $v=c/2$ on the two adjacent paths only. The covariance derivative is $-P$ by the variance derivative of independent kinetic increments. Thus the limiting score kernel relative to the ordinary Gaussian transfer kernel is the sum of a scalar and
\[
 -\tfrac14(x^\top W x+y^\top W y)-\tfrac12(x-y)^\top R(x-y),
 \qquad R=Q^{-1}P Q^{-1}.
\]
The [weighted derivative chart argument](2026-12-06-isotropic-adjacent-weighted-acoustic-overlap.md) applies termwise for fixed $h$; it retains the compact Gauss projection, real Wilson traces and fixed-raw-field convention. There is no new uniform compact chart claim.

## Excited mode-hop coefficient, with the signed marks combined before squaring

Let $\phi_j$ be the orthonormal sine vector, $\zeta_j=4g\sin^2(\pi j/2h)$, $e_j=2\operatorname{arsinh}(\sqrt{\zeta_j}/2)$, and $b_j=\tanh(e_j/2)$ (vacuum coordinate variance). Write $W_{jk}=\phi_j^\top W\phi_k$, and define $P_{jk},R_{jk}$ similarly. Use the physical states $u=|kk,\mathrm{singlet}\rangle$ and $w=|jk,\mathrm{singlet}\rangle$ of the [local thermal collision](2026-12-07-acoustic-wilson-thermal-edge-collision.md), with identical spectator singlets at both endpoints. Divide the derivative matrix element by the geometric mean of the endpoint eigenvalues; define $\omega=e_k-e_j>0$. The same-side cross terms in the spatial kernel give $-\sqrt{2b_jb_k}\,W_{jk}\cosh(\omega/2)$. The temporal derivative contains same-side terms and two terms on opposite sides of the kernel. In the latter, the intermediate energies are $e_k$ and $2e_k+e_j$, symmetrically placed about $(3e_k+e_j)/2$ (spectator energies cancel from the ratio). Thus the relative matrix element is exactly
\[
 \sqrt{2b_jb_k}\left[-W_{jk}\cosh(\omega/2)
       +\frac{P_{jk}}{\sqrt{\zeta_j\zeta_k}}\right].
\]
Indeed $2[\cosh((e_j+e_k)/2)-\cosh(\omega/2)]=\sqrt{\zeta_j\zeta_k}$; contracting it against $R_{jk}$ gives the displayed factor. This calculation is on the actual source sum, not a separate upper bound for its unsigned constituents.

For odd $j,k$ the normalized path vectors $\psi_j=B^\top\phi_j/\sqrt{\zeta_j/g}$ are, up to a common sign convention, $\sqrt{2/h}\cos(\pi j(\ell+1/2)/h)$ on paths $\ell=0,\dots,h-1$. The two adjacent paths have opposite cosine endpoint signs for each odd mode. Their product gives
\[
 P_{jk}/\sqrt{\zeta_j\zeta_k}
 =c W_{jk}\sin(\pi j/2h)\sin(\pi k/2h),\qquad |W_{jk}|=2/h.
\]
This is specific to the central local profile. A uniform score has $W$ diagonal in modes and constant temporal path weight, so it excludes these intermode transitions entirely; it is not interchangeable with the local score.

## Residual and inescapable two-band cost

Set $k=h-1$, $j=h-d$, $d=3$ or $5$. Denote $p_d=\cos(\pi d/2h)\cos(\pi/2h)$ and $a_d=\cosh(\omega_d/2)$. Then
\[
 \omega_d=\frac{\pi^2}{4}\sqrt{\frac{g}{1+g}}\,(d^2-1)h^{-2}+O_g(h^{-4}),\qquad
 \frac{a_d}{p_d}=1+\frac{\pi^2(d^2+1)}{8h^2}+O_g(h^{-4}).
\]
For $c=1$ each relative amplitude has size $\Theta_g(h^{-3})$ and weight $\Theta_{g,N}(h^{-6})$ for the selected physical legs. Positivity of the Haar-twisted oscillator trace supplies the same spectator ratio lower bound as before, uniformly in width for the high-frequency selected modes. Hence each band contributes at least $c_{g,N}h^4$ after inverse-fifth weighting. Arbitrarily tuning $c$ to a single band is insufficient: the two optimal values $a_3/p_3$ and $a_5/p_5$ differ by $2\pi^2h^{-2}+O_g(h^{-4})$. For every real $c$, at least one distance from its optimal value is at least half their separation; the corresponding positive lower contribution is $\gtrsim_{g,N}h^8(h^{-2})^2$. This is a lower bound, not a statement bounding the total cost from above.

For fixed $h,N$ transfer this result using disjoint continuous positive detuning windows about the two distinct $\omega_d$, supported at frequencies comparable to their centers. Use continuous cutoffs at absolute endpoint energies, enlarged at each fixed width to include at least half of the selected spectator masses. The existing marked HS convergence applies to both sources before taking any minimum, including $N=2$: the balanced score matrix is $A^{(N-2)/4}JA^{(N-2)/4}$. Positive quadratic forms built from the cutoffs and their polarizations converge entrywise by continuous two-variable spectral testing. The limiting coefficient of $c^2$ is positive. The scalar Schur minimum is continuous there; the uncut compact cost is at least the cutoff minimum for every $c$, including a $\beta$-dependent one. This preserves the two-band lower bound in the stated ordered regime without trying to isolate exact individual compact eigenvalues.

## Decision

The matched local source reduces, but does not eliminate, the thermal near-collision; the spatially uniform profile, by contrast, kills this hop by orthogonality. This negative control exists already in the Gaussian limit and supplies no physical mass generation mechanism. Neither the thermal inverse-fifth lower bound on this auxiliary clock nor its cancellation of one leading amplitude decides the native trace moment. Two focused strip tests now locate the same near-degenerate obstruction. Pivot to a source normalization or interacting identity not based on local face-versus-path scalar matching. Independent mathematical review pending; [separate numerical and matrix-path check](verify-acoustic-wilson-local-matched-thermal-residual.mjs).
