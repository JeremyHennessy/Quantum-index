# Exterior rotations under the actual Wilson law: a quadratic entropy budget

December 16 UTC · Track A C/D1 · original finite-regulator periodic compact SU(2) Wilson law, including anisotropic plaquette couplings. Base 37fc0bfda24ba6469d90730f6ad3fabe9adbc345.

**Result.** A deterministic exterior rotation of the actual Wilson path law costs relative entropy quadratically in plaquette rotation sizes, with a coefficient linear in plaquette coupling, not in the square of coupling. The bound applies in both directions. It controls the original conditional prediction on the common boundary marginal, with the exact fourth moment of the measured source and no product approximation of the exterior. It does not by itself pay arbitrary retained exterior changes or prove spatial decay.

## 1. Original Wilson path measure and supported transformation

Use the ordinary unreduced finite Euclidean link formulation (normalized product Haar), with density proportional to \(\exp L(U)\), \(L=\sum_p\beta_p W_p\), \(W_p=\tfrac12\operatorname{Re}\operatorname{tr}U_p\). This is the gauge-invariant [Wilson plaquette action](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.10.2445); conditional means refer to the actual path law, not a law after decoupling cut variables. Assume the usual finite lattice where an edge occurs at most once in a plaquette; allowing multiplicity in the sum below gives the same unrestricted rotation bound. On a selected exterior set use deterministic left rotations \(U_e\mapsto \exp(tX_e)U_e\), with \(X_e\) a pure imaginary quaternion of norm \(\theta_e\) (zero on all untouched links). Let \(P_t\) be the pushed-forward law. Right rotations admit the same proof, and fixed left and right generators can both be allowed by summing their norms. No field-dependent changes of variable are assumed.

This flow preserves product Haar, so \(D(P\Vert P_1)=\mathbb E_P[L(U)-L(\Phi_{-1}U)]\). The first derivative of its expected log density is zero: the Haar flow has zero divergence, or differentiate the unchanged normalized integral of \(e^{L(\Phi_t U)}\). For every plaquette, two differentiations in the quaternion product and multiplicativity of its norm give \(|(W_p\circ\Phi_t)''|\le(\sum_{e\in p}\theta_e)^2\), including reversed links since inversion changes where the unitary factor acts, not its derivative norm. Taylor's formula proves
\[
   \max\{D(P\Vert P_1),D(P_1\Vert P)\}
   \le {\cal B}_\theta:=\tfrac12\sum_p\beta_p\left(\sum_{e\in p}\theta_e\right)^2 .
\]
The reverse direction is the same change of variables with \(\Phi_{1}\) instead of \(\Phi_{-1}\). This retains linked exceptional fields and coherent changes in every affected plaquette; there is no center-by-center independence. Infinitesimally the Fisher quadratic form of the rotation flow equals \(-\mathbb E_P[(d/dt)^2 L(\Phi_t U)|_{t=0}]\), by Haar integration by parts. Thus its cross entries vanish for links without a common plaquette. This identity concerns the rotation score, not the long-distance normalized stress covariance.

## 2. Exact one-link Wilson force refinement

Condition on every link except one. In unit quaternion coordinates \(x\in S^3\), its conditional density is \(e^{c\cdot x}/Z(\kappa)\), \(\kappa=|c|\le\sum_{p\ni e}\beta_p\); each staple contributes a linear unit-quaternion term. This is the standard [SU(2) heatbath conditional](https://www.sciencedirect.com/science/article/pii/0370269385916326). For a unit left generator \(J\), its real matrix is skew and orthogonal, so the exact conditional moment generating function of the directional score is
\[
 \mathbb E(e^{v c\cdot Jx}\mid U_{e^c})
   = Z(\kappa\sqrt{1+v^2})/Z(\kappa)
   \le e^{\kappa v^2/2}.
\]
The score is conditionally centered; the vector in the new exponential is orthogonal in its two components, and \((\log Z)' \le1\) since the first quaternion coordinate is in \([-1,1]\). Thus the score's variance proxy is of order \(\beta\), not \(\beta^2\), under the exact conditional where the rotated link is **free**. This does not give that proxy if the same link is already fixed by the conditioning. For a single-link shift of angle \(\theta\), disintegration gives an exact entropy \(\mathbb E_{U_{e^c}}\big[\kappa(\log Z)'(\kappa)(1-\cos\theta)\big]\), valid in either direction. The directional mean of \(x\) is \((\log Z)'(\kappa)c/\kappa\); the inner product of \(c\) with its isoclinically rotated version is \(\kappa^2\cos\theta\). The formula extends continuously at \(\kappa=0\).

## 3. What this changes for a real source on two cuts

Let the retained variables \(B\) include the full chosen exterior, so \(\Phi_1\) changes only \(B\) and acts deterministically on it. Use a literal source \(M\) measurable in untouched links, with its original normalization. Its prediction at a boundary value is \(m(b)=E_P[M\mid B=b]\); the shifted model prediction is \(m_1(b)=m(\Phi_1^{-1}b)\). Whenever the native source intersects moved links, this equality for the same observable is not available without paying its additional explicit mark change. Disintegration of the entropy (or first data processing to the joint \((M,B)\)) gives
\[
 \int D(\operatorname{Law}_P(M\mid B=b)\Vert
        \operatorname{Law}_{P_1}(M\mid B=b))\,d\pi(b)\le{\cal B}_\theta,
\]
where \(\pi=P_B\). Write \(\nu=\pi\wedge(P_1)_B\) for the common subprobability measure. The [source-weighted conditional argument](2026-12-16-wilson-coarse-bridge-exterior-information.md), now integrated on \(\nu\), bounds
\[
 \int|m(b)-m_1(b)|^2\,d\nu(b)\le
   4\sqrt2\,(\mathbb E_P |M|^4)^{1/2}\sqrt{{\cal B}_\theta}.
\]
Indeed the two conditional fourth moments integrated on \(\nu\) are each bounded by the respective unconditioned fourth moment, and these agree because \(M\) is untouched. This common marginal is essential: an unqualified fourth moment of the shifted law evaluated at *original* boundary samples is not established. For a bounded \(M\) the same result can be strengthened on the entire original marginal to \(2\|M\|_\infty^2{\cal B}_\theta\) by conditional Pinsker. Neither statement moves, clips, or replaces the original source before accounting for it.

The quadratic budget is a finite-action control for **specified** nearby rotations, not a mechanism to make the actual pair of physical exteriors satisfy that budget. The bound can grow for dense coherent rotations or temporal anisotropic couplings, and its fourth-to-second-moment ratio can amplify rare fields; the common marginal is not all events. It applies to a literal local path mark before any additional global bridge-gradient representation. It does not establish small conditional information for the full bridge sum or decay at physical separation. Maxwell and logarithmically soft controls are not excluded; neutral coherence, the inverse-\(5/2\) moment, continuum construction and hidden states remain open. Next: identify an actual gauge-aligned coupling of the relevant exterior samples with a **source-relative** small budget, or choose a different mechanism if that cannot be paid.

[Separate fixture](verify-wilson-exterior-rotation-entropy-2026-12-16.mjs): 3990 quaternion and one-link partition/derivative checks, using numerical tolerance where appropriate. The interacting entropy proof is analytic; no external referee.
