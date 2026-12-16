# Endpoint comparison-rate cooling and a momentum-averaged Wilson source budget

December 16 UTC · Track A C/D1 · compact ordered SU(2) Wilson Hamiltonian at fixed spatial regulator · base 5ee4f3da598f265e23fbd353be906e7af6199b0f. Research only.

Under the strong-electric, uniformly gapped product-phase hypotheses of [exact vacuum dressing](2026-12-15-wilson-dressed-vacuum-cooling.md), take the same finite-volume form comparison \(G\ge(1-C_0g)K\) in the dressed frame, with \(C_0\) fixed from that comparison. Write \(d_g=6(1-C_0g)>0\). At the original thermal period \(B\) and every sufficiently low positive shell \([\eta,2\eta]\), the **complete homogeneous signed rest** commutator measure obeys
\[
 \mu_{S,B,0}([\eta,2\eta])
 \le Cg^2e^{-d_g B}(1+g/\eta+B^2)^3.
\]
This uses the endpoint rate of the *available form comparison* rather than an arbitrarily smaller exponent. In addition, for the actual magnetic component \(M_x=2gW_x\), the all-momentum **average of forward shell weights** satisfies
\[
 V^{-1}\sum_k \nu_{M,B,k}([\eta,2\eta])\le Cg^2 e^{-d_g B},
 \qquad
 V^{-1}\sum_k \mu_{M,B,k}([\eta,2\eta])\le Cg^2 e^{-d_g B}\min(1,2B\eta).
\]
There is no cone-volume factor in this momentum average. Only at zero momentum is the magnetic component identified with the complete signed source for positive frequencies; the averaged statement is not the moving calibrated scalar. Constants are volume-uniform, \(0<g\le g_*\), \(B\ge B_*\), and the same low shell as in the original dressing. No new uniform weak-coupling gap is assumed or proved.

## 1. A shrinking pressure tilt retains the available exponential endpoint

The existing exact dressing is gauge and translation covariant and carries the actual ground to the tensor constant. After its energy subtraction \(\inf G=0\) within the Gauss space. Since \(Z_G(B)\ge1\), Gibbs variational comparison with \(G-uK\) gives
\[
 B u\,\langle K\rangle_{G,B}\le \log Z_{G-uK}(B)
 \le C V e^{-6(1-C_0g-u)B}
\]
when \((1-C_0g-u)B\) is large enough for the original Gauss heat bound. This uses min–max in the actual Gauss space and the same bare cycle count, not a replacement of true excitation energies by the number six. Now choose \(u=B^{-1}\); the variational prefactor is exactly one and the exponent loses only the fixed factor \(e^6\). Thus the density \(\langle K\rangle_{G,B}/V\le C e^{-d_g B}\). The previous proof used fixed \(u>0\), which instead spent a positive part of the exponent. All compared heat traces are finite at each volume; no global probability of being in the vacuum has been used.

## 2. Exact soft magnetic filter and original-frame locality

Use a real even compact Gevrey-2 frequency multiplier equal to one on the low shell and on a neighborhood of zero, supported strictly inside the known product-phase gap. Such fixed plateau cutoffs follow from the usual compact bump construction; the Gevrey Fourier bound follows by integrating by parts \(m\) times with norm \(C^{m+1}(m!)^2\) and optimizing \(m\asymp\sqrt{|t|}\) (compare [the Gevrey localization example](https://projecteuclid.org/journals/annales-de-linstitut-henri-poincare-probabilites-et-statistiques/volume-53/issue-1/Height-fluctuations-in-interacting-dimers/10.1214/15-AIHP710.pdf#page=69)). It follows that this time-integral has a stretched-exponential \(e^{-c\sqrt{|t|}}\) envelope with integrable tails of the same form after reducing \(c\). Apply it to each bounded \(M_x\) in the original dynamics and subtract the vacuum expectation to get \(F_x\). Every target matrix element is preserved. In the dressed frame \(F_x\) kills the tensor constant; the earlier [spectral-flow locality](https://arxiv.org/abs/1102.0842) and [vacuum compression comparison](2026-12-15-wilson-dressed-vacuum-cooling.md#1-exact-dressing-and-a-local-no-floor-representation) give the same arbitrarily rapid polynomial norm-decomposition as before. Only a summable fixed power of its weighted stencil sizes is needed to infer
\[
  \|F_x\rho_B^{1/2}\|_2^2\le Cg^2\rho,\qquad \rho=e^{-d_gB},
\]
by \(\langle Q_R\rangle\le C(1+R)^3\rho\), Minkowski and the exact density estimate. This statement concerns the undivided Gibbs trace; it keeps high common energies and possible near-degenerate excited pairs.

In the original clock the finite-range interaction is bounded \(O(g)\) in the onsite picture. Truncate the filter at times proportional to the approximant radius (uniform speed since \(g\le g_*\)); use the unfiltered Lieb–Robinson estimate inside and the stretched time tail outside. This gives error \(\le Cg e^{-c\sqrt R}\) for a supported radius-\(R\) approximant in the original frame. Approximate the two marks at radii \((d(x,y)-v g|t|)_+/4\) and use the unfiltered commutator bound for those approximants at time \(t\), absorbing polynomial radius factors by shrinking exponents. The result is
\[
  |\langle[F_x(t),F_y]\rangle_B|
   \le Cg^2\min\{\rho,\,e^{-c\sqrt{(d(x,y)-v g |t|)_+}}\}.
\]
The \(\rho\) branch follows by two-sided Gibbs Cauchy–Schwarz and stationarity, not from independence or an exterior-law estimate. Setting \(R_0=C'(1+B)^2\) with \(C'\) large, for \(h\ge R_0\) the second branch is at most \(\rho e^{-(c/2)\sqrt h}\). Shell count in three dimensions then bounds the spatial sum by \(C g^2\rho (1+g|t|+B^2)^3\). This is uniform also when the near ball wraps. The original positive odd compact-time test to horizon \(O(\eta^{-1})\) gives the bound for each fixed momentum of \(M\). At rest, adding the diagonal total Hamiltonian to \(2gW\) restores the full signed operator without changing any of its strictly positive entries. Neither the rate nor the momentum claim uses an energy cutoff.

## 3. No spatial volume penalty when the client quantity is the full momentum average

For the normalized Fourier marks \(F(k)=V^{-1/2}\sum_x e^{ikx}F_x\), exact finite-group Parseval, in the Gibbs Hilbert–Schmidt inner product, gives \(V^{-1}\sum_k\|F(k)\rho_B^{1/2}\|_2^2=V^{-1}\sum_x\|F_x\rho_B^{1/2}\|_2^2\). Each forward shell is at most the corresponding positive full norm. Because the soft filter is one throughout the shell, this is an upper on the original magnetic component, with no selection of common thermal energies and no real-time integration cost. Detailed balance then gives the second bound through \(1-e^{-B\omega}\le\min(1,2B\eta)\). It is invalid to identify the single \(k=0\) shell with this average or divide by a shrinking momentum volume for free. The fixed-mode bound above is separate.

## What remains

At a fixed admitted \(g\) this strengthens the original source-specific cooling estimate, but it does not give dyadic decay as \(\eta\to0\) at **fixed** \(B\) in the full signed source, and it relies on the existing strong-electric regulator gap for exact dressing. The true weak-coupling physical regime, finite-period thermal lines, exterior covariance, stress normalization and inverse-\(5/2\) invariant moment remain open. Maxwell and logarithmically soft theories are not forced to meet the dressing hypothesis. Extensive gapped systems need not have small full heat trace; no such requirement was introduced. Hidden states and rare-relative/perimeter failures are not remedied by the momentum average. The fixture checks pressure algebra, Fourier normalization, detailed balance and the spatial envelope; the proof supplies the interacting estimates.
