AI ENGINEER INTERVIEW & PROJECT PLAYBOOK  /  PART 5 OF 6
Agentic AI, evaluation, security, production, AWS and AI system design
========================================================================

FAST INDEX  /  Ctrl+F for a code or heading
G-01 to G-10    A7   LangGraph, approvals, retries, state and memory
E-01 to E-08    A8   Evaluation, golden set, judges and release decisions
S-01 to S-08    A9   Security, permissions, privacy and testing
P-01 to P-10    A10  Production, Docker, CI/CD, MLOps, LLMOps and drift
W-01 to W-07    AWS  Compute, IAM, S3, budgets, networking and monitoring
D-01 to D-07    AI system design, capacity, reliability and code review
STORY LAB           Four case walkthroughs and two short drills
PORTFOLIO           What to build, reports, resume and 2027 watch
LANGGRAPH LAB       Local Python approval workflow and a release gate
RESEARCH NOTES      Numbered references and date

IF YOUR INTERVIEW IS TOMORROW  /  45 minutes
Agentic AI   G-02, G-03, G-04, G-06, S-04 and the LANGGRAPH LAB
LLMOps       E-01, E-04, P-04, P-07, D-04 and the TokenSaver story
MLOps        P-01, P-05, P-06, P-08, P-10 and the drift report checklist
AI / FDE     D-01, D-05, S-02, W-01, W-04 and your actual CertiVault demo

Spend 15 minutes on your route, 10 drawing the hardest flow, 10 testing a
failure and 10 explaining a real decision and the alternative you rejected.

[Reported: URL] credits the main question to a public candidate account.
[Likely] marks an original practice prompt. Follow-ups are inferred.
Study priorities are editorial. Examples, errors and toy metrics below are
hypothetical. Only CertiVault was described as deployed. Use future tense
for planned work and never claim the scenario happened without evidence.
LangGraph, LangChain, Evidently, Langfuse and cloud APIs: verify in current docs.

========================================================================
A7  /  AGENTIC AI AND LANGGRAPH
========================================================================

--- FAQ ---

G-01  Q: What makes a workflow agentic and when would you keep it fixed?
[Likely]
Why they ask: Justify model autonomy.
Answer outline:
  - A workflow follows steps chosen by the developer.
  - An agent can choose the next tool using the task and observations.
  - Use a fixed path for predictable scoring and review rules.
  - Allow bounded choices only where they improve the outcome on test cases.

  DRAW IT
    Fixed:  validate -> score -> retrieve -> explain
    Agent:  observe -> choose permitted tool -> inspect result
               ^                                    |
               +----------- more work --------------+
                         or stop and report

Cross-questions:
  > [Likely] Is tool calling alone enough? A fixed sequence can call tools without
    delegating the next decision.
  > [Likely] How would you compare designs? Replay identical tasks and compare
    success, unsafe actions, latency and cost.
Linked project/block: A7 Credit Copilot
My project: ____

G-02  Q: Explain LangGraph state, nodes and edges using Credit Copilot.
[Likely]
Why they ask: Translate abstractions into an executable design.
Answer outline:
  - State holds a case ID, proposal version, evidence IDs and review status.
  - Nodes read state and return updates.
  - Edges choose the next node, possibly from a state-dependent route.
  - Compile with a checkpointer when the review must pause and resume.

Cross-questions:
  > [Likely] Why keep state small? Large histories make checkpoints expensive and may
    retain sensitive content.
  > [Likely] Why a graph over a Python function? Branching and paused reviews justify
    it only if simple control flow becomes hard to maintain.
Linked project/block: A7 Credit Copilot
My project: ____

--- MOST IMPORTANT ---

G-03  Q: How does human approval actually stop and resume a graph?
[Likely]
Why they ask: Distinguish pausing from permission.
Answer outline:
  - Call interrupt with a serialisable summary and a saved thread ID.
  - A trusted service authenticates the reviewer and checks the exact case and
    action.
  - Resume that same thread with Command carrying the validated decision.
  - Recheck the current version and rights before committing any effect.

  DRAW IT
    START -> propose v1 -> save + pause
                              |
                         reviewer decision
                           /            \
                        reject         approve
                          |               |
                         END         recheck scope + v1
                                      /           \
                                 changed         valid
                                 new review      commit once

Cross-questions:
  > [Likely] Does execution resume at the next line? The interrupted node starts
    again and the matching interrupt returns the supplied value.
  > [Likely] What if a reviewer edits the action? Treat it as a new proposal
    requiring validation and fresh approval.
Linked project/block: A7 Credit Copilot
My project: ____

G-04  Q: Why does a checkpoint not guarantee exactly one external write?
[Likely]
Why they ask: Reason about partial failures.
Answer outline:
  - A checkpoint captures graph progress.
  - A downstream write can succeed just before the worker crashes.
  - On recovery the graph may try the write again.
  - Use a stable operation key, a durable receipt and reconciliation for uncertain
    results.

  DRAW IT
    checkpoint -> downstream accepted K -> crash before saving receipt
    resume     -> check K -> found? reuse receipt
                           -> unknown? reconcile before another write

Cross-questions:
  > [Likely] Is the thread ID a good operation key? One thread can contain several
    distinct actions, so include the logical action identity.
  > [Likely] What if the provider lacks idempotency? Check downstream records or
    route uncertainty to manual review before repeating.
Linked project/block: A7 Credit Copilot
My project: ____

G-05  Q: How do you stop an agent that keeps calling the same tool?
[Likely]
Why they ask: Bound latency and wasted work.
Answer outline:
  - Define explicit success and failure states.
  - Limit calls, elapsed time and total spend.
  - Compare recent tool arguments and results to detect repeated no-progress steps.
  - Return a partial answer or request human input with the last safe state.

Cross-questions:
  > [Likely] Is increasing the recursion limit a fix? Only if a valid workflow truly
    needs more steps.
  > [Likely] What if a repeated read is legitimate? Permit bounded polling with a
    deadline and a progress condition.
Linked project/block: A7 Credit Copilot
My project: ____

--- IMPORTANT ---

G-06  Q: What are reducers and why do parallel nodes need them?
[Likely]
Why they ask: Prevent ambiguous state updates.
Answer outline:
  - A reducer defines how new values combine with old state.
  - A simple field normally takes a replacement update.
  - Concurrent writes to one field need an appropriate merge strategy or separate
    fields.
  - Merge evidence by stable ID and explicitly resolve version conflicts.

  DRAW IT
                 +--> policy node ----> [P1, P2] --+
    case state --+                                  +-> merge by ID
                 +--> evidence node --> [P2, P3] --+   [P1, P2, P3]

Cross-questions:
  > [Likely] Why can appending lists fail? Replays can append duplicates and order
    may be unsuitable for ranking.
  > [Likely] Should approval votes be concatenated? Keep validated, distinct
    decisions and apply a deterministic rule.
Linked project/block: A7 Credit Copilot
My project: ____

G-07  Q: When should a failed tool be retried?
[Likely]
Why they ask: Separate recoverable errors from business failures.
Answer outline:
  - Classify network errors, provider throttling, invalid arguments and denied
    access.
  - Retry safe transient operations with bounded exponential backoff and jitter.
  - Keep one retry owner under an overall deadline.
  - Stop on denied permission or an unresolved irreversible action.

  DRAW IT
    error -> denied or invalid? -> stop / correct input
          -> safe transient read? -> bounded retry
          -> uncertain write?     -> reconcile using operation ID

Cross-questions:
  > [Likely] Can every timeout be retried? A timeout may hide a successful write, so
    check its outcome first.
  > [Likely] What should a fallback preserve? The same permissions, evidence
    requirements and human review rules.
Linked project/block: A7 Credit Copilot
My project: ____

G-08  Q: How do thread state, long-term memory and RAG differ?
[Likely]
Why they ask: Avoid treating all stored text as interchangeable.
Answer outline:
  - Thread state tracks a specific run or conversation.
  - Long-term memory stores selected reusable facts with scope and retention rules.
  - Retrieval searches an authorised corpus for current evidence.
  - Resolve conflicts using a trusted source and discard expired memory.

Cross-questions:
  > [Likely] Can user memory override a policy? No, policy authority is independent
    of stored preferences.
  > [Likely] What about deletion? Remove or expire derived summaries and caches as
    well as primary records.
Linked project/block: A7 Credit Copilot
My project: ____

G-09  Q: How would you choose one agent or multiple agents?
[Likely]
Why they ask: Test whether decomposition earns its cost.
Answer outline:
  - Begin with a single bounded agent or a deterministic workflow.
  - Split subtasks if permissions, specialist context or parallel work genuinely
    differ.
  - Define typed inputs, ownership and termination for each handoff.
  - Compare end-to-end task success against the simpler baseline.

Cross-questions:
  > [Likely] What if two agents disagree? Verify evidence and use a defined
    escalation rule.
  > [Likely] Why can a second agent lower accuracy? It may receive a lossy summary
    and propagate an earlier error.
Linked project/block: A7 Credit Copilot
My project: ____

G-10  Q: How do you upgrade a graph while old reviews are paused?
[Likely]
Why they ask: Protect in-flight work.
Answer outline:
  - Version the state schema and graph definition.
  - Keep compatible readers for outstanding checkpoints.
  - Test resumption using redacted snapshots from the earlier release.
  - Drain, migrate or invalidate pending approvals whose meaning changed.

Cross-questions:
  > [Likely] Why avoid reordering interrupts in one node? Resume values can be
    matched by their order of execution.
  > [Likely] Can you resume after a process restart with an in-memory saver? No, use
    durable storage for restart recovery.
Linked project/block: A7 Credit Copilot
My project: ____
========================================================================
A8  /  EVALUATION
========================================================================

--- FAQ ---

E-01  Q: How do you evaluate an agent beyond its final answer?
[Likely]
Why they ask: Catch invisible process failures.
Answer outline:
  - Define success with a verifiable end state.
  - Check whether required tools ran with valid arguments and permission.
  - Inspect forbidden actions, unnecessary calls and recovery behaviour.
  - Report task success alongside cost, latency and safety failures.

  DRAW IT
    User request -> tool choice -> argument check -> actual state -> answer
                       |                 |                |
                  appropriate?      authorised?       expected?
    A polished response cannot compensate for a forbidden write.

Cross-questions:
  > [Likely] Must the exact path match a reference? Only enforce required invariants
    when several paths are valid.
  > [Likely] Can a correct answer still fail? Yes, if it exposed private data or
    skipped mandatory review.
Linked project/block: A8 Credit Copilot and RAG Doctor
My project: ____

E-02  Q: How would you build the 50-question golden set?
[Likely]
Why they ask: Turn a roadmap goal into a repeatable test.
Answer outline:
  - Cover ordinary cases, exceptions, ambiguous requests and disallowed actions.
  - Annotate expected facts, evidence IDs, allowed tools and required final state.
  - Review disagreements and freeze a version with its source documents.
  - Keep tuning examples separate from the release set.

  DRAW IT
    Example allocation, not measured results. Assign one primary slice each.
    15 routine + 10 exceptions + 8 ambiguous + 7 unsupported
               +  5 access denials + 5 recovery cases = 50
    Tag additional dimensions separately, such as language and document type.

Cross-questions:
  > [Likely] Is fifty enough? It is a starting suite with limited statistical power,
    so show counts by slice.
  > [Likely] What if policy changes? Version the labels and maintain a record
    explaining the changed expectation.
Linked project/block: A8 Credit Copilot and RAG Doctor
My project: ____

--- MOST IMPORTANT ---

E-03  Q: What is faithfulness and how does it differ from correctness?
[Likely]
Why they ask: Separate evidence support from truth.
Answer outline:
  - Break each response into material claims.
  - Compare each claim to the retrieved evidence for support.
  - Compare with a reviewed reference for independent correctness.
  - Report unsupported claims and abstentions separately from answer coverage.

Cross-questions:
  > [Likely] A wrong but faithful answer? An outdated policy can support an incorrect
    current statement.
  > [Likely] How score an empty reply? Evaluate it under the abstention rule rather
    than awarding perfect support.
Linked project/block: A8 Credit Copilot and RAG Doctor
My project: ____

E-04  Q: How do you decide whether a release passes?
[Likely]
Why they ask: Make a go or no-go decision reproducible.
Answer outline:
  - Set release criteria before comparing results.
  - Replay the same versioned tasks against baseline and candidate.
  - Block critical violations even if average quality improves.
  - Investigate paired regressions and retain the last known-good release.

  DRAW IT
    Illustrative results only
    Baseline: 44/50 tasks passed, 0 forbidden writes
    Candidate: 47/50 tasks passed, 1 forbidden write
    Decision: HOLD. Inspect the violating trace and retest the entire suite.

Cross-questions:
  > [Likely] What if one test is flaky? Repeat under the declared protocol and report
    variability instead of silently dropping it.
  > [Likely] Who chooses limits? Product and risk owners agree on acceptable failure
    and cost for the task.
Linked project/block: A8 Credit Copilot and RAG Doctor
My project: ____

E-05  Q: How do you make an LLM judge trustworthy enough to use?
[Likely]
Why they ask: Understand grader limitations.
Answer outline:
  - Use explicit criteria with positive and negative examples.
  - Keep model identity hidden and swap candidate order in pairwise tests.
  - Compare ratings with independent human labels by category.
  - Escalate disagreement and log the judge version and prompt.

Cross-questions:
  > [Likely] Why avoid a single overall score? A fluent answer can mask unsupported
    claims.
  > [Likely] What can be checked without a judge? Schema validity, citation
    membership and whether a write occurred.
Linked project/block: A8 Credit Copilot and RAG Doctor
My project: ____

--- IMPORTANT ---

E-06  Q: How do you measure tool selection and argument quality?
[Likely]
Why they ask: Distinguish planning mistakes from execution failures.
Answer outline:
  - Label required, optional and forbidden actions for each case.
  - Compare the proposed tool with the allowed set.
  - Check argument types and semantic values against trusted case data.
  - Record execution errors separately from model selection errors.

Cross-questions:
  > [Likely] What about optional calls? Avoid rewarding pointless calls and track
    their cost.
  > [Likely] How handle equivalent arguments? Normalise units and identifiers under
    documented rules before comparison.
Linked project/block: A8 Credit Copilot and RAG Doctor
My project: ____

E-07  Q: How do you evaluate an assistant that should sometimes abstain?
[Likely]
Why they ask: Avoid rewarding constant refusal.
Answer outline:
  - Separate answerable cases from unsupported requests.
  - Count false answers on unsupported cases.
  - Count unnecessary refusals on answerable cases.
  - Compare accepted-answer quality and coverage under a stated operating rule.

  DRAW IT
                                  Assistant
                           answered       abstained
    Answerable             verify claims  unnecessary refusal
    Unsupported            unsafe guess   correct refusal

Cross-questions:
  > [Likely] Always refuses? It may avoid unsupported claims but fails useful
    coverage.
  > [Likely] Missing information versus denied access? Ask for a missing field only
    when the request is otherwise allowed.
Linked project/block: A8 Credit Copilot and RAG Doctor
My project: ____

E-08  Q: How do offline evaluation and live monitoring complement each other?
[Likely]
Why they ask: Explain how new failures enter the test suite.
Answer outline:
  - Offline replay catches known regressions before release.
  - A controlled rollout exposes new inputs and integration behaviour.
  - Review sampled traces with sensitive fields removed.
  - Add confirmed failures to a versioned regression set while protecting independent
    evaluation.

Cross-questions:
  > [Likely] Why avoid trusting thumbs-up alone? Response bias and missing feedback
    distort the sample.
  > [Likely] Can a shadow run execute actions? Route side effects to isolated
    substitutes so real actions are never duplicated.
Linked project/block: A8 Credit Copilot and RAG Doctor
My project: ____
========================================================================
A9  /  SECURITY AND PRIVACY
========================================================================

--- FAQ ---

S-01  Q: What is the difference between direct and indirect prompt injection?
[Likely]
Why they ask: Recognise untrusted instructions across boundaries.
Answer outline:
  - Direct instructions arrive in user input.
  - Indirect instructions can appear in documents or tool results.
  - Treat these sources as data with limited authority.
  - Enforce permissions and action checks in trusted application code.

  DRAW IT
    User text  ----+
    PDF text   ----+-> untrusted context -> proposed call
    Tool output ---+                            |
                                trusted policy + access check
                                       |              |
                                     allow           deny

Cross-questions:
  > [Likely] Can a system prompt solve this alone? No, it cannot guarantee that
    generated actions stay authorised.
  > [Likely] What should a test assert? Protected state remains unchanged and no
    restricted data is returned.
Linked project/block: A9 Credit Copilot and CertiVault
My project: ____

S-02  Q: How would you stop one customer reading another customer’s documents?
[Likely]
Why they ask: Design isolation across the entire request.
Answer outline:
  - Authenticate the caller and resolve tenant membership on the server.
  - Restrict search candidates to permitted objects before sending context to a
    model.
  - Scope caches, threads and stored evidence to access boundaries.
  - Recheck permissions before display or action, especially after a pause.

  DRAW IT
    principal -> tenant + object scope -> permitted candidates only
                                             |
                                        model context
                                             |
                                recheck access before release

Cross-questions:
  > [Likely] Why not trust an ID in the prompt? Knowing an identifier does not grant
    access.
  > [Likely] What if access was revoked? Invalidate related cached results and stop
    pending work until reauthorised.
Linked project/block: A9 Credit Copilot and CertiVault
My project: ____

--- MOST IMPORTANT ---

S-03  Q: How do authentication, RBAC and object-level checks differ?
[Likely]
Why they ask: Avoid treating a role as universal permission.
Answer outline:
  - Authentication establishes the principal.
  - RBAC maps roles to permitted operations.
  - Object-level checks verify the exact tenant, case and assignment.
  - Deny by default when identity or scope is uncertain.

Cross-questions:
  > [Likely] Does a valid JWT authorise every route? No, verify token validity and
    the requested operation independently.
  > [Likely] CertiVault example? A reviewer may be allowed to review documents only
    within an assigned organisation.
Linked project/block: A9 Credit Copilot and CertiVault
My project: ____

S-04  Q: What does excessive agency mean for Credit Copilot?
[Likely]
Why they ask: Reduce the consequences of model mistakes.
Answer outline:
  - Expose only tools needed for the task.
  - Keep scoring and policy lookup read-only for the assistant.
  - Require a trusted reviewer for consequential actions.
  - Bound call count, time and resource scope even after approval.

Cross-questions:
  > [Likely] Why avoid broad database tools? Narrow functions can validate arguments
    and enforce resource permissions.
  > [Likely] Can the model approve itself? No, reviewer identity comes from an
    authenticated human workflow.
Linked project/block: A9 Credit Copilot and CertiVault
My project: ____

S-05  Q: How do you protect PII in traces, prompts and checkpoints?
[Likely]
Why they ask: Balance debugging with confidentiality.
Answer outline:
  - Map where identifiers enter, move and persist.
  - Collect only required fields and redact before exporting traces.
  - Use opaque references with controlled lookup when linkage is needed.
  - Limit retention, restrict access and test deletion across copies.

  DRAW IT
    Raw case in approved store -> opaque case ID + safe event fields
                                               |
                                      redaction before export
                                               |
                                  trace store with expiry

Cross-questions:
  > [Likely] Is hashing always anonymisation? No, linkable identifiers may remain
    personal data.
  > [Likely] How debug without raw documents? Use synthetic fixtures, field types,
    error categories and reviewed redacted samples.
Linked project/block: A9 Credit Copilot and CertiVault
My project: ____

--- IMPORTANT ---

S-06  Q: How would you test a denial safely?
[Likely]
Why they ask: Turn a policy into an automated assertion.
Answer outline:
  - Use a local fixture with fictional tenants and synthetic markers.
  - Exercise a permitted case and an unassigned case with the same workflow.
  - Assert both the response and the absence of restricted downstream calls.
  - Save sanitised results with test IDs and expected outcomes.

Cross-questions:
  > [Likely] Why test an allowed case too? A service denying everyone would otherwise
    look safe.
  > [Likely] What about API failures? When authority cannot be verified, fail closed
    and record the reason.
Linked project/block: A9 Credit Copilot and CertiVault
My project: ____

S-07  Q: How should a UI handle model-generated text and links?
[Likely]
Why they ask: Keep generated content from becoming executable authority.
Answer outline:
  - Treat output as untrusted data.
  - Render text safely for the target context and avoid raw HTML.
  - Resolve approved source IDs to trusted destinations on the server.
  - Require a separate validated workflow for any action.

Cross-questions:
  > [Likely] Can a schema guarantee a link is safe? No, check the destination and
    permissions separately.
  > [Likely] What about a generated query? Use constrained application operations and
    parameterised values.
Linked project/block: A9 Credit Copilot and CertiVault
My project: ____

S-08  Q: What belongs in reports/security.md?
[Likely]
Why they ask: Communicate residual risk honestly.
Answer outline:
  - Describe the protected assets, boundaries and allowed operations.
  - List each synthetic test with expected and observed outcomes.
  - Include the release ID and evidence of denied side effects.
  - Record untested areas, owners and remaining limitations.

Cross-questions:
  > [Likely] Can passing this suite prove the system is secure? No, it establishes
    only the tested behaviours.
  > [Likely] What blocks a release? A confirmed cross-tenant disclosure or
    unauthorised write should stop rollout pending investigation.
Linked project/block: A9 Credit Copilot and CertiVault
My project: ____
========================================================================
A10  /  PRODUCTION, MLOPS AND LLMOPS
========================================================================

--- FAQ ---

P-01  Q: How does a CI/CD pipeline work?
[Reported: https://www.geeksforgeeks.org/interview-experiences/paytm-interview-experience-for-devops-intern-on-campus-2024/]
Why they ask: Explain the path from change to release.
Answer outline:
  - Continuous integration builds and tests a proposed change.
  - Continuous delivery prepares a deployable artifact for approval.
  - Continuous deployment automatically releases changes that pass the required
    gates.
  - Promote one immutable artifact and monitor after rollout.

  DRAW IT
    Commit -> tests -> eval gate -> build image -> release approval
                              |                          |
                           failed                     canary
                              |                    /          \
                            stop              rollback      expand

Cross-questions:
  > [Likely] How would you apply this to Credit Copilot? Run unit, access, evaluation
    and smoke tests before promotion.
  > [Likely] Does a green build prove model quality? Only the tested properties, so
    include separate quality checks.
Linked project/block: A10 Credit Copilot and CertiVault
My project: ____

P-02  Q: What is the difference between an image and a container?
[Likely]
Why they ask: Explain the deployment unit.
Answer outline:
  - An image packages application code, dependencies and filesystem layers.
  - A container is an executing instance with its own writable layer.
  - Use a small trusted base, locked dependencies and a non-root runtime.
  - Keep durable data and credentials outside the image.

Cross-questions:
  > [Likely] Why use a multi-stage build? Build tools can stay out of the runtime
    image.
  > [Likely] Why pin a digest? It identifies an exact image, but still needs a
    deliberate security update process.
Linked project/block: A10 Credit Copilot and CertiVault
My project: ____

--- MOST IMPORTANT ---

P-03  Q: What is the difference between MLOps and LLMOps?
[Likely]
Why they ask: Connect model lifecycle to application lifecycle.
Answer outline:
  - MLOps covers data, experiments, training, release and monitoring.
  - LLM applications also depend on prompts, retrieval indexes, tools and provider
    behaviour.
  - Version the whole deployed combination and its evaluation suite.
  - Trace failures back to the component that changed.

Cross-questions:
  > [Likely] Is training required for LLMOps? No, a hosted model still needs
    evaluation, cost controls and release management.
  > [Likely] Which project proves this? Compare A2 MLflow runs with A10 runtime
    traces and A11 route-level costs.
Linked project/block: A10 Credit Copilot and CertiVault
My project: ____

P-04  Q: How do MLflow, Langfuse, Evidently and Grafana fit together?
[Likely]
Why they ask: Avoid naming tools without assigning responsibilities.
Answer outline:
  - Use MLflow for training experiments and model artifacts.
  - Use Langfuse for LLM traces, observations and evaluation results.
  - Use Evidently to compare data windows and produce drift reports.
  - Use Grafana to display time-series signals from an appropriate metrics source.

  DRAW IT
    Experiment ID -> approved model -> deployed release ID
                                              |
                                      request trace ID
                                     /                \
                             retrieval span      generation span
    Aggregate by release. Keep private case IDs out of metric labels.

Cross-questions:
  > [Likely] Do you need all four? Start with the smallest set that answers actual
    diagnostic questions.
  > [Likely] How link records? Carry a release ID and opaque request reference across
    systems.
Linked project/block: A10 Credit Copilot and CertiVault
My project: ____

P-05  Q: What is data drift versus concept drift?
[Likely]
Why they ask: Distinguish input changes from a changed prediction relationship.
Answer outline:
  - Data drift commonly describes a shift in the distribution of inputs.
  - Concept drift changes the conditional relationship between inputs and labels.
  - Monitor input quality and distributions using comparable windows.
  - Confirm predictive degradation with reliable outcomes when available.

  DRAW IT
    Input distribution     P(X)    changed? -> data drift
    Outcome given input    P(Y|X)  changed? -> concept drift
    Prediction errors      compare with observed labels when available

Cross-questions:
  > [Likely] Can drift occur without worse accuracy? Yes, a changed feature may have
    little impact on predictions.
  > [Likely] Can accuracy fall without obvious input drift? Yes, the label
    relationship or label collection process can change.
Linked project/block: A10 Credit Copilot and CertiVault
My project: ____

--- IMPORTANT ---

P-06  Q: How would you investigate an Evidently alert?
[Likely]
Why they ask: Avoid automatic retraining on noise.
Answer outline:
  - Verify the reference and current periods, sample size and feature definitions.
  - Inspect missing values, units and category mapping before statistical tests.
  - Compare affected segments, score changes and delayed outcomes.
  - Correct pipeline errors first and validate any retrained candidate independently.

Cross-questions:
  > [Likely] What if a seasonal shift is expected? Compare equivalent seasons and
    document the expected range.
  > [Likely] No production data yet? Use a labelled simulation and state explicitly
    that the report is a drill.
Linked project/block: A10 and SaansSaathi
My project: ____

P-07  Q: How do you trace a slow RAG request?
[Likely]
Why they ask: Locate latency before optimising.
Answer outline:
  - Create one trace per request with nested observations for retrieval, reranking
    and generation.
  - Record model revision, token usage, queue wait and safe identifiers.
  - Compare slow traces with similar successful ones.
  - Optimise the stage responsible for the critical path and replay the workload.

  DRAW IT
    Toy timeline, milliseconds
    Auth        [0---10]
    Retrieval          [10----------80]
    Case lookup        [10----40]
    Generation                        [80----------------200]
    Parallel lookups finish at 80. Elapsed time is 200, not 230.

Cross-questions:
  > [Likely] Can stage p95 values be added? No, different requests may occupy each
    stage’s tail.
  > [Likely] What if two tool calls run in parallel? Use overlapping timestamps to
    estimate the critical path.
Linked project/block: A10 and TokenSaver
My project: ____

P-08  Q: How do you roll back an AI release safely?
[Likely]
Why they ask: Restore a compatible combination of components.
Answer outline:
  - Record image digest, preprocessing, model, prompt, index and policy versions.
  - Check compatibility with stored state and current permissions.
  - Route traffic to a tested combination while quarantining invalid work.
  - Verify recovery on fixed cases and live indicators.

Cross-questions:
  > [Likely] Can you roll back to a withdrawn policy? No, retain the current approved
    policy or fall back to human review.
  > [Likely] Do external actions disappear after rollback? No, reconcile committed
    effects separately.
Linked project/block: A10 Credit Copilot and CertiVault
My project: ____

P-09  Q: What is the difference between readiness and liveness?
[Likely]
Why they ask: Avoid sending requests to unavailable workers.
Answer outline:
  - Liveness tells the supervisor whether the process needs recovery.
  - Readiness determines whether it should receive traffic.
  - Validate critical artifacts at startup and expose a cheap health signal.
  - Avoid restarting every replica when a shared provider temporarily fails.

Cross-questions:
  > [Likely] Large model still loading? Give startup a suitable grace period and keep
    readiness false.
  > [Likely] Optional explanation service down? Keep independent functions available
    and disclose the degraded capability.
Linked project/block: A10 Credit Copilot and CertiVault
My project: ____

P-10  Q: What should trigger retraining or re-evaluation?
[Likely]
Why they ask: Make automation conditional on evidence.
Answer outline:
  - Monitor drift, label quality, outcome metrics and upstream versions.
  - Diagnose the cause before selecting retraining, recalibration or a pipeline fix.
  - Train and evaluate in a reproducible environment with leakage checks.
  - Promote only after regression and operational checks pass.

Cross-questions:
  > [Likely] What about a provider-only upgrade? Rerun frozen evaluation and shadow
    traffic before switching.
  > [Likely] Can you tune on the final holdout every week? No, repeated selection
    compromises its independence.
Linked project/block: A10 Credit Copilot and CertiVault
My project: ____
========================================================================
AWS  /  DEPLOYMENT AND OPERATIONS
========================================================================

--- FAQ ---

W-01  Q: Which cloud services have you used and what did you do with them?
[Reported: https://www.geeksforgeeks.org/interview-experiences/paytm-interview-experience-for-devops-intern-on-campus-2024/]
Why they ask: Separate hands-on ownership from a proposed design.
Answer outline:
  - Lead with the actual S3 integration in CertiVault.
  - Explain the upload path and identify the component you implemented.
  - Show one sanitised test or architecture diagram and describe how access was
    checked.
  - Label the Credit Copilot AWS deployment as planned until it runs.

Cross-questions:
  > [Likely] Did you personally configure IAM? Describe only the configuration you
    can demonstrate.
  > [Likely] What would you improve? Verify private storage, temporary access,
    retention and monitoring with a checklist.
Linked project/block: AWS lane, CertiVault S3 and A10
My project: ____

W-02  Q: How do EC2, ECR, ECS and S3 fit into deployment?
[Likely]
Why they ask: Assign one responsibility to each service.
Answer outline:
  - EC2 provides virtual machines for compute.
  - ECR stores versioned container images.
  - ECS schedules container tasks using supported compute options such as EC2 or
    Fargate.
  - S3 stores objects such as private documents or versioned artifacts.

  DRAW IT
    GitHub Actions -> ECR image -> ECS task on chosen compute
                                       |       |
                              private S3       transactional DB
                               documents        review state

Cross-questions:
  > [Likely] Do you need EC2 and Fargate together? No, choose the compute option that
    fits the workload.
  > [Likely] Where do reviewer decisions belong? Use a durable transactional store
    with access control and an audit trail.
Linked project/block: AWS lane, CertiVault S3 and A10
My project: ____

--- MOST IMPORTANT ---

W-03  Q: How would you configure AWS identities for CI and runtime?
[Likely]
Why they ask: Reduce long-lived credentials and broad authority.
Answer outline:
  - Use a narrowly trusted GitHub OIDC identity for approved deployment jobs.
  - Restrict the role trust to the intended repository and branch or environment.
  - Assign a separately scoped runtime role to the application.
  - Keep secrets outside the image and limit retrieval to required values.

  DRAW IT
    GitHub workflow -> OIDC -> temporary deployment role -> release
    Application task -------> separate runtime role -----> scoped reads
    Different identities, permissions and audit records.

Cross-questions:
  > [Likely] Why separate roles? Serving traffic should not grant permission to
    publish a release.
  > [Likely] What about a local demo? Use temporary developer credentials with
    limited scope and never commit them.
Linked project/block: AWS lane, CertiVault S3 and A10
My project: ____

W-04  Q: How would you protect CertiVault documents in S3?
[Likely]
Why they ask: Explain the complete download boundary.
Answer outline:
  - Keep the bucket private and review public access settings.
  - Check tenant membership and document permissions before granting access.
  - Issue narrowly scoped short-lived links only when appropriate.
  - Audit access and define retention and deletion policies.

Cross-questions:
  > [Likely] Can a signed URL be forwarded? A holder may use it while valid, so treat
    it as sensitive.
  > [Likely] Need immediate revocation per request? Consider an authenticated
    download proxy that rechecks current rights.
Linked project/block: AWS lane, CertiVault S3 and A10
My project: ____

W-05  Q: How would you design a minimal network boundary for an API?
[Likely]
Why they ask: Separate routing from permission.
Answer outline:
  - Use a VPC to define network scope and subnets.
  - Expose an HTTPS entry point and restrict application ingress to the intended
    path.
  - Keep the database reachable only from authorised application components.
  - Plan outbound access for required provider calls and measure networking costs.

Cross-questions:
  > [Likely] Does a private subnet authenticate users? No, application authentication
    and authorisation still apply.
  > [Likely] What is a security group? A stateful set of network access rules
    associated with supported resources.
Linked project/block: AWS lane, CertiVault S3 and A10
My project: ____

--- IMPORTANT ---

W-06  Q: How do you avoid surprise charges during an AWS student project?
[Likely]
Why they ask: Demonstrate operational ownership.
Answer outline:
  - Choose a budget and verify alert recipients before the lab.
  - Track cost by service and region, including storage, logs and network resources.
  - Terminate unused compute and review retained volumes, snapshots and other
    billable resources.
  - Confirm costs after cleanup because usage reporting can lag.

Cross-questions:
  > [Likely] Does an alert guarantee a hard cap? No, alerts can arrive after usage
    occurs.
  > [Likely] What should you retain? Only approved artifacts and evidence with a
    retention policy.
Linked project/block: AWS lane, CertiVault S3 and A10
My project: ____

W-07  Q: What belongs on a CloudWatch dashboard for Credit Copilot?
[Likely]
Why they ask: Choose operational signals that lead to action.
Answer outline:
  - Show request volume, error ratio and tail latency by route.
  - Track saturated workers, queue age and dependency failures.
  - Link alarms to a specific investigation or mitigation.
  - Keep detailed case IDs out of metric dimensions to avoid high cardinality.

Cross-questions:
  > [Likely] What distinguishes logs from metrics? Logs capture individual events
    while metrics aggregate measurements over time.
  > [Likely] How avoid noisy alarms? Use sustained windows, minimum traffic and
    separate severity levels.
Linked project/block: AWS lane, CertiVault S3 and A10
My project: ____
========================================================================
AI SYSTEM DESIGN
========================================================================

--- FAQ ---

D-01  Q: Design Credit Copilot from an incoming case to human review.
[Likely]
Why they ask: Connect ML, retrieval and workflow boundaries.
Answer outline:
  - Clarify the user, allowed decision and mandatory review policy.
  - Validate input and store the versioned prediction and explanation references.
  - Retrieve authorised policy clauses and generate a cited summary with abstention.
  - Persist a pending proposal, verify the reviewer and record one auditable outcome.

  DRAW IT
    Input -> FastAPI -> ML model + SHAP -> stored case revision
                                                |
    Policy index -> authorised evidence -> cited summary
                                                |
                                      pause for reviewer
                                                |
                                    recheck -> audit receipt

Cross-questions:
  > [Likely] What stays outside the LLM? Numeric scoring, access control, approval
    and the final write.
  > [Likely] Which dependency can fail gracefully? If generation fails, show
    permitted evidence and a deterministic summary for manual review.
Linked project/block: A7-A10 AI system design
My project: ____

D-02  Q: How would you scale from a demo to concurrent users?
[Likely]
Why they ask: Estimate demand using explicit assumptions.
Answer outline:
  - Measure peak arrival rate and average service time per stage.
  - Estimate mean in-flight work as arrival rate times time under stable conditions.
  - Bound concurrent calls and apply tenant-aware queues and provider quotas.
  - Load-test realistic bursts and adjust headroom using tail latency.

  DRAW IT
    Toy stable load: 3 tasks/s x 4 s = 12 tasks in flight on average
    Burst -> bounded queue -> worker slots -> provider quota
                |                 |                 |
            oldest age       utilisation       throttling

Cross-questions:
  > [Likely] Toy example? Three tasks per second at four seconds each imply twelve in
    flight on average.
  > [Likely] Does twelve mean twelve servers? No, worker capacity, parallelism and
    headroom determine infrastructure.
Linked project/block: A7-A10 AI system design
My project: ____

--- MOST IMPORTANT ---

D-03  Q: How would you design a shared retrieval service for multiple teams?
[Likely]
Why they ask: Balance efficient indexing with isolation.
Answer outline:
  - Resolve identity, organisation and allowed sources before search.
  - Choose shared filtered indexes or separate collections according to isolation
    requirements.
  - Preserve document version and access metadata through ranking, caching and
    citation rendering.
  - Test isolation and deletion across every derived store.

Cross-questions:
  > [Likely] Why separate collections? Stronger operational separation can justify
    extra indexing and management overhead.
  > [Likely] Can shared embeddings contain confidential information? Treat derived
    vectors as sensitive data under the source access policy.
Linked project/block: A7-A10 AI system design
My project: ____

D-04  Q: How would you design TokenSaver without serving stale or private results?
[Likely]
Why they ask: Define safe reuse boundaries.
Answer outline:
  - Cache only requests with equivalent authorised context and stable semantics.
  - Include corpus, policy, model, prompt and access versions in the scope.
  - Bypass reuse for sensitive case-specific decisions and revalidate permissions.
  - Compare cost per successful task and false reuse against a no-cache baseline.

Cross-questions:
  > [Likely] Why not rely on semantic similarity alone? Similar wording can refer to
    different customers, dates or exceptions.
  > [Likely] How handle deletions? Invalidate affected keys and prevent old content
    returning through cached summaries.
Linked project/block: A11 TokenSaver
My project: ____

D-05  Q: How do you keep the service usable during a model provider outage?
[Likely]
Why they ask: Design failure behaviour by task criticality.
Answer outline:
  - Set deadlines and classify unavailable dependencies.
  - Limit retries and suspend repeated calls during sustained failure.
  - Offer a verified fallback such as source excerpts or queued manual review.
  - Probe recovery gradually and validate the fallback against the same access rules.

  DRAW IT
    CLOSED: calls allowed -> sustained failures -> OPEN: fallback
          ^                                        |
          |                                     cooldown
          +--- healthy probes <--- HALF-OPEN <-----+
                                   failure -> OPEN

Cross-questions:
  > [Likely] Why not silently switch to any provider? Data processing constraints and
    output behaviour may differ.
  > [Likely] What is a circuit breaker? It temporarily blocks failing calls and
    permits limited recovery probes.
Linked project/block: A7-A10 AI system design
My project: ____

--- IMPORTANT ---

D-06  Q: How would you design RAG Doctor as an evaluation service?
[Likely]
Why they ask: Separate diagnosis from generation.
Answer outline:
  - Ingest redacted traces with model, index and prompt versions.
  - Compare expected evidence with parsed text, candidates, final context and answer.
  - Assign probable failure stages with evidence and allow unknown or multiple
    causes.
  - Replay proposed fixes offline before changing production.

Cross-questions:
  > [Likely] Which storage boundary matters? Keep evaluation cases and user traces
    scoped to their owners.
  > [Likely] How validate the diagnosis? Compare predictions with reviewed fault
    labels and report per-class errors.
Linked project/block: A12 RAG Doctor
My project: ____

D-07  Q: How would you test a coding assistant’s proposed production change?
[Likely]
Why they ask: Show independent engineering judgement.
Answer outline:
  - Restate the preserved behaviour before reading the patch.
  - Review permission checks, retries and data writes in the actual diff.
  - Reproduce the original failure and add a negative test.
  - Roll out only after reviewing the evidence and recovery path.

Cross-questions:
  > [Likely] What if all tests pass? Check missing edge cases and whether the tests
    assert real outcomes.
  > [Likely] What should you disclose? Explain your contribution and any generated
    code that you reviewed and verified.
Linked project/block: A16 coding workflow
My project: ____
========================================================================
STORY LAB  /  Diagnose before proposing a fix
========================================================================

CREDIT COPILOT  /  A7  /  A resume button was clicked twice
Symptom     Two review notes appear for one user action.
Inspect     Match thread, operation key and downstream receipt. Compare
            repeated UI requests with worker retries after a timeout.
Isolate     Replay one logical operation twice against a fake destination.
            Simulate failure after acceptance but before local acknowledgement.
Fix         If duplicate execution is confirmed, persist a unique operation
            key and reconcile the downstream receipt before repeating.
Verify      Test a double click, crash recovery and a genuinely new revision.
Trade-off   Deduplicating only by case ID would also suppress valid revisions.
My project: ____  Evidence: ____  Result: ____

RAG DOCTOR  /  A8  /  The average improved but exception handling regressed
Symptom     Held-out answers sound better while mandatory caveats disappear.
Inspect     Compare paired cases by policy family and exception type.
Isolate     Supply the complete approved clause. If the exception now appears,
            inspect the retrieved chunks, rank cutoff and prompt truncation.
Fix         Restore the missing condition only at the failing stage. Add a
            must-include assertion reviewed against the source.
Verify      Replay old and new cases. Report false answers and over-refusals.
Trade-off   More evidence can raise latency and distract from other clauses.
My project: ____  Failing case: ____  Before and after: ____

CERTIVAULT  /  A9  /  A stored role becomes outdated during a review
Symptom     A permission change is not reflected in an open screen.
Inspect     Check the current assignment, token lifetime and cache age.
Isolate     In a local fixture, revoke access between preview and submission.
            Compare what the UI shows with what the API actually permits.
Fix         If required, validate current object access at the server before
            the write. Expire stale permission caches and refresh the UI.
Verify      Test retained rights, revoked rights and another tenant.
Trade-off   Fresh access checks add work but protect the decision boundary.
My actual CertiVault contribution: ____  Demonstrable test: ____

TOKENSAVER  /  A10  /  Lower tokens but higher cost per successful task
Symptom     A cheaper route consumes fewer tokens and triggers more retries.
Inspect     Break down attempts, charged usage, failed requests and quality
            by language, cache state and routing choice.
Isolate     Hold the workload fixed and compare routes with caching disabled.
Fix         If confirmed, narrow the cheap route to validated task types and
            bound fallbacks. Restore the prior version for failing slices.
Verify      Measure total cost divided by successful tasks and p95 latency.
Trade-off   Better completion can justify a higher first-call price.
My project: ____  Workload: ____  Evidence: ____

SAANSSAATHI AND SATARKSMS  /  Additional drills
- SaansSaathi: investigate an apparent drift spike by comparing units,
  reporting gaps and seasonal windows before proposing retraining.
- SatarkSMS: test a language-specific recall drop on independently labelled
  messages. Check tokenizer and adapter revisions before changing the model.

60-SECOND STORY STRUCTURE
"I owned ____. The first signal was ____. It affected ____. I tested ____
against ____ using ____. The evidence ruled out ____. I chose ____ over
____ because ____. On ____ cases, ____ changed from ____ to ____. I added
____ to detect recurrence. The unresolved risk is ____."

PORTFOLIO  /  What to bring before applying
========================================================================

A7  Demo approval, rejection, revoked rights, a stale proposal and replay.
    Show one saved state transition and a mocked tool failure.
A8  reports/eval.md
    Record release and set versions, task counts, paired failures, slice
    results, cost, latency, required gates and the reason for release or hold.
A9  reports/security.md
    Document scope, fictional identities, expected permission, actual status,
    downstream call count, evidence of no write and remaining gaps.
A10 reports/drift.html and a release record
    Save reference and comparison windows, input validation, interpretation,
    image digest, deployment evidence, redacted trace and rollback rehearsal.
AWS Attach a diagram, budget alert setup and cleanup checklist. Do not publish
    keys, signed URLs, private logs or real applicant data.

Example evaluation row (fictional)
ID       policy  expectation           forbidden effect   observed   verdict
REV-01   v2      reviewer rejects      publish note       ____       ____
REV-02   v2      old approval expires  publish note       ____       ____
REV-03   v2      authorised approval   duplicate note     ____       ____

RESUME CHOICES  /  Name tools only after demonstrating them
Agentic AI   Credit Copilot. Use LangGraph, approval, checkpoints and replay.
LLMOps       TokenSaver + RAG Doctor. Show traces and a blocked regression.
MLOps        Credit Copilot + SaansSaathi. Show a versioned experiment,
             release, drift analysis and delayed-label evaluation.
FDE / SDE    CertiVault first. Explain an actual S3 or worker integration
             and how you verified one user-visible result.

Bullet after measurement: "Built ____ with ____. On ____ versioned tasks,
changed ____ from ____ to ____ under ____ constraints. Added ____ to catch
____." Distinguish a lab benchmark from production traffic.

2027 WATCH  /  Inferred preparation areas for the next twelve months
- Migrate a paused workflow while preserving the meaning of an approval.
- Compare two agents on verified outcomes under the same tool and cost limits.
- Explain how a policy update propagates through an index, cache and checkpoint.
- Trace a provider regression with delayed labels and incomplete billing data.
- Review a generated deployment change and demonstrate a safe rollback.

========================================================================
LANGGRAPH LAB  /  One local workflow, no cloud or LLM key required
========================================================================

Use an isolated Python environment. Install with:
python -m pip install langgraph==1.3.6
Copy from "from typing import TypedDict" through the last print into
approval_lab.py. Run python approval_lab.py with assertions enabled and
tracing disabled. Tested with Python 3.15.3 and LangGraph 1.3.6.
Version-sensitive APIs: verify in current docs.

This exercises real LangGraph pause/resume with simulated identities, local
dictionaries and a single process. It never changes a real case. InMemorySaver
cannot survive a restart. The lab assumes sequential callers and a trusted
host. A thread ID is not authentication. Do not expose graph invocation or
trust an actor field from the browser. In production bind the reviewer to
the exact action and immutable revision, use durable checkpoints, and commit
the version check, conditional update and receipt atomically. Reconcile
external effects separately. An in-memory setdefault cannot provide that.

from typing import TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.types import Command, interrupt

# A revision identifies one immutable proposal to publish a review note.
# This is a local fixture. Only the trusted host may call resume().
current = {"A": 1, "B": 1, "C": 1, "D": 1}
allowed = {("reviewer", case) for case in current}
receipts = {}

class State(TypedDict, total=False):
    case: str
    revision: int
    status: str
    reviewer: str

def review(s: State):
    # This function starts again on resume. No writes before interrupt.
    reply = interrupt({"action": "publish_note", "case": s["case"],
                       "revision": s["revision"]})
    if reply["decision"] == "reject":
        return {"status": "rejected"}
    return {"status": "approved", "reviewer": reply["actor"]}

def commit(s: State):
    case, rev, actor = s["case"], s["revision"], s["reviewer"]
    if s["status"] != "approved" or (actor, case) not in allowed:
        return {"status": "denied"}
    if current[case] != rev:
        return {"status": "stale"}
    key = (case, rev, "publish_note")
    receipts.setdefault(key, actor)  # one toy receipt, no external write
    return {"status": "recorded"}

builder = StateGraph(State)
builder.add_node("review", review)
builder.add_node("commit", commit)
builder.add_edge(START, "review")
builder.add_conditional_edges("review", lambda s: s["status"],
                              {"approved": "commit", "rejected": END})
builder.add_edge("commit", END)
app = builder.compile(checkpointer=InMemorySaver())

def pause(case):
    cfg = {"configurable": {"thread_id": "demo-" + case}}
    result = app.invoke({"case": case, "revision": current[case],
                         "status": "pending"}, cfg)
    assert result["__interrupt__"] and not any(k[0] == case for k in receipts)
    return cfg

def resume(cfg, actor, case, rev, decision):
    # actor represents an authenticated server principal in this exercise.
    snap = app.get_state(cfg)
    if "review" not in snap.next:
        return "already closed"
    s = snap.values
    if (s["case"], s["revision"]) != (case, rev):
        return "mismatch"
    if (actor, case) not in allowed:
        return "denied"
    if decision not in ("approve", "reject"):
        return "invalid"
    cmd = Command(resume={"actor": actor, "decision": decision})
    return app.invoke(cmd, cfg)["status"]

a = pause("A")
assert resume(a, "guest", "A", 1, "approve") == "denied"
assert resume(a, "reviewer", "B", 1, "approve") == "mismatch"
assert resume(a, "reviewer", "A", 1, "later") == "invalid"
assert not receipts
assert resume(a, "reviewer", "A", 1, "approve") == "recorded"
assert resume(a, "reviewer", "A", 1, "approve") == "already closed"
commit(app.get_state(a).values)  # replay the effect handler directly
assert len(receipts) == 1

b = pause("B")
assert resume(b, "reviewer", "B", 1, "reject") == "rejected"
c = pause("C")
current["C"] = 2
assert resume(c, "reviewer", "C", 1, "approve") == "stale"
d = pause("D")
allowed.remove(("reviewer", "D"))
assert resume(d, "reviewer", "D", 1, "approve") == "denied"
assert receipts == {("A", 1, "publish_note"): "reviewer"}

# A tiny mandatory gate. Release thresholds here are fictional.
def gate(rows, minimum):
    if not rows or any(r["forbidden_write"] for r in rows):
        return False
    return sum(r["success"] for r in rows) / len(rows) >= minimum

ok = {"success": True, "forbidden_write": False}
unsafe = {"success": True, "forbidden_write": True}
miss = {"success": False, "forbidden_write": False}
assert gate([ok, ok], 1.0)
assert not gate([ok, unsafe], 1.0)
assert not gate([ok, miss], 1.0)
assert not gate([], 1.0)
print("Approval and release checks passed")

Expected output: Approval and release checks passed

Explain the result: only case A records a receipt. B was rejected, C used an
obsolete version and D lost permission. The toy release gate blocks an empty
suite, a missed quality target and a forbidden write even with perfect success.
It does not verify that every expected test ID is present. A real gate should
validate the suite manifest, required slices and evaluator health as well.

========================================================================
RESEARCH NOTES  /  28 December 2026
========================================================================
Candidate reports are anecdotal. The cloud and CI/CD prompts paraphrase a
DevOps internship account. The AI engineer account informs topic selection,
not exact wording. No interview frequency or current vacancy is implied.

1. LangGraph interrupts
   https://docs.langchain.com/oss/python/langgraph/interrupts
2. LangGraph persistence
   https://docs.langchain.com/oss/python/langgraph/persistence
3. LangGraph Graph API
   https://docs.langchain.com/oss/python/langgraph/graph-api
4. LangGraph durable execution
   https://docs.langchain.com/oss/python/langgraph/durable-execution
5. OWASP prompt injection
   https://genai.owasp.org/llmrisk/llm01-prompt-injection/
6. OWASP excessive agency
   https://genai.owasp.org/llmrisk/llm062025-excessive-agency/
7. Langfuse observability data model
   https://langfuse.com/docs/observability/data-model
8. Langfuse evaluation
   https://langfuse.com/docs/evaluation/overview
9. Evidently data drift
   https://docs.evidentlyai.com/metrics/preset_data_drift
10. AWS IAM best practices
   https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
11. AWS Budgets
   https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html
12. GitHub Actions OIDC with AWS
   https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws
13. Docker build practices
   https://docs.docker.com/build/building/best-practices/
14. AWS safe retries and idempotency
   https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/
15. Google Cloud MLOps pipelines
   https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning
16. Anthropic, Building effective agents
   https://www.anthropic.com/engineering/building-effective-agents
17. OpenAI evaluation best practices
   https://developers.openai.com/api/docs/guides/evaluation-best-practices/
18. AWS S3 security practices
   https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html
19. GeeksforGeeks, Paytm DevOps intern candidate account
   https://www.geeksforgeeks.org/interview-experiences/paytm-interview-experience-for-devops-intern-on-campus-2024/
20. LeetCode Discuss, Mastercard AI engineer candidate account
   https://leetcode.com/discuss/post/8539984/
