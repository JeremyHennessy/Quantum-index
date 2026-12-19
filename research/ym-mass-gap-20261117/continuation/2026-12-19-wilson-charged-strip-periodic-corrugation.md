# Periodic microscopic corrugation changes a coherent Wilson strip by its adjacent correlation
December 19 UTC · Track A C/D1 · exact compact spatial Wilson action, no assertion about the quantum vacuum law

The [coherent charged strip calculation](2026-12-19-wilson-coherent-flux-charged-strip.md) extends to fixed-period Cartan corrugations whose **plaquette angle fluctuations are larger in order than the underlying coherent flux**. Their effect on this specified charged trial is not determined by the marginal variance. At fixed period and fixed amplitude profile, the shift is twice the adjacent correlation of the angle profile. It can strengthen or reverse the originally negative trial.

## 1. Actual varied links, not a homogenized field substitution

Keep the original quantized coherent regulator (\(\phi>0,\epsilon=\sqrt\phi\)) and the entire charged trial strip, with all links written in its seam-free chart. Use \(U_2(x)=D(\theta_x)\) with
\[
 s_x=\epsilon x,\quad
 \theta_x=\phi x+\epsilon b_x,\quad
 \Phi_x=\theta_{x+1}-\theta_x=\phi+\epsilon(b_{x+1}-b_x).
\]
Here \(b_x\) is a fixed bounded real periodic mean-zero sequence. Only its values on the support of the strip and its nearest neighbor enter the calculation, so extend its additive perturbation to the prescribed torus by any periodic extension off that region. The sum of its increments around the torus vanishes, preserving the background quantization; the seam stays outside the varied plaquettes. The other planes retain unit holonomy. Keep the same tangent \(X(f_x),X(-if_x)\), with \(f(s)=(1-|s|)_+\) and \(g_x=f(s_x+\epsilon)\). The total first derivative along this charged trial is exactly zero even at the perturbed background (the oriented products are diagonal, and one charged insertion has zero trace). The full background need not be stationary in Cartan directions. We infer lowering along this specific path under the sign condition, not a gauge-quotient spectral statement at a general nonstationary point.

The four exact charged increments in the original plaquette product are
\[
  (f_x,-i g_x,-e^{2i\theta_{x+1}}f_x, i e^{2i\Phi_x} f_x).
\]
Write their sum \(S_x\) and their ordered imaginary pairing \(C_x=\sum_{i<j}\operatorname{Im}(v_i\bar v_j)\). The second derivative is exactly \(\cos\Phi_x\,|S_x|^2-2\sin\Phi_x C_x\). Uniformly for the bounded profile on the strip, away from the three hat corners, expansion gives
\[
 \begin{aligned}
 S_x&=-i\epsilon(f'+2(s_x+b_{x+1})f)-2\Phi_x f+O(\epsilon^2),\\
 C_x&=2f_x g_x+2\theta_{x+1}f_x^2+2\Phi_x f_xg_x+O(\epsilon^2).
 \end{aligned}
\]
The corners continue to have the expansion in terms of the exact first difference \(g_x-f_x=O(\epsilon)\); swapping in \(f'\) there changes only \(O(\epsilon^2)\) in the square per exceptional site. For the \(2f_xg_x\) part of \(C_x\), keep the exact difference until the summation. In the Hessian the real-square \(+4\Phi_x^2 f_x^2\) cancels \(-4\Phi_x^2 f_x g_x\) to an \(O(\epsilon^3)\) local remainder. Thus, per fixed pair of the other coordinates,
\[
 W''/(L_2L_3)=
 \sum_x\{\epsilon^2(f'+2(s_x+b_{x+1})f)^2
       -4\Phi_x f_xg_x-4\Phi_x\theta_{x+1} f_x^2\}+o(\epsilon).
\]

## 2. Signed contribution is not the marginal fluctuation size

For each fixed periodic sequence, sums \(\epsilon\sum_x c_x h(\epsilon x)\) with compact piecewise continuously differentiable \(h\) converge to \(\overline c \int h\) by splitting into the finitely many residues. Terms linear in \(b\) average to zero. In the \(\Phi_x f_xg_x\) sum this uses summation by parts first: \(\sum_x \Delta b_x f_xg_x=\sum_x b_x(f_{x-1}f_x-f_xg_x)\), and this weight divided by \(\epsilon\) tends to \(-2ff'\) off the corners with uniform boundedness throughout. The nonconstant flux therefore gives no surviving linear term in that sum. In the last sum the rescaled surviving part comes from \(\Delta b_x\,b_{x+1}\); its periodic mean is \(\tfrac12\overline{(\Delta b)^2}\), by the identity \(2\Delta b_x\,b_{x+1}=b_{x+1}^2-b_x^2+(\Delta b_x)^2\). All other contributions there have zero periodic mean or are higher order. The net correction in \(W''/(L_2L_3\epsilon)\) is
\[
 \big(4\overline{b^2}-2\overline{(\Delta b)^2}\big)\int f^2.
\]
Since \(\phi\|\dot U\|^2/(L_2L_3\epsilon)\to2\int f^2\), the actual quotient tends to
\[
 \boxed{\ \frac{W''}{\phi\|\dot U\|^2}\ \longrightarrow\
          -\frac{13}{10}+2\overline{b_x b_{x+1}}\ .\ }
\]
Every limit here is at the fixed chosen profile and fixed positive physical coherent field. For example, alternating \((c,-c)\) gives a negative shift \(-2c^2\); the four-cycle \((c,0,-c,0)\) gives no shift; \((c,c,c,0,-c,-c,-c,0)\) gives \(+c^2\), reversing the sign of this trial for \(c^2>13/10\). Reversal does not assert stability of all other variations. Scaling these profiles to equal variance does not change their opposite signs. Thus pointwise comparison of the corrugation amplitude to the coherent flux, or a variance-only surrogate, cannot compute this charged response. There is no charged Abelian Maxwell comparator with this geometric Hessian term.

These perturbations retain rough plaquette fluctuations of size \(O(\sqrt\phi)\), larger than \(O(\phi)\) in the smooth example, and mean-zero microscopically. They are still restricted Cartan configurations (not the typical nonflat quantum Wilson ensemble). Do not convert their deterministic sign into a probability, a marked neutral spectral weight, or a mass gap. A valid next step would need a justified ensemble-weighted estimate on the actual signed observable; do not pursue larger classes of tailored strip profiles as a substitute.

[Verifier](verify-wilson-charged-strip-periodic-corrugation-2026-12-19.mjs): 480,080 floating-point finite-regulator checks of the original plaquette Hessian expression and the limiting signs for four periodic profiles, five amplitudes and multiple quantized sizes. The signed cancellation and fixed-period averaging, not extrapolation from sample results, give the displayed formula.
