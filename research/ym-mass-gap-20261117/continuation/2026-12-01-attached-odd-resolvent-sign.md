# Sign and exact summation formula for the attached odd virtual correction

**Scope:** fixed planar compact Wilson patch, second-order log ratio of the eigenvalue emerging from the lowest radial flux excitation to the vacuum. This completes the structural reduction of the **undamped odd virtual term** after the [disconnected spectator cancellation](./2026-12-01-disconnected-virtual-cancellation.md). No bound uniform in width on its full numerical sum, sign of the complete correction, or physical mass-gap statement follows.

Let the lowest Gaussian mode have coordinates x∈R³ with independent color variance s, one-degree transfer ratio ρ∈(0,1), and OU kernel P₁. Its radial quadratic e=(|x|²−3s)/(sqrt(6)s) has unit norm and ratio r=ρ². Factor the full oscillator P=P₁⊗P_rest, and write the compact transfer expansion divided by the Gaussian vacuum value as P+qB+q²D+o(q²), q=β^(−1/2). B is its real symmetric first derivative and has an invariant determinant cubic relative kernel. Use the isolated even and vacuum eigenvalue coefficients from the preceding note.

## Exactly one hit survives on radial inputs

Drop determinants independent of mode 1, already canceled by normalization. A determinant using two mode-1 factors is either zero because the vector type repeats, or is det(X₁,Y₁,Z) up to order, with Z a rest vector. Conditional on X₁=x, Y₁ has isotropic Gaussian noise around ρx. For any radial test f(Y₁), E[Y₁ f(Y₁)|X₁=x] is parallel to x, so this determinant term annihilates every radial input even before pairing the output. Three mode-1 factors are also zero because there are only two time types. Thus only determinants with one X₁ or one Y₁ survive on the vacuum and e.

Write the surviving action as

    Σ_a (M_(x_a) P₁ ⊗ R_(X,a) + P₁ M_(x_a) ⊗ R_(Y,a)),

where R_X,R_Y are rest operators with cross-product quadratic relative kernels and a is color. Acting on rest vacuum their outputs are homogeneous degree-two Wick vectors, because same-color contractions between the two cross factors vanish. Terms in which both factors have the same rest spatial mode vanish after conditional integration as above. Only two distinct rest modes occur, hence the rest ratios h_j of these outputs satisfy h_j≤exp[−(ω₂+ω₃)]<ρ. Choose any real orthonormal rest eigenbasis, and let u_(j,a),v_(j,a) be the coefficients of R_(X,a)0_rest and R_(Y,a)0_rest in it. The cubic coefficients are those of the actual compact derivative, not freely adjustable parameters. The whole output is invariant; using the full rest basis for this factorization does not impose extra physical states.

## The undamped normalized correction has one sign

For each color, split x_a e=A_a+B_a into pure Hermite degrees three and one. Then B_a=(2/sqrt(6))x_a, and ||B_a||²=2s/3, ||A_a||²=5s/3. The second identity follows by Gaussian moments from ||x_a e||²=7s/3 and orthogonality. Different colors are orthogonal within each degree.

On the vacuum the mode-1 vector is x_a times u+ρv for each (j,a) (indices now suppressed). On e, the degree-three vector A_a has coefficient r u+ρ³ v, and the degree-one vector B_a has coefficient r u+ρ v. Use the exact virtual denominators corresponding to the eigenvalues ρh_j and ρ³h_j, then divide the e-level correction by r and subtract the vacuum correction. The result for each (j,a) is exactly

    (2s/3) [ (u+ρ v)²/(1−ρ h_j) + (u+v/ρ)²/(1−h_j/ρ) ].

In detail the excited degree-three term alone is (5s/3)(u+ρv)²/(1−ρh_j), while the vacuum term is s times the same quotient. The excited degree-one term supplies the other displayed summand. Rest types and color components pair orthogonally under the factorized resolvents. There is no positive-time damping in this formula. All denominators are positive, and all summands are nonnegative. Checked this algebra independently in 1,200 nondegenerate arithmetic fixtures with max relative residual 4.14×10⁻¹⁵.

Thus the attached odd virtual term alone increases the second-order coefficient of the **log transfer ratio**, or decreases the corresponding lattice-step energy coefficient. This is not the sign of the actual normalized gap shift: the even direct quantity <e,De>/r−<0,D0> must be added and can compensate it. If coefficients happened to vanish no nonzero correction would follow; no analytic lower on the full sum is asserted here.

## What to compute next

The previous [low-window bound](./2026-12-01-weighted-odd-window-sum.md) handles long odd intermediate times. This reduction shows the complete unsmoothed contribution that still requires high-mode control and the specific direct term against which it must be compared. Next calculate the mode-1-attached part of the actual second derivative, including the heat kernel and coordinate factors, and test cancellation or scale dependence of the combined expression. An exact sign for one part is not an estimate on large-width remainder, fixed physical separation or four-dimensional spectral support.