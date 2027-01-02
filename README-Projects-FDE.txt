AI ENGINEER INTERVIEW & PROJECT PLAYBOOK  /  PART 6 OF 6
FDE, seven project defences, A11-A17, resume selection and mock interviews
========================================================================

FAST INDEX  /  Ctrl+F for a question ID, project name or heading
F-01 to F-10    Forward Deployed Engineer discovery and customer delivery
C-01 to C-10    CertiVault                 deployed project
K-01 to K-15    Credit Copilot             A1-A10 flagship
T-01 to T-15    TokenSaver                 A11 cost and memory
R-01 to R-15    RAG Doctor                 A12 diagnosis
A-01 to A-10    SaansSaathi                A13 forecasting
S-01 to S-15    SatarkSMS                  A14 fine-tuning
SA-01 to SA-05  Sarthak AI                 planned project
M-01 to M-05    MCP                        A15 protocol and server design
B-01 to B-05    Agentic coding              A16 Claude Code and code review
P-01 to P-05    Portfolio                  A17 interviews and ownership
ROLE PICKER     Resume keywords, bullet examples, applications and tracker
MOCK ROOM       Eight routes, scoring rubric and an FDE pilot exercise
2027 WATCH      Preparation forecasts, final checklist and red flags
SOURCES         Numbered reading list and research date

FDE INTERVIEW TOMORROW  /  45 minutes
  5 min  P-01 and F-02. Practise an opening with your actual contribution.
 10 min  C-01, C-02 and C-03. Sketch CertiVault and defend S3 and BullMQ.
 10 min  F-01, F-04 and F-05. Scope the pilot and identify data restrictions.
 10 min  C-07, F-06 and F-08. Rehearse an incident and customer update.
  5 min  F-07 and F-10. Explain acceptance, rollback and handover.
  5 min  Open your demo, one redacted trace and a backup recording.

Use CertiVault as the first project today. You described it as deployed.
Its exact internal flow, incidents and metrics were not independently
verified. Start with the updated defence blocks for Credit Copilot,
TokenSaver, RAG Doctor and SatarkSMS. They cite evidence from project files.
Sarthak AI and SaansSaathi have design drills. Use "I would" for a plan,
"I tested" for a lab you ran and "I shipped" for a release you delivered.
Older hypothetical drills are labelled. Verify project evidence yourself.

Study priority is editorial. [Likely] means an original practice question.
[Reported: URL] identifies a paraphrased public interview prompt. Only the
main question carries that attribution. All project follow-ups are practice.
For MCP, Claude Code, LangGraph, PEFT and cloud APIs, verify in current docs.

HOW TO ANSWER "WHY THIS INSTEAD OF THAT?"
State the constraint, compare two choices on the same evidence, explain
the trade-off and say when you would switch. Then show one test or trace.
For example: "OCR can outlast an HTTP request. I would compare inline work
with a queued worker using p95 response time and end-to-end completion.
A queue adds retry and status handling. If the job is predictably short,
the inline path may be simpler." Replace the design with your actual facts.

========================================================================
FDE  /  CUSTOMER DISCOVERY AND DELIVERY
========================================================================

--- FAQ ---

F-01  Q: A customer asks for an AI verifier by Friday. What would you promise?
[Likely]
Why they ask: Scope under pressure.
Weak answer: "Promise full automation."
Answer outline (strong):
  - Watch one reviewer process a representative case.
  - Identify the costliest mistake and the decision owner.
  - Agree on one document type and a review-only pilot.
  - Set a checkpoint for evidence, rollback and a go or hold decision.

  DRAW IT
    Operator -> sample case -> assisted review -> manual confirmation
                                  |                      |
                                unclear             accepted result
                                  v
                           existing workflow

Cross-questions:
  > [Likely] No sample documents? Use approved synthetic fixtures and label the demo
    unvalidated.
  > [Likely] What would you defer? Automatic acceptance and additional document
    families.
Linked project/block: FDE, CertiVault pilot
My project: ____

F-02  Q: Why FDE rather than a pure backend role?
[Likely]
Why they ask: Test motivation.
Weak answer: "I enjoy AI and talking."
Answer outline (strong):
  - Name a real workflow you want to improve.
  - Show how CertiVault connects user input to a reviewable result.
  - Explain how you would test adoption with the operator.
  - Be honest about any lack of external customer experience.

Cross-questions:
  > [Likely] No customer work yet? Describe a user walkthrough or explicitly propose
    one.
  > [Likely] Technical contribution? Open your own code and explain one change.
Linked project/block: FDE, CertiVault pilot
My project: ____

--- MOST IMPORTANT ---

F-03  Q: How would you learn a workflow you have never seen?
[Likely]
Why they ask: Discover hidden requirements.
Weak answer: "Read their documentation."
Answer outline (strong):
  - Observe the happy path and one exception.
  - Map actors, systems, waiting time and handoffs.
  - Ask which decisions require recorded evidence.
  - Send back a short workflow sketch for correction.

Cross-questions:
  > [Likely] Whose input matters? The frontline operator, system owner and
    accountable decision maker.
  > [Likely] What if they disagree? Record the conflict and ask the accountable owner
    to decide.
Linked project/block: FDE, CertiVault pilot
My project: ____

F-04  Q: How would you integrate with a customer system that has no sandbox?
[Likely]
Why they ask: Bound integration risk.
Weak answer: "Try a small production write."
Answer outline (strong):
  - Agree on an interface contract and data restrictions.
  - Build a local fake with approved example payloads.
  - Test timeouts, duplicates and schema changes.
  - Request an authorised staging or supervised pilot before real writes.

  DRAW IT
    Approved fixture -> local fake -> contract tests -> authorised pilot
                                              |
                               timeout / duplicate / partial result

Cross-questions:
  > [Likely] No API? Consider an approved batch import with reconciliation.
  > [Likely] What about partial success? Track each record by operation ID and retry
    only unresolved safe items.
Linked project/block: FDE, CertiVault pilot
My project: ____

F-05  Q: What if customer documents cannot leave the network?
[Likely]
Why they ask: Respect data boundaries.
Weak answer: "Remove names and call any API."
Answer outline (strong):
  - Map every data flow including logs and embeddings.
  - Confirm allowed processing locations with the owner.
  - Evaluate an approved local model or deterministic workflow.
  - Validate outbound restrictions and state what functionality is lost.

Cross-questions:
  > [Likely] No GPU? Benchmark CPU extraction or limit the pilot to a smaller task.
  > [Likely] How debug remotely? Use approved redacted traces and synthetic
    reproductions.
Linked project/block: FDE, CertiVault pilot
My project: ____

F-06  Q: The customer says the pilot is slow. What do you do in the meeting?
[Likely]
Why they ask: Communicate during diagnosis.
Weak answer: "Promise a bigger machine."
Answer outline (strong):
  - Acknowledge the affected step and ask for a safe case reference.
  - Separate time waiting for a person from system latency.
  - Offer the existing manual path while investigating.
  - Agree on an update owner and time without guessing the cause.

Cross-questions:
  > [Likely] Which trace first? One affected case against a comparable healthy case.
  > [Likely] What if you cannot reproduce it? Record environment differences and
    request consented diagnostic evidence.
Linked project/block: FDE, CertiVault pilot
My project: ____

--- IMPORTANT ---

F-07  Q: How would you measure business value without inventing ROI?
[Likely]
Why they ask: Define a defensible pilot.
Weak answer: "Count API calls."
Answer outline (strong):
  - Measure baseline review time and correction rate on comparable cases.
  - Include retries, manual exceptions and verification time.
  - Compare assisted and existing workflows by document type.
  - Report uncertainty and separate time saved from realised cash savings.

Cross-questions:
  > [Likely] How account for training effects? Rotate task order and track reviewer
    experience.
  > [Likely] Adoption metric? Eligible cases completed using the workflow divided by
    eligible cases offered.
Linked project/block: FDE, CertiVault pilot
My project: ____

F-08  Q: The demo fails in front of the client. What next?
[Likely]
Why they ask: Protect trust.
Weak answer: "Silently switch to a recording."
Answer outline (strong):
  - Say which live step failed and what remains available.
  - Protect customer data and stop uncertain writes.
  - Label any recorded fallback explicitly.
  - Provide a follow-up plan with evidence and a recovery check.

Cross-questions:
  > [Likely] What goes in the update? Impact, known facts, workaround, owner and next
    checkpoint.
  > [Likely] When resume? After the affected path passes an agreed verification case.
Linked project/block: FDE, CertiVault pilot
My project: ____

F-09  Q: What if a stakeholder demands removal of human review?
[Likely]
Why they ask: Handle conflicting incentives.
Weak answer: "Let the model decide."
Answer outline (strong):
  - Ask which delay they want to remove.
  - Quantify false acceptance risk and mandatory controls.
  - Offer queue prioritisation or shadow comparison.
  - Keep required approvals until the authorised owner validates a change.

Cross-questions:
  > [Likely] What if automation is mandatory? Negotiate a low-risk reversible subtask
    with explicit acceptance criteria.
  > [Likely] Who signs off? The designated business and control owners.
Linked project/block: FDE, CertiVault pilot
My project: ____

F-10  Q: How do you hand a pilot to the customer team?
[Likely]
Why they ask: Design for ownership.
Weak answer: "Send the repository."
Answer outline (strong):
  - Name a support owner and escalation path.
  - Document configuration, failure states, dashboards and rollback.
  - Have the operator run a recovery drill without your help.
  - Review open risks and agree on a maintenance plan.

Cross-questions:
  > [Likely] What proves readiness? A successful independent run and incident
    rehearsal.
  > [Likely] Which reusable part goes upstream? A stable connector or test fixture
    stripped of customer data.
Linked project/block: FDE, CertiVault pilot
My project: ____

STORY DRILL  /  FDE, CertiVault pilot  /  hypothetical
Symptom    The pilot works in a demo but nobody adopts it.
Detect     Observe a real or simulated operator completing the old and new workflow.
Isolate    Compare total handoff time, retyping and correction effort, not just
           inference speed.
Fix        If repeated entry is the bottleneck, prefill approved fields and keep
           manual correction.
Verify     Repeat the same tasks with operators and record unresolved objections.
Bring      A pilot scope, acceptance criteria, one exception path and a rollback
           owner.
My actual evidence: ____  Trade-off: ____  Remaining risk: ____

========================================================================
CERTIVAULT  /  DOCUMENT VERIFICATION
========================================================================

--- FAQ ---

C-01  Q: Draw CertiVault and identify what you built personally.
[Likely]
Why they ask: Check ownership.
Weak answer: "List every framework."
Answer outline (strong):
  - Start with the user action and final state.
  - Follow React through Express to storage and background work.
  - Show your actual handler, worker and persisted result.
  - Mark dependencies and teammate contributions separately.

Cross-questions:
  > [Likely] Where is trust established? Point to the real authentication and object
    access checks.
  > [Likely] Where could a request fail? Name one boundary and show the observed
    error path.
Linked project/block: CertiVault
My project: ____

C-02  Q: Why store files in S3 and records in MongoDB Atlas?
[Likely]
Why they ask: Explain a split data model.
Weak answer: "Both scale."
Answer outline (strong):
  - Separate large object bytes from searchable metadata.
  - Store a stable object reference with owner and status.
  - Explain how the API checks access before download.
  - Plan reconciliation when one store succeeds and the other fails.

  DRAW IT
    Reference design. Correct this sketch against the deployed code.
    React -> Express -> permission check -> S3 object
                          |                 |
                          +-> MongoDB <-----+ object reference
                                  ^
    Redis / BullMQ -> OCR worker -+ result and status

Cross-questions:
  > [Likely] Why not SQL? Relational constraints may suit complex review histories
    and reports.
  > [Likely] Why not a permanent public link? Private documents need controlled,
    revocable access.
Linked project/block: CertiVault
My project: ____

--- MOST IMPORTANT ---

C-03  Q: Why BullMQ and Redis instead of running OCR inside Express?
[Likely]
Why they ask: Explain asynchronous processing.
Weak answer: "Queues are faster."
Answer outline (strong):
  - Measure OCR duration and HTTP deadlines.
  - Return a job reference when processing is long.
  - Bound worker concurrency to protect CPU and dependencies.
  - Show how the UI handles queued, failed and completed states.

Cross-questions:
  > [Likely] Does a queue reduce computation? No, it buffers demand and separates
    request lifetime.
  > [Likely] When keep it synchronous? A bounded cheap task under the request
    deadline.
Linked project/block: CertiVault
My project: ____

C-04  Q: What happens if the OCR worker crashes after persisting a result?
[Likely]
Why they ask: Handle duplicate delivery.
Weak answer: "The queue guarantees once."
Answer outline (strong):
  - Define a stable document and revision key.
  - Check the persisted completion record on retry.
  - Use a conditional write for one logical result.
  - Reconcile any external effects before repeating them.

  DRAW IT
    Persist result K -> crash before queue acknowledgement
    Retry K -> look up durable result -> reuse completed result
    New document revision -> different K

Cross-questions:
  > [Likely] Same file uploaded twice? Distinguish a deliberate new submission from a
    transport retry.
  > [Likely] Which test? Replay the same job after saving and assert one logical
    completion.
Linked project/block: CertiVault
My project: ____

C-05  Q: How do bcrypt, JWT and RBAC work together?
[Likely]
Why they ask: Separate security boundaries.
Weak answer: "JWT encrypts passwords."
Answer outline (strong):
  - Hash passwords with a supported password-hashing library and unique salt.
  - Verify credentials before issuing a session token.
  - Validate the token and check role plus resource scope.
  - Recheck changing permissions for sensitive operations.

Cross-questions:
  > [Likely] Is a signed JWT private? Its payload can be readable, so omit secrets.
  > [Likely] Can a reviewer download every object? Only if the actual assignment and
    policy allow it.
Linked project/block: CertiVault
My project: ____

C-06  Q: How would you evaluate OCR separately from AI verification?
[Likely]
Why they ask: Isolate model errors.
Weak answer: "Just calculate overall accuracy."
Answer outline (strong):
  - Label approved sample fields and expected review outcomes.
  - Measure field extraction for exact identifiers and text errors separately.
  - Compare verifier results on corrected versus OCR text.
  - Report false acceptances and unnecessary rejections by document type.

Cross-questions:
  > [Likely] Which matters for IDs? Exact match after documented normalisation.
  > [Likely] No labels yet? Describe the annotation plan and avoid claiming accuracy.
Linked project/block: CertiVault
My project: ____

--- IMPORTANT ---

C-07  Q: Why can a dashboard remain pending after a successful job?
[Likely]
Why they ask: Trace a distributed symptom.
Weak answer: "Restart Redis."
Answer outline (strong):
  - Trace a single document and job ID.
  - Compare worker completion, persisted status, API response and browser state.
  - Bypass a suspected cache only in a controlled test.
  - Add a transition test at the first inconsistent boundary.

Cross-questions:
  > [Likely] DB correct but API stale? Check cache keys and invalidation.
  > [Likely] API correct but browser stale? Inspect polling, subscriptions and state
    updates.
Linked project/block: CertiVault
My project: ____

C-08  Q: What would you put on the Grafana dashboard?
[Likely]
Why they ask: Choose actionable telemetry.
Weak answer: "CPU charts only."
Answer outline (strong):
  - Track uploads, completion count and failure rate.
  - Plot queue age separately from OCR duration.
  - Compare tail latency and saturation around releases.
  - Link each alarm to a safe investigation step.

Cross-questions:
  > [Likely] Why not label metrics by user ID? It increases cardinality and privacy
    risk.
  > [Likely] What proves improvement? Compare matched workloads with the same latency
    definition.
Linked project/block: CertiVault
My project: ____

C-09  Q: What did Docker and GitHub Actions actually change?
[Likely]
Why they ask: Show a real release path.
Weak answer: "They automate everything."
Answer outline (strong):
  - Open the workflow and distinguish build, test and deploy jobs.
  - Explain how dependencies and configuration enter the image.
  - Identify one failure that stops promotion.
  - Show your actual deployment evidence and the rollback you can demonstrate.

Cross-questions:
  > [Likely] Did a green build deploy? Only if a deployment step actually ran
    successfully.
  > [Likely] Why keep secrets out of images? Image layers can be distributed and
    retained.
Linked project/block: CertiVault
My project: ____

C-10  Q: What would break first at ten times the load?
[Likely]
Why they ask: Test capacity reasoning.
Weak answer: "Add Kubernetes."
Answer outline (strong):
  - Define representative file sizes and burst rates.
  - Measure API latency, queue wait, memory and downstream quotas.
  - Increase synthetic load gradually in an isolated environment.
  - Address the first measured bottleneck and repeat.

Cross-questions:
  > [Likely] If queue age rises but CPU is low? Inspect provider limits and blocked
    I/O.
  > [Likely] What protects users during overload? Bounded admission, visible status
    and a retry policy.
Linked project/block: CertiVault
My project: ____

STORY DRILL  /  CertiVault  /  hypothetical
Symptom    A document remains pending after OCR completes.
Detect     Correlate upload ID, queue job ID, persisted status and UI response time.
Isolate    If the DB says complete, compare a direct API read with the cached
           response and UI state.
Fix        If the cache is stale, invalidate after commit. If the write failed,
           repair worker persistence instead.
Verify     Replay completion, retry and refresh. Assert one final record and a
           visible status change.
Bring      A redacted trace, actual worker code, one denied access test and one
           recovery test.
My actual evidence: ____  Trade-off: ____  Remaining risk: ____

========================================================================
CREDIT COPILOT  /  ML AND REVIEW
========================================================================

--- Updated project defence · Start here ---

Evidence to open in the Credit Copilot repo: docs/claims_ledger.md, reports/final_test.json, reports/model_comparison.md and tests/test_app.py.

K-11  Q: How did the original credit model perform?
[Likely]
Why they ask: They want you to defend a model or workflow decision with local evidence.
Answer outline:
  - The original test had 5,596 rows.
  - Recorded average precision was 0.5612 and ROC-AUC was 0.7849.
  - Brier score was 0.1333 for probability quality.
  - I would cite the original held-out result and disclose the historical Taiwanese population.
Cross-questions:
  > [Likely] Does ROC-AUC tell you the operating threshold? It measures ranking across thresholds. Pick a cutoff on validation using operational constraints.
  > [Likely] Does Brier score prove calibration everywhere? It averages squared probability error. Inspect reliability by score band and report support.
Linked project/block: Credit Copilot, ML and human review
My project: ____

K-12  Q: Why group identical predictor rows?
[Likely]
Why they ask: They want you to defend a model or workflow decision with local evidence.
Answer outline:
  - Dropping the customer ID can leave identical model inputs.
  - Group by the features actually used, including changes to the feature set.
  - Assign complete groups to train, validation or test, checking class balance.
  - Keep monitoring reference overlaps out of model evaluation.
Cross-questions:
  > [Likely] Can matching predictors have conflicting targets? Yes. Investigate and keep them together. The observed features may omit the distinguishing factor.
  > [Likely] Where are encoders and calibrators fit? Fit preprocessing on training folds. Fit calibration on separate eligible predictions and keep the final test sealed.
Linked project/block: Credit Copilot, ML and human review
My project: ____

K-13  Q: Would you ship the tuned model?
[Likely]
Why they ask: They want you to defend a model or workflow decision with local evidence.
Answer outline:
  - The local audit does not establish a stronger tuned model.
  - Paired intervals crossed zero in the reported comparison.
  - Use the same frozen data and inspect discrimination, calibration and review workload.
  - Keep model selection off the sealed test.
Cross-questions:
  > [Likely] What did the 26.4% reduction actually measure? A simulated penalty reduction under a 5:1 assumption versus a 0.50 cutoff.
  > [Likely] How would you test a different cost ratio? Sweep cutoffs on validation and show precision, recall, review load and sensitivity to the ratio.
Linked project/block: Credit Copilot, ML and human review
My project: ____

K-14  Q: How do you keep SHAP, policy and approval separate?
[Likely]
Why they ask: They want you to defend a model or workflow decision with local evidence.
Answer outline:
  - The credit model computes a risk estimate.
  - SHAP contributions describe that prediction under the chosen model and background.
  - Versioned policy clauses support policy statements. A missing clause triggers an explicit evidence gap.
  - The authorized reviewer owns approval. The memo cannot alter the score or choose the decision.
Cross-questions:
  > [Likely] Can a SHAP reason establish causation? A contribution explains the fitted model output. A causal claim needs separate evidence.
  > [Likely] What if the generated memo invents a figure? Validate against supplied values and evidence, use a grounded fallback and record the rejection.
Linked project/block: Credit Copilot, ML and human review
My project: ____

K-15  Q: Would you pick hybrid retrieval from the dev results?
[Likely]
Why they ask: They want you to defend a model or workflow decision with local evidence.
Answer outline:
  - Compare hit rate and abstention on paired fictional policy cases.
  - The ledger reports lexical Hit@5 of 84% with 80% abstention recall.
  - The experimental hybrid reported 89.6% Hit@5 with 52% abstention recall.
  - Review which unsupported questions gained passages and verify a fresh labelled set before switching.
Cross-questions:
  > [Likely] Does Hit@5 mean all required clauses landed? A hit definition can credit one matching clause. Report complete evidence recall for multi-clause cases.
  > [Likely] Can these 150 questions serve as a final holdout? The project treats all 150 as development. Reserve independent human-authored cases for a final run.
Linked project/block: Credit Copilot, ML and human review
My project: ____

STORY DRILL  /  Credit Copilot  /  recorded project evidence
Tuning candidate had no established gain
Pull paired results from the calibration audit and compare the interval with zero. Trace any threshold changes to validation only. Explain the keep-or-switch criterion and the evidence you would collect next. Do not claim a new test run.
Personal contribution I verified: ____



--- FAQ ---

K-01  Q: Why use the UCI default dataset and what can it not establish?
[Likely]
Why they ask: Limit claims.
Weak answer: "It predicts loan approval."
Answer outline (strong):
  - Identify the historical Taiwan credit card population.
  - Define the target as next-month default.
  - Check feature availability at decision time.
  - Limit claims to the studied population and evaluation design.

Cross-questions:
  > [Likely] Can this be deployed for Indian lending? Local evidence and specialist
    review would be required.
  > [Likely] Why remove ID? It identifies a row without a justified predictive role.
Linked project/block: Credit Copilot, A1-A10
My project: ____

K-02  Q: Why LightGBM rather than logistic regression?
[Likely]
Why they ask: Defend model complexity.
Weak answer: "Boosting always wins."
Answer outline (strong):
  - Fit a regularised logistic baseline.
  - Test a tree model for nonlinear interactions.
  - Compare identical splits on ranking, calibration and review cost.
  - Keep the simpler option if gains are not meaningful.

Cross-questions:
  > [Likely] Why not random forest? Include it as a bagging baseline if the tuning
    budget allows.
  > [Likely] What controls overfitting? Leaf size, leaf count and validation-based
    stopping.
Linked project/block: Credit Copilot, A1-A10
My project: ____

--- MOST IMPORTANT ---

K-03  Q: Can ROC-AUC improve while review decisions get worse?
[Likely]
Why they ask: Separate ranking from policy.
Weak answer: "Higher AUC means better approvals."
Answer outline (strong):
  - AUC summarises pairwise ordering.
  - A fixed cutoff depends on actual score values.
  - Inspect calibration and confusion counts near the review boundary.
  - Compare loss and workload at feasible thresholds.

  DRAW IT
    Toy scores: positives .90, .70    negatives .80, .10
    3 of 4 positive-negative pairs correctly ordered -> AUC .75
    Review >= .85  -> 1 flag, 1 missed positive
    Review >= .70  -> 3 flags, 0 missed positives
    Same ranking. Different workload and error counts.

Cross-questions:
  > [Likely] What if two models rank identically? A monotone score change can alter
    fixed-cutoff decisions.
  > [Likely] What if positives are rare? Show precision and recall at the review
    budget.
Linked project/block: Credit Copilot, A1-A10
My project: ____

K-04  Q: How would you calibrate without contaminating the test set?
[Likely]
Why they ask: Protect evaluation.
Weak answer: "Calibrate on all data."
Answer outline (strong):
  - Reserve the final test set.
  - Generate independent calibration predictions using held-out data or folds.
  - Compare calibration methods on validation data.
  - Report reliability bins and probability loss on unseen examples.

Cross-questions:
  > [Likely] Why not isotonic by default? Flexible fits can overfit small samples.
  > [Likely] Can Brier score alone prove calibration? It also reflects
    discrimination.
Linked project/block: Credit Copilot, A1-A10
My project: ____

K-05  Q: How do you set a threshold if mistake costs are unknown?
[Likely]
Why they ask: Avoid fake precision.
Weak answer: "Choose 0.5."
Answer outline (strong):
  - State which outcomes count as errors.
  - Compare a range of assumed cost ratios.
  - Apply review capacity and show sensitivity to the assumptions.
  - Ask the decision owner to choose the trade-off before final evaluation.

Cross-questions:
  > [Likely] Review itself has a cost? Include all flagged cases in workload costs.
  > [Likely] No cost estimates at all? Report a frontier of recall versus review
    volume.
Linked project/block: Credit Copilot, A1-A10
My project: ____

K-06  Q: A SHAP chart and policy text disagree. Which wins?
[Likely]
Why they ask: Separate model behaviour from policy.
Weak answer: "Trust SHAP."
Answer outline (strong):
  - SHAP attributes a prediction relative to a reference.
  - A policy is an external rule with scope and dates.
  - Show separate evidence and identify the conflict.
  - Send unresolved cases to a reviewer rather than inventing a reconciliation.

Cross-questions:
  > [Likely] Can SHAP explain causation? No, it describes model attribution.
  > [Likely] Why different numbers? Check raw margin, probability and calibration
    scales.
Linked project/block: Credit Copilot, A1-A10
My project: ____

--- IMPORTANT ---

K-07  Q: Why add RAG when an explanation template exists?
[Likely]
Why they ask: Justify retrieval.
Weak answer: "RAG sounds advanced."
Answer outline (strong):
  - Use a template for trusted numeric facts.
  - Retrieve when users need changing policy clauses.
  - Compare against a short authorised context baseline.
  - Keep citations and abstain where policy support is missing.

Cross-questions:
  > [Likely] Could fine-tuning replace policy updates? It cannot ensure current
    traceable clauses.
  > [Likely] If no policy is available? Return only permitted model facts and
    disclose the gap.
Linked project/block: Credit Copilot, A1-A10
My project: ____

K-08  Q: How would you prevent stale human approvals?
[Likely]
Why they ask: Bind decisions to evidence.
Weak answer: "Save a boolean."
Answer outline (strong):
  - Persist the case revision, action and evidence version.
  - Authenticate the reviewer when the graph resumes.
  - Recheck scope and version before an atomic conditional write.
  - Require a fresh decision after a material change.

  DRAW IT
    Case v1 -> propose -> pause -> reviewer approves v1
                                       |
                          still v1 and authorised?
                           yes -> conditional commit
                           no  -> stop, request fresh review

Cross-questions:
  > [Likely] Two clicks? Reuse one logical operation key and return its receipt.
  > [Likely] Crash after acceptance? Reconcile before resending.
Linked project/block: Credit Copilot, A1-A10
My project: ____

K-09  Q: The API score differs from the notebook. How do you isolate it?
[Likely]
Why they ask: Debug parity.
Weak answer: "Train again."
Answer outline (strong):
  - Freeze one redacted input and artifact.
  - Compare field mapping and transformed features.
  - Check class order, calibration and rounding.
  - Add an end-to-end parity test with an explicit tolerance.

Cross-questions:
  > [Likely] Only decisions differ? Inspect threshold version and equality handling.
  > [Likely] Which run was deployed? Link the artifact digest to an MLflow run.
Linked project/block: Credit Copilot, A1-A10
My project: ____

K-10  Q: What would make you stop a release?
[Likely]
Why they ask: Judge readiness.
Weak answer: "Only a crash."
Answer outline (strong):
  - Define mandatory privacy and review checks.
  - Compare paired quality results and failed slices.
  - Test stale decisions and missing evidence paths.
  - Hold the release on a critical violation and verify the fallback.

Cross-questions:
  > [Likely] High average score? It cannot offset a forbidden write.
  > [Likely] Who owns the decision? Name the accountable reviewer and the evidence
    they need.
Linked project/block: Credit Copilot, A1-A10
My project: ____

STORY DRILL  /  Credit Copilot, A1-A10  /  hypothetical
Symptom    The deployed review queue grows even though offline AUC looks stable.
Detect     Plot daily review volume, score bands and model, threshold and calibration
           versions.
Isolate    Replay identical records offline and through the API. Compare each
           intermediate feature and score.
Fix        If decisions alone differ, ship the threshold with the artifact and remove
           premature rounding.
Verify     Test below, at and above the boundary. Compare held-out FN, FP and
           workload under declared assumptions.
Bring      UCI split notes, a logistic baseline, reliability plot, SHAP scale and
           approval replay.
My actual evidence: ____  Trade-off: ____  Remaining risk: ____

========================================================================
TOKENSAVER  /  COST, ROUTING AND MEMORY
========================================================================

--- Updated project defence · Start here ---

Evidence to open in the TokenSaver repo: README.md, docs/TOKENSAVER_END_TO_END_FLOW.md, EVALUATION_GUIDE.md and the Cache Safety Lab.

T-11  Q: What can the hosted TokenSaver demo prove?
[Likely]
Why they ask: They want you to defend an optimisation with a matched check and an explicit trade-off.
Answer outline:
  - The hosted extractor can demonstrate cache lookup and trace behaviour on fictional inputs.
  - Repeat an identical allowed request and inspect miss then hit.
  - Check provider attempts and billable usage separately.
  - Test a real local model with matched settings before making production savings claims.
Cross-questions:
  > [Likely] Does a hit always cost zero? A hit can still incur embeddings, lookup or other work. Count all actual charges and latency.
  > [Likely] Does a faster single hit prove lower P95? Replay matched loads with enough samples and report cold and warm P95 separately.
Linked project/block: TokenSaver, LLMOps and safe reuse
My project: ____

T-12  Q: What needs to be in a cache key beyond the question?
[Likely]
Why they ask: They want you to defend an optimisation with a matched check and an explicit trade-off.
Answer outline:
  - Include user or tenant scope for scoped requests.
  - Include the effective model, prompt and output-schema versions.
  - Fingerprint authorized source versions and relevant context.
  - Bypass personalized credit memos and invalidate affected entries when state changes.
Cross-questions:
  > [Likely] Why is TTL insufficient? A policy may change before expiry. Use effective source version or explicit invalidation.
  > [Likely] What happens after an access revoke? Check access before lookup and prevent reuse across the old and new authorization contexts.
Linked project/block: TokenSaver, LLMOps and safe reuse
My project: ____

T-13  Q: How do you detect a false semantic hit?
[Likely]
Why they ask: They want you to defend an optimisation with a matched check and an explicit trade-off.
Answer outline:
  - Compare the actual served entry with the current authorized request.
  - Test hard negatives where date, amount, unit, negation or scope changes.
  - Log whether reuse was eligible and whether the served entry was valid.
  - Tune on development and measure false reuse among audited served hits.
Cross-questions:
  > [Likely] What if the answer text happened to match? An unauthorized or stale reuse is a false hit even if the resulting text happens to be identical.
  > [Likely] What if no threshold is good enough? Keep semantic reuse disabled for that scope and use exact caching or fresh generation.
Linked project/block: TokenSaver, LLMOps and safe reuse
My project: ____

T-14  Q: How can a cheaper route increase cost per successful task?
[Likely]
Why they ask: They want you to defend an optimisation with a matched check and an explicit trade-off.
Answer outline:
  - The first model can fail the output contract.
  - Retries and fallback calls add expense and delay.
  - Sum all measured charges, including failed attempts.
  - Divide by successful tasks and report quality, coverage and latency together.
Cross-questions:
  > [Likely] What if usage or prices are missing? Report incomplete known cost and leave the full ratio unavailable.
  > [Likely] Would mock prices justify a savings percentage? Use mock prices to verify the calculator. A real claim needs matched traces and observed billing inputs.
Linked project/block: TokenSaver, LLMOps and safe reuse
My project: ____

T-15  Q: How would you test a memory correction end to end?
[Likely]
Why they ask: They want you to defend an optimisation with a matched check and an explicit trade-off.
Answer outline:
  - Create a synthetic user and save an allowed preference.
  - Correct it, then start a fresh request that would reveal stale recall.
  - Inspect retrieved state and the answer. Repeat after deletion and for another user.
  - Confirm memory updates invalidate any affected cached responses.
Cross-questions:
  > [Likely] What if the response says deletion succeeded? Inspect storage and retrieval after the next turn. An acknowledgement alone is weak evidence.
  > [Likely] Where should Credit Copilot use durable memory? Keep application data out of durable preferences and use explicitly authorized host state.
Linked project/block: TokenSaver, LLMOps and safe reuse
My project: ____

STORY DRILL  /  TokenSaver  /  recorded project evidence
Stale-policy cache safety lab
Compare the query-only simulation with the version-aware run. Inspect which version was served, explain the invalidation rule, and replay a same-version repeat and a version bump as regression cases.
Personal contribution I verified: ____



--- FAQ ---

T-01  Q: What is TokenSaver actually optimising?
[Likely]
Why they ask: Define success.
Weak answer: "Use fewer tokens."
Answer outline (strong):
  - Choose a user task and correctness rubric.
  - Measure spend across all attempts.
  - Divide by successful tasks with the denominator disclosed.
  - Constrain latency, privacy and minimum quality.

  DRAW IT
    Fictional same workload, 10 tasks
    Route A costs 12 units, completes 8 -> 12/8 = 1.50 per success
    Route B costs 10 units, completes 5 -> 10/5 = 2.00 per success
    Lower total spend can still be a worse result.

Cross-questions:
  > [Likely] No successes? The ratio is undefined and the route fails.
  > [Likely] Cheaper tokens but more calls? Compare complete task costs.
Linked project/block: TokenSaver, A11
My project: ____

T-02  Q: Why exact caching before semantic caching?
[Likely]
Why they ask: Control false reuse.
Weak answer: "Embeddings understand meaning."
Answer outline (strong):
  - An exact key gives a predictable baseline.
  - Semantic matching can reuse paraphrases.
  - Similar questions may differ by date, number or negation.
  - Validate false hits before widening reuse.

Cross-questions:
  > [Likely] What should never be shared? Private case answers across users or
    tenants.
  > [Likely] How test negation? Pair near-identical queries with opposite expected
    outcomes.
Linked project/block: TokenSaver, A11
My project: ____

--- MOST IMPORTANT ---

T-03  Q: Which fields belong in a cache key?
[Likely]
Why they ask: Preserve answer validity.
Weak answer: "Hash the question."
Answer outline (strong):
  - Include authorised scope and relevant request context.
  - Include policy, index and prompt versions.
  - Account for model configuration and effective date.
  - Recheck rights on reads and bypass unsafe cases.

  DRAW IT
    Question -> authorise -> scope + date + revision + request key
                                             |
                                eligible hit? -> verify freshness
                                      miss    -> generate and validate

Cross-questions:
  > [Likely] Why not use only a TTL? Permissions can change before expiry.
  > [Likely] How handle deletions? Invalidate derived entries and check the current
    source state.
Linked project/block: TokenSaver, A11
My project: ____

T-04  Q: How would you choose a semantic threshold?
[Likely]
Why they ask: Evaluate a decision boundary.
Weak answer: "Use cosine above 0.9."
Answer outline (strong):
  - Label reusable and unsafe query pairs.
  - Split by query family before tuning.
  - Sweep thresholds and compare hit rate with false reuse.
  - Validate on unseen families and languages.

Cross-questions:
  > [Likely] Why separate languages? Similarity distributions can differ.
  > [Likely] How price a false match? Use task-specific harm estimates or make it a
    hard exclusion.
Linked project/block: TokenSaver, A11
My project: ____

T-05  Q: When should the router escalate to a larger model?
[Likely]
Why they ask: Choose a routing rule.
Weak answer: "Hard prompts go to a bigger model."
Answer outline (strong):
  - Define observable difficulty signals.
  - Establish a dependable single-model baseline.
  - Use a held-out comparison of eligible routes.
  - Escalate only where expected quality gain justifies added cost and time.

Cross-questions:
  > [Likely] Why not use self-confidence alone? It may be uncalibrated.
  > [Likely] How avoid double billing? Include both first and fallback calls in
    evaluation.
Linked project/block: TokenSaver, A11
My project: ____

T-06  Q: How do you compare prompt compression methods?
[Likely]
Why they ask: Protect critical evidence.
Weak answer: "Shorter is better."
Answer outline (strong):
  - Test uncompressed prompts first.
  - Preserve numbers, exceptions, dates and source IDs.
  - Compare extractive selection with compression under the same task set.
  - Measure compression overhead and factual errors.

Cross-questions:
  > [Likely] What if a qualifier disappears? Reject that compression and retain the
    original evidence.
  > [Likely] Is token reduction proportional to latency savings? No, measure
    preprocessing and generation separately.
Linked project/block: TokenSaver, A11
My project: ____

--- IMPORTANT ---

T-07  Q: What should remain in conversational memory?
[Likely]
Why they ask: Control persistent state.
Weak answer: "Keep the whole chat."
Answer outline (strong):
  - Separate short-lived task state from reusable preferences.
  - Store only consented information with provenance.
  - Set expiry and deletion behaviour.
  - Avoid using old memory as current policy evidence.

Cross-questions:
  > [Likely] Conflicting facts? Prefer current verified sources and ask for
    clarification where appropriate.
  > [Likely] What about summaries? They also need correction and deletion paths.
Linked project/block: TokenSaver, A11
My project: ____

T-08  Q: How do you benchmark cold and warm caches fairly?
[Likely]
Why they ask: Avoid inflated hit rates.
Weak answer: "Repeat identical prompts."
Answer outline (strong):
  - Freeze a representative request sequence.
  - Run a clean-cache trial and a declared warm-up trial.
  - Include misses, refreshes and expiry in the accounting.
  - Report per-slice latency and reuse errors.

Cross-questions:
  > [Likely] Does order matter? Yes, it determines what can be reused.
  > [Likely] Can you tune on the benchmark? Use a separate development workload.
Linked project/block: TokenSaver, A11
My project: ____

T-09  Q: How would you calculate spend with cached input and retries?
[Likely]
Why they ask: Avoid double counting.
Weak answer: "Multiply every token by one price."
Answer outline (strong):
  - Record provider and rate version for each attempt.
  - Separate billable uncached input, cached input and output.
  - Add paid tools, reranking and routing costs.
  - Reconcile missing usage with the billing record.

Cross-questions:
  > [Likely] Is a timeout free? The request may have completed remotely.
  > [Likely] Is a local answer hit the same as a provider prefix hit? No, a prefix
    hit can still require generation.
Linked project/block: TokenSaver, A11
My project: ____

T-10  Q: When would you disable TokenSaver?
[Likely]
Why they ask: Show a rollback rule.
Weak answer: "Never disable savings."
Answer outline (strong):
  - Watch false reuse and completion by segment.
  - Compare with an uncached control under matched load.
  - Disable the failing cache or route independently.
  - Verify that quality recovers and record the cost impact.

Cross-questions:
  > [Likely] One tenant affected? Isolate that scope while investigating shared risk.
  > [Likely] Which metric can hide failure? Average cost alone hides failed tasks.
Linked project/block: TokenSaver, A11
My project: ____

STORY DRILL  /  TokenSaver, A11  /  hypothetical
Symptom    A cache hit returns an answer from an outdated policy.
Detect     Compare effective date, cited revision, authorised scope and cache
           metadata.
Isolate    Repeat the same request without caching while holding permissions and
           retrieval fixed.
Fix        If confirmed, use a version-aware key, invalidate superseded entries and
           bypass ambiguous requests.
Verify     Replay two policy dates, two fictional tenants and a revoked permission.
           Measure cold and warm results.
Bring      Matched cost per success, p95 latency, false reuse cases and a cache
           bypass switch.
My actual evidence: ____  Trade-off: ____  Remaining risk: ____

========================================================================
RAG DOCTOR  /  FAILURE DIAGNOSIS
========================================================================

--- Updated project defence · Start here ---

Evidence to open in the RAG Doctor repo: CROSS_VALIDATION.md, web/impact.json, impact.py and tests/test_impact.py.

R-11  Q: How do you locate the first observable failure?
[Likely]
Why they ask: They want you to defend a diagnosis with observed stages and a reproducible test.
Answer outline:
  - Read the source and version, candidate list, final ranking, context and generated citations in order.
  - An expected candidate missing before ranking points to an earlier stage than a re-ranked candidate dropped at top-k.
  - A passage in ranking but absent from context points to assembly or budget.
  - Return unresolved if the trace cannot support a diagnosis.
Cross-questions:
  > [Likely] What if retrieval was skipped on a cache hit? Use cache and source-version evidence. A skipped stage differs from an observed empty result.
  > [Likely] Can one trace prove the root cause? It can narrow the cause. Change one variable in a paired replay to test the hypothesis.
Linked project/block: RAG Doctor, RAG reliability
My project: ____

R-12  Q: Why did relaxing the retrieval rule leave the net score unchanged?
[Likely]
Why they ask: They want you to defend a diagnosis with observed stages and a reproducible test.
Answer outline:
  - The paired Fix Impact Lab reports 114 development questions.
  - All-required-clause hits changed from 67 to 73 on answerable cases.
  - Correct empty results changed from 16 to 10 on questions expected to abstain.
  - Both summed scores were 83 of 114, so inspect individual recoveries and regressions.
Cross-questions:
  > [Likely] Can totals prove which questions changed? Compare each case ID before and after. Totals only give the net effect.
  > [Likely] Would you ship based on these totals? Review false retrievals, citation quality and target costs, then confirm on independent cases.
Linked project/block: RAG Doctor, RAG reliability
My project: ____

R-13  Q: Why distinguish replay from a fresh retrieval probe?
[Likely]
Why they ask: They want you to defend a diagnosis with observed stages and a reproducible test.
Answer outline:
  - Replay keeps the original ranks and varies a downstream parameter such as top-k or context budget.
  - A probe reruns host search with a changed retrieval setting.
  - Require the baseline observation to reproduce before assigning an effect to the change.
  - Take a fresh trace if the snapshot or baseline diverges.
Cross-questions:
  > [Likely] Can replay test a synonym dictionary change? Use a fresh retrieval probe for a change that affects candidate generation.
  > [Likely] What does packaged and sibling ranking parity prove? The paired configuration returned matching ordered IDs in that check. Relevance is measured separately.
Linked project/block: RAG Doctor, RAG reliability
My project: ____

R-14  Q: How do you prevent label leakage in diagnosis?
[Likely]
Why they ask: They want you to defend a diagnosis with observed stages and a reproducible test.
Answer outline:
  - The diagnostic engine sees sanitized observations.
  - Store expected clauses and injection labels on the evaluator side.
  - Avoid file names and IDs that reveal injected failures.
  - Test that changing a hidden label leaves the production-style diagnosis unchanged.
Cross-questions:
  > [Likely] Can references ever aid diagnosis? Use a separate disclosed reference-assisted mode with reviewed evidence.
  > [Likely] How should an invalid injection be counted? Report it separately and state the denominator for valid paired trials.
Linked project/block: RAG Doctor, RAG reliability
My project: ____

R-15  Q: What do 18 tentative findings from 114 unresolved cases mean?
[Likely]
Why they ask: They want you to defend a diagnosis with observed stages and a reproducible test.
Answer outline:
  - The assisted report describes tentative coverage over that previously unresolved subset.
  - It leaves 96 cases unresolved.
  - Hypotheses still need evidence and manual review.
  - Report coverage, correctness where verified and the unresolved rate separately.
Cross-questions:
  > [Likely] Is 18/114 accuracy? It is the share receiving a tentative finding. Accuracy requires reviewed labels and matching predictions.
  > [Likely] Why report healthy false alarms? A detector that flags correct answers or correct abstentions wastes debugging time and ruins trust.
Linked project/block: RAG Doctor, RAG reliability
My project: ____

STORY DRILL  /  RAG Doctor  /  recorded project evidence
Relaxed retrieval recovered evidence and introduced regressions
Use the paired 114-case report. Inspect one recovery and RAG-091 as an expected-empty regression. Show both outcomes and describe a re-test that preserves complete evidence and correct abstention.
Personal contribution I verified: ____



--- FAQ ---

R-01  Q: How is RAG Doctor different from a score dashboard?
[Likely]
Why they ask: Define a testable output.
Weak answer: "It grades answers."
Answer outline (strong):
  - A dashboard reports symptoms.
  - A diagnosis proposes the first failing stage and supporting evidence.
  - Compare that proposed stage with reviewed labels.
  - Replay the suggested change to verify recovery.

Cross-questions:
  > [Likely] Is correlation enough? No, isolate the suspected stage with a controlled
    substitution.
  > [Likely] No evidence? Return unknown rather than guessing.
Linked project/block: RAG Doctor, A12
My project: ____

R-02  Q: How would you label ground truth for diagnosis?
[Likely]
Why they ask: Establish independent labels.
Weak answer: "Ask the same model."
Answer outline (strong):
  - Create clean controls and cases with known single faults.
  - Include reviewed natural failures when available.
  - Have reviewers label evidence and reconcile disagreements.
  - Hold out source families for evaluation.

Cross-questions:
  > [Likely] Several faults? Use multiple labels or a declared primary-cause rule.
  > [Likely] How prevent shortcuts? Remove identifiers that reveal the injected
    fault.
Linked project/block: RAG Doctor, A12
My project: ____

--- MOST IMPORTANT ---

R-03  Q: What do you record for a failed retrieval request?
[Likely]
Why they ask: Design useful traces.
Weak answer: "Save everything."
Answer outline (strong):
  - Record corpus, parser and embedding versions.
  - Keep scoped IDs and ranks before and after reranking.
  - Track final context membership and truncation.
  - Store redacted claim checks with a linked request reference.

Cross-questions:
  > [Likely] Why avoid raw prompts? They can contain private documents.
  > [Likely] What if evidence is deleted? Respect deletion and mark replay limits
    explicitly.
Linked project/block: RAG Doctor, A12
My project: ____

R-04  Q: How do you distinguish extraction loss from retrieval loss?
[Likely]
Why they ask: Identify the earliest failure.
Weak answer: "Change embeddings."
Answer outline (strong):
  - Find the known clause in the original source.
  - Inspect parsed text and table layout.
  - Confirm the chunk exists and is eligible for that user and date.
  - Only then compare search results with the eligible chunk.

  DRAW IT
    Source -> parsed text -> eligible chunk -> candidates -> rerank
                                                               |
    Answer <- UI / parser <- generation <- packed context <----+
    Find the earliest missing evidence before changing models.

Cross-questions:
  > [Likely] Text in PDF but missing from output? Inspect OCR and parsing first.
  > [Likely] Clause filtered by permission? A correct denial is not a retrieval miss.
Linked project/block: RAG Doctor, A12
My project: ____

R-05  Q: How do you isolate a reranker regression?
[Likely]
Why they ask: Control the candidate set.
Weak answer: "Increase top-k."
Answer outline (strong):
  - Freeze the original candidate list.
  - Compare old and new ranks of required passages.
  - Inspect final selection and context packing separately.
  - Bypass the reranker once to test whether answer support recovers.

Cross-questions:
  > [Likely] Candidate never present? Investigate upstream retrieval.
  > [Likely] Higher NDCG but lower task success? Inspect required exceptions dropped
    near the cutoff.
Linked project/block: RAG Doctor, A12
My project: ____

R-06  Q: Why can Hit@5 be perfect while answers are incomplete?
[Likely]
Why they ask: Distinguish a hit from coverage.
Weak answer: "A hit means success."
Answer outline (strong):
  - A hit requires any relevant passage.
  - Some questions require a rule and an exception.
  - Measure coverage of all required evidence and final claim support.
  - Evaluate unsupported requests separately.

  DRAW IT
    Required {rule, exception}      Found [rule, X, Y, Z, W]
    Hit@5 = 1     Recall@5 = 1/2     Full coverage = no

Cross-questions:
  > [Likely] Gold IDs change after chunking? Map to stable source spans.
  > [Likely] What does MRR add? It rewards placing the first relevant result early.
Linked project/block: RAG Doctor, A12
My project: ____

--- IMPORTANT ---

R-07  Q: How do you compare hybrid search with dense retrieval?
[Likely]
Why they ask: Justify more infrastructure.
Weak answer: "Hybrid wins."
Answer outline (strong):
  - Freeze queries, permissions and index versions.
  - Run lexical and dense baselines independently.
  - Combine ranks and measure gains on exact codes and paraphrases.
  - Keep added complexity only if quality and latency meet targets.

Cross-questions:
  > [Likely] Why use rank fusion? Raw relevance scales can differ.
  > [Likely] How handle duplicate chunks? Deduplicate by stable evidence identity
    before measuring coverage.
Linked project/block: RAG Doctor, A12
My project: ____

R-08  Q: How do you detect an answer-generation failure?
[Likely]
Why they ask: Separate evidence from response.
Weak answer: "The LLM hallucinated."
Answer outline (strong):
  - Check that the exact supporting text reaches the final prompt.
  - Replay with minimal approved evidence.
  - Compare the raw generated response with parsed and displayed content.
  - Classify the failure only after ruling out transformation errors.

Cross-questions:
  > [Likely] Draft correct but UI wrong? Inspect field mapping and rendering.
  > [Likely] Bad even with correct context? Check instructions, model behaviour and
    reference validity.
Linked project/block: RAG Doctor, A12
My project: ____

R-09  Q: Which metrics belong in a diagnosis report?
[Likely]
Why they ask: Defend evaluation against class imbalance.
Weak answer: "Accuracy only."
Answer outline (strong):
  - Show fault counts and a confusion matrix.
  - Report per-class precision, recall and macro F1.
  - Count clean cases incorrectly blamed and unknown outcomes.
  - Measure how often a verified fix restores task success.

Cross-questions:
  > [Likely] How treat unknown? Disclose coverage and define whether unknown counts
    as an error.
  > [Likely] What if rare classes have few examples? Show counts and avoid precise
    claims.
Linked project/block: RAG Doctor, A12
My project: ____

R-10  Q: How do you check that a proposed fix generalises?
[Likely]
Why they ask: Prevent benchmark overfitting.
Weak answer: "Retest the broken query."
Answer outline (strong):
  - Confirm recovery on the original reproduction.
  - Test related unseen documents and paraphrases.
  - Rerun clean controls and permission cases.
  - Compare latency, budget and newly introduced errors.

Cross-questions:
  > [Likely] Why retain failed examples? They become regression tests after
    evaluation.
  > [Likely] Why avoid automatic production changes? A local improvement can harm
    other cases.
Linked project/block: RAG Doctor, A12
My project: ____

STORY DRILL  /  RAG Doctor, A12  /  hypothetical
Symptom    An answer cites the right policy but misses an exception.
Detect     Locate the exception in parsed text, first-stage candidates, reranked list
           and final context.
Isolate    If it falls out after ranking, freeze candidates and supply the original
           exception manually.
Fix        If overlap crowded it out, deduplicate evidence and test linking clauses
           to their exceptions.
Verify     Recheck exception coverage, clean controls, answer support and token cost
           on untouched policies.
Bring      An annotated failure trace, stage confusion matrix, unknown cases and
           verified fix replay.
My actual evidence: ____  Trade-off: ____  Remaining risk: ____

========================================================================
SAANSSAATHI  /  AIR-QUALITY FORECASTING
========================================================================

--- FAQ ---

A-01  Q: What exactly does SaansSaathi forecast?
[Likely]
Why they ask: Define the prediction contract.
Weak answer: "Air quality tomorrow."
Answer outline (strong):
  - Choose one pollutant, unit and station first.
  - Specify the issue time, target horizon and timezone.
  - State whether the target is an hourly observation or an aggregate.
  - Preserve the source and observation time in the output.

Cross-questions:
  > [Likely] Is concentration the same as AQI? No, an index needs a specified
    conversion and averaging convention.
  > [Likely] Why one station first? It exposes timing and quality issues before
    spatial scaling.
Linked project/block: SaansSaathi, A13
My project: ____

A-02  Q: Why use persistence as a baseline?
[Likely]
Why they ask: Demand evidence of added value.
Weak answer: "It is simple."
Answer outline (strong):
  - Predict the last available observation for each horizon.
  - Add a seasonal baseline using an available matching hour.
  - Score every model on the same valid timestamps.
  - Keep the baseline if the complex model adds no stable gain.

Cross-questions:
  > [Likely] Why can persistence be strong? Adjacent readings may be highly
    correlated.
  > [Likely] Longer horizon? Compare by horizon instead of pooling all predictions.
Linked project/block: SaansSaathi, A13
My project: ____

--- MOST IMPORTANT ---

A-03  Q: How would you combine OpenAQ and weather data?
[Likely]
Why they ask: Avoid invalid joins.
Weak answer: "Merge by date."
Answer outline (strong):
  - Match station location to the chosen weather source.
  - Normalise timestamps and units before joining.
  - Check issue time, valid time and actual availability.
  - Inspect missing and duplicated records after the join.

Cross-questions:
  > [Likely] Nearest grid point always representative? Local conditions can differ,
    so document spatial mismatch.
  > [Likely] Daylight saving? Use a consistent UTC timeline and convert for display.
Linked project/block: SaansSaathi, A13
My project: ____

A-04  Q: Can historical observed weather predict tomorrow in a backtest?
[Likely]
Why they ask: Catch future leakage.
Weak answer: "Historical data is always safe."
Answer outline (strong):
  - Set the simulated forecast origin.
  - Exclude measurements unavailable at that origin.
  - Use archived forecasts from an eligible earlier issue when available.
  - Report a lag-only baseline if historical forecast vintages cannot be established.

  DRAW IT
    07:00   08:00   09:00   10:00   11:00
                      issue           target
    Use records available by 09:00, including a valid earlier forecast
    for 11:00. Never use the observed 11:00 weather as a 09:00 input.

Cross-questions:
  > [Likely] Does a historical endpoint prove availability? No, verify the particular
    product and run timestamps.
  > [Likely] How test it? Change all later observations and check earlier features
    remain unchanged.
Linked project/block: SaansSaathi, A13
My project: ____

A-05  Q: How would you split a time-series dataset?
[Likely]
Why they ask: Test deployment realism.
Weak answer: "Shuffle and split."
Answer outline (strong):
  - Train on the past and evaluate later periods.
  - Roll the origin forward over several conditions.
  - Exclude training rows whose target labels are still unavailable.
  - Preserve an untouched final period for the selected design.

  DRAW IT
    Train [1 2 3]     -> test [4 5]
    Train [1 2 3 4 5] -> test [6 7]
    Move the cutoff forward. Check label availability at each origin.

Cross-questions:
  > [Likely] Why a gap? Label delays and overlapping windows may require an embargo.
  > [Likely] New station deployment? Hold out stations separately to test spatial
    transfer.
Linked project/block: SaansSaathi, A13
My project: ____

A-06  Q: Why might a 24-row lag be wrong?
[Likely]
Why they ask: Inspect sampling assumptions.
Weak answer: "It always means yesterday."
Answer outline (strong):
  - Sort and deduplicate within each sensor.
  - Inspect missing hours and frequency changes.
  - Align to a time grid or join by timestamp.
  - Shift within station and confirm the value existed at issue time.

Cross-questions:
  > [Likely] How handle outages? Include missingness and staleness and abstain when
    necessary.
  > [Likely] Can interpolation leak? A fill using later values can reveal the future.
Linked project/block: SaansSaathi, A13
My project: ____

--- IMPORTANT ---

A-07  Q: Which metrics should a forecast report include?
[Likely]
Why they ask: Explain ordinary and extreme errors.
Weak answer: "Show a single RMSE."
Answer outline (strong):
  - Use MAE for typical absolute errors in original units.
  - Use RMSE to emphasise large misses.
  - Break out results by horizon, station and high-reading periods.
  - Report coverage and matched persistence errors.

Cross-questions:
  > [Likely] Why avoid MAPE near zero? A small denominator can dominate the ratio.
  > [Likely] How compare sites? Show both pooled and per-station results.
Linked project/block: SaansSaathi, A13
My project: ____

A-08  Q: What should happen when a sensor stops updating?
[Likely]
Why they ask: Design a reliable live demo.
Weak answer: "Keep showing the last result."
Answer outline (strong):
  - Display measurement time and freshness.
  - Mark stale inputs under a declared policy.
  - Switch to a validated fallback or suppress an unsupported forecast.
  - Alert the owner and verify recovery after fresh readings arrive.

Cross-questions:
  > [Likely] Why not silently use another station? Location differences can change
    the meaning.
  > [Likely] How simulate this? Freeze test timestamps and inspect the displayed
    state.
Linked project/block: SaansSaathi, A13
My project: ____

A-09  Q: Why include an agent in a numerical forecast?
[Likely]
Why they ask: Keep the forecast auditable.
Weak answer: "The agent predicts pollution."
Answer outline (strong):
  - Use deterministic code to retrieve verified readings.
  - Keep the numerical model responsible for predictions.
  - Let the assistant explain values, units, uncertainty and provenance.
  - Compare with a template and disable unsupported claims.

Cross-questions:
  > [Likely] Can it invent a missing reading? No, report missing data explicitly.
  > [Likely] What if a user requests health advice? Keep this demo limited to sourced
    environmental observations and forecasts.
Linked project/block: SaansSaathi, A13
My project: ____

A-10  Q: Live errors doubled after a release. What would you inspect?
[Likely]
Why they ask: Diagnose temporal regressions.
Weak answer: "Retrain now."
Answer outline (strong):
  - Check station ID, unit, time alignment and missingness first.
  - Reconstruct a past feature row using records available then.
  - Compare the old model and persistence on the same timestamps.
  - Investigate changing relationships only after verifying the pipeline.

Cross-questions:
  > [Likely] Both models worsen? Look for a shared source change or unusual
    conditions.
  > [Likely] Which artifact proves the fix? A matched before-and-after replay by
    horizon.
Linked project/block: SaansSaathi, A13
My project: ____

STORY DRILL  /  SaansSaathi, A13  /  hypothetical
Symptom    The backtest beats persistence but the live demo does not.
Detect     Compare a saved issue-time feature row with reconstructed historical data.
Isolate    Exclude weather observations that arrived after the forecast and rerun the
           same origins.
Fix        If leakage was present, join by availability time or fall back to a
           lag-only forecast.
Verify     Mutate future rows. Earlier predictions must remain unchanged. Recompute
           MAE versus persistence.
Bring      One forecast timeline, matched baseline table, coverage, stale-data demo
           and timezone notes.
My actual evidence: ____  Trade-off: ____  Remaining risk: ____

========================================================================
SATARKSMS  /  HINGLISH SCAM CLASSIFICATION
========================================================================

--- Updated project defence · Start here ---

Evidence to open in the SatarkSMS repo: README.md, reports/verification.md, docs/data-card.md and artifacts/evaluation.json.

S-11  Q: What does SatarkSMS actually classify?
[Likely]
Why they ask: They want you to defend a model claim at the right evaluation scope.
Answer outline:
  - The trained English model scores spam using the public UCI ham/spam labels.
  - The multilingual caution layer surfaces suspect cues and uncertainty.
  - The app lets users in India paste and check a message. Links stay inert.
  - Validated Hindi and Hinglish fraud accuracy remains unmeasured.
Cross-questions:
  > [Likely] Can a bank impersonation score establish sender identity? It indicates message patterns. Sender verification needs an independent channel.
  > [Likely] Why separate spam and fraud? Promotion and fraud are different outcomes with different evidence and error costs.
Linked project/block: SatarkSMS, Applied NLP and reliable evaluation
My project: ____

S-12  Q: How did the recall floor affect threshold choice?
[Likely]
Why they ask: They want you to defend a model claim at the right evaluation scope.
Answer outline:
  - Set a provisional minimum recall on development.
  - Among feasible thresholds reduce false alerts on genuine OTP and bank slices.
  - Freeze the threshold before the grouped test.
  - The synthetic selected model recorded 75.2% test recall below the provisional 80% dev floor. Report the miss.
Cross-questions:
  > [Likely] Should you retune on that grouped test? Use the result for diagnosis and reserve a fresh test if it informs changes.
  > [Likely] What if no threshold meets the floor? Document that outcome and keep uncertainty or review available while improving the data or model.
Linked project/block: SatarkSMS, Applied NLP and reliable evaluation
My project: ____

S-13  Q: How do you report false alarms without hiding the sample size?
[Likely]
Why they ask: They want you to defend a model claim at the right evaluation scope.
Answer outline:
  - Report false positives divided by genuine negatives and show the count.
  - The UCI model reported 3.08 false positives per 1,000 ham messages.
  - The synthetic sensitive slices showed 12 of 38 bank alerts and 0 of 38 OTPs flagged.
  - Each sensitive slice represents one family, so use the numbers as limited diagnostics.
Cross-questions:
  > [Likely] Does zero of 38 prove zero risk? It means no false alarms were seen in that small slice. Test more independent families.
  > [Likely] Can you compare these rates directly? Only on a shared task and matched population would the rate comparison support a model choice.
Linked project/block: SatarkSMS, Applied NLP and reliable evaluation
My project: ____

S-14  Q: Why split by message family before training?
[Likely]
Why they ask: They want you to defend a model claim at the right evaluation scope.
Answer outline:
  - OTP and bank templates share phrases even when numbers change.
  - Group near duplicates, rewritten templates and translations before splitting.
  - Fit the vectorizer and classifier on training only.
  - Save IDs, grouping rules and class support with the split.
Cross-questions:
  > [Likely] What does a random split risk? The model can recognize template fragments seen during training and inflate test results.
  > [Likely] What is a useful failure audit? Inspect which template families drive false positives and replay a real or consented independent sample when available.
Linked project/block: SatarkSMS, Applied NLP and reliable evaluation
My project: ____

S-15  Q: How would you justify LoRA over TF-IDF?
[Likely]
Why they ask: They want you to defend a model claim at the right evaluation scope.
Answer outline:
  - Use the same task, reviewed labels and evaluation groups.
  - Measure quality, inference latency and cost against the simpler trained baseline.
  - Verify adapter reload and the saved classifier head before comparison.
  - Treat the optional LoRA path as an experiment until the comparison is run and recorded.
Cross-questions:
  > [Likely] Why use character n-grams in the baseline? They pick up spelling variants and substrings. Audit whether exact template fragments dominate.
  > [Likely] What if real Indic labels are missing? Keep the rule layer explicit and use synthetic cases as challenge tests while collecting reviewed data.
Linked project/block: SatarkSMS, Applied NLP and reliable evaluation
My project: ____

STORY DRILL  /  SatarkSMS  /  recorded project evidence
Synthetic recall missed the floor
Trace the threshold selection on development and read the grouped test result. Inspect a genuine bank alert that fired and identify the feature or cue. Propose one training-side change and name the fresh split needed to verify it.
Personal contribution I verified: ____



--- FAQ ---

S-01  Q: How do you define a scam SMS and label ambiguous cases?
[Likely]
Why they ask: Make labels reproducible.
Weak answer: "Anything suspicious is a scam."
Answer outline (strong):
  - Define the target and separate spam from deception.
  - Write examples for ordinary reminders, promotions and confirmed scams.
  - Route ambiguous messages to a second reviewer or unknown class.
  - Document disagreement and source limitations.

Cross-questions:
  > [Likely] Why distinguish spam? Unwanted marketing and fraud can require different
    actions.
  > [Likely] What if labels come from reports? Note selection bias and verify a
    sample.
Linked project/block: SatarkSMS, A14
My project: ____

S-02  Q: How do you prevent template leakage?
[Likely]
Why they ask: Evaluate unseen campaigns.
Weak answer: "Remove exact duplicates."
Answer outline (strong):
  - Normalise variable fields for grouping using privacy-safe placeholders.
  - Group related templates and campaigns before splitting.
  - Fit the vocabulary and preprocessing inside training folds.
  - Compare grouped evaluation with a random split as a diagnostic.

Cross-questions:
  > [Likely] Why not collapse all similar texts? Negation and intent can change the
    label.
  > [Likely] Can labels guide grouping? Avoid encoding test labels in group
    construction.
Linked project/block: SatarkSMS, A14
My project: ____

--- MOST IMPORTANT ---

S-03  Q: Why start with character TF-IDF and logistic regression?
[Likely]
Why they ask: Establish a cheap baseline.
Weak answer: "Transformers are always better."
Answer outline (strong):
  - Character fragments tolerate many spelling variations.
  - A sparse linear model is quick to train and inspect.
  - Compare it to word features and a frozen encoder.
  - Require measurable gains before introducing adapters.

Cross-questions:
  > [Likely] What does it miss? Long-range context and nuanced intent can be
    difficult.
  > [Likely] How assess speed? Measure tokenisation and inference under the same
    hardware and batch size.
Linked project/block: SatarkSMS, A14
My project: ____

S-04  Q: How would you handle Hindi, English and Hinglish fairly?
[Likely]
Why they ask: Measure language-specific failures.
Weak answer: "Translate everything."
Answer outline (strong):
  - Retain original scripts where permitted.
  - Define language and mixed-script tags consistently.
  - Evaluate per-language precision, recall and support.
  - Examine legitimate messages that resemble urgent warnings.

Cross-questions:
  > [Likely] Why avoid automatic translation by default? It can alter names, intent
    and spelling cues.
  > [Likely] Small subgroup? Show counts and qualify uncertainty.
Linked project/block: SatarkSMS, A14
My project: ____

S-05  Q: Explain LoRA without using framework names.
[Likely]
Why they ask: Test mathematical understanding.
Weak answer: "It compresses the whole model."
Answer outline (strong):
  - Freeze a selected matrix W of shape m by n.
  - Learn A of shape r by n and B of shape m by r.
  - Add a scaled product BA to the original transformation.
  - Compare r times (m+n) parameters with m times n for that matrix.

  DRAW IT
    input x -> frozen W ------------> add -> output
            -> A (r x n) -> B (m x r) -> scale --^
    Toy m=n=100, r=4: 800 adapter weights vs 10,000 base weights.
    The frozen base still occupies memory.

Cross-questions:
  > [Likely] What else trains? A classification head can also train if configured.
  > [Likely] Why not pick maximum rank? Higher capacity increases cost and may
    overfit.
Linked project/block: SatarkSMS, A14
My project: ____

S-06  Q: Why QLoRA instead of full fine-tuning?
[Likely]
Why they ask: Understand compute limits.
Weak answer: "It is free training."
Answer outline (strong):
  - Quantise the frozen base to reduce its memory footprint.
  - Train selected adapters with suitable compute precision.
  - Budget for activations, gradients and optimiser state.
  - Compare peak memory, quality and serving latency against feasible alternatives.

Cross-questions:
  > [Likely] Does low-bit training always speed inference? Hardware and runtime
    determine that.
  > [Likely] No compatible GPU? Retain the sparse or frozen-encoder baseline and
    document the limitation.
Linked project/block: SatarkSMS, A14
My project: ____

--- IMPORTANT ---

S-07  Q: How do you choose a threshold without blocking legitimate messages?
[Likely]
Why they ask: Align evaluation with user harm.
Weak answer: "Maximise accuracy."
Answer outline (strong):
  - Agree on the action behind a flag.
  - Inspect precision and recall at candidate thresholds using held-out validation
    data.
  - Audit false positives on genuine transactional messages.
  - Keep uncertain cases reviewable and lock the threshold before final testing.

Cross-questions:
  > [Likely] Why avoid claim of perfect safety? Unseen campaigns and noisy labels
    remain.
  > [Likely] If recall rises and precision falls? Compare the missed-scam benefit
    with the extra review burden.
Linked project/block: SatarkSMS, A14
My project: ____

S-08  Q: How do you calculate a robustness failure rate?
[Likely]
Why they ask: Make the denominator explicit.
Weak answer: "Count every missed text."
Answer outline (strong):
  - Use reviewed meaning-preserving variants in a controlled offline set.
  - Start from correctly detected scam originals.
  - Count originals with at least one missed variant under a fixed test budget.
  - Divide by eligible originals and report clean recall beside it.

  DRAW IT
    Toy set: 20 scam originals -> 16 caught -> 4 fail on a variant
    Clean recall = 16/20 = 80%. Conditional failure = 4/16 = 25%.
    Count originals once even if several variants fail.

Cross-questions:
  > [Likely] Why separate existing misses? They measure baseline failure, not
    sensitivity to a variant.
  > [Likely] Zero eligible originals? Report undefined and show the clean failure
    count.
Linked project/block: SatarkSMS, A14
My project: ____

S-09  Q: How do you verify the adapter survived export?
[Likely]
Why they ask: Identify silent deployment regressions.
Weak answer: "The file exists."
Answer outline (strong):
  - Save base revision, tokenizer, label mapping and adapter configuration.
  - Reload the head and adapter in a fresh process.
  - Compare fixed logits within a precision-appropriate tolerance.
  - Check predicted labels and borderline examples separately.

Cross-questions:
  > [Likely] Scores inverted? Confirm label order and positive-class mapping.
  > [Likely] No change from the base? Inspect active adapters and trainable parameter
    updates.
Linked project/block: SatarkSMS, A14
My project: ____

S-10  Q: What should happen to raw SMS text after prediction?
[Likely]
Why they ask: Design for privacy.
Weak answer: "Store it all for later training."
Answer outline (strong):
  - Minimise collection and define a retention purpose.
  - Avoid exporting raw content to general logs.
  - Use approved redacted samples for failure analysis.
  - Respect deletion across derived records and training snapshots.

Cross-questions:
  > [Likely] How debug without text? Preserve safe category labels and recreate
    issues with synthetic data.
  > [Likely] Can a message hash be sensitive? Linkable identifiers can still expose
    information.
Linked project/block: SatarkSMS, A14
My project: ____

STORY DRILL  /  SatarkSMS, A14  /  hypothetical
Symptom    Strong random-split F1 collapses on a new message campaign.
Detect     Measure cross-split template overlap and class support per language.
Isolate    Run the same model on random and group-disjoint splits. Inspect the change
           in language mix too.
Fix        If templates leaked, split before vectorisation and rerun sparse and
           adapted baselines on the same groups.
Verify     Show per-language support, false positives, clean recall and conditional
           failure under reviewed variants.
Bring      Label guide, grouped split manifest, adapter reload check and a redacted
           error table.
My actual evidence: ____  Trade-off: ____  Remaining risk: ____

========================================================================
SARTHAK AI  /  PROJECT DESIGN AND FIRST VALIDATION
========================================================================

--- Updated project defence · Start here ---

Status: planned. User, scope, stack, dataset and results will be filled in when the project exists. These answers are design rehearsal.

SA-01  Q: Who is Sarthak AI for and what will it accomplish?
[Likely]
Why they ask: They want you to defend a design decision you can verify after implementation.
Answer outline:
  - Define one target user and one recurring task.
  - Write a concrete before-and-after workflow.
  - Make the expected output, constraints and scope testable.
  - Fill these details once the project goal is set.
Cross-questions:
  > [Likely] What would make a task worth automating? A measurable improvement in time, effort or error rate on a task users actually perform.
  > [Likely] How would you demonstrate value in 60 seconds? Show one representative input, the resulting output and how the user checks it.
Linked project/block: Sarthak AI, Planned design
My project: ____

SA-02  Q: How will you choose an architecture?
[Likely]
Why they ask: They want you to defend a design decision you can verify after implementation.
Answer outline:
  - Start with the simplest baseline that can handle the intended task.
  - Write the input and output contract before choosing frameworks.
  - Add retrieval, model calls or agent state only after the requirement is clear.
  - Record trade-offs and an experiment that could change the decision.
Cross-questions:
  > [Likely] When would retrieval help? When the answer needs evidence from a known, changing or private source the app can lawfully access.
  > [Likely] When would you use a workflow graph? When conditional transitions, resumability or approval are part of the task.
Linked project/block: Sarthak AI, Planned design
My project: ____

SA-03  Q: How will you know it works?
[Likely]
Why they ask: They want you to defend a design decision you can verify after implementation.
Answer outline:
  - Define success and failure examples with an objective rubric.
  - Record baseline results, sample size and input versions.
  - Separate development tuning from final verification.
  - Report both successes and failures with their scope.
Cross-questions:
  > [Likely] What would you do if you have no labelled data? Start with independently reviewed examples and record uncertainty.
  > [Likely] What should be on the first dashboard? Show task success, run count, latency and representative failures when those measurements exist.
Linked project/block: Sarthak AI, Planned design
My project: ____

SA-04  Q: How will you handle a failed request?
[Likely]
Why they ask: They want you to defend a design decision you can verify after implementation.
Answer outline:
  - Validate the request before expensive work.
  - Use bounded retries for transient failures and preserve trace IDs.
  - Choose the recovery or user message that fits the actual failure.
  - Add a regression check that reproduces a failure you observe.
Cross-questions:
  > [Likely] How do you avoid repeating a side effect on retry? Use an idempotent operation or an idempotency key and verify its storage semantics.
  > [Likely] What would you put in the trace? Stage, outcome, timings and safe identifiers. Exclude unnecessary private payloads.
Linked project/block: Sarthak AI, Planned design
My project: ____

SA-05  Q: How will you explain your personal contribution?
[Likely]
Why they ask: They want you to defend a design decision you can verify after implementation.
Answer outline:
  - Keep a log of decisions, AI-assisted work and what you verified.
  - Be ready to modify one core path independently.
  - Document a real failure, reproduction and fix.
  - Use claims that match the evidence available when you interview.
Cross-questions:
  > [Likely] Can you claim a stack today? The project is planned. Fill in the stack when you make and test the implementation choice.
  > [Likely] What goes into a resume bullet later? Describe a shipped capability and a measured result with its scope, if you have one.
Linked project/block: Sarthak AI, Planned design
My project: ____

STORY DRILL  /  Sarthak AI  /  planned
First reproducible failure
Planned worksheet. Fill in the actual user, input, symptom, evidence, cause, fix, regression and measured result after implementation.
Personal contribution I verified: ____


========================================================================
MCP  /  MODEL CONTEXT PROTOCOL
========================================================================

--- FAQ ---

M-01  Q: How do an MCP host, client and server cooperate?
[Reported: https://leetcode.com/discuss/post/8539984/]
Why they ask: Explain the protocol boundary.
Weak answer: "They are three names for an agent."
Answer outline (strong):
  - The host is the AI application coordinating connections.
  - A client maintains a connection to one server.
  - The server exposes capabilities through the protocol.
  - The host controls what context and operations reach each server.

  DRAW IT
    Host application
      +-- client A <-> policy server -> approved clauses
      +-- client B <-> status server -> scoped status reads
    The host manages connections. Servers enforce their own access rules.

Cross-questions:
  > [Likely] Can a host connect to several servers? Yes, it manages a client
    connection for each.
  > [Likely] Is the model the client? The model may propose a tool, while application
    components handle protocol communication.
Linked project/block: A15, Credit Copilot policy server
My project: ____

--- MOST IMPORTANT ---

M-02  Q: How do MCP tools, resources and prompts differ?
[Reported: https://leetcode.com/discuss/post/8539984/]
Why they ask: Choose the right primitive.
Weak answer: "Everything is a tool."
Answer outline (strong):
  - Tools expose callable operations.
  - Resources provide addressable context.
  - Prompts provide reusable message templates.
  - Choose the smallest capability needed by the application.

Cross-questions:
  > [Likely] Credit Copilot example? A policy resource, a lookup tool and a
    review-summary prompt.
  > [Likely] Does read-only metadata enforce permissions? The service must still
    check each operation.
Linked project/block: A15, Credit Copilot policy server
My project: ____

M-03  Q: Why MCP instead of exposing another REST endpoint?
[Likely]
Why they ask: Justify interoperability.
Weak answer: "REST is obsolete."
Answer outline (strong):
  - REST can remain the business service interface.
  - MCP standardises discovery and interaction for compatible AI hosts.
  - An adapter can reuse existing authorised business logic.
  - A single stable internal caller may be simpler with direct REST.

Cross-questions:
  > [Likely] Does MCP replace LangGraph? No, one connects capabilities while the
    other coordinates workflow state.
  > [Likely] How does the host discover tools? Negotiate capabilities and list
    supported tools after initialisation.
Linked project/block: A15, Credit Copilot policy server
My project: ____

--- IMPORTANT ---

M-04  Q: What would you expose in your first MCP server?
[Likely]
Why they ask: Keep authority narrow.
Weak answer: "Give the assistant database access."
Answer outline (strong):
  - Expose a read-only policy lookup for approved versions.
  - Validate the policy ID and date and derive identity outside model arguments.
  - Return a bounded excerpt with version and source ID.
  - Test allowed, unavailable, unauthorised and malformed cases.

  DRAW IT
    Example contract, local fixture only
    lookup_policy(policy_id, as_of) -> {source_id, revision, excerpt}
    Identity comes from the trusted session. Unknown policy -> unavailable.
    Denied scope -> no excerpt. Do not reveal private resource existence.

Cross-questions:
  > [Likely] Why exclude write tools? The demo can prove interoperability without
    altering cases.
  > [Likely] What if a result contains instructions? Handle returned text as
    untrusted evidence.
Linked project/block: A15, Credit Copilot policy server
My project: ____

M-05  Q: How would you debug an MCP tool missing from a host?
[Likely]
Why they ask: Use layered diagnosis.
Weak answer: "Restart everything."
Answer outline (strong):
  - Check process startup or remote connection and authentication.
  - Inspect initialisation and negotiated capabilities.
  - Inspect tool listing, schema and host permissions.
  - Invoke one known safe fixture and compare the result with the direct service.

Cross-questions:
  > [Likely] Local stdio logs? Keep diagnostic logs off protocol stdout and use
    stderr.
  > [Likely] Remote deployment? Test the supported transport, auth boundary and
    timeout separately.
Linked project/block: A15, Credit Copilot policy server
My project: ____

STORY DRILL  /  A15, Credit Copilot policy server  /  hypothetical
Symptom    A connected host lists no tools.
Detect     Check the connection and initialisation result before investigating model
           behaviour.
Isolate    Compare the server tool list with host-visible tools under the same
           authorised identity.
Fix        If the contract drifted, align the advertised schema and host
           configuration.
Verify     Run an allowed lookup, denial and missing-policy test using a local
           fixture.
Bring      A server, a client trace, schema and contract tests. Verify in current
           docs.
My actual evidence: ____  Trade-off: ____  Remaining risk: ____

========================================================================
AGENTIC CODING  /  CLAUDE CODE
========================================================================

--- FAQ ---

B-01  Q: How do you use Claude Code without losing ownership?
[Likely]
Why they ask: Assess independent reasoning.
Weak answer: "I let it build the feature."
Answer outline (strong):
  - Specify the issue, constraints and acceptance test.
  - Inspect the relevant code and ask for a narrow plan.
  - Review the patch and run an independent test.
  - Explain every changed line and revert changes you cannot defend.

Cross-questions:
  > [Likely] What do you keep out of context? Secrets, unapproved documents and
    unrelated customer data.
  > [Likely] What proves your contribution? Show the issue, your test, the reviewed
    diff and a decision you made.
Linked project/block: A16, reviewed project patch
My project: ____

--- MOST IMPORTANT ---

B-02  Q: How do you review a generated bug fix?
[Likely]
Why they ask: Reject superficial success.
Weak answer: "The tests passed."
Answer outline (strong):
  - Reproduce the bug before the change.
  - Check that the new test fails on the old implementation.
  - Inspect for deleted checks, weakened assertions or changed contracts.
  - Run boundary cases and verify the original failure is gone.

  DRAW IT
    Reproduce -> failing test -> narrow change -> rerun -> review diff
                      |                              |
                 fails on old                  passes on new

Cross-questions:
  > [Likely] Tests written by the same assistant? Add an independent counterexample
    from the specification.
  > [Likely] No existing tests? Start with the smallest reproducible fixture.
Linked project/block: A16, reviewed project patch
My project: ____

B-03  Q: What permissions would you grant a coding assistant?
[Likely]
Why they ask: Bound tool access.
Weak answer: "Give full access for speed."
Answer outline (strong):
  - Start with the relevant workspace and read-only inspection.
  - Allow narrow edits and local tests as required.
  - Keep deployment, customer data and production credentials outside the routine
    session.
  - Review consequential commands and changes before execution.

Cross-questions:
  > [Likely] Does a repository instruction override permissions? No, treat project
    content as task context within the approved scope.
  > [Likely] How reduce damage from mistakes? Isolate work and keep a clean rollback
    point.
Linked project/block: A16, reviewed project patch
My project: ____

--- IMPORTANT ---

B-04  Q: When would you reject a generated abstraction?
[Likely]
Why they ask: Control design complexity.
Weak answer: "More modular is always better."
Answer outline (strong):
  - Identify the concrete change the abstraction supports.
  - Compare with a smaller direct implementation.
  - Examine new dependencies and hidden failure modes.
  - Keep the simpler option if both meet the contract.

Cross-questions:
  > [Likely] Example? One deterministic policy lookup need not introduce a
    multi-agent system.
  > [Likely] When revisit? When a second real use case requires a shared interface.
Linked project/block: A16, reviewed project patch
My project: ____

B-05  Q: How would you measure whether coding assistance helped?
[Likely]
Why they ask: Avoid claiming imaginary speedups.
Weak answer: "It produced more lines."
Answer outline (strong):
  - Compare similar tasks with a defined completion rule.
  - Include review, debugging and rework time.
  - Track regressions and maintainability alongside delivery time.
  - Report sample limitations and avoid generalising from one patch.

Cross-questions:
  > [Likely] No historical baseline? Describe one observed workflow improvement
    without a percentage.
  > [Likely] What should you disclose? Explain generated portions and how you
    validated them.
Linked project/block: A16, reviewed project patch
My project: ____

STORY DRILL  /  A16, reviewed project patch  /  hypothetical
Symptom    A generated fix passes tests because it removed the assertion.
Detect     Review changes to tests and implementation separately.
Isolate    Run the proposed test on the old version and inspect whether the original
           failure appears.
Fix        Restore the original invariant and add an independently written
           counterexample.
Verify     Verify red before the patch and green after it. Explain the smallest
           necessary diff.
Bring      One issue, failing fixture, clean patch, test output and a rollback
           explanation.
My actual evidence: ____  Trade-off: ____  Remaining risk: ____

========================================================================
PORTFOLIO  /  INTERVIEW OPENERS
========================================================================

--- FAQ ---

P-01  Q: Tell me about yourself for this role.
[Likely]
Why they ask: Check fit quickly.
Weak answer: "Recite the entire resume."
Answer outline (strong):
  - Lead with your CSE background and the role you want.
  - Name one capability you personally shipped in CertiVault.
  - Connect one design trade-off to the job description.
  - Close with a genuine learning goal or measured follow-up project.

Cross-questions:
  > [Likely] How long? Aim for a concise opening and leave space for questions.
  > [Likely] No completed ML project yet? State your coursework and current
    experiment separately.
Linked project/block: A17, resume and portfolio
My project: ____

--- MOST IMPORTANT ---

P-02  Q: Which project should I ask you about first?
[Likely]
Why they ask: Test prioritisation.
Weak answer: "All five are equally good."
Answer outline (strong):
  - Pick the closest completed project with accessible evidence.
  - State the user, problem and artifact.
  - Identify one decision with a credible alternative.
  - Offer a short demo with a fallback screenshot.

Cross-questions:
  > [Likely] Project still in progress? Label the working subset and the unbuilt
    design.
  > [Likely] What if the interviewer picks another? Give the status honestly and
    explain only verified work.
Linked project/block: A17, resume and portfolio
My project: ____

P-03  Q: Tell me about a technical mistake you made.
[Likely]
Why they ask: Look for accountability.
Weak answer: "Blame a library."
Answer outline (strong):
  - Choose a genuine mistake within your ownership.
  - Explain the signal that contradicted your assumption.
  - Describe the controlled test and correction.
  - Show the regression check and what remains imperfect.

Cross-questions:
  > [Likely] No production incident? A real local bug is acceptable when labelled
    accurately.
  > [Likely] What did you learn? Name one change in how you now test or design.
Linked project/block: A17, resume and portfolio
My project: ____

--- IMPORTANT ---

P-04  Q: How do you defend a metric on your resume?
[Likely]
Why they ask: Check reproducibility.
Weak answer: "Quote the best run."
Answer outline (strong):
  - Name the baseline and comparison population.
  - Give sample count, units and evaluation conditions.
  - Show how the metric was computed and how failures were counted.
  - State uncertainty and remaining limitations.

  DRAW IT
    Toy error rate 20% -> 15%
    Absolute reduction = 5 percentage points
    Relative reduction = (20 - 15) / 20 = 25%
    State the sample count and conditions before making the comparison.

Cross-questions:
  > [Likely] Relative or absolute improvement? Report both clearly when relevant.
  > [Likely] No result yet? Describe the implemented capability and omit a numeric
    claim.
Linked project/block: A17, resume and portfolio
My project: ____

P-05  Q: What would you build next with one more week?
[Likely]
Why they ask: Reveal engineering judgement.
Weak answer: "Add another framework."
Answer outline (strong):
  - Choose an observed gap with real user impact.
  - Define the smallest testable improvement.
  - Explain the alternative and why it can wait.
  - Set an acceptance criterion and a rollback plan.

Cross-questions:
  > [Likely] How do you prioritise? Combine severity, evidence, feasibility and
    reversibility.
  > [Likely] What if data is missing? Start with instrumentation or a labelled
    fixture.
Linked project/block: A17, resume and portfolio
My project: ____

STORY DRILL  /  A17, resume and portfolio  /  hypothetical
Symptom    A mock interviewer cannot reproduce a resume number.
Detect     Find the command, input version and baseline behind the claim.
Isolate    Recalculate on the stated split and compare sample counts and units.
Fix        Correct the report or remove the claim if evidence is missing.
Verify     Ask a peer to reproduce the result from the documented steps.
Bring      One-page resume, working links, redacted demo, architecture diagram and
           failure story.
My actual evidence: ____  Trade-off: ____  Remaining risk: ____

========================================================================
ROLE PICKER  /  What to put on a one-page resume
========================================================================

Today: lead with CertiVault for deployed engineering. Add coursework and
completed experiments only when you can show the evidence. The pairs below
are future options once each project has working code and measured results.
Use the role description to select two projects. Do not paste every keyword.

ROLE           PROJECTS TO LEAD WITH         SKILLS TO PROVE
FDE            CertiVault + Credit Copilot   API integration, discovery,
                                             pilot design, client demo
AI engineer    Credit Copilot + CertiVault   Python, FastAPI, tests, deployment
ML engineer    Credit Copilot + SaansSaathi  calibration, SHAP, temporal CV
GenAI          RAG Doctor + Credit Copilot   embeddings, reranking, citations
Agentic AI     Credit Copilot + MCP demo     LangGraph, approval, tool schemas
LLMOps         TokenSaver + RAG Doctor       tracing, cost, evaluation gates
MLOps basics   Credit Copilot + SaansSaathi  MLflow, Docker, CI, drift analysis
NLP / DL       SatarkSMS + Credit Copilot    TF-IDF, PyTorch, PEFT, F1
SDE            CertiVault + tested API       C++, SQL, Express, queues, RBAC

EVIDENCE BEFORE KEYWORDS
- AI/ML: a baseline, split, error slice and reproducible evaluation command.
- GenAI: an evidence trace, one abstention and a measured retrieval change.
- Agents: one rejected action, one resume and one duplicate-safe replay.
- Operations: a failed release check, rollback rehearsal and safe trace.
- FDE: a workflow diagram, scoped pilot, integration contract and handover.
- SDE: one code path, complexity analysis, failing test and observed fix.

BULLET BUILDER
  Built [specific capability] with [tools personally used]. Compared
  [baseline] and [change] on [population, count and version]. Measured
  [result plus unit] under [conditions]. Link [reproducible evidence].

  CertiVault starter, after checking personal ownership:
  "Built and deployed a document verification workflow with React, Express,
  MongoDB Atlas, S3 and BullMQ. Implemented ____ and verified it with ____."

  Without a defensible result, use a concrete capability and test. Never
  convert a toy number, a planned feature or a local benchmark into a claim
  about production users, cost savings or customer adoption.

LINKEDIN AND APPLICATIONS
Headline: B.Tech CSE | Python and C++ | Built CertiVault | Seeking ____ roles
About: I work on ____. In CertiVault I owned ____. I chose ____ over ____
because ____. The demo shows ____. I am currently building ____. Link ____.

Apply first where you can already show evidence. In campus drives check the
actual eligibility and coding format. For a startup bring a runnable demo.
For a service role explain handover, support and communication. For any
company use the posted responsibilities to choose a revision route.

Referral: Hi [Name], I am applying for [role and ID]. I built [capability]
and documented [directly relevant evidence] here [link]. If you think this
fits the team, I would appreciate a referral. Resume [link]. Thank you.

Cold message: Hi [Name], I saw your team works on [specific workflow].
My [project] demo shows [observable behaviour] [link]. I am available from
[date] for [duration]. I would be glad to discuss [role or problem].

Tracker
Date | Employer / role | JD link | Resume | Evidence | Stage | Next action
____ | _______________ | _______ | ______ | ________ | _____ | ___________

========================================================================
MOCK ROOM  /  Choose one route and hide the answers
========================================================================

25-minute format: 2 min introduction, 5 min architecture, 8 min questions,
5 min incident, 3 min trade-off and 2 min questions for the interviewer.
Each ID points to the tagged prompt, answer and two follow-ups above.

FDE          P-01 -> F-01 -> C-03 -> F-04 -> F-06 -> F-10
AI / ML      P-01 -> K-01 -> K-04 -> K-05 -> A-04 -> K-09
GenAI        P-02 -> R-01 -> R-04 -> R-06 -> K-07 -> T-06
Agentic AI   P-02 -> K-08 -> M-01 -> M-04 -> M-05 -> B-03
LLMOps       P-02 -> T-01 -> T-03 -> T-08 -> R-09 -> T-10
MLOps        P-02 -> C-09 -> K-09 -> A-10 -> K-10 -> B-02
NLP / DL     P-02 -> S-02 -> S-03 -> S-05 -> S-08 -> S-09
SDE          P-01 -> C-02 -> C-04 -> C-05 -> C-07 -> C-10
             Add one timed C++ problem from README-CS.txt.

Score each dimension 0 (missing), 1 (explained) or 2 (demonstrated).
Ownership ____  Correctness ____  Alternative ____  Failure test ____
Evidence ____   Total ____ / 10. This is a practice rubric, not a hiring bar.
Repeat the lowest-scoring answer with one artifact open.

FDE PILOT EXERCISE  /  Hypothetical customer, no real client claim
A reviewer currently copies names and IDs from scanned certificates.
One upload may contain several pages. The sponsor wants a faster workflow.
The reviewer fears a wrong certificate being accepted. Private data must
stay inside the approved environment.

Discovery notes to collect
  Operator and daily workflow ____   Existing source of truth ____
  Worst error and impact ____        Allowed processing boundary ____
  Current review time ____           Acceptance owner ____

Proposed pilot
  Input: approved sample of one document type. Output: highlighted fields
  and the original page for review. The operator confirms or corrects.
  Compare manual vs assisted time on matched cases. Count correction rate,
  false acceptance and missing fields. Record sample size and exclusions.
  Stop on an unauthorised disclosure or a write without required approval.
  Roll back to manual review, reconcile pending cases and notify the owner.

Five-minute demo
  0-1  Show the current workflow and agreed definition of success.
  1-2  Process a clean fictional document and show the evidence.
  2-3  Use an unreadable field and demonstrate correction or abstention.
  3-4  Show a simulated downstream outage and safe recovery.
  4-5  Review measured results or blank pilot criteria, risks and handover.

Customer update template
  "The affected step is ____. The impact we have confirmed is ____.
  You can continue through ____. We are checking ____ against ____.
  [Owner] will update you by [time]." Avoid guessing at the root cause.

========================================================================
2027 WATCH  /  Practice forecasts for the next year, not reported prompts
========================================================================

FDE          Re-scope a pilot when the customer removes cloud access.
AI / ML      Re-evaluate calibration after a population shift with late labels.
GenAI        Compare paragraph and table citations across document revisions.
Agentic AI   Resume an interrupted action after a tool schema changes.
LLMOps       Recalculate cost per successful task after a provider switch.
MLOps        Restore a compatible model, schema and calibration bundle.
NLP          Defend language-slice metrics when new message templates arrive.
SDE          Review an AI-generated worker patch for duplicate side effects.

FINAL CHECKLIST
[ ] I can explain any listed project in 30 seconds and draw it in two minutes.
[ ] My deployed, experimental and planned work are clearly distinguished.
[ ] Every number has a baseline, denominator, unit and reproducible source.
[ ] I can show one failure, one rejected alternative and one regression test.
[ ] I can explain each AI-assisted code change and its permission boundary.
[ ] My demo has redacted fixtures and a clearly labelled recorded fallback.
[ ] Links work without exposing credentials, customer data or private logs.
[ ] I can name a remaining limitation and the next experiment to address it.
[ ] I removed tools and claims I cannot defend during a follow-up.
[ ] I prepared two topics for the interviewer: first-month ownership and
    how the team measures a successful deployment.

RED FLAGS
Avoid claiming users, production incidents or deployments you did not have.
Never claim a prompt guarantees safety or a queue guarantees one effect.
Avoid listing every framework when the interviewer asked about one trade-off.
Do not hide a worse subgroup result behind an average. Do not equate passing
a tutorial, a local smoke test or a playlist with operating a live service.

========================================================================
SOURCES  /  Researched 28 December 2026
========================================================================
The FDE role description informs scope and ownership. It does not set a
fresher eligibility bar. Public candidate accounts are anecdotal. Source 18
reports MCP topics, paraphrased in M-01 and M-02. Specific answers, project
incidents, mock questions and forecasts are original practice material.

1. MCP architecture
   https://modelcontextprotocol.io/docs/learn/architecture
2. MCP server concepts
   https://modelcontextprotocol.io/docs/learn/server-concepts
3. MCP server tutorial
   https://modelcontextprotocol.io/docs/develop/build-server
4. Claude Code best practices
   https://code.claude.com/docs/en/best-practices
5. Claude Code permissions
   https://code.claude.com/docs/en/permissions
6. BullMQ idempotent jobs
   https://docs.bullmq.io/patterns/idempotent-jobs
7. Amazon S3 presigned URLs
   https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html
8. UCI Default of Credit Card Clients
   https://archive.ics.uci.edu/dataset/350/default+of+credit+card+clients
9. Scikit-learn probability calibration
   https://scikit-learn.org/stable/modules/calibration.html
10. Forecasting Principles and Practice, time-series cross-validation
   https://otexts.com/fpp3/tscv.html
11. OpenAQ documentation
   https://docs.openaq.org/
12. Open-Meteo Historical Forecast API
   https://open-meteo.com/en/docs/historical-forecast-api
13. Hugging Face PEFT and LoRA
   https://huggingface.co/docs/peft/en/conceptual_guides/lora
14. Sentence Transformers retrieve and rerank
   https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html
15. LangGraph interrupts
   https://docs.langchain.com/oss/python/langgraph/interrupts
16. Anthropic, Building effective agents
   https://www.anthropic.com/engineering/building-effective-agents
17. OpenAI FDE responsibilities, experienced role context only
   https://openai.com/careers/forward-deployed-engineer-%28fde%29-seattle-seattle/
18. LeetCode Discuss, Mastercard AI engineer candidate account
   https://leetcode.com/discuss/post/8539984/
19. GeeksforGeeks, Shuklexa AI/ML candidate account
   https://www.geeksforgeeks.org/interview-experiences/shuklexa-interview-experience-ai-ml-engineer-off-campus-1/
20. OpenAI evaluation best practices
   https://developers.openai.com/api/docs/guides/evaluation-best-practices/
