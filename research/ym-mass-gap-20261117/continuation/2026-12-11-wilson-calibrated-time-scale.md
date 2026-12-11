# Calibrating the actual Wilson time-scale mark on the whole original thermal spectrum

December 11, 2026 UTC · Track A D1 · exact base 06559db078813f919c0e85630831a32ad1d7e5f1 · research only.

**Result.** For the full anisotropic compact SU(2) Wilson transfer at fixed finite spatial graph, fixed arbitrary magnetic coefficient, and temporal refinement, the *complete uniform time-scale derivative* has original-period positive off-energy weight at most \(C a^2\), with no cutoff on either energy, their difference, the retained color or the original period. This order is sharp if the magnetic potential is nonconstant. A one-coefficient correction in the **mark only**, not the ensemble, reduces the bound to \(C a^4\). Both statements hold for a mark averaged over any physical body up to half the same period. The leading error of the uncorrected mark is a kinetic-rate mismatch; it is not a residual measured mass or a gap. This is a time-only, zero-spatial-momentum baseline for a specific action derivative, not the physically normalized native scalar stress.

## 1. Exact transfer and source

Fix a finite spatial lattice graph with elementary faces having four distinct links. On its full Gauss-invariant \(L^2(SU(2)^{\mathcal E})\) use temporal Wilson coupling \(\beta=\kappa/a\), \(\kappa>0\), spatial coupling \(a\gamma\), fixed \(\gamma\ge0\), and
\[
  K_a=\bigotimes_e K_{\beta,e},\qquad M_a=\exp(a\gamma V/2),\qquad T_a=M_a K_a M_a,\qquad
  V=\sum_p \tfrac12\operatorname{ReTr} U_p.
\]
Only the scalar temporal convolution normalization is removed; \(K_a 1=1\). The operators preserve the Gauss subspace. This is the actual Wilson transfer, not a heat-kernel substitute (positive transfer: [Lüscher, DESY-76-054](https://bib-pubdb1.desy.de/record/396349)). Write \(\lambda_i>0\) for its eigenvalues and \(E_i=-a^{-1}\log\lambda_i\), and use \(Z=\operatorname{Tr}T_a^N\) at the **original** integer period \(N\) with \(B_-\le Na\le B_+\), \(B_->0\).

Define two real reflection-even one-step marks:
\[
   Q_0=T'_a=M_a K'_a M_a+\tfrac{\gamma}{2}\{V,T_a\},\qquad
   Q_1=\left(1-\tfrac{a}{2\kappa}\right) M_a K'_a M_a
                   +\tfrac{\gamma}{2}\{V,T_a\}.                     \tag{1}
\]
Here prime differentiates the stated parameters together. In \(Q_1\) only the temporal plaquette derivative is retuned (equivalently temporal derivative coefficient \(-\kappa/a^2+1/(2a)\) against \(\partial_\beta K\)); no \(T_a\), eigenvectors or thermal weights change. The source unit is the derivative per unit of physical step \(a\), not \(\partial_{\log a}\). For \(1\le h\le N/2\) write \(P_h(Q)=h^{-1}\sum_{j=0}^{h-1}T_a^j Q T_a^{h-1-j}\), the signed average of the original insertion over the marked body. Define its actual forward off-energy mass
\[
   {\cal W}_{a,N,h}(Q)=Z^{-1}\sum_{E_j>E_i}\lambda_i^{N-2h}
                        |P_h(Q)_{ij}|^2 .                          \tag{2}
\]
The plateau, including all equal-energy off-diagonal matrix entries, is excluded. Centering a source by the unmarked kernel, or changing the common logarithmic energy zero, does not affect this mass. We prove, uniformly in such \(N,h\),
\[
   {\cal W}(Q_0)\le C a^2,\qquad {\cal W}(Q_1)\le C a^4.
\]
When \(\gamma>0\) and \(V\) is nonconstant on the physical space, \({\cal W}(Q_0)\ge c a^2\) for small enough \(a\), even using only two disjoint bounded *physical* energy bands. Constants can depend on the fixed spatial graph, \(\kappa,\gamma,B_\pm\).

## 2. Uniform kinetic residuals, including arbitrarily high colors

For a link of highest weight \(n\), the normalized multiplier is \(r_n=I_{n+1}(\beta)/I_1(\beta)\). Put \(c_n=n(n+2)\), \(C(\mathbf n)=\sum_e c_{n_e}\) and let \(D=C/(2\kappa)\) be the Casimir operator. The spectral multiplier \(d_a\) of \(D_a=(I-K_a)/a\) satisfies
\[
  c\,\min(C,a^{-1})\le d_a\le C_0\min(C,a^{-1}).                   \tag{3}
\]
For the upper bound, \(r_n=\mathbb E f_n(\theta)\) where \(f_n=(n+1)^{-1}\sum_{m=-n,-n+2,\ldots,n}\cos(m\theta)\) and the density is proportional to \(e^{\beta\cos\theta}\sin^2\theta\) on \([0,\pi]\). Use \(0\le1-f_n\le c_n\theta^2/6\) and \(\mathbb E\theta^2=O(a)\). For the lower bound, the adjacent ratio \(R_\nu=I_{\nu+1}/I_\nu\) obeys \(R_\nu'=1-R_\nu^2-(2\nu+1)R_\nu/\beta\) by [the Bessel recurrence](https://dlmf.nist.gov/10.29). The positive algebraic root \(e^{-\operatorname{arsinh}((\nu+1/2)/\beta)}\) increases with \(\beta\), starts above \(R_\nu\) by the power series at zero, and cannot be crossed from below (at contact \(R_\nu'=0\)). Multiply for \(\nu=1,\ldots,n\). The last half of these terms yields \(-\log r_n\ge c_1 n\min(n/\beta,1)\) for \(n\ge1\). Thus \((1-r_n)/a\ge c_2\min(c_n,a^{-1})\); a largest-Casimir link pays the whole finite graph up to a fixed graph factor. No \(n\)-dependent cutoff enters (3). In particular, for any fixed \(b>0\), \(r_n^{\lfloor b/a\rfloor}\le e^{-c_b n}\) for all small \(a\), and all Peter–Weyl multiplicities can be covered by \(\prod_e(n_e+1)^2\) in the unrestricted space.

With \(K_a'\) the *actual* derivative, the following diagonal bounds are uniform on the full Hilbert space:
\[
\begin{split}
 \big|K'_a-(K_a-I)/a\big|
       &\le C_1 a(1+D_a)^2,\\
 \big|(1-a/(2\kappa))K'_a-(K_a-I)/a-(K_a-I)^2/(2a)\big|
       &\le C_2 a^2(1+D_a)^3.                                    \tag{4}
\end{split}
\]
Here modulus and comparison are spectral, since these operators commute. To see the needed low-color constants without differentiating an unverified asymptotic, use the angular law above. With \(x=\beta\), its moments are
\[
 \mathbb E\theta^2=3/x+1/(2x^2)+O(x^{-3}),\qquad
 \mathbb E\theta^4=15/x^2+O(x^{-3}).
\]
In the rescaled variable \(y=\sqrt x\theta\), the first density correction against \(y^2e^{-y^2/2}\) is \((y^4/24-y^2/3)/x\), followed by normalization. Remainders at any fixed moment order follow by expanding on \(y\le x^{1/20}\) with a polynomial times Gaussian dominant and bounding the complement by \(1-\cos\theta\ge2\theta^2/\pi^2\). In particular the normalized corrections of \(y^2,y^4\) are \(1/2,10\). Differentiate the law by the covariance with \(\cos\theta\), not by differentiating the displayed remainder. The variance of \(\theta^2\) is \(6/x^2+7/x^3+O(x^{-4})\) and its covariance with \(\theta^4\) is \(60/x^3+O(x^{-4})\). Taylor expansion of \(\cos\theta\) in this covariance gives \(\partial_x\mathbb E\theta^2=-3/x^2-1/x^3+O(x^{-4})\) and \(\partial_x\mathbb E\theta^4=-30/x^3+O(x^{-4})\). These integrals can also be written via the [primary Bessel integral](https://dlmf.nist.gov/10.32).

The exact character moments are \(\mathbb E_m m^2=c_n/3\), \(\mathbb E_m m^4=c_n(3c_n-4)/15\). The cosine remainder is bounded by \(C c_n^3\theta^6\), and its covariance with \(\cos\theta\) by \(C c_n^3 x^{-4}\), using \(1-\cos\theta\le\theta^2/2\). Thus on \(aC\le1\), multiplying the finitely many link factors and differentiating the product gives
\[
 K_a=I-aD+a^2(D^2/2-D/(2\kappa))+O(a^3(1+C)^3),
 \quad
 K'_a=-D+a(D^2-D/\kappa)+O(a^2(1+C)^3).
\]
Substitution proves (4) in this sector using (3), with the constant sector exact. On \(aC>1\), the exact covariance derivative and \(|f_n|\le1\) give \(|r'_n|\le C/a\), since \(\mathbb E(1-\cos\theta)=O(a)\). The product derivative has this same bound at fixed graph. The two left sides of (4) are both \(O(1/a)\); each right side is at least a fixed multiple of \(1/a\) by (3). This high-label step is needed for an uncapped theorem.

## 3. The complete magnetic congruence cancels the rest of the leading error

Give the physical Hilbert space the graph norms \(\|v\|_{k,a}=\|(1+D_a)^k v\|\), \(k=0,1,2,3\). Multiplication by a fundamental spatial plaquette shifts the link labels by \(\pm1\) on its four links; the \(1+d_a\) values before and after each shift are uniformly comparable by (3). For each fixed shift, the target Peter–Weyl blocks from different source blocks are orthogonal, so its weighted norm is bounded by the unweighted multiplier norm times the comparability constant to power \(k\). Sum the finitely many shifts and faces. Hence \(V\), \(M_a\), \((M_a-I)/a\) are uniformly bounded in these graph norms. This uses the actual magnetic multiplication, no expansion in \(\gamma\).

Put \(S_a=(I-T_a)/a\) and \(B_a=(T_a-K_a)/a\), so \(S_a=D_a-B_a\). The exact identity \(B_a=F_a K_a M_a+K_a F_a\), \(F_a=(M_a-I)/a\), shows \(B_a\) bounded on each graph norm; \(\|B_a-\gamma V\|_{k+1\to k}\le Ca\) for \(k\le2\) follows from \(F_a=\gamma V/2+O(a)\), \(M_a=I+O(a)\) in the graph norm, and \(K_a-I=-aD_a\). In particular
\[
 \|v_i\|_{k,a}\le C(1+|S_i|)^k,\qquad S_i=(1-\lambda_i)/a,
\]
by applying \((1+D_a)v_i=(1+S_i)v_i+B_a v_i\) inductively, with no assumption on the best graph norm of a hot vector.

For \(Q_0\), subtract the diagonal function \((T_a-I)/a\):
\[
 R_0= M_a[K'_a-(K_a-I)/a]M_a
       -a\gamma\{V,S_a\}/2 + \gamma V-(M_a^2-I)/a.
\]
By (4), this is \(O(a)\) as a map \(\|\cdot\|_{2,a}\to\|\cdot\|\). For \(Q_1\) subtract \((T_a-I)/a+(T_a-I)^2/(2a)\) and apply the second bound of (4) between the two \(M_a\)'s. The remaining magnetic expression is
\[
 \tfrac a2\big[M_a D_a^2 M_a-S_a^2-\gamma\{V,S_a\}\big]
       +\gamma V-(M_a^2-I)/a.
\]
The bracket is \(\gamma^2 V^2+O(a)\) from graph order 2 to 0: moving \(M_a-I\) across costs \(O(a)\) without losing graph order, and
\(D_a^2-(S_a+\gamma V)^2=D_a(B_a-\gamma V)+(B_a-\gamma V)(S_a+\gamma V)\).
The final Taylor remainder is \(-a\gamma^2 V^2/2+O(a^2)\); it cancels the displayed term. Thus the complete corrected residual is \(O(a^2)\) from graph order 3 to 0. This diagonal subtraction is not a change of the gauge measure or a discard of neutral transitions; it is zero on exactly the off-energy blocks being tested.

## 4. Original heat, all transitions, and a genuinely sharp bare residual

Minimax for \(K_a^{1/2}M_a^2K_a^{1/2}\) compares each ordered eigenvalue with \(K_a\)'s within factors \(e^{\pm a\gamma\|V\|}\); this midpoint matrix has the same nonzero spectrum as \(T_a\). The constant vector in the original \(K_a\) provides \(Z\ge e^{-B_+\gamma\|V\|}\). The exponential label estimate of Section 2 gives a uniform \(\operatorname{Tr}T_a^{\lfloor b/a\rfloor}\) at any fixed \(b>0\). Since \(|S_i|\le E_i\) for \(\lambda_i\le1\) and \(|S_i|\) is uniformly bounded on \(\lambda_i>1\), it follows by absorbing any fixed power of \(1+E_i^+\) into a fixed portion of \(Na\) that
\[
 \sup_{a,N}\sum_i\lambda_i^{N-2}(1+|S_i|)^6<\infty.
\]
For \(E_j>E_i\), the average in \(P_h\) is multiplication by a positive scalar between \(\lambda_j^{h-1}\) and \(\lambda_i^{h-1}\). Its upper bound cancels the missing body hops in (2), leaving exactly \(\lambda_i^{N-2}|Q_{ij}|^2\) as a bound, with no \(E_j\) cutoff. Use the squared row estimates for \(R_0,R_1\) and the original heat budget. The backward mass is at most the forward mass by reversal and \(N-2h\ge0\).

For sharpness, let \(H=D-\gamma V\), the actual fixed-space Hamiltonian limit. Norm resolvent \(S_a\to H\) follows directly: the diagonal resolvents of \(D_a\) converge on fixed colors by (4)'s expansion and in norm by the uniform large-color inverse bound from (3), while \(B_a\to\gamma V\) strongly with uniformly bounded norm. Its product with the compact limit kinetic resolvent therefore converges in norm. Factor at a common sufficiently negative real spectral point and use a Neumann series; the isolated finite spectral projections of \(S_a\) then converge in norm. The physical energies \(-a^{-1}\log(1-aS_i)\) converge on those bounded windows and preserve their order. Every fixed eigenvector of \(H\) has all finite kinetic graph norms, by \((D+1)v=(E+1)v+\gamma Vv\), iterated using the same label-shift proof for \(D\).

On these fixed smooth vectors the exact residual satisfies \(R_0/a\to H^2/2-D/(2\kappa)\) strongly. This follows by the angular expansion, the just-proved \(D_a\le C D\) domination, and the exact magnetic expression for \(R_0\). To pass to its matrix elements between two moving bounded-energy clusters, approximate the left vector by its fixed limit using the uniform residual row bound on the right, and then apply self-adjointness to evaluate the operator on the fixed left vector. Since \(V\) is nonconstant and \(\gamma>0\), the bounded operator \(V\) has a nonzero block between distinct \(H\)-energies. Otherwise it would commute with \(H\), hence with \(D=H+\gamma V\), forcing \(D(V1)=VD1=0\). That would make \(V\) constant. The off-energy block of \(H^2/2-D/(2\kappa)\) is accordingly nonzero. Choose normalized vectors in these two distinct spectral spaces and transport them by the convergent projections. Their residual amplitude is \(\ge c a\); the full crossed block Hilbert–Schmidt norm is at least this amplitude. The heat has a uniform positive lower weight on the low initial bounded band (uniform upper \(Z\)), and \(\lambda_j^{h-1}/\lambda_i^{h-1}=e^{-a(h-1)(E_j-E_i)}\) is bounded below there at every allowed \(h\). This proves the stated forward lower bound with the unchanged time body and period.

## 5. Scientific decision and limits

The [earlier actual local magnetic derivative control](2026-12-10-wilson-magnetic-derivative-low-band.md) exhibited order-one soft thermal transitions for a **different** source and a vanishing spatial potential in the limit. There is no contradiction: here the electric and magnetic coefficients are matched to a time-step change of a fixed interacting Hamiltonian. When \(\gamma=0\) the two marks commute with the transfer exactly; the zero-frequency plateau survives. Conservation of the integrated energy also occurs in Maxwell; this method cannot demonstrate mass generation or exclude logarithmically soft spectra or hidden states. Here the interacting content is the sharp discretization error for the **actual** anisotropic compact Wilson transfer, and its cancellation by one literal source coefficient, rather than a vacuum substitution or finite-energy eigenbasis assertion. The heat comparison throughout is at fixed graph. Constants, especially the unrestricted heat trace, are not volume-uniform and cannot be inserted in the isotropic logarithmic-coupling limit. No correspondence to the selected native stress contraction, nonzero spatial momentum, retained exterior covariance, exact null-cone exclusion, inverse-5/2 moment or common threshold has been proved. The next decisive A1 test must justify matching a *spatially varying* physical source on the actual clock rather than apply the zero-momentum tangent to the annulus.

[Verifier](verify-wilson-calibrated-time-scale.mjs): 2,150 exact angular/averaging checks, 660 exact noncommuting quadratic identities, 64 angular-kernel quadrature checks and 27 numerical transfer controls. The latter use the actual one-spatial-plaquette gauge-invariant transfer, approximated by two finite character cutoffs and separate quadrature refinements. On halving \(a\) from \(1/768\) to \(1/1536\), its bare forward weight fell by 3.92 and its corrected weight by 15.95. These are limited reproducibility fixtures; the all-color, all-energy statement uses the analytical bounds above, not a numerical extrapolation or independent external referee.
