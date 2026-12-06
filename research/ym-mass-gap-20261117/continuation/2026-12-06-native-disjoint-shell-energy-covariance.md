# Two disjoint actual Wilson shells carry the mesoscopic native scalar covariance

December 6, 2026 UTC · Track A C/D1 · base faee9ca518dfb6e6f7ea39ee47519d561c0e434c.

Put two native scalar probes in disjoint cavities of size a fixed small fraction of their separation, inside one larger, valid microscopic Wilson chart. Conditional on the retained links, the two interiors are **exactly independent**. Nevertheless their retained scalar means have the positive covariance of the original probes. In a slow diverging window, the actual boundary-induced harmonic energies alone carry its full leading coefficient, and their correlation coefficient is bounded away from zero. This is a direct original-law obstruction to neglecting either retained shell simply because the inner conditional laws factor.

## Two exact shell functions

Use the original periodic Wilson probability at the unmodified cutoff. Use one qualifying parent cube \(O\) of side \(H\), and select interior child free-link sets \(I_x,I_y\) of lattice-edge side \(h\) with disjoint incident plaquette halos, centers \(x,y\) at distance \(d\). Both children are in a fixed central fraction of \(O\), their actual scalar stencils are central, and \(h\asymp d/10\) after any integer compatibility adjustments. Let \(G\) retain the complement of the two free sets. The density in free links has no term touching both sets, and product Haar also factors. Every conditional child expectation of the central mark, including its own retained boundary links, is a function of its own incident fixed shell, by the same factorization. For \(Z_i=\beta(\Psi_i-\Psi(1))\) and \(U_i=E[Z_i\mid G]\), this gives the exact native identity
\[
 \operatorname{Cov}(Z_x,Z_y)=\operatorname{Cov}(U_x,U_y).
\]
The shell functions \(U_i\) are gauge invariant; no gauge identification between the two actual shells is needed to state the identity. It refers to the original compact law, not a Gaussian supposedly independent in different root gauges.

## A scale-relevant comparison with the actual harmonic energies

Let \(B_O,B_i\) be the original parent and child chart harmonic curvatures, with the child taken zero on its own bad boundary. Write \(M_O=\|H^{-4}\|B_O\|^2\|_2\), which tends to zero by equipartition plus interpolation with bounded higher moments. Let \(\rho_H=O(H^4\beta^{-1/5}+\beta^{-3/10}+\beta^{-1/2}+\text{exponential tails})\) dominate the two means' chart errors. We use the [matched-gauge nested proof](2026-12-04-actual-native-nested-harmonic-gauge.md) at individual faces uniformly in a fixed central fraction of each child. Here is the scale check. In parent coordinates, on its Gaussian approximation the child linear harmonic readout is restriction of \(B_O+(P_O-P_{I_i})Z_O\); \(P_O-P_{I_i}\) is the projector for the centered Gaussian innovation. Its single local diagonal is at most \(Ch^{-4}\) throughout the child core by the nested projector bound. Its fourth-moment norm is at most \(Ch^{-2}\). The upper **relative** density comparison transfers this nonnegative fourth moment to the true parent-law good cap up to a bounded factor; one must not add an unweighted total-variation error in place of that transfer. Boundary gauge transport gives the same projected BCH error \(Ch^2\beta^{-3/10}\) at every such face, using the inner harmonic interior estimate. For the original laws the bad-boundary and off-cap exceptions are paid in fourth moment: the union of the child and parent bad boundaries and parent off-cap event has exponentially small original probability on the qualifying clock, by the original chart and marked-face tails used in the nested proof. The chart-good harmonic vectors are polynomially bounded in β and the cavity sizes, the bad-boundary vectors are defined to be zero, and the Gaussian innovation off-cap also has a paid Gaussian moment tail. This is enough even after the fourth root. Only uniform one-face estimates are needed when averaging the core, not a simultaneous high-probability estimate over its faces.

This is a pointwise change to the actual child boundary-tree gauge followed by an annealed moment estimate, not taking a child conditional law in a parent gauge that depends on child links. Gauge recalibration at the child root changes only a common color rotation. Parent harmonic point norms in the child core are at most \(C\sqrt{M_O}\) in \(L^4\) by the parent interior estimate. Thus, uniformly over the fixed central fraction,
\[
 \|B_i(p)\|_4\le C(h^{-2}+\sqrt{M_O}+h^2\beta^{-3/10}+\text{exponential tails}).
\]
The covariance and root-gauge estimates invoke the same original charts, including their open-box interior constraints, as before; see [Chatterjee](https://arxiv.org/abs/1602.01222) for background on the Gaussian weak-coupling comparison technique, not as proof for these sources.

Choose \(d\to\infty\), \(d=o(H)\), with \(\epsilon_\beta d^8\to0\) for the [relative native covariance window](2026-12-05-native-relative-mesoscopic-inversion-tail.md), and also \(M_O d^4\to0\), \(\rho_H d^4\to0\). All controlling errors vanish, so a common slow sequence exists by taking the minimum of \(H^{1/2}\) and suitable positive inverse powers of those errors. For example take powers \(1/16,1/8,1/8\) for \(\epsilon_\beta,M_O,\rho_H\), respectively; ignore any exactly zero input. Then \(h\asymp d/10\) gives the uniform child core estimate \(\|B_i(p)\|_4=O(h^{-2})\). The known microscopic ceiling absorbs the gauge term \(h^2\beta^{-3/10}=O(h^{-2})\).

Use the **core** average \(\mathcal E_i' = h^{-4}\sum_{p\ {\rm in\ child\ core}}|B_i(p)|^2\). Minkowski gives \(\|\mathcal E_i'\|_2=O(h^{-4})\). On a strictly smaller core, deterministic interior harmonic mean and derivative bounds (see [Lawler–Limic, §6.3](https://math.uchicago.edu/~lawler/srwbook10.pdf#page=131)) use just this core average. The [staggered parity estimate](2026-12-04-actual-native-common-harmonic-energy-regression.md) therefore applies with \(\mathcal E_i'\) in place of the larger whole-cavity average. In detail, the even part of the stencil harmonic field differs from its constant four-face average \(b_i\) by \(O(h^{-2}\sqrt{\mathcal E_i'})\) and the odd part is \(O(h^{-1}\sqrt{\mathcal E_i'})\); inversion kills their mixed quadratic contribution. Constant-curvature compression of the selected source is \(I\). Hence
\[
 U_i=\kappa_i+E_i+O_{L^2}(h^{-6}+\rho_H),\qquad
 E_i=|b_i|^2,\qquad \|E_i\|_2+\|U_i-EU_i\|_2=O(h^{-4}).
\]
The shell-determined boundary-tree and bad-boundary criterion determine each child harmonic value; its squared norm is invariant under a common root color rotation. In particular the whole-child average, which also measures near-boundary noise, has not been incorrectly assumed to have this stronger rate.

## What cannot be dropped

The covariance error replacing both exact shell functions by their harmonic energies is \(O(h^{-4}(h^{-6}+\rho_H)+(h^{-6}+\rho_H)^2)=o(d^{-8})\). The true mesoscopic native result then yields
\[
 d^8\operatorname{Cov}(E_x,E_y)\longrightarrow36/\pi^4.
\]
The same positive coefficient holds **exactly at leading order** for \(\operatorname{Cov}(U_x,U_y)\). Because the centered norms of either pair are at most \(Ch^{-4}\), their correlations are bounded below by \(c(h/d)^8\), hence by a positive constant for the chosen comparable scales. Thus no estimate that makes these two shells asymptotically independent merely from the exact conditional decoupling of their interiors can work, even on the actual compact pages. A massless curl Gaussian has the same effect. This proves neither survival of the lower bound at fixed physical scales nor a failure of physical exponential clustering; the specified window is physically shrinking, and the exact stress source's running physical normalization is not paid.

A separate internal referee checked the conditional shell identity and nested-gauge qualifications. [Exact fixtures](verify-native-disjoint-shell-covariance.mjs) exercise 96 finite Markov factorizations and 120 centered-quadratic Wick identities; they do not simulate the Wilson law. The next decisive work is a quantitative mechanism at fixed physical distance for the retained shell law itself, rather than another attempt to get ambient mixing from independent interiors.
