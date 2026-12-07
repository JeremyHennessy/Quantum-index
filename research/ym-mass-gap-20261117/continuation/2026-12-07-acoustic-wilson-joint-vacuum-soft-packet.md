# Actual compact Wilson strip: a nonzero soft vacuum packet on the growing strip clock

December 7 UTC · C/D1. In the [joint compact window](2026-12-07-acoustic-wilson-joint-compact-vacuum-window.md), a literal bounded local action sees nonzero positive spectral weight at lattice energy of order $h^{-1}$, of order $h^{-4}$ in the original measure. The rescaled spectral measure is computed, including the first nonzero atom. This is an actual compact *vacuum* benchmark on a graph-dependent clock, not a statement about the original finite thermal period, a four-dimensional physical source or a physical mass threshold.

## Exact transfer reduction and joint comparison

At interior $i=i(h)$ with $i/h\to u\in(0,1)$ take $f_\beta=\exp[-\beta(1-\operatorname{Re}U_i)]$ and center against the actual vacuum. Let $A_\beta=T_\beta/\|T_\beta\|$, $\psi_\beta$ the positive unit vacuum, and $\mu_{\beta,h}$ the positive spectral measure in energy $E=-\log\lambda$ of $(f_\beta-\langle f_\beta\rangle)\psi_\beta$ under $A_\beta$. The source and vacuum are gauge invariant; the unprojected calculation therefore gives the actual invariant-sector measure. Zero transfer eigenvalues, if any, correspond to infinite energy and do not affect the finite-energy statement.

The previous result gives unnormalized operator error $O_g(\beta^{-1/3})$, Gaussian top lower bound $e^{-C_gh}$ and vacuum-vector error $O_g(\beta^{-1/4})$. After normalization $\|A_\beta-A_G\|\le C_g e^{C_gh}\beta^{-1/3}$, by the operator difference and the top-value difference. On the same chart the bounded sources agree to polylog times $\beta^{-1/2}$ on the ball; its Gaussian vacuum tail is negligible, so the two centered unit-vacuum insertions differ in norm by $O_g(\beta^{-1/4})$. These insertions have norm at most one. For $0<t_-<t_+<\infty$, the bilinear covariance at any integer time up to $t_+h$ differs by at most the two insertion errors plus $t_+h$ times the normalized operator difference, by the telescoping power identity for contractions. In particular the error is $o(h^{-4})$ uniformly over $n/h\in[t_-,t_+]$ when $h\le c_g\log\beta/\log\log\beta$. This uses the true compact vacuum and actual time powers, not an ordered limit in which growing-time errors were omitted.

## Gaussian calculation at that clock

Conjugate the Gaussian transfer by its ground vector. In each sine mode the resulting Markov transition is Gaussian with stationary variance $v_k=\sqrt g\sin(\theta_k/2)/\sqrt{1+g\sin^2(\theta_k/2)}$ and one-step correlation $q_k=\exp[-2\operatorname{arsinh}(\sqrt g\sin(\theta_k/2))]$, $\theta_k=\pi k/h$. This follows either by completing the square in the one-mode kernel times the ground function, or its Mehler expansion (first Hermite eigenvalue $q_k$). The three colors are independent. For $n/h\to t>0$ the per-color covariance and local variance are
\[
 c_h(n)=\frac2h\sum_{k=1}^{h-1}v_k q_k^n\sin^2(i\theta_k),\qquad d_h=c_h(0).
\]
For all $k<h$, $v_k\le C_g k/h$ and $-\log q_k\ge c_g k/h$, so dominated convergence applies to $h^2c_h(n)$ by $C k e^{-c t_- k}$. Setting $\alpha=\pi\sqrt g$ gives $h^2c_h(n)\to L_u(t)=\alpha\sum_{k\ge1} k\sin^2(\pi ku)e^{-\alpha tk}$. Independently $d_h\to d=(1/\pi)\int_0^\pi v(\theta)d\theta=(2/\pi)\arctan\sqrt g$: the nonoscillating part is a Riemann sum, and the remaining Dirichlet oscillation tends to zero by bounded variation and the interior fraction condition. The Taylor expansion of the determinant formula for the two bounded marks gives
\[
 h^4\operatorname{Cov}(f(0),f(n))\ \longrightarrow\
 B_g L_u(t)^2,\qquad B_g=\frac{3}{2(1+d)^5}.
\]
The mean-square subtraction is essential: the full two-variable Laplace transform is $[(1+d_h)^2-c_h(n)^2]^{-3/2}$ and the product of the means is $(1+d_h)^{-3}$. This establishes the same limit for the original compact action by the source-scale error above.

## Positive spectral weight, not absence of hidden states

Push the measure by $E\mapsto hE$ and multiply its mass by $h^4$. Its Laplace transforms converge at every $t>0$ to $B_g L_u(t)^2$. To avoid integer-rounding issues, squeeze real powers between integer powers with relative time differences $O(1/h)$ and use positivity of the centered-source measure and continuity of the limit. For any $t_0>0$ the exponentially damped measures are uniformly finite and tight, since their mass above $R$ is at most $e^{-t_0 R/2}$ times the uniformly bounded transform at $t_0/2$. The transforms determine every weak subsequential limit: push by $x\mapsto e^{-x}$, use convergence of nonnegative integer moments including total mass, and polynomial density on $[0,1]$. Undo damping on compact intervals. The unique limiting locally finite measure is
\[
 B_g\alpha^2\sum_{m\ge2}\left[\sum_{k=1}^{m-1}k(m-k)\sin^2(\pi ku)\sin^2(\pi(m-k)u)\right]\delta_{\alpha m}.
\]
In particular, every fixed band about $2\alpha$ of radius less than $\alpha$ carries original mass $(B_g\alpha^2\sin^4(\pi u)+o(1))h^{-4}$, and each compact interval below $2\alpha$ has $o(h^{-4})$ weight. Neither statement excludes much lighter physical states with little or no overlap. Neither provides inverse-moment domination near zero, even in this benchmark. The $h$ clock is an auxiliary finite-graph acoustic zoom, not restored four-dimensional physical units. Moreover the same leading mechanism is Gaussian; it is a mandatory negative control against calling this a mass-generation result.

288 numerical consistency checks: finite sine powers against both closed and series limits, exact-form determinant and independent regrouping of the positive spectral weights. These checks are numerical, not an independent compact simulation. Next priority: a source-sensitive interacting estimate in fixed physical geometry or manuscript structural rank; do not spend further batches on variations of this jointly microscopic vacuum window unless it removes a specified physical obstacle.

[Verification script](verify-acoustic-wilson-joint-vacuum-soft-packet.mjs).
