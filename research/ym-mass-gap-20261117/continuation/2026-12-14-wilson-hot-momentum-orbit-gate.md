# Exact cubic-orbit gate and hot thermal price for the moving Wilson plateau

December 14, 2026 UTC · Track A C/D1 · exact base 81f9c0efa221ec23f8b9dfb7810f541028f789b7. Full compact SU(2) Gauss space and original period. An exact finite-regulator symmetry separation and an ordered-hot relative upper, not generic spectral nondegeneracy or a calibrated continuum result.

**Advance.** On even cubic Wilson tori a moving charge of odd total lattice parity has no exact equal-energy pairs **enforced by translations and cubic point-group momentum symmetry**. At any nonzero charge the input momenta that can participate in these symmetry-enforced pairs occupy at most \(94/L\) of the Brillouin zone. For the actual source-weighted hot Wilson law, input translation sectors become equidistributed at each fixed torus, including for the unbounded literal signed mark. Hence the symmetry-enforced contribution to the total original mark weight obeys the same relative upper after the ordered hot limit. This shrinks the source of the earlier reflection-protected plateau. Equal energies across different cubic orbits remain wholly unbounded by this argument.

## 1. An exact geometric selection rule

Use the original time-continuum Wilson Hamiltonian \(A_h=h^2K+zW\) in \(BH\)-units, at fixed original period \(B\). On a cubic torus \(\Lambda_L=(\mathbb Z/L)^3\) the full Gauss projection, \(A_h\) and its Gibbs weight respect spatial translations and signed permutations of the spatial axes. The exact selection statement in this section holds at every \(h,z>0\), also for the corresponding original Wilson transfer at positive time spacing. Let \(E_p\) be the spatial translation projector labeled by lattice momentum \(p\in(\mathbb Z/L)^3\) (physical angle \(2\pi p/L\)). For a complex Fourier observable \(J_k\) of charge \(k\), \(E_q J_k E_p\) vanishes unless \(q=p+k\), with sign convention \(U_xJ_kU_x^{-1}=e^{2\pi i k\cdot x/L}J_k\). For real sine/cosine measurements apply the same rules to their two charge components; distinct charges are orthogonal in the thermal trace.

Spatial symmetry can relate energies at \(p\) and \(Rp\) for \(R\) a signed permutation. This includes reflection pairs in the [actual earlier nonzero-momentum plateau witness](2026-12-10-wilson-nonzero-momentum-plateau.md). Define the larger admissible input set
\[
 \mathcal M_k=\{p:\ p+k=Rp\pmod{L}\ \text{for some signed permutation }R\}.
\]
It includes every symmetry-related pair, whether its source matrix element is nonzero or not. No spectral nonresonance enters its definition. On even \(L\), the sum of the three coordinates mod two is well-defined, and signed permutations preserve it. Thus \(\mathcal M_k=\varnothing\) if \(\sum_i k_i\) is odd. The previous witness uses \(q=2k\) from \(p=-k\) to \(p'=k\) and is consistent with this restriction.

For arbitrary \(L\) and nonzero \(k\), the identity rotation has no solutions. Each other \(R\) has a nonzero matrix entry in \(R-I\) of magnitude one or two. Fixing the other two momentum coordinates, one row gives at most two solutions for that coordinate (a linear equation modulo \(L\)). Hence
\[
 |\mathcal M_k|\le \min(L^3,94L^2).
 \tag{1}
\]
This deliberately loose union allows overlaps across symmetries; no multiplicity of the energy eigenspace occurs here. Gauge transformations are identity on physical states. Moving a plane defining an ordinary electric center-flux transformation by translation changes it by central gauge transformations on the intervening slab; it does not provide a translation-momentum shift in this physical space. Antiunitary spatial conjugation of momentum gives \(p\mapsto-p\), already in the displayed orbit. We do **not** assert that these exhaust all dynamical or accidental degeneracies.

## 2. Momentum-sector trace of the unchanged original source

Now use the declared ordered hot limit \(h\downarrow0\) at fixed torus and fixed \(z>0\), followed only afterwards by spatial comparison. For \(J_{k,h}\) use the original literal signed cell with its edge/corner weights, or its electric part \(T_{k,h}\) as a separate diagnostic. At \(k\ne0\) these already have zero thermal mean. Write \(\rho_h=e^{-A_h}/Z_h\) and \(B_h=\rho_h^{1/2}J_{k,h}^\dagger J_{k,h}\rho_h^{1/2}\). It is positive trace class, commutes with translations, and \(\operatorname{Tr}_{G}(E_p B_h)\) is exactly the nonnegative forward source weight with input translation \(p\), **including** any equal-energy contribution. No Bohr filtering or division by a marked signed expectation is used.

We claim that for each fixed finite lattice,
\[
 \operatorname{Tr}_{G}(E_p B_h)\longrightarrow
 \frac{1}{L^3}\int |j_k|^2\,d\pi_{\rm cl}
 \quad\text{for every }p ,
 \tag{2}
\]
where \(j_k\) is the corresponding complete literal classical source in the [actual Gauss-reduced hot Gibbs law](2026-12-14-wilson-hot-gauss-dynamics.md). This is source-weighted equidistribution of the **input** sector, not a claim that the marked source has zero transfer momentum or that its energy spectrum is spatially flat.

Here are both gates of the trace. First make the same two-sided smooth energy cutoff \(q_M(A_h)J_{k,h}q_M(A_h)\) as the established hot-clock proof. That proof bounds unbounded kinetic marks by the energy column norm and pays both high input/output legs in thermal Hilbert–Schmidt norm, with the original denominator. By factoring differences of the two squared source operators, Cauchy–Schwarz on these Hilbert–Schmidt factors gives a trace-norm error \(O(M^{-1}+e^{-M/8})\) at fixed graph; multiplying by a translation \(U_x\) of norm one does not enlarge it. The same source extends from real to complex weights by linearity of the two component bounds. At fixed smooth cutoff, the positive marked operator before dividing by \(Z_h\) is an invariant semiclassical pseudodifferential product with compact physical energy, and rank \(O_M(h^{-d_{\rm red}})\) on the actual Gauss space, from the same fixed-graph heat trace bound. Its equivariant trace against positive smooth configuration multiplication converges, after normalizing by \(Z_h\), by [Küster–Ramacher Theorem 3.1](https://arxiv.org/pdf/1508.03540#page=14) to the actual reduced trace with the compactly cut source symbol. Cutoffs may later be removed as in the original proof; no control uniform in the spatial graph has been inserted.

Second, for \(x\ne0\) the set of quotient positions fixed by that translation has zero reduced position measure. Indeed fixed positions would make the normalized trace of each specified plaquette equal to the trace of its translated plaquette. Pick an elementary plaquette with a distinct translated link set (true on these tori). The difference is a nonzero real analytic function of the link variables: choose a link in the first set but not the second and change it from identity. Its zero set has product-Haar measure zero. The principal position law is absolutely continuous with respect to Haar with the actual determinant density from the hot-clock construction; orbit singularities are a null set for the reduced measure, not assumed absent. Thus the claimed quotient fixed set is null.

For a direct trace proof, choose a compact regular subset away from these fixed quotient positions carrying all but arbitrarily small **marked** reduced mass. Cover it by finitely many gauge-invariant smooth bumps \(\chi_j\), whose compact supports and their \(x\)-translates are disjoint upstairs; arrange \(\sum_j\chi_j^2\le1\) and equality on that compact set. Such bumps lift from the Hausdorff principal quotient where \(U\) and its translated orbit are separated. For the cut marked operator \(B\), which commutes with \(U_x\), cyclicity gives
\[
 \operatorname{Tr}_G(U_x\chi_j^2 B)
 =\operatorname{Tr}_G\!\big[U_x(U_x^{-1}\chi_j U_x)B\chi_j\big].
\]
The two separated multipliers sandwich the compact-energy pseudodifferential product constructed upstairs without inserting the Gauss projector in its kernel, so the latter operator has \(O_M(h^m)\) norm for every fixed \(m\) by off-diagonal smoothing. The rank of the cutoff product bounds the rank of this sandwich. Taking \(m\) large and using \(Z_h\asymp h^{-d_{\rm red}}\) for the unnormalized numerators shows that its normalized trace vanishes. No assertion about a globally free quotient or a kernel for the product on an orbit singularity is required. For \(\chi_{\rm bad}=1-\sum_j\chi_j^2\), positivity and Hilbert–Schmidt Cauchy–Schwarz give
\[
 |\operatorname{Tr}_G(U_x\chi_{\rm bad}B)|
 \le\bigl(\operatorname{Tr}_G(\chi_{\rm bad}B)
          \operatorname{Tr}_G(U_x\chi_{\rm bad}U_x^{-1}B)\bigr)^{1/2}.
\]
The cutoff \(B\) commutes with translations, so the two factors are equal. Its normalized bad mass can be made arbitrarily small by the positive marked equivariant trace limit. Therefore the normalized twisted trace tends to zero for every nontrivial \(x\). The ordinary trace tends to the classical mass. Finite Fourier inversion of the translation projector now proves (2); then let \(M\to\infty\) at the fixed graph. Fixed-set heat-trace localization is classical (compare [Donnelly](https://gdz.sub.uni-goettingen.de/download/pdf/PPN235181684_0224/PPN235181684_0224.pdf#page=170)); the argument here separately pays Gauss singularities, the real Wilson translation and the actual mark's two thermal legs.

## 3. What is paid and what is not

Let \(\mu^{\rm orbit}_{0,h}(J_k)\) be the **part** of the exact equal-Bohr mass with input and output momenta in the same ordinary cubic orbit. Positivity gives
\[
 \mu^{\rm orbit}_{0,h}(J_k)\le
          \sum_{p\in\mathcal M_k}\operatorname{Tr}_G(E_p B_h).
\]
For odd parity this is exactly zero even before the limit. Combining (1)–(2) gives after the ordered hot limit, at each torus,
\[
 \limsup_{h\downarrow0}\mu^{\rm orbit}_{0,h}(J_k)
 \le \min(1,94/L)\int |j_k|^2\,d\pi_{\rm cl}.
 \tag{3}
\]
In particular if the total original mark mass has a nonzero classical limit, its **fraction** attributable to same-orbit exact coincidences is \(O(L^{-1})\). For the native electric diagnostic normalized in spatial \(\ell^2\), the [actual Gauss variance and Laplacian mean estimate](2026-12-14-wilson-hot-kinetic-annulus.md) give an absolute \(O(L^{-1})\) bound under its \(\|\mathfrak D f\|_1\) guard, so in this restricted diagnostic the absolute amount tends to zero as well. For the complete signed stress, no volume-uniform total-mass bound is assumed: relative (3) must not be read as an absolute vanishing claim. At \(k=0\) \(\mathcal M_0\) is the whole Brillouin zone, and the separate rest plateau is unaffected.

As a falsifier of the proposed general inference, a gapped independent-cell periodic quantum model can have an odd momentum charge entirely at zero physical frequency: take local occupation density Fourier components of a commuting sum of site energies. Each occupation commutes with that Hamiltonian even at \(k\) of odd total parity. These exact input/output momenta belong to **different** ordinary cubic orbits. This is not a Wilson counterexample; it shows that equidistribution and a vacuous ordinary orbit gate do not rule out cross-orbit energy coincidences. Free Maxwell, log-soft spectra and hidden states also remain compatible with relative suppression of the ordinary orbit contribution. The finite-group counting gives neither h-versus-volume uniformity, a bound on near coincidences, nor an inverse-5/2 moment. It does not identify the hot classical zero atom with the limit of quantum atoms.

**Decision.** Do not infer the moving plateau from the earlier reflection witness, or get rid of it by subtracting total energy. A decisive next test must measure or control **cross-orbit resonances** in the actual compact theory or instead bound the original calibrated positive-frequency sector directly. Genericity of energy labels is not proved; no universal nondegeneracy or ergodicity hypothesis is used. Main, frozen manuscript status, external referee and mass-gap claims are unchanged.

[Independent enumeration](verify-wilson-hot-momentum-orbit-gate-2026-12-14.mjs) checks 6,292,560 cubic momentum images, 131,089 nonzero charges, 6,276,096 even-torus parity cases, 32 weighted-sector fractions and five deliberately accidental cross-orbit plateaux. It does not numerically simulate the Gauss-weighted hot trace.
