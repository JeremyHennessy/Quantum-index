# A repeated pendant Wilson connection: exact conditional heat crossover

December 5, 2026 UTC. Track A/C. Base 41362420ff0516d68baca9f22948c0cb6e7f0d81. The [one-hit pendant rule](2026-12-05-wilson-pendant-pulse-relative-normalization.md) stops at two pulses on the same face. If exactly one of its two crossing tracks is private, its elimination can instead be computed at all pulse strengths while leaving the other track in an arbitrary active background. This distinguishes long repeated attachments that still cancel from short repeats that cannot be neglected uniformly. It is not a decay theorem for the interacting neutral core.

## Conditional two-time elimination on the original period

Keep all side histories and all crossing tracks but \(X\) fixed. \(X\) enters exactly two pulse faces, on the same face at times \(0,d\), \(1\le d\le N/2\), and occurs in no source or other activated factor. The shared neighbor \(Y\) and both sides may have arbitrary background Wilson interactions. Write \(Q_j=L_jY_jR_j^{-1}\) in the actual earlier temporal frames. The normalized pulse factors on the private link are \(f_{g_j}(Q_jX_j^{-1})\), \(f_b(u)=e^{b\operatorname{Re}u}/a_0(b)\), where \(a_0(b)\) is the probability-Haar integral. Use \(k_\beta=f_\beta\) for each free kinetic step.

The exact conditional factor in the opened comparison is the central convolution
\[
B_d(Q_0Q_d^{-1})=(f_{g_0}*k_\beta^{*d}*f_{g_d})(Q_0Q_d^{-1}).
\]
Indeed integrate two pulse kernels against Haar \(X_0\) and the actual transition on the shorter arc for \(X_d\). Centrality and inversion symmetry give the convolution in these orientations. This is standard group convolution, not a claim of a new heat kernel. The actual factor on the original period differs relatively by at most \(\rho_d=(1+\epsilon_{N-d})/(1-\epsilon_{N-d})\) and its reciprocal, with \(\epsilon\) the [uniform twisted-kernel estimate](2026-12-03-wilson-interface-charged-period-tail-and-spectator-cancellation.md). Only \(X\)'s long arc is bounded above and below by its constant mode, and the original twisted normalizer of \(X\) is included. The bounds hold pointwise after multiplication by positive full-strength pulses. No kernels in \(Y\)'s background were opened. Replacing the actual full conditional factor by \(B_d\) changes the normalized retained law by density factors \(\rho_d^{\pm2}\); there is no extensive partition ratio.

## Full pulse strength: the sharp cancellation clock

At \(g_0=g_d=\beta\) the result is precisely \(k_\beta^{*m}\), \(m=d+2\). For \(\beta\to\infty\), with the complementary-period error tending to zero, this factor becomes uniform over all retained histories if and only if \(m/\beta\to\infty\). Sufficiency follows from \(\kappa_n(\beta)\le(1+3/(2\beta))^{-n}\) and the uniform character series tail
\(\|k_\beta^{*m}-1\|_\infty\le\epsilon_m\). Necessity follows because the fundamental Fourier multiplier is \(\kappa_1(\beta)^m\), which cannot vanish on a bounded \(m/\beta\) subsequence. This is a statement about uniform cancellation over arbitrary retained backgrounds and histories; a specific background concentrated on some twists could be less sensitive. The \(Q\) values used in the sup test are accessible on the compact positive support, e.g. vary \(Y_0,Y_d\) with side histories close to identity.

More precisely if \(m/\beta\to s\in(0,\infty)\), fixed-order Bessel asymptotics ([DLMF §10.40.1](https://dlmf.nist.gov/10.40.E1)) give
\[
\kappa_n(\beta)=1-\frac{n(n+2)}{2\beta}+O_n(\beta^{-2}),\qquad
k_\beta^{*m}(g)\ \longrightarrow\ \sum_{n\ge0}(n+1)e^{-s n(n+2)/2}\chi_n(g)
\]
uniformly. The same geometric bound with \(m/\beta\) bounded away from zero dominates the whole series. This heat time comes from the crossing-link convolution; it is not a physical Hamiltonian energy. On fixed physical pages with logarithmic coupling and both time arcs of order \(a^{-1}\), the repeated pendant attachment can be removed at superpolynomial relative precision. Several eligible private long double attachments can be removed sequentially by the pointwise product sandwiches; the resulting log error sums the individual short- and long-arc kernel errors. This requires that every eliminated track be private at its elimination and that the retained probe have an independently supplied absolute source norm.

## Short repeats can have exponentially nonconstant weight

For adjacent times \(d=1\), the pointwise contrast of the exact auxiliary factor obeys
\[
\lim_{\beta\to\infty}\frac1\beta\log\frac{k_\beta^{*3}(1)}{k_\beta^{*3}(-1)}=\frac32 .
\]
To see this, write the unnormalized convolution as integration over two Haar variables with a third step fixed by their product. At target \(1\) the maximum sum of the three real parts is \(3\). At target \(-1\), their geodesic angles obey \(\theta_1+\theta_2+\theta_3\ge\pi\); reducing to total angle \(\pi\) can only increase the cosine sum. For total \(\pi\), \(\sum_i\cos\theta_i=1+4\prod_i\sin(\theta_i/2)\le3/2\) by concavity of \(\log\sin\), with endpoints by continuity. Three common-axis increments of angle \(\pi/3\) attain equality and multiply to \(-1\). The elementary Laplace principle on finite product Haar gives each rate; the three normalization factors cancel in the ratio. The original-period contrast has the same rate when the complementary relative error tends to zero. This proves a real obstruction to **uniform** removal of short repeats, not a claim that the exact compact field visits the extreme twists with nonnegligible probability. Such exceptional configurations have to be paid in the true source-weighted law.

The new result removes long-return spectators without requiring that the retained background be weak. It does not remove short repeated tracks, dense neutral paths, or control the complete physically normalized source. Any longer proof stage must estimate averaged interaction at those short times, not argue from the auxiliary heat clock alone.

Separate internal referee checked conditional orientation, the twisted ring, the heat limit and rate \(3/2\). The [fixture](verify-wilson-repeated-pendant-heat-crossover.mjs) performs 13,824 exact convolution checks on a finite unit-quaternion group and 18,721 numerical angle-grid checks. They support, not replace, the analytical compact SU(2) proof.
