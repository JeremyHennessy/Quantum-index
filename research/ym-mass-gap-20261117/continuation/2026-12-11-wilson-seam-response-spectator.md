# A source-resolved Wilson seam variation that cancels spectator heating

December 11, 2026 UTC · Track A D1/C · base ed7e808ab2b27bbf9c77f138590b58a7df5be76d.

**Result.** The previous [finite four-seam comparison](2026-12-11-wilson-four-seam-signed-source.md) charges the total oscillation of a changed spatial action. For exactly the same compact physical transfer and complete signed mark, the shell change can instead be paid by a centered marked response and a **crossed, source-resolved seam commutator**. The latter results from an exact real-time smearing of the physical clock derivative, with exponentially decaying density. Both terms vanish identically for a changed disjoint Wilson spectator, even when its Gibbs state, transfer eigenvectors, and global seam oscillation change. Taking a vector norm before this contraction generally loses that cancellation. Conversely, two conserved blocks give order-one reweighting with zero clock contribution; the marked term cannot be omitted. No uniform decay bound on either term for the connected four-dimensional law is assumed or obtained.

## 1. Exact normalized forward shell

Use the compact physical site transfer of the previous comparison on a fixed spatial lattice, with the established physical Hilbert space and no change of Gauss constraints. The transfer framework is due to [Lüscher](https://bib-pubdb1.desy.de/record/396349) and [Osterwalder–Seiler](https://www.sciencedirect.com/science/article/pii/0003491678900398). Let \(A\) be the original strictly positive (injective) compact transfer on this physical support, \(C=A^{h/2}\), and set one coarse interval \(\tau=ha\), original period \(B=4\tau\). Let \(W\) be bounded, real, gauge-invariant spatial-action multiplication; choose it translation invariant for momentum comparisons. Place this seam outside the complete original signed energy-density or stress mark. As before the actual seam-modulated path has
\[
 T_\lambda=C e^{\lambda W} C,\qquad
 M_\lambda=C e^{\lambda W}D,\quad
 H_\lambda=-\tau^{-1}\log T_\lambda,\quad Z_\lambda=\mathrm{Tr}(T_\lambda^4),\quad
 z_\lambda=Z_\lambda^{-1/2}T_\lambda M_\lambda,\qquad 0\leq\lambda\leq1 .
\]
Here the genuine \(D\) includes unchanged native signed coefficients and fixed bounded post-core blank \(\rho\) inside its half cell. It suffices that \(D\in S_8\) and \(C\in S_8\) at the fixed regulator/period; no sup norm of the normalized source or uniform partition bound is used. \(H_\lambda\) uses the actual coarse physical clock, not a link-update spectrum. At \(\lambda=0\), with original marked core \(P_F\) of duration \(d_0\), this is precisely
\[
 z_0=Z_0^{-1/2}e^{-(B/2-d_0-\rho)H_0}P_F e^{-\rho H_0}.
\]
It therefore preserves the original forward Boltzmann weighting up to the bounded factor \(e^{-2\rho\omega}\) on a fixed positive frequency annulus. No fractional gap-eliminating extra right guard is used.

On \(S_2\) let \(\mathcal D_\lambda X=XH_\lambda-H_\lambda X\), \(Q=|p|\) on each transfer momentum sector, and \(x_\lambda=\sqrt{\chi(p)}z_\lambda\) for fixed \(0\leq\chi\leq1\). The same fixed real \(g\in C_c^\infty((0,\infty))\) defines \(G_\lambda=g((\mathcal D_\lambda-Q)/\delta)\), \(b_\lambda=G_\lambda x_\lambda\) and \(J_\lambda=\|b_\lambda\|_2^2\). \(J_\lambda\) includes **all common thermal energies** and is a square only *after* interference of the complete signed mark. A positive detuning weight at nonzero \(|p|\) is not a full scalar spectral threshold; the previously established limit and cone conditions still apply.

## 2. Derive the actual clock derivative, including infinite rank at the fixed regulator

Let \(L_\lambda=C e^{\lambda W/2}=T_\lambda^{1/2}U_\lambda\) be the polar decomposition, \(U_\lambda\) unitary on the common physical support (the two factors have zero kernel and dense range). Put \(\widetilde W_\lambda=U_\lambda W U_\lambda^*\). Directly,
\[
 T_{\lambda+\epsilon}=T_\lambda^{1/2}e^{\epsilon\widetilde W_\lambda}T_\lambda^{1/2}.
\]
The logarithm of a compact injective operator can be unbounded, so pointwise differentiation on a finite spectral cutoff is not enough. With \(T=T_\lambda\), write \(G_s=T^{1/2}(T+s)^{-1/2}\), \(V_s=T^{1/2}(T+s)^{-1}\) and \(D_\epsilon=e^{\epsilon\widetilde W_\lambda}-I\). The resolvent difference \((T+s)^{-1}-(T_{\lambda+\epsilon}+s)^{-1}\) is \(V_s K_s V_s\), where
\[
 K_s=D_\epsilon-D_\epsilon G_s(I+G_sD_\epsilon G_s)^{-1}G_sD_\epsilon .
\]
Since \(0\leq G_s\leq I\), \(K_s=\epsilon\widetilde W_\lambda+O(\epsilon^2\|W\|^2)\) in operator norm uniformly in \(s>0\) for small \(|\epsilon|\|W\|\). Spectral calculus gives \(\int_0^\infty V_s^2\,ds=I\) strongly. Cauchy–Schwarz in the integration variable bounds the weak integrated remainder in operator norm by the same quadratic error. Integrate the resolvent logarithm formula first on spectral form cores, using the relative log-order comparison for the common closed form domains; the bounded integrated difference extends to the whole support. Consequently \(H_{\lambda+\epsilon}-H_\lambda\) has a bounded norm derivative, with matrix elements
\[
 \left(H'_\lambda\right)_{ij}
 =-\frac{1}{\tau}\frac{\tau(E_j-E_i)}{2\sinh(\tau(E_j-E_i)/2)}(\widetilde W_\lambda)_{ij}.
\]
The multiplier equals \(1\) at zero. This follows by integrating \(\sqrt{t_i t_j}/[(s+t_i)(s+t_j)]\) for \(t_i=e^{-\tau E_i}\); it depends on the **difference**, not either common energy. Equivalently, with \(p(r)=(\pi/2)\operatorname{sech}^2(\pi r)\) and \(\mathscr U_\lambda(u)X=e^{-iuH_\lambda}Xe^{iuH_\lambda}\),
\[
 H'_\lambda=-\tau^{-1}\int_{\mathbb R}p(r)\,\mathscr U_\lambda(\tau r)\widetilde W_\lambda\,dr.
\]
For example \(y=e^{2\pi r}\) reduces the Fourier transform of \(p\) to \(\int_0^\infty y^{it/(2\pi)}(1+y)^{-2}dy\); the beta integral and Euler reflection give \(t/[2\sinh(t/2)]\). This is the derivative for a **geometrically sandwiched transfer**, not the different kernel for differentiating \(e^{-\beta H}\) along an additive Hamiltonian path (related method: [Hastings, Quantum Belief Propagation](https://arxiv.org/abs/0706.4094)). There is no claim of priority for the ordinary logarithmic divided difference.

## 3. Retain the signed contraction; quantitative finite comparison

Write \(\mu_\lambda=\mathrm{Tr}(T_\lambda^3 T'_\lambda)/Z_\lambda\), i.e. the marginal mean of the same seam in the four-seam period. All factors below have the physical normalization of Section 1:
\[
 \dot z_\lambda=Z_\lambda^{-1/2}\{(T'_\lambda-\mu_\lambda T_\lambda)M_\lambda+
                   T_\lambda(M'_\lambda-\mu_\lambda M_\lambda)\}.
\]
This is an exact centered insertion at both seams of the half-period. In particular \(T'_\lambda=C e^{\lambda W}W C\) and \(M'_\lambda=C e^{\lambda W}W D\), not operator derivatives of a refitted source. Bounded multiplication and Schatten Hölder make the displayed marked derivative an \(S_2\) derivative at the fixed regulator.

Use \(\mathscr V_\lambda(s)=\exp(is(\mathcal D_\lambda-Q))\) on \(S_2\). Put \(a_\lambda=b_\lambda/\|b_\lambda\|_2\) when the denominator is nonzero and set \(a_\lambda=0\) otherwise. Let
\[
 \begin{split}
 m_\lambda&=|\operatorname{Re}\langle a_\lambda,G_\lambda\sqrt\chi\,\dot z_\lambda\rangle_2|,\\
 k_\lambda(s,u,r)&=\left|\left\langle a_\lambda,\,
   \mathscr V_\lambda(s-u)\mathscr U_\lambda(\tau r)
   [\widetilde W_\lambda,\,\mathscr U_\lambda(-\tau r)\mathscr V_\lambda(u)x_\lambda]\right\rangle_2\right|.
 \end{split}
\]
All \(\sqrt\chi\) and \(Q\) are in the fixed momentum decomposition; the translation hypothesis ensures it is common to the seam family. With \(I_s\) the unordered interval between \(0\) and \(s\) and \(\widehat g(t)=\int e^{-itx}g(x)dx\), there is the upper estimate
\[
 \left|\sqrt{J_1}-\sqrt{J_0}\right|
 \le \int_0^1 m_\lambda\,d\lambda+
 \frac{1}{2\pi\tau}\int_0^1\!\int_{\mathbb R}|\widehat g(t)|
    \int_{I_{t/\delta}}\!\int_{\mathbb R}p(r)\,k_\lambda(t/\delta,u,r)\,dr\,du\,dt\,d\lambda .
 \tag{1}
\]
Indeed \(\mathcal D'_\lambda X=[\int p(r)\mathscr U_\lambda(\tau r)\widetilde W_\lambda\,dr, X]/\tau\). Insert this in the bounded-perturbation real-time Duhamel derivative of the Fourier expression for \(G_\lambda\). Differentiate the square \(\langle b_\lambda,b_\lambda\rangle_2\); use norm-resolved \(a_\lambda\) only after pairing with this original signed packet, take absolute values last, and integrate. For zeros of \(J_\lambda\) justify this by differentiating \(\sqrt{J_\lambda+\varepsilon}\) and taking \(\varepsilon\downarrow0\); the numerator is zero wherever \(b_\lambda=0\). The integrable fixed-regulator majorant uses \(|u|\)-interval length \(|t|/\delta\), \(\int p=1\), the boundedness of \(W\), and the smooth filter. No individual hot eigenvalue is discarded. A regularized determinant or the vacuum partition is not used.

In particular a uniform bound \(k_\lambda\le c_*\) gives clock price \(c_* C_g/(\tau\delta)\), \(C_g=(2\pi)^{-1}\int |t\widehat g(t)|dt\), even if \(\|W\|\) is much larger. One may estimate the displayed weighted average directly instead of demanding that supremum. If \(B\delta\) is bounded below, enough shell accuracy to transfer a reference \(O(\delta^{1/2+\eta})\) estimate would follow from \(O(\delta^{1/4+\eta/2})\) on **each** integrated source debit in (1). This is a changed quantitative hypothesis from the total seam oscillation, not a proved bound for the connected theory. \(k_\lambda\) tests actual correlated source transport with a crossed copy rather than the unconditional size of a raw action kick.

## 4. Exact cancellations and their limit

**Disjoint Wilson spectator, arbitrary bounded changing seam.** Take two disjoint compact Wilson spatial components, each with its own magnetic interactions and physical projection. Suppose \(C=C_A\otimes C_B,\ D=D_A\otimes C_B,\ W=I\otimes W_B\), with a mark on component A. Then \(x=x_A\otimes y_B\), \(y_B=T_{B,\lambda}^2/\sqrt{\mathrm{Tr}(T_{B,\lambda}^4)}\), provided \(\chi,Q\) are functions of the total momenta (the spectator transfer product has zero transfer momentum). \(y_B\) is self-adjoint, norm-one in \(S_2\), and stationary under its own \(\mathscr U_B\). \(b=(G_Ax_A)\otimes y_B\); the signed scalar mark contribution is zero because the real part of \(\langle y_B,\dot y_B\rangle\) is zero. At *every* Duhamel point \((t,u,r)\) the spectator factor in the crossed term is \(\langle y_B,[\widetilde W_B,y_B]\rangle_2=0\) by the cyclic trace (rotations preserve \(y_B\)). This may hold even though \([\widetilde W_B,y_B]\ne0\) and \(\dot y_B\ne0\); using the norm of each commutator or requiring the whole half-path packet to be close would charge this spectator. The same result follows by factoring and canceling the full spectator partition before computing \(J\). This is an exact finite compact Wilson class, not a claim that neighboring regions of a connected lattice decouple.

**Conserved blocks.** On two exact invariant blocks a central constant \(w_i I\) per block changes each block's clock by a scalar. For a block-preserving mark, every relevant Bohr frequency stays fixed, and its clock term vanishes even inside a positive shell. The global normalized shell is nevertheless exactly \(\sum_i e^{4\lambda w_i} Z_i J_i/\sum_i e^{4\lambda w_i}Z_i\) and can vary by order one when the initial weights are comparable and \(J_1\ne J_2\). Thus removing the clock debit, or dividing out unmarked spectators without a proved factorization, is not an aggregate infrared argument. In a connected system such reweighting cannot be silently discarded as a disconnected component.

**Falsification and next test.** Tensoring a massless Maxwell or logarithmically improved gapless source system with any changed independent spectator gives the very same exact cancellation and leaves its original infrared response unchanged. The bound does not exclude hidden states, coherent neutral transmission, normalized rare-source amplification or magnetic sign interference. The first meaningful connected use would be to bound the **crossed Wilson seam commutator and the centered mark separately** across an actual retained interaction, not to widen the disjoint geometry. No new reference spectral estimate, inverse-5/2 moment, null exclusion, dense-family threshold or four-dimensional mass gap is proved.

[Independent-formula finite checks](verify-wilson-seam-response-spectator.mjs): 51 quadrature checks of the normalized smearing density against the closed form; 32 noncommuting log, packet and shell derivatives against independent re-diagonalization (all genuinely nonzero clock terms); 16 spectator cases with both scalar cancellations despite nonzero vector costs, including 64 direct crossed real-time contractions; 12 exact central-block reweighting cases. These are finite algebraic controls. No independent scientific referee, external priority claim or continuum simulation.
