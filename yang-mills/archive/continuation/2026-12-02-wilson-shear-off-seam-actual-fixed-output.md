# Separated physical sources and actual plateau descendants do not inherit the raw seam divergence

December 2, 2026 UTC. Following the [actual Wilson shear obstruction](2026-12-02-wilson-local-grid-shear-raw-obstruction.md), this controls a true bounded, fixed-output nonlinear descendant in one complete plateau, paired with separated normalized bare sources. It does not control a descendant with ancestry crossing the seam.

Use the exact same compact bare shear Phi at terminal level N and its transformed law mu^Phi=(Phi^(-1))_*mu on the native torus. Conditional on a bare input U use the original full native site/bond rules and central noise through all levels to the chosen fixed level m. Let H(U)=E[O|U] for a bounded actual output reading at m; O may include its fixed physical scaling. The complete deterministic ancestry, including all possible tag choices and fallback routes, has the [previous terminal-uniform support bound](2026-12-02-conditional-finite-range-for-deep-paired-wilson-history.md). Require that entire set of bare links, including seam endpoint margins, to lie strictly within one plateau of shift s0, where s0=0 or a_N in the y direction. Then

    H(Phi^(-1) U) = H(tau_(-s0) U)

as functions of U, because both bare fields agree on that entire ancestry. Pathwise equality holds if the same seeds are used for the two relevant histories, or after integrating them as above. No assumed translation by a coarse mesh, fixed selector choice, replica action bound, or comparison of raw densities is involved. One can use more than one output in this statement only if the union of their full supports qualifies for the same plateau.

Let A=F G be the actual product of signed real normalized bare packets used in the remote comparison. Their stencils may each occupy a different complete plateau of respective shifts s_F,s_G; they must both have fixed clearance from seams, and all four source/reflected supports must remain mutually separated on the negative side of an independent complete orthogonal reflection relative to the original output ancestry. Equivalently handle finitely many already admissible signed terms by linearity. A sheared-law mixed expectation equals

    E_mu[F(tau_(-s_F) U) G(tau_(-s_G) U) H(tau_(-s0) U)].

The actual bare Wilson law is translation invariant, so change bare variables by tau_(-s0). This moves the shifts entirely to the sources, separately by s0−s_F and s0−s_G. In particular if the signed packets and O are all in the same plateau the mixed pairing is *exactly* unchanged. Otherwise the test is a fixed signed packet product difference with relative shifts at most one terminal mesh.

Apply actual reflection Cauchy on the fixed remote geometry and the [compact family of divided four-point tests](2026-12-02-actual-block-grid-translation-signed-stability.md), now parameterized by two bounded relative shift vectors divided by a_N. After the native fixed-volume mesh convergence and then selected-period limit it yields

    limsup_(p selected) limsup_N
      |E_(mu^Phi)[A O]−E_mu[A O]| / a_N <= C ||O||_infty .

Both expectations include the same actual conditional descendant law on their respective bare inputs. The constant depends on fixed source shapes, supports and output geometry, not on the number of blocking stages. The finite divided tests are supported away from all coincidences and seam crossings in the required records; the reflection inequality never uses a raw coincident signed-source norm. The argument allows prescribed seam choices varying with the regulator if they retain all the same clearances and one plateau per required support. It does not give a jointly uniform p,N result, an estimate for a relative ratio to a disappearing mixed signal, or a statement about a field-dependent seam.

Thus there is a genuine full-record/physical-observable distinction at arbitrary refinement: raw (even some positive-cut-tilted) affinities vanish exponentially, yet these actual remote normalized readings are stable. It is **not** evidence that configurations important to sources crossing the seam can be ignored. The correct next spatially varying comparison must estimate the entire influence of the true seam inside the ancestry, or abandon this geometry. This result neither excludes Maxwell / coherent-flux / neutral soft and hidden-state controls nor establishes cutoff convergence of the unmodified chain or any mass gap. Independently checked internally; not a formal certification.
