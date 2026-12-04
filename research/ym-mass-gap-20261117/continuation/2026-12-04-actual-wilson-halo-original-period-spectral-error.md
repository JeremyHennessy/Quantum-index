# Explicit Wilson loop halos preserve all bounded original-period windows

December 4, 2026 UTC • Track A C/D1 • base `44b7c7fd99e1a181bcfbf5256d98d69e6f6a2072`.

The [explicit halo reduction](2026-12-04-actual-wilson-loop-exterior-halo-reduction.md) transfers separated covariance at fixed physical times. An antipodal self-pair of the difference gives a **norm** estimate in the original physical transfer. In particular there is no recovery of frequencies from noisy time samples. The comparison is on qualified finite isotropic Wilson pages, for the loop probes and exact exterior deficit only.

## Same-period positive self-pair

Use the same genuine 12-link support, its full complement E, true conditional mean f_t, and explicit free-end halo v_t over 2R steps. The free-end Haar integral is unchanged. With D_t=H_t−v_t, both halos are E-measurable, so at t=0 and s=floor(N/2),

    Cov(D_t,D_s)=E Cov(H_t,H_s|E)+Cov(f_t−v_t,f_s−v_s).

This is the ordinary conditioned covariance identity exactly, without any Gaussian substitution. The [conditional column estimate](2026-12-04-actual-wilson-complete-loop-column-screening.md) and L² halo error ε give the absolute bound C exp(−c floor(N/2))+ε², uniform over the nonlinear probe parameter (and for L_ext). Use 4R<floor(N/2)*2−1 and the prior nonaliasing conditions, so the two slabs each fit across their common arcs.

Take the symmetric positive Wilson transfer T on the physical gauge-invariant space ([Lüscher](https://bib-pubdb1.desy.de/record/396349)), with common original partition function Z=Tr(T^N). For a real path mark F supported on a slab of 2R steps, write B_F for the integrated kernel with split endpoint spatial weights, as in T. The endpoint gauge projection is retained; all measures are original Wilson inside the slab. A constant one mark inserts T^(2R), so exact original-period centering is represented by B_F−E(F)T^(2R). One slice multiplication at the slab center inserts T^R M_F T^R. The slotted v is a real reflection-even path mark: reversal interchanges the auxiliary integral's two free ends and inverts the oriented temporal connectors and reverses the product, leaving all plaquette weights and the scalar central mark unchanged. The same holds for H and the centered D. Consequently all three centered kernels are self-adjoint. Bounded marks and finite compact pages suffice for these integrated kernels and traces; no negative powers of T are used.

Put m=floor(N/2)−2R and n=ceil(N/2)−2R. With B_D understood centered, the original covariance is exactly Z⁻¹Tr(B_D T^m B_D T^n). In the T eigenbasis it is a nonnegative sum Z⁻¹Σᵢⱼ λᵢ^m λⱼ^n |(B_D)ᵢⱼ|². Since the squared entries are symmetric, pair (i,j) and (j,i) and use the arithmetic–geometric mean; this bounds below the balanced norm

    Z⁻¹ ||T^b B_D T^b||²_HS,    b=(m+n)/4=N/4−R.

For even N this is an equality even when b is a half-integer, with no fractional step inserted in the path integral. For odd N it is a one-sided bound, still on the original N-step page. Thus the error in the balanced packet is at most C exp(−c floor(N/2)/2)+ε. With β=O(log(1/a)), N a bounded away from zero and R a sufficiently large fixed multiple of log(1/a), it is O(a^q) for every fixed preassigned q. No averaging of physical periods or extension of limit order is used.

## What is transferred and what is not

Apply any entrywise multiplier √wᵢⱼ, 0≤wᵢⱼ≤1, in this very same physical transfer eigenbasis. The Hilbert–Schmidt contraction and reverse triangle inequality bound the difference of the square roots of the two selected weights by the same O(a^q). This includes sharp and moving joint endpoint windows or Bohr frequency windows in vacuum-relative physical energies, because the spectral variables are unchanged. For the original H packet the inserted T^R on each side combines with the balancing power to give T^(N/4) M_(H−EH) T^(N/4)/√Z, exactly its usual physical transfer packet. For v one uses the balanced slab kernel and does not assert there is a bounded slice operator obtained by unpadding; this would require uncontrolled inverse powers. For distinct source packets a bounded window mixed pairing is controlled only with the other packet's paid norm.

An accurate approximation of window weight does not cap the halo weight. No inverse-moment estimate follows merely by summing over infinitely many shrinking windows, no full native trace identification is made, and the proof does not force a threshold even for the loop channel. A gapless comparator can also localize a mark accurately but retain slow ambient correlations. The next needed input is an interacting upper bound for the explicit halo packet in the original low-frequency windows.

Based on an independent internal check of the even-period identity and the original conditioned-covariance argument. [Exact finite fixture](verify-actual-wilson-halo-original-period-spectral-error.mjs) verifies 2,688 padding, trace, mask, and odd-period domination identities with symmetric marks that need not commute with T. Not deployed, not peer review, no frozen-manuscript edit.
