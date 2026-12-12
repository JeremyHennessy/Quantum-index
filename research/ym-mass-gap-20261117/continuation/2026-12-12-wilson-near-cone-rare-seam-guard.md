# A near-cone rare-seam obstruction and the actual source-weighted terminal debit

December 12, 2026 UTC · Track A C/D1 · base bb463cd6afcd800510fae17346089b3fe91f5e7f · research only.

**Result.** Merely restricting to an original-period shell of width \(1/\tau\) at fixed nonzero physical momentum does **not** let the long-period Wilson comparison replace the short-guard moment \(B/R\) by fixed Gibbs moments. A strictly positive, gapped four-state transfer with a genuine bounded multiplication at four seams and one complete unchanged signed multiplication in the marked core has exponentially rare seam action under the full Gibbs law, but a nonvanishing forward timelike line is lost under that seam change. Extending the right guard to proportional period suppresses that very line exponentially; undoing the suppression repays the exponential. The model is a falsifier of this proposed general inference, not four-dimensional Wilson theory. The correct residual endpoint test is a positive, explicitly source-weighted seam moment.

## 1. The missing debit can be stated at the actual source, not at the Gibbs mean

Use the actual compact Wilson four-seam setup of [the finite thermal debit](2026-12-12-wilson-four-seam-thermal-debit.md): \(B=4\tau\), exact positive physical transfer \(T_\theta=C e^{\theta W} C\), same full signed core \(D\), and literal original-period anchor \(z_\theta=Z_\theta^{-1/2} e^{-LH_\theta} C e^{\theta W}D e^{-RH_\theta}\) with \(L+R=\tau\). All heat and momenta remain those of the original changed law. Let \(U_\theta\) be the exact polar map to the seam, \(v_\theta=W-\pi_\theta(W)\), and \(k(s)=\pi/[2\cosh^2(\pi s)]\). The normalized log derivative is the positive average of \(U_\theta^*v_\theta U_\theta\) rotated by \(e^{-i\tau sH_\theta}\), with prefactor \(-1/\tau\).

For \(z_\theta\ne0\) define two genuine probabilities on the seam by
\[
 \nu_{\theta,L}(u;g)=
 \frac{\operatorname{Tr}\big[g(W)U_\theta e^{iuH_\theta} z_\theta z_\theta^*
               e^{-iuH_\theta}U_\theta^*\big]}{\|z_\theta\|_2^2},\quad
 \nu_{\theta,R}(u;g)=
 \frac{\operatorname{Tr}\big[g(W)U_\theta e^{iuH_\theta} z_\theta^* z_\theta
               e^{-iuH_\theta}U_\theta^*\big]}{\|z_\theta\|_2^2}.
\]
These are positive even when the physical marked insertion is completely signed; they are not raw conditional quadratics or background Gibbs marginals. They are understood as zero *unnormalized* debit when \(z_\theta=0\). In the real-time Duhamel term for a frequency test, stripping the commuting unitary on the opposite end and using the exact logistic formula gives the norm bound
\[
 \left\| [\partial_\theta e^{it\mathscr L_\theta}]z_\theta \right\|_2
 \le \frac{\|z_\theta\|_2}{\tau}
  \int_{\min(0,t)}^{\max(0,t)}\int_{\mathbb R} k(s)
 \big[\nu_{\theta,L}(-u+\tau s;|v_\theta|^2)^{1/2}
      +\nu_{\theta,R}(-u+\tau s;|v_\theta|^2)^{1/2}\big]\,ds\,du .    \tag{1}
\]
Here \(\mathscr L_\theta=R_{H_\theta}-L_{H_\theta}\); replacing \(s\) by \(-s\) leaves the integral unchanged. For example the right derivative acts by \(z_\theta e^{iuH_\theta}\dot H_\theta\) after unitaries are removed. Its Hilbert–Schmidt norm squared with the rotated seam multiplier is exactly the indicated right trace; the left case is analogous. The scalar shift of the thermal normalization cancels in this commutator. A common momentum phase factors out under spatial translation invariance, not for an arbitrary inhomogeneous tilting field. Thus (1) bounds the clock part of the literal filter derivative upon integration against its Fourier coefficients. The marked/anchor derivative is a separate summand and is not dropped. The logistic tail beyond \(|s|>S\) is at most \(2e^{-2\pi S}\); applying a bounded regulated multiplier there makes the remaining nontrivial question a finite real-time source-weighted \(L^2\) estimate, not a global inverse-heat bound.

This is useful only if the original signed \(z_\theta\) pays the source-weighted moments. The example below shows why neither genuine bare Gibbs rarity nor a narrow physical shell can pay them automatically.

## 2. Strictly positive seam law at fixed nonzero momentum

This is an exact finite transfer law on two internal sites times a two-position periodic spatial ring, not an assertion about a compact Wilson plaquette Hilbert space. Let \(\tau\to\infty\), \(B=4\tau\), with true microscopic interpolation understood via fractional powers of a fixed cell. Keep \(\kappa=1/2\), \(p=3\), \(q_y=1\), and \(q_x=2+\kappa/\tau\). In the internal site basis select the normalized original vacuum and excited vectors
\[
 u=(\sqrt{1-\epsilon},\sqrt{\epsilon}),\qquad
 v=(-\sqrt{\epsilon},\sqrt{1-\epsilon}),\qquad
 \epsilon=e^{-\tau q_x}.
\]
Let \(H_x\) have these eigenvectors with energies \(0,q_x\). On the ring use the even and odd normalized vectors \(u_y=(1,1)/\sqrt2\), \(v_y=(-1,1)/\sqrt2\) with energies \(0,q_y\). The nontrivial \(\mathbb Z_2\) translation exchanges the spatial positions; assign its nonzero physical wave number \(p=3\) by choosing ring circumference \(2\pi/3\). Only the two physical wave-number labels of this ring are used. This convention does not import relativistic dispersion. Let \(C=e^{-\tau(H_x+H_y)/2}\) on the product. Each strictly positive-time factor has strictly positive entries in its position basis, and so does \(C\).

Use the bounded real seam multiplication \(W=P\otimes I\), \(P=\operatorname{diag}(0,1)\) on the internal position. The changed law is exactly \(T_\theta=C e^{\theta W} C\) on all four homologous seams, \(0\le\theta\le1\); all positive bridge kernels and the original period are kept. It commutes with the actual spatial translation. In the \((u,v)\) basis the internal changed operator has entries, writing \(b=e^\theta-1\),
\[
 \begin{pmatrix}
   1+b\epsilon & b\epsilon\sqrt{1-\epsilon}\\
   b\epsilon\sqrt{1-\epsilon} & \epsilon\,[1+b(1-\epsilon)]
 \end{pmatrix},
 \qquad \det T_{\theta,x}=\epsilon e^\theta .
\]
Thus \(\lambda_+=1+O(\epsilon)\) and
\[
 E_{\rm exc}^\theta-E_{\rm vac}^\theta
   =q_x-\theta/\tau+O(\epsilon/\tau)
\]
uniformly on the interpolation, and the physical eigenvectors rotate by \(O(\epsilon)\) in the original energy basis. The changed vacuum gap stays above a fixed positive number, including the unchanged spatial gap \(q_y\). The actual seam event has probability \(\pi_\theta(W=1)\asymp \epsilon\). One direct check is
\[
 \pi_\theta(W=1)=\frac{e^\theta\,\operatorname{Tr}(C_xP C_x\,T_{\theta,x}^3)}
                                  {\operatorname{Tr} T_{\theta,x}^4}.
\]
On the moving ground vector, the norm of \(P C_x u_\theta\) equals \(\sqrt{\epsilon}+O(\epsilon^{3/2})\) by the true \(O(\epsilon)\) eigenvector change and the excited square-root heat; the excited contribution in the displayed trace is \(O(\epsilon^4)\). Consequently \(m_{\theta,p_0}=\|W-\pi_\theta(W)\|_{L^{p_0}(\pi_\theta)}\asymp\epsilon^{1/p_0}\) for every fixed \(p_0\ge2\). The entire four-seam path laws are even \(O(\epsilon)\) apart in total variation: by union bound the four-site indicator sum is zero except on an \(O(\epsilon)\) set under the old law, and the bounded \(e^{\theta\sum W}\) reweighting changes only that set and its scalar normalization. This comparison neither deletes a state nor changes the original source.

## 3. The complete signed mark and the surviving forward line

Put a real literal multiplication \(F=F_x\otimes F_y\) inside the unmodified half cell, at right clearance \(\rho>0\) fixed, where
\[
 F_x=\frac{P-\epsilon I}{\sqrt{\epsilon(1-\epsilon)}},\qquad
 F_y=\operatorname{diag}(1,-1).
\]
Both are real and signed; the spatial factor carries the nonzero ring momentum. At each \(\tau\) this is **the same physical mark for every \(\theta\)**. Its coincident sup norm is deliberately not bounded: the finite comparison only assumed separated normalized source norms. In the original internal energy basis \(F_{x,00}=0\), \(F_{x,01}=1\), \(F_{x,11}=(1-2\epsilon)/\sqrt{\epsilon(1-\epsilon)}\). Make the literal half-body
\[
 D=e^{-(\tau/2-\rho)(H_x+H_y)} F e^{-\rho(H_x+H_y)} .
\]
It really has uniformly bounded \(S_8\) norm: the only large internal diagonal is multiplied by \(e^{-\tau q_x/2}=\sqrt{\epsilon}\), and each off-diagonal entry costs only its assigned left/right heat. Since \(e^{\theta W/2}\) is uniformly bounded and the full original \(Z_\theta=\operatorname{Tr}T_\theta^4\asymp1\), \(S_\theta=\|Z_\theta^{-1/8}e^{\theta W/2}D\|_8=O(1)\) throughout the genuine interpolation. Restoring the exterior half gives exactly \(M_\theta=C e^{\theta W}D\). A scalar or a matched vacuum projector has not been substituted for this mark.

Keep the initial-side clearance \(L=\tau-R\) and right guard \(R>0\) fixed. On the original forward transition \(u\otimes u_y\to v\otimes v_y\) the energy is \(p+\kappa/\tau\). Its amplitude in the actual \(z_0\), in absolute value, is \(Z_0^{-1/2}e^{-(R+\rho)(p+\kappa/\tau)}\), bounded below independently of \(\tau\). Choose a compact smooth filter of \(\tau(\omega-p)\) equal to one at \(\kappa\) and supported within \((\kappa-1/4,\kappa+1/4)\); it probes a true timelike band, not a static or null atom. At \(\theta=1\) that forward line is at scaled detuning \(\kappa-1+O(\epsilon)\), outside the window. All other possible momentum-\(p\) transitions have distinct separations far from \(p\) (the other candidate magnitudes are \(q_y\) and \(|q_x^\theta-q_y|\)). The selected forward amplitude is thus exactly zero at the new endpoint for all sufficiently large \(\tau\). No extra thermal sector has been dropped. The amplitude change stays order one even though all fixed seam Gibbs moments and the full unmarked total variation are exponentially small.

The actual source-weighted endpoint traces explain this, rather than a missing generic constant in the previous proof. As \(\tau\) grows the normalized full \(z_\theta\) for each \(\theta\) tends in Hilbert–Schmidt norm to the corresponding forward rank-one direction (up to a bounded nonzero scalar). For the internal part the reverse and diagonal terms vanish after the genuine left heat, whereas the near-ground-to-excited source entry remains bounded away from zero; this follows from the displayed \(F_x\) entries and \(O(\epsilon)\) eigenrotations. The unchanged spatial reverse is likewise heat suppressed. The polar image of the actual excited internal state tends to the internal site with \(P=1\): compute \(e^{\theta P/2}C_x \zeta_\theta/\sqrt{\lambda_-}\), using the moving excited vector \(\zeta_\theta=v+O(\epsilon)\) and \(\sqrt{\lambda_-}\asymp\sqrt{\epsilon}\). Rotating by the corresponding energy before that polar map does not change this endpoint probability for the surviving rank-one direction. Hence the right source-weighted probability of \(P=1\) tends to one uniformly in the rotation time, whereas the ordinary seam Gibbs probability tends to zero. In this example the \(B/R\) Gibbs moment is of order \(e^{-Rq_x/4}\), not small with \(\tau\), consistent with the actual charge.

## 4. Reallocation and limits of the obstruction

If the genuine right guard is instead moved from fixed \(R\) to \(\gamma B\) for \(0<\gamma<1/4\), preserving \(L+R=\tau\), its amplitude on the same original line acquires exactly
\[
                 e^{-(\gamma B-R)(p+\kappa/\tau)}.
\]
Its near-cone filter still isolates the line, but the *original* oriented readout can be recovered only by paying the inverse exponential. This exact factor is not removed by saying that \(\omega-p=O(1/B)\): the original \(q=p>0\) is in the energy transfer, not an omitted difference of scalar normalizers. Thus two distinct generic shortcuts fail: narrowing the output shell cannot turn fixed Gibbs moments into the true right moment, and moving the heat without paying the original forward normalization hides the real line. No conclusion is claimed about stronger Wilson-specific cancellations, about native sources with a proved uniform coincidence bound, or about a sharp estimate for every possible near-cone proof. This gapped example can also be tensored with any number of independent positive gapped spectator sites: their exact \(Z\) factors cancel from the normalized source and seam probability. Small total heat trace or a gap of each transfer is no remedy.

**Decision:** pivot from a geometry-only guard reallocation to a genuinely source-conditioned endpoint estimate such as (1), or prove direct interacting decay without a perturbed reference. Such a proof must distinguish native stress from the permitted concentrated signed probe here, control the common exterior in physical units, and keep the Maxwell, logarithmically soft, hidden-state and magnetic sign tests. This is not a counterexample to Yang–Mills or to the original finite seam theorem. Inverse-5/2, exact null exclusion and the common dense-family threshold are still open.

[Reproduction](verify-near-cone-rare-seam-guard.mjs): direct strictly positive cell matrices with stable small-eigenvalue determinants; 40 thermal calculations for each of eigenvalue transfer, rare seam probability, and bounded marked half-core, 120 rotated terminal source probabilities, eight true finite shell losses and eight exact guard retiming amplifications. These are compact matrix checks, not four-dimensional simulations or external referee review.
