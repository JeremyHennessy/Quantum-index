# Original-period low-common-energy bridge gain from two finite-moment budgets

December 7 UTC · Track A C/D1. The [exact endpoint-balanced Wilson bridge](2026-12-06-wilson-balanced-bridge-low-common-energy.md) used a supremum for its balanced residual, which could cost the entire physical source normalization. The following comparison removes that supremum at the price of **two explicit finite-moment budgets**. It preserves the original transfer, thermal partition, both signed endpoints and the full residual. It controls low **common absolute energy**, not a near-degenerate high common-energy pair or the missing invariant trace moment. The required uniform moments of the normalized native residual are not proved here.

## Setting and the two different endpoint laws

Use the actual finite positive gauge-invariant Wilson transfer $A$ normalized at its Perron value, spacing $a$, and its reversible vacuum Doob kernel $P$. Set $\tau=ma$ for an actual $m$-step bridge, and original period $N>2m$, $Z_N=\operatorname{Tr} A^N$. Start from the exact endpoint-balanced $R$ of the earlier report (so $R(x,y)=R(y,x)$ and $\int P^m(x,dy)R(x,y)=0$); $h(x)+h(y)$ remains a separate part of the full signed source. At each finite Wilson regulator a bounded original mark gives a bounded exact residual; the point is not to use this bound uniformly. Let $K_S$ be the transfer insertion with endpoint multiplier $S$ on the ordinary $m$-step kernel. Use the vacuum conjugation consistently for multiplication and spectra.

Let $\mu_{N,m}$ be the actual original-loop joint law of endpoints $(X_0,X_m)$ of a block. Let $\pi_N$ be the one-slice original Gibbs marginal and
\[
 \widetilde\mu_{N,m}(dx,dy)=\pi_N(dx)P^m(x,dy).
\]
The latter is a hybrid law: one endpoint is thermal, and the return arc is replaced by the genuine vacuum Doob transition. It is generally **not** the same as $\mu_{N,m}$, nor the vacuum stationary edge law. For $p>2$ put
\[
 \mathcal M_p=\mathbb E_{\mu_{N,m}}|R|^p+
                \mathbb E_{\widetilde\mu_{N,m}}|R|^p .
\]
These are named inputs, not inferred from finite separated native correlators or from the vacuum edge interpolation. For two positive endpoint energies $E_i<E_j\le b$, let
\[
 {\cal W}_b(C)=Z_N^{-1}\!\!\sum_{E_i<E_j\le b}
       \lambda_i^{N-2m}|C_{ij}|^2,\qquad \lambda_i=e^{-a E_i}.
\]
Zero energy may be included at the lower endpoint; strictly equal transitions are excluded. Switching to both orientations changes a convention factor, not the bound.

## Balance after clipping, with no endpoint supremum

For any symmetric endpoint function $S$ define $q_S(x)=\int P^m(x,dy) S(x,y)$ and $D_S=K_S-M_{q_S}$. In the stationary vacuum edge law $\nu(dx,dy)=\pi(dx)P^m(x,dy)$,
\[
 \langle f,D_Sg\rangle
 =\tfrac12\mathbb E_\nu[S(\overline f(X)-\overline f(Y))(g(Y)-g(X))].
\]
This follows by expanding all four terms, using reversibility and the symmetry of $S$. In particular $D_R=K_R$. The subtraction matters: the clipped piece of a balanced function is not necessarily balanced. It is not added as a hypothetical time-spanning source; it is an exact algebraic splitting of the actual one.

Take $S=R\,\mathbf1_{|R|\le H}$ and $T=R-S$. The rank-free prior endpoint increment estimate, applied to the displayed difference identity, gives
\[
 {\cal W}_b(D_S)\le e^{2\tau b}(1-e^{-\tau b})^2 H^2.
\]
Indeed the operator norm compressed to $E\le b$ is at most $(1-e^{-\tau b})H$. Sum low squared row norms against $\lambda_i^N/Z_N$ of total at most one, using $\lambda_i^{-2m}\le e^{2\tau b}$. No count of eigenvectors or comparison of heat traces enters.

For the tail, use all rows and columns for $K_T$, but only low rows for the zero-step multiplication term:
\[
\begin{split}
 {\cal W}_b(K_T)&\le
 Z_N^{-1}\operatorname{Tr}(A^{N-2m}K_T^2)
 =\mathbb E[T(X_0,X_m)T(X_m,X_{2m})]
 \le \mathbb E_{\mu_{N,m}} |T|^2,\\
 {\cal W}_b(M_{q_T})&\le e^{2\tau b}
 Z_N^{-1}\operatorname{Tr}(A^N M_{q_T}^2)
 \le e^{2\tau b}\mathbb E_{\widetilde\mu_{N,m}}|T|^2.
\end{split}
\]
The first loop expectation is at the **same original period**; the two endpoint marks are adjacent, which is why a genuine tail moment is required. The trace is nonnegative by self-adjointness, and the last step uses Cauchy–Schwarz and stationarity of the loop. The second bound uses conditional Jensen in the exact $P^m$ law with the actual thermal $x$ marginal. Neither estimate silently changes the thermal partition, inserts a low source-free Gibbs probability, or invokes a model-wide coincident four-source norm as if it were a separated test.

Now $K_R=D_S+K_T-M_{q_T}$, and $|T|^2\le H^{-(p-2)}|R|^p$. Triangle inequality for the positive spectral weighted norm, or the three-term inequality, gives
\[
 {\cal W}_b(K_R)\le 3e^{2\tau b}
 \big[(1-e^{-\tau b})^2H^2+H^{-(p-2)}\mathcal M_p\big].
\]
For $\mathcal M_p>0,b>0$ choose $H=\mathcal M_p^{1/p}(1-e^{-\tau b})^{-2/p}$. The zero-source case follows from the actual loop full support, and there are no unequal pairs with both energies zero. In particular
\[
 \boxed{{\cal W}_b(K_R)\le
 6e^{2\tau b}(1-e^{-\tau b})^{2-4/p}\mathcal M_p^{2/p}.}
\]
At $p=4$ this is a linear common-energy smallness in $\tau b$ with no bare supremum. Higher finite moments give powers approaching two; they do not give a detuning exponent. The estimate holds for the actual Wilson bridge and, by the same proof, other positive reversible transfers, so it cannot by itself imply mass generation.

## Scope, adverse controls and what to test next

The original low-common-energy improvement is now conditional on a precise pair of **thermal and hybrid** budgets. Do not infer the hybrid moment from the original loop moment, print a small $R$ by replacing the normalization, or combine this gain with a nonexistent cancellation of the endpoint component. The earlier positive four-state near-degeneracy at nonzero common energy still survives: $b$ is then bounded away from zero, so this estimate says nothing as the detuning tends to zero. A gapless Maxwell comparison can also share the bridge algebra. Rare-event amplification remains possible if the normalized $\mathcal M_p$ grows. The next decisive input is a bound for the actual retained physically normalized residual in these two laws (or another mechanism that pays its tail without the hybrid law), followed separately by control of its endpoint part and high common energies. No inverse-5/2 invariant moment, mass gap, manuscript change or native source identification is claimed.

[Verification script](verify-wilson-balanced-bridge-finite-moment-gain.mjs) independently computes loop/hybrid laws, the stationary difference form, original-period spectral row weights and the finite-moment upper in a reversible finite comparison. This is an algebra test, not simulation of a continuum or independent mathematical peer review.
