# Localized toron tube suppression is uniform in the retained exterior

December 4, 2026 UTC · Track A / C–D1 · reviewed base `a9f1eaebc125db11449b5f1970e16baa0ae00a0d`. The [rooted gauge-orbit estimate](2026-12-04-wilson-toron-rooted-gauge-orbit-tube.md) used a rotation extending across a whole time circle. This note localizes it to a fixed physical time slab, or to a bounded block in both the third and time directions, and proves conditional suppression with the outside fields held fixed. It still concerns a narrow **specified toron tube**, not typical neutral fluctuations or an exterior-covariance estimate for the full source.

## 1. A fixed physical support with a strict negative action margin

Keep directions 1 and 2 on unit physical circles. Write \(B=2\pi\), \(w\) for the prior theta weight, and \(\chi\) for the seam-cutoff in direction 1. Denote the negative of its 12-plane quadratic action Hessian by \(\mu=-\int w(\chi'^2-4B\chi^2)\), and the charged direction's squared \(L^2\) link mass by \(M=2\int w\chi^2\). For the Dirichlet trial \(\chi=\sin(\pi x_1)\), with \(r=e^{-\pi/4}\), these are
\[
 \mu=B(1+r)-\tfrac{\pi^2}{4}(1-r),\qquad M=(1+r)/2 .
\]
In particular \(\mu-\pi^2 M=B(1+r)-\frac{\pi^2}{4}(3+r)>0\): use \(r>1/3\) and \(\pi<22/7\) in \(8(1+r)>\pi(3+r)\). Both quantities and the strict inequality persist after \(H^1_0\) approximation by a fixed smooth compactly supported \(\chi\). The relevant quantity here is the Hessian, twice the action coefficient of the quadratic flow parameter.

Multiply the seam-safe charged direction by a real time cutoff \(\xi\) supported in a unit interval. This adds orthogonal curvature components in planes 41 and 42. At the undeformed toron the Hessian is exactly
\[
 -\mu\int \xi^2 + M\int |\xi'|^2 .
\]
The Dirichlet sine in the unit interval has quotient \(\pi^2\). Smooth compactly supported approximation preserves a fixed negative margin. Alternatively take separate cutoffs in \(x_3,x_4\), each in a width-two interval: the sum of the two quotients is arbitrarily close to \(\pi^2/2\), and the product test again has strictly negative Hessian. The finite support has fixed clearance from the relevant boundaries. Directions 1 and 2 remain periodic and the seam cutoff is retained; this is not compact support in a contractible four-dimensional ball.

As before, by continuity a fixed open color neighborhood \(\Gamma\) and small \(|t|\le t_0\) retain a strict negative margin. The original Wilson plaquette expansion on the fixed affected region has uniform \(C^2\) error \(O(a)\) for these smooth bounded shifts, as in the [fixed-chart calculation](2026-12-04-wilson-near-flat-toron-negative-direction.md). The sup-link perturbation estimate costs \(Ca^{-2}\) times the maximum error in the changed plaquette neighborhood: every second derivative has two \(O(a)\) generator factors and \(O(a^{-4})\) faces are affected. With fixed sufficiently small \(\eta>0\), the damped lattice Hessian is thus \(\le-\kappa\) for all fine meshes in a radius-\(\eta a^2\) tube, independently of the unchecked exterior.

## 2. Conditional law, rooted interior tree, and unaffected boundaries

Let \(\mathcal B\) be the internal vertex set of a physical slab containing that support with clearance: all vertices in directions 1 and 2, and either all in direction 3 with an interval in time, or two intervals in directions 3 and 4. Fix **all links with neither endpoint in \(\mathcal B\)**. Links crossing from the internal vertex set to the complement remain integrated. Their inclusion is important: a restoring gauge transformation supported on internal vertices need not fix them. The retained exterior is otherwise arbitrary.

Root a tree of the internal graph with paths in order \(2,1,3,4\), taking no wraps along the tree and using straight paths within the two slab intervals. The reference toron is identity on that tree. Conditional on the fixed exterior, transform all active links to rooted tree coordinates. After integrating the original tree links, the conditional reference is product Haar on all remaining active links, including crossing links, with the exact standard conditional Wilson action. This follows as before by conditioning on tree links and using invariance under the resulting fixed left/right maps; the restoring gauge equals identity outside the internal vertices and leaves every conditioned link fixed.

Define \(\mathcal T_a(\mathcal B)\) by requiring only the *internal* reduced off-tree links to be within \(\eta a^2\) in sup-link distance of a common conjugate of the reference toron. It puts no restrictions on crossing links. It is invariant under original gauge transformations, since the reduced internal links transform only by common root conjugation. In a fixed root-color contrast, apply the localized link rotations to the identity-tree coordinates. The perturbed tree entries are deterministic. Restore the tree by a deterministic gauge on \(\mathcal B\), identity outside. On each active off-tree link this is a fixed left/right multiplication. Hence the exact map preserves reduced Haar and the given exterior; restoration also preserves the Wilson action. All plaquettes directly changed by the rotations are strictly internal at fine mesh. In particular, arbitrary crossing and exterior values cannot invalidate the negative-Hessian estimate.

For each fixed color parameter, the two signed Haar moves lower the action by at least \(\kappa t_0^2/2\) on the corresponding Hessian event, giving the same probability comparison in the actual conditional partition. On the rooted tube a set of color choices of Haar mass at least \({\rm Haar}(\Gamma)\) works; average their actual conditional event probabilities. Uniformly for the fixed exterior just described,
\[
 \mathbb P_\beta\!\left(\mathcal T_a(\mathcal B)\mid\text{exterior}\right)
 \le p_a=\min\{1,\,2\,{\rm Haar}(\Gamma)^{-1}e^{-\beta\kappa t_0^2/2}\}.
\]
No mesh-dependent color discretization and no externally imposed matching at the physical slab boundary enter.

## 3. What is paid for a separated source

If a source factor \(F\) is restricted to this tube, the part of its conditional mean due to this sector has
\[
 \big\|\mathbb E[F\,1_{\mathcal T_a}\mid\text{exterior}]\big\|_2
 \le p_a^{1/2}\|F\,1_{\mathcal T_a}\|_2.
\]
It is conditional Cauchy–Schwarz. A remote exterior-measurable marker can then be paired against it at its actual \(L^2\) cost. No bound on the normalization of the native source is assigned and no estimate is obtained for the complementary, potentially typical near-flat sectors. The gain is \(e^{-c\beta}\), not arbitrary mesh-power suppression on logarithmic running. It controls this specific part of a retained mean, not the original physically normalized stress trace.

Separate internal review confirmed the action Hessian versus quadratic coefficient, strict cutoff margin, interior face support, conditional Haar reduction and restoration at crossing links. [Fixture](verify-wilson-toron-local-conditional-tube.mjs) passed 23,787 interval, margin and boundary checks. This is an analytic conditional result, not Monte Carlo, external peer review, or an infrared bound for typical fields.
