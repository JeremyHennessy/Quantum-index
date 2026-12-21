# Opposite center pulses isolate one original Wilson face in a physical-frequency band

December 21 UTC · Track A C/D1 · finite spatial continuous-time compact SU(2) Wilson Hamiltonian. An exact local signed subtraction removes neighboring plaquettes **before** reading the physical energy-difference shell. A symmetric echo measures the whole surviving interior plaquette response through bounded unitary operations with a quadratic amplitude error. This is an actual interacting control of source contamination and echo error, not an absolute infrared upper bound.

## 1. Choose the two pulses so that only the intended face survives

On a periodic spatial cubic lattice with all extents at least four, take a particular elementary face \(p\) and two opposite edges \(e,f\) of that face. Write \(W_q=\operatorname{tr}(U_q)/2\), \(H=aK+\kappa\sum_q(1-W_q)\), and \(Z_e,Z_f\) for the native central link flips, commuting physical gauge-invariant unitaries that also commute with \(K\). Put \(H_{\alpha\beta}=\operatorname{Ad}(Z_e^\alpha Z_f^\beta)H\), \(D_{\alpha\beta}=H_{\alpha\beta}-H\). These potentials are bounded with norms \(O(\kappa)\) independent of volume. In the signed combination,
\[
 C_p=D_{11}-D_{10}-D_{01}
     =(1-\operatorname{Ad}Z_e)(1-\operatorname{Ad}Z_f)H
     =-4\kappa W_p .
\]
Indeed the coefficient of a plaquette multiplier is zero unless it contains both edges, then is four; opposite edges of this elementary face have no other common elementary face at the stated sizes. The kinetic term and all other magnetic terms cancel exactly for every compact configuration. For a wider-torus orientation there is no special color frame or flat-background approximation. This differs from the [single-center intermediate-energy sum](2026-12-21-wilson-center-intermediate-energy-debit.md) where an individual center pulse measures a sum over its four incident faces.

The complete original rest stress \(S=(\kappa\sum(1-W_q)-aK)/\sqrt V\) has off-diagonal matrix elements \(S_{ij}=(1/(2\sqrt V))\sum_p(C_p)_{ij}\) at every nonzero physical energy difference. Indeed \(S=(2\kappa\sum(1-W_q)-H)/\sqrt V\), and the scalar plus \(H\) contributes no such transition. There is no change of absolute common energy, state, or volume normalization.

## 2. A symmetric unitary echo at exact shell resolution, including all common energies

For each nonzero \(D_z\) define on the same physical domain \(\Phi_z(\epsilon,t)=e^{it(H+\epsilon D_z)}e^{-itH}\) for real \(\epsilon\), \(t>0\). The physical \(H\) is unchanged as a comparison state/clock. These are bounded-unitary probes of an affine, real magnetic potential perturbation, not replacement Gibbs states. Define \(E_z(\epsilon,t)\) to be the self-adjoint part of
\[
 \tau_{-t/2}\!\left[
       \frac{\Phi_z(\epsilon,t)-\Phi_z(-\epsilon,t)}{2i\epsilon t}
 \right],\quad \tau_s(X)=e^{isH}Xe^{-isH}.
\]
Duhamel differentiation of the perturbed unitary in \(\epsilon\) gives \(k\)-th derivatives bounded by \(t^k\|D_z\|^k\) for \(k=1,2,3\) at **every real** \(\epsilon\): \(k!\) time-ordered integrals of bounded insertions and unitaries, with simplex volume \(t^k/k!\). Norm differentiation is valid by the bounded-interaction Dyson expansion, even though \(H\) is unbounded. Scalar central Taylor with integral remainder therefore gives
\[
 \left\|E_z(\epsilon,t)-\frac1t\int_{-t/2}^{t/2}\tau_s(D_z)\,ds\right\|
 \le \frac{\epsilon^2t^2}{6}\|D_z\|^3 .
\]
The symmetric quotient cancels the quadratic term before dividing by \(\epsilon t\); the remaining bound needs no small-\(\epsilon \kappa t\) assumption or fourth Gibbs moment. Taking the self-adjoint part cannot increase this error because the exact average is self-adjoint.

Take the same mixed contrast \(E_p=E_{11}-E_{10}-E_{01}\). Its leading term is exactly the true \(C_p\) times the even multiplier \(\operatorname{sinc}((E_i-E_j)t/2)\). On the physical directed shell \(\eta\le E_j-E_i\le2\eta\) set \(t=1/(2\eta)\); the sinc is at least \(\operatorname{sinc}(1/2)>0\), so dividing each spectral coefficient on that shell has a uniform scalar bound. For the original weights \(p_i=e^{-BE_i}/Z_B\), the exact shell norm error of the recovered individual \(C_p\) is
\[
 C\sqrt{\min(1,B\eta)}\,\epsilon^2\kappa^3\eta^{-2}.
\]
This follows by bounding \(p_i-p_j\le p_i(1-e^{-2B\eta})\) and summing all rows against the exact original \(p_i\). It is uniform in surrounding volume for one face and makes no cutoff in either absolute energy. Unlike near/far decomposition of intermediate energies it applies to the **complete** interior single-face signal and explicitly keeps adjacent-face subtraction exact. The incoherent aggregation shortcut is still false: for the full normalized source elementary triangle gives \(\sqrt V\) multiplying this debit unless a separate spatial or sign estimate is proved. No inference is made about the size of the echo itself.

## 3. Hard limit of this approach

A bounded probe or small finite-difference error is not a small physical shell response. For a stationary two-state original Hamiltonian with a soft positive spacing, an off-diagonal bounded \(C\) is retained with a sinc uniformly bounded below on its matching shell. Taking \(\epsilon\) smaller leaves that original transition untouched. Similarly the maximum mixed contrast on a coherent plaquette is \(4\kappa\); the exact cancellation acts on contamination, not on the target. The Maxwell/log-soft and hidden neutral controls therefore remain alive. The meaningful next step is a sign- or dynamics-based bound on these actual interior echo amplitudes with their original correlations, not another refinement to the arbitrarily tunable \(\epsilon\) error. Neither the inverse moment nor a physical gap follows.

[Replay](verify-wilson-opposite-center-interior-face-echo-2026-12-21.mjs) verifies 291,734 exact lattice incidence, sign and finite-difference identities. The error formula rests on the analytic bounded-perturbation argument, not the enumeration.
