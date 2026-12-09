# An actual Wilson rotor carries nonvacuum source weight into a shrinking physical Bohr band

December 9, 2026 UTC · Track A C/D1, compact anisotropic negative control. The four-edge open spatial square with Wilson temporal coupling has source weight at small positive frequencies **after the full original-period partition normalization**. The weight need not be carried by the vacuum or by finitely many low-spin transitions. A small but strictly positive genuine spatial plaquette interaction preserves the bound under an explicit scaling, so neither operator positivity, exact gauge invariance, nor boundedness of the local signal can by itself dismiss a populated neutral band. This is a comparator for the physical technique, not a 4D continuum calculation or the native stress tensor.

## Setting and main bound

On the physical slice space of the open square, tree gauge identifies the only loop with a conjugacy class of \(\mathrm{SU}(2)\). Its orthonormal character basis is \(\psi_n=\chi_n\) (integer highest weight \(n\ge0\)). Four independent Wilson temporal link convolutions and the actual gauge projection give the normalized kinetic transfer
\[
 K_b\psi_n=\lambda_n\psi_n,\qquad
 \lambda_n=\left(I_{n+1}(b)/I_1(b)\right)^4,\quad \lambda_0=1.
\]
The scalar site observable \(V=\chi_1/2\) is multiplication by the normalized fundamental plaquette trace. \(\|V\|=1\), and \(\langle\psi_{n+1},V\psi_n\rangle=1/2\) by the character product rule. Use the genuine Wilson spatial action \(T_{b,u}=e^{uV/2}K_b e^{uV/2}\), where \(u\ge0\); its top-normalized transfer is \(A=T_{b,u}/\|T_{b,u}\|\). Write ordered energies \(E_n=-a^{-1}\log\lambda_n(A)\), actual period \(L_a=Na\), and \(Z_N=\operatorname{Tr}A^N\). Gauge-invariant Hilbert-space and period conventions are the actual model's, not an auxiliary heat trace.

Consider a sequence \(a\downarrow0\), \(L_a\to L>0\), \(m=\sqrt{b/N}\to\infty\), \(u\ge0\), \(bu\to0\). In particular \(u=b^{-2}\) is strictly positive and allowed. For all sufficiently late pages the forward same-period positive-frequency measure of \(V\),
\[
 \mathcal W(I)=Z_N^{-1}\sum_{i,j:\ E_j-E_i\in I}e^{-L_a E_i}\,|\langle\psi'_j,V\psi'_i\rangle|^2 ,
\]
obeys
\[
 \mathcal W\big([1/(2L_a m),8/(L_a m)]\big)\ \ge\ e^{-5}/192 .
\]
The bound is already supplied by \(i=n,\ j=n+1,\ \lceil m/2\rceil\le n\le\lfloor m\rfloor\), with common physical energies bounded away from zero and infinity on this scale. Subtracting the mean or the exactly zero-frequency part cannot change these transitions. The symmetric thermal weight differs from the forward one by \(e^{-L_a\omega/2}\), uniformly tending to one there. This is a populated positive band, rather than a small individual entry or a contact contribution.

## Uniform Bessel control and actual Gibbs normalization

For \(R_k=I_{k+1}(b)/I_k(b)\), the following coarse Amos bounds suffice:
\[
 \operatorname{arsinh}((k+1/2)/b)\le -\log R_k\le
 \operatorname{arsinh}((k+1)/b),\qquad k\ge1.
\]
For completeness, the [Bessel recurrence and derivative identities](https://dlmf.nist.gov/10.29) give \(R_k'=1-(2k+1)R_k/b-R_k^2\). With \(g_c=b/(c+\sqrt{c^2+b^2})\), \(g_{k+1/2}\) is a strict supersolution and \(g_{k+1}\) a strict subsolution because \(g'_c/g_c=c/(b\sqrt{c^2+b^2})<1/b\). The small-\(b\) series separates them from \(R_k\); for the shared leading slope at \(c=k+1\), the subsolution's relative cubic correction is \(-b^2/(4c^2)\) versus \(-b^2/(4c(c+1))\) for \(R_k\). The scalar first-crossing argument gives the stated inequalities for all positive \(b\). See [Hornik–Grün](https://research.wu.ac.at/files/19822257/1-s2.0-S0022247X13005374-main.pdf#page=2) for the established richer ratio bounds.

For \(n\le\lfloor b\rfloor\), \(-\log\lambda_n=4\sum_{k=1}^n(-\log R_k)\ge n(n+1)/b\), since \(\operatorname{arsinh}x\ge x/2\) in the needed range. Past \(\lfloor b\rfloor\), each extra \(4(-\log R_k)\) is at least one, so the remaining terms are bounded by a geometric tail. Hence \(Z_{N,0}\le3m\) for \(m\ge4\). Conversely \(-N\log\lambda_n\le 2n(n+3)/m^2\le4\) for \(n\le m,\ m\ge4\), giving a linear lower bound on \(Z_{N,0}\). Every one of the displayed \(n\)'s therefore has unnormalized thermal weight at least \(e^{-4}\), while each individual Gibbs probability is only order \(m^{-1}\). The vacuum forward transition itself has weight \(1/(4Z_{N,0})\to0\).

The kinetic difference in lattice units is exactly \(a(E_{n+1}-E_n)=4(-\log R_{n+1})\). In the displayed band it is bounded above by \(4(m+2)/b\) and below by \(m/b\). The kinetic lower estimate \(n(n+1)/(ab)\) and upper estimate \(2n(n+3)/(ab)\) also give the indicated common physical energy bounds at such \(n\).

## Stability in the original interacting Wilson model

The nonzero eigenvalues of \(M K_b M\), \(M=e^{uV/2}\), are those of \(K_b^{1/2}M^2K_b^{1/2}\). Positive spectral comparison \(e^{-u}K_b\le K_b^{1/2}M^2K_b^{1/2}\le e^u K_b\) and min–max give multiplicative ordering bounds. After top normalization each log eigenvalue differs from the kinetic log eigenvalue by at most \(2u\), and \(Z_N/Z_{N,0}\in[e^{-2Nu},e^{2Nu}]\). In particular the full thermal comparison does not have an unbounded trace prefactor, since \(Nu=bu/m^2\to0\).

Also \(\|T_{b,u}-K_b\|\le e^u-1=o(1/b)\). On both observed ends \(n,n+1\), the nearest kinetic eigenvalue distance is at least \(e^{-8}/b\) eventually: use \(-N\log\lambda_n\le 8\) up through \(m+2\), and \(1-e^{-d}\ge1/b\) for \(d\ge2/b\) and large \(b\). By applying \(K_b-\lambda_n\) to the normalized \(T_{b,u}\)-eigenvector and projecting off \(\psi_n\), the orthogonal component is bounded by \(2(e^u-1)b e^8=o(1)\) uniformly. Thus after phases the entries stay at least \(1/4\) in modulus. The log-error costs at most \(4u/a\) in the physical difference, \(o(m/(ab))\), and yields the relaxed compact window above. Each of at least \(m/4\) transitions now carries weight at least \(e^{-5}/(48m)\) for sufficiently late pages, giving the stated result. No analytic eigenvector branch or dimension cutoff is needed.

## Scope and verification

This demonstrates concentration of finite-positive-frequency spectral weight in shrinking bands of an exact gauge-invariant Wilson comparator even with nonzero spatial coupling and true original-period thermal weighting. It is an **anisotropic, fixed spatial square** limit, not logarithmic isotropic lattice scaling, fixed physical spatial volume or full stress-trace normalization. The comparator is not claimed to satisfy the complete native Ward budget. It rules out obtaining inverse-frequency bounds for arbitrary bounded Wilson-neutral observables from locality or short-time calibration alone; a successful native argument must use a strictly stronger condition that excludes these populated low-difference bands. All existing Maxwell, logarithmically soft, hidden sector and source-normalization controls stay in force. The actual full stress trace, first inverse moment and mass gap remain open (no change to manuscript or publication status).

The [diagnostic](verify-wilson-thermal-rotor-collapsing-band.mjs) checks 61,743 ratio comparisons, 120 physical frequencies, and 24 each of full kinetic partition, band-weight and vacuum bounds across \(N=2,\dots,100\) test pages. It uses finite floating-point backward recurrence, not certified interval arithmetic or an interacting simulation. The interacting statement follows from the analytic positive transfer and operator-norm estimates above. Independent referee review is still pending.
