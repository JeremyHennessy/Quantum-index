# Wilson shared junction: the aligned denominator is exponentially atypical

December 10 UTC · Track A C/D1 · exact full-clock compact Wilson junction. Thermal mismatch is not merely possible on a deliberately chosen exterior. On a positive density of original time bonds it occurs with a fixed conditional probability under the actual interacting Wilson law, uniformly in all the other fields. This gives exponential suppression of the local conditional partition ratio to the perfectly aligned reference, **also under the cut reference law**. That latter fact makes the aligned denominator itself exponentially small. Thus the estimate cannot be used as if it were an ambient normalized decay of the scalar stress signal.

## 1. Actual thermal witness, with no regular-field assumption

Use the [full-strength shared junction](2026-12-10-wilson-shared-crossing-junction.md) with fixed m≥1, even original period N≥β≥2, and no assumption on the actual temporal wraps. As there, the selected parallel central and satellite links have just those spatial junction incidences in the subcomplex; any other Wilson action on the retained fields is allowed, with at most D_* nonaliasing staples touching any single witness link and absolute coupling at most β per staple. The proof of the event bound below also works on the intact finite lattice with more incidences by testing the corresponding local diagnostic, but the identity for the full marginal and its relative estimate require the original qualified junction geometry. Choose one actual face and one distinct retained transverse sideline L from it such that, when all other variables are given, its variable is not also in that face's R sideline. Ordinary opposite square faces satisfy this. Consider the set of even time bonds t=0,2,…,N−2 and the links L_t on their first slices. There is only one witness link per such bond; those bonds do not share their two slices. We deliberately do not use the wrapping time bond for the event witness; it is not deleted from the action or integral.

Condition on **all** original link variables except L_t. By the ordinary one-link Wilson heat-bath formula, the conditional law is probability Haar on S³ tilted by
\[
       Z_\kappa^{-1}\exp[-\kappa(1-\ell\cdot o)],\qquad
       0\le\kappa\le D_*\beta,\quad o\in S^3 .
\]
This follows immediately by collecting the staples linear in the quaternion \(\ell\): its coefficient is the sum of at most D_* rotated unit quaternions with scaled strengths bounded by β. See [Creutz's one-link Wilson construction](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.21.2308) for the classical setting. The mode o may be anywhere and the sum may vanish. This is the **conditional Gibbs law** used as an identity, not an auxiliary process or a claim about stochastic update frequencies. In a temporal tree chart the fixed transformation of L_t depends on retained temporal edges, not on L_t itself. In the tested bond, \(W_i W_0^{-1}:z\mapsto A z B\) with A a left/right translate of L_t (or of L_t^{-1}, depending on the orientation) and B fixed by the given variables. Thus the conditional law of A has exactly the same form with another mode. The center/satellite kinetic comparison does not change any weight in the actual ensemble.

In the shared-junction notation \(D(W)=2(\sum w_i-\|\sum w_i W_i\|)\) is the minimum weighted squared-chord cost. Keep just the central term of weight 1/2 and the one satellite of weight 1/10. The Euclidean weighted-square identity bounds their sum below by \(\|W_i x'-W_0x'\|^2/12\). For \(A,B\in SU(2)\), the minimum over a unit quaternion v of \(\|A v B-v\|^2\) is \(4\sin^2(\delta/2)\), where \(\delta=|\arccos\operatorname{Re} A-\arccos\operatorname{Re} B|\). Indeed conjugating A by v preserves its real part and allows every imaginary direction; oppositely aligned imaginary axes attain the maximal scalar product \(\cos\delta\). Therefore on each tested genuine bond we have the pointwise implication
\[
                     D(W)\ \ge\ \delta^2/(3\pi^2).             \tag{1}
\]
Nothing in this step calls auxiliary rotation angles physical energies.

## 2. A uniform thermal probability outside any fixed-width scaled angle band

For every fixed \(\Lambda>0\), once \(\beta\ge\beta_0(\Lambda)\), the conditional tilted Haar probability that
\[
            |\arccos\operatorname{Re} A-\theta_0|>\Lambda/\sqrt\beta
\]
is at least \(p_\Lambda>0\), uniformly in \(\theta_0\in[0,\pi]\), the mode o and \(0\le\kappa\le D_*\beta\). Here is an explicit cap proof that also handles modes at either pole and small or zero staples.

Write \(d=\Lambda/\sqrt\beta\le\pi/16\) and \(r=(1+\kappa)^{-1/2}\). The one-link rescaled normalization is at most \(C r^3\) by the radial integral \(\sin^2 u\,du\) and \(1-\cos u\ge 2u^2/\pi^2\) on [0,π]. If \(r>\pi/16\), κ is bounded by an absolute constant; the density has a uniform lower bound relative to Haar. One of the two fixed angle caps [0,π/4], [3π/4,π] is entirely outside the excluded interval, proving the claim. If \(r\le\pi/16\), let a be the polar angle of the mode. If \(|a-\theta_0|\ge d+r\), use the radius-r cap at o. Otherwise use a cap of radius r along the same meridian, at polar angle \(b=\theta_0-(d+2r)\) when \(\theta_0\ge\pi/2\) and \(b=\theta_0+(d+2r)\) when \(\theta_0<\pi/2\). The chosen angle lies in [r,π−r]; at a pole any meridian through the mode works. This center is within \(2d+3r\) of o and its entire cap is outside the forbidden band by the triangle inequality. The cap's Haar mass is at least \(c r^3\), and everywhere on it
\[
  \kappa(1-A\cdot o)\le\tfrac12\kappa(2d+4r)^2
                   \le C(1+D_*\Lambda^2).
\]
Divide by the radial upper bound to get \(p_\Lambda\ge c\exp[-C(1+D_*\Lambda^2)]>0\) with numerical constants. The bound need not be sharp. Since \(\Lambda\) is fixed, this is a thermal-size event, not an assumed positive proportion of order-one curvature.

## 3. A genuine weighted original-clock consequence and its exact limit

In the previously proved local comparison write \(R=J(W_\cdot)/J_+\). Choose a fixed \(\Lambda\) large enough that \(C_m \exp[-\Lambda^2/(6\pi^2)]\le\xi<1\), for example \(\xi=1/2\), where \(C_m\) is the constant in that comparison. Define \(E_t=1_{\{\delta_t>\Lambda/\sqrt\beta\}}\) for tested witnesses, \(M=|\mathcal T|\) for any selected subset of the even bonds. By (1) and the shared-junction trace bound,
\[
              0<R\le \xi^{\sum_{t\in\mathcal T}E_t}\le1.
\]
For each t, every other indicator in \(\mathcal T\) is measurable given all original variables except L_t. Indeed its two time slices have different sideline variables; retained temporal tree factors do not involve any of the spatial witnesses. No squared covariance or independence of staples is needed. In the full actual law \(\mu\), for every nonnegative integrable envelope F measurable off these witness links, repeated integration of each indicator gives
\[
 \mathbb E_\mu[F R]\ \le\
 \mathbb E_\mu[F]\,[1-p_\Lambda(1-\xi)]^M .                 \tag{2}
\]
The same tower argument works with \(\exp(-u\sum E_t)\) for any \(u\ge0\). For \(u=\log 2\), Markov's inequality yields probability at most \(\exp(-p_\Lambda M/8)\) of fewer than \(p_\Lambda M/2\) successes under the normalized envelope-weighted law (when \(\mathbb E F>0\)). Thus the conditional ratio's log penalty is extensive even under an actual normalized interacting measure. For markers with support on a fixed finite number of witness slices one can simply omit those bonds; no general signed spectral word gets this property for free.

Now remove from the **reference action only** the plaquettes that use selected central or satellite variables, keep all retained link Haar factors and all remaining Wilson terms, and let \(\mu_0\) be the normalized retained law. This is a concrete normalized exterior reference, not a claim that it factorizes across arbitrary retained topology. The same one-link argument holds under \(\mu_0\), since removal cannot increase the staple bound. The actual retained marginal \(d\nu\) is **exactly**
\[
        d\nu=\frac{R}{\mathbb E_{\mu_0}R}\,d\mu_0 .
\]
The common kinetic normalization from integrating selected coordinates and \(J_+\) cancel; the original clock, plaquettes and wraps remain in the actual marginal. Take \(F=1\), \(M=N/2\) in the reference form of (2):
\[
             0<\mathbb E_{\mu_0}R\le e^{-c_{m,D_*}N}.       \tag{3}
\]
The full actual law also satisfies \(\mathbb E_\mu R\le e^{-c_{m,D_*}N}\) by the same argument with its own interacting staples. These are **upper** bounds; they do not give a lower bound for the normalizer, let alone its matching connected rate. In particular the exact inverse normalization cost is at least exponential. The absolute estimate \(\mathbb E_{\mu_0}|FR|\) against a perfectly aligned reference cannot be promoted to a small \(\mathbb E_\nu F\) by treating the missing denominator as order one: with F=1 the actual value is exactly one. This directly fills the previously missing typical mismatch step but rules out a naive aligned-reference shortcut to correlation decay. Equations (2) and (3) are uniform in the surrounding volume within the stated degree/geometry hypotheses.

## 4. Falsification controls and next decisive step

The scale in the bound is the **number of original time slices**, not physical separation or a Bohr-frequency threshold. As a control, independent Gaussian increments conditioned on their sum being zero (a returned one-dimensional time component of the free Gaussian comparison) have \(\sum_{t=1}^N\eta_t^2\) distributed as \(\chi^2_{N-1}\) after unit-variance scaling. Their microscopic likelihood factor has expectation \((1+2c)^{-(N-1)/2}\) for every c>0. The clock-only exponential loss therefore also occurs in a massless Gaussian comparison. It is not the long-distance norm of the original normalized signed stress. Coherent fields, hidden modes, rare relative amplification, Wilson perimeter attenuation and sign cycles are not excluded by a pointwise local event law. No inverse-5/2 moment is claimed.

The next test must compare two **actual insertions divided by the same normalized exterior marginal**, not collect more penalties relative to perfect alignment. A candidate route is a Wilson-specific centered conditional update with its own local denominator under each retained neighbor condition, carrying the signed exterior means or proving an explicit remainder bound. This estimate cannot be replaced by a lower bound for a positive amount of mismatch. The known neutral low branch and the fully signed stress response remain open.

[Reproducible checks](verify-wilson-typical-junction-mismatch.mjs) cover the actual quaternion relative ordering, full spherical cap placement, exact dependent-event tower arithmetic and the explicitly returned Gaussian moment. These are fixtures for the derivation, not a Gibbs Monte Carlo experiment or an independent referee.
