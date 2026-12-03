# Adaptive exterior-response locality in the posterior covariance metric

The [spatial derivative tail](2026-12-01-local-neutral-bank-derivative-tail.md) handled fixed directions in Euclidean lattice norm. There is a different, genuinely adaptive bound for exterior directions, if the test is normalized in the **actual conditional covariance** metric. It also covers nonlinear exterior tests. This is not a temporal comparison.

Use the genuine two-bank slice law given \(s=G_-+G_+\). Let f be a bounded smooth neutral slice mark supported in S. Let D contain S, B be its one-plaquette exterior shell, \(O=D^c\), and \(d=d_D(S,\partial_{\rm in}D)\). Define
\[
m_D(s,X_O)=\mathbb E[f\mid s,X_O],\qquad m(s)=\mathbb E[f\mid s].
\]
From the [exterior interpolation proof](2026-12-01-local-bank-only-neutral-marks.md), *before* averaging over the actual exterior, the same local reference \(M_D^0(s)\) satisfies
\[
\|m_D-M_D^0\|_2
 \le \epsilon_D:=C\|df\|_\infty\sqrt{|B|}(2/3)^d+
 C\|f\|_\infty\sqrt{|D\cup B|e^{-c\beta}} .
\]
In particular the orthogonal projection property gives \(\|m_D-m(s)\|_2\le\epsilon_D\); one can replace \(M_D^0\) by the optimal full-bank mean on that side of the inequality.

## All normalized exterior directions, chosen after observing s

At each s the centered \(m_D-m\) is the projection of \(f-m\) onto centered functions of the exterior X_O. Consequently
\[
\sup_{Q=Q(s,X_O):\ \mathbb E[Q\mid s]=0,\ \mathbb E[Q^2\mid s]\le1}
  |\mathbb E[(f-m)Q\mid s]|^2
=\operatorname{Var}(m_D\mid s) .
\]
The pointwise maximizing choice is the normalized projection, or zero if that projection is zero; it is measurable. Integrating the right side gives at most \(\epsilon_D^2\). This holds for nonlinear predictions of the exterior as well as linear ones. It is an averaged, source-specific result, not a total variation comparison between general posterior laws.

Now let \(C_{OO}(s)\) be the covariance matrix of all exterior real quaternion coordinates conditional on s. Let \(V_O=\sqrt{\beta}\operatorname{Cov}_s(f,X_O)\) be the exact gradient with respect to the exterior portion of s. Take \(Q\) proportional to \(u(s)\cdot(X_O-\mathbb E[X_O\mid s])\) for any measurable adaptive real quaternion direction. Then even the **pointwise supremum before averaging** obeys
\[
\mathbb E\!\left[\sup_{u:\ \beta u^\top C_{OO}(s)u\le1}|u^\top V_O(s)|^2\right]
=\mathbb E[V_O^\top(\beta C_{OO})^{\dagger}V_O]
\le \epsilon_D^2 .
\]
The identity is finite-dimensional orthogonal projection, with null directions paired against zero. At any finite s, full support of the conditional Wilson density makes this covariance strictly positive on nonzero real linear combinations of link coordinates; the generalized inverse notation is not essential. No factor involving the number of exterior links occurs. The norm is exactly that of the normalized exterior score in the slice likelihood, not the raw Euclidean energy of a bank increment.

For clarity, if \(C\) is the full conditional matrix with interior block I (here I labels D) and exterior block O, and \(v=V/\sqrt\beta\), its full squared score projection splits as
\[
v^\top C^{-1}v =
v_O^\top C_{OO}^{-1}v_O+
(v_I-C_{IO}C_{OO}^{-1}v_O)^\top
 (C_{II}-C_{IO}C_{OO}^{-1}C_{OI})^{-1}
 (v_I-C_{IO}C_{OO}^{-1}v_O).
\]
The first term is now small on average for a source neighborhood of radius \(O(\beta)\), with an exponential-in-\(\beta\) bound up to polynomial prefactors in the local source norms. The second is the projection onto the interior linear scores orthogonalized against the exterior, not the same as naively truncating \(C^{-1}\). The algebraic split was checked in 128 positive two-block covariance fixtures; the actual-law bound follows from the exact exterior projection and interpolation, not the fixtures.

**Next test.** To use this in physical time one needs a bank transport whose **conditional score cost** \(\beta u^\top C_{OO}(s)u\) is controlled, or a dynamic estimate of the surviving interior score correlations. A generic Euclidean unit direction need not have small cost, particularly if it is chosen from the same random banks. Exterior locality does not by itself control how the source patch's successive bank fields remain coupled in the actual vacuum, and the weak-coupling error is not a bound at an arbitrarily strengthened physical normalization. No physical mass gap follows.
