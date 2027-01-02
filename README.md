<a id="top"></a>
# AI Engineer Interview & Project Playbook

Interview prep for AI engineering internships and campus hiring. The playbook covers **machine learning, generative AI, RAG, agentic AI, MLOps, LLMOps and CS fundamentals**. It includes 322 practice questions, 644 follow-ups, diagrams and project cross-questions on design choices, debugging and evaluation.

**[Open the live PrepShelf UI](https://krishnx21.github.io/AI-ML-INTERVIEW-QUESTIONS/)** · [Go to Projects & FDE](https://krishnx21.github.io/AI-ML-INTERVIEW-QUESTIONS/#6)

To run locally, open `index.html` or run `python -m http.server 5500 --bind 127.0.0.1` from the repo root and visit [localhost:5500](http://127.0.0.1:5500/).

**Part 1 of 6 · Role map and application plan · Research checked 28 December 2026**

[AI/ML](#ml) · [Generative AI](#gen) · [Agentic AI](#agent) · [LLMOps / MLOps](#ops) · [FDE](#fde) · [SDE](#sde) · [Applications](#apply) · [Sources](#sources)

## If the interview is tomorrow

1. **First 10 minutes** — Open your role below. Answer the FAQ without expanding it. Give the direct answer first and draw the data flow.
2. **Next 15 minutes** — Pick a project you can run. Open one code path, test, graph or log that proves your contribution. Prepare a fallback screenshot with sensitive data removed.
3. **Next 15 minutes** — Rehearse the two follow-ups. Explain the simplest alternative, the condition under which it wins and the evidence that would change your choice.
4. **Last 5 minutes** — Tell a true story in this order. Symptom → impact → competing explanations → isolating test → change → result → prevention. If it was a lab exercise, say so.

**Project cross-questions.** The updated [Projects & FDE guide](README-Projects-FDE.txt) uses recorded project evidence for Credit Copilot, TokenSaver, RAG Doctor and SatarkSMS. Sarthak AI is a planned project with design questions. The guide also includes CertiVault and SaansSaathi practice. Before an interview, reproduce the result you plan to discuss and be specific about your contribution.

**Reading the labels.** [Likely] means an original practice prompt inferred from the role. [Reported: URL] is reserved for a paraphrased question traceable to a public interview account. Follow-ups carry their own labels. “Most important” and “Important” are study priorities. The 2027 prompts are forecasts for the next 12 months, not confirmed interview questions. Round sequences are rehearsal plans, not company policies. For LangChain, LangGraph, Langfuse and Evidently, **verify in current docs** against the version you installed.

## Contents and block index

| Part | Revision scope | Main questions | Follow-ups |
|---|---|---:|---:|
| [1 · Role map](#role-map) | Six roles, interview preparation and applications | 6 | 12 |
| [2 · CS fundamentals](README-CS.txt) | C++ DSA, OS, DBMS, networks, OOP, SQL and system design | 53 | 106 |
| [3 · Machine learning](README-ML.txt) | Statistics, deep learning, FastAPI, Credit Copilot, NLP, forecasting and fine-tuning | 53 | 106 |
| [4 · Generative AI](README-GenAI.txt) | LLMs, prompting, LangChain, RAG and evaluation | 50 | 100 |
| [5 · Agentic AI](README-AgenticAI.txt) | LangGraph, evaluation, security, MLOps, LLMOps, AWS and AI system design | 50 | 100 |
| [6 · Projects and FDE](README-Projects-FDE.txt) | Seven project interviews, MCP, agentic coding, resumes and mock interviews | 110 | 220 |
| **Total** | **966 questions and follow-ups** | **322** | **644** |

## Role map

| Tomorrow’s role | Lead with today | Lead with once measured | Evidence to bring |
|---|---|---|---|
| [AI/ML](#ml) | CertiVault OCR boundary and your actual ML coursework | Credit Copilot, then SaansSaathi or SatarkSMS | Split, baseline, error slices and decision threshold |
| [Generative AI](#gen) | CertiVault document verification, only the AI steps you own | Credit Copilot + RAG Doctor | Source passage, answer and counterexample |
| [Agentic AI](#agent) | CertiVault queue and permissions as workflow experience | Credit Copilot + MCP demo | Approval, rejection and recovery traces |
| [LLMOps / MLOps](#ops) | CertiVault deployment and monitoring | TokenSaver + Credit Copilot | Release comparison and rollback test |
| [FDE](#fde) | CertiVault walkthrough from upload to review | CertiVault + Credit Copilot | Workflow, integration contract and acceptance test |
| [SDE](#sde) | CertiVault API, database and worker | CertiVault + one tested Python service | Code, query plan, failure test and complexity |

<a id="ml"></a>

## AI/ML Engineer

**FAQ · Q:** What does ROC-AUC measure, and how would you choose a credit review threshold? [Likely]

**ROC-AUC in one picture** · Each dot uses a different cutoff on the same scores. This is an illustrative curve.

```text
Recall (TPR)
1.0 |        ●──────────●  Flag everyone
    |        │
    |   ●────┘  ← one possible cutoff
    |   │
0.0 ●───┴────────────────→ False positive rate
    0                   1    (FPR)
```

Lowering the cutoff moves you up or right. AUC measures the area under the curve. To pick one dot, compare the mistakes it makes. Recall = TP / (TP + FN). FPR = FP / (FP + TN).

```text
                      Actual outcome
                    Default    No default
Send to review         TP          FP  ← extra review
Skip review            FN          TN
                        ↑
                  missed default
```

For this simplified example, compare **FN × cost per miss + FP × cost per extra review** on validation data. Check that the team can handle TP + FP reviews.

<details>
<summary>Answer, two follow-ups and a project rehearsal</summary>

**Why they ask:** They want to see whether you can turn model scores into a defensible decision.

**Answer outline:**

- Define default as the positive class. ROC plots recall against the false positive rate across thresholds.
- AUC is the probability a random positive scores above a random negative, with half credit for ties. AUC of 0.5 means chance-level ordering on average.
- AUC alone gives neither calibrated probabilities nor a review cutoff. Inspect precision and recall at feasible review volumes.
- On validation data, compare the cost of missed defaults and unnecessary reviews under stated assumptions. Lock the cutoff before testing. Report both error counts.

**Cross-questions:**

1. **Why LightGBM over logistic regression?** [Likely] — Start with logistic regression on the same split. Keep boosting only if its validation benefit warrants the extra tuning and explanation work.
2. **Can equal AUC hide different business results?** [Likely] — Yes. A monotone score transformation can preserve ranking while changing calibration and the number flagged at a fixed cutoff.

**Linked project/block:** A2 Credit Copilot · UCI Default of Credit Card Clients. Extend to A5/A14 SatarkSMS and A13 SaansSaathi.

**My project:** ____ (decision, alternative, measured result and evidence link)

</details>

**Fresher round rehearsal** — Coding and SQL → probability and model reasoning → project defence → communication

**Five skills** — Python, SQL, statistics, model validation, error analysis

- **Most important** — Defend the prediction time and available features. Fit preprocessing only on training folds. Reserve untouched data for final evaluation.
- **Important** — Explain SHAP as model attribution. Historical Taiwanese repayment data alone cannot establish fairness or fitness for lending in India.
- **Story drill** — A suspicious score jump appears. Compare feature availability with the prediction timestamp, remove suspect fields and rerun the same folds. Record the before/after gap and add a feature allowlist test.

**Before applying, verify or add**

- [ ] Save split IDs, seeds and a baseline table in MLflow. Include calibration and a confusion matrix.
- [ ] Show one false positive and one false negative with redacted inputs. Label assumed error costs.

**Resume focus** — Lead with the prediction task, baseline and held-out result. Use LightGBM, SHAP and MLflow only once demonstrated.

**2027 watch · [Likely]** — Prepare to defend performance under a changed population with delayed labels. Separate early drift alerts from later outcome checks.

[Back to role picker](#top) · Reading [UCI](#s1), [ROC-AUC](#s2)

<a id="gen"></a>

## Generative AI Engineer

**FAQ · Q:** Why use retrieval for policy answers instead of putting everything in the prompt or fine-tuning? [Likely]

**RAG debugging** · Find the first step that lost the evidence.

```text
Question → Search allowed documents → Rerank
                                        │
                       Correct passage in context?
                        ├─ No  → Abstain or clarify
                        └─ Yes → Draft answer
                                  │
                          Claims supported?
                           ├─ Yes → Cite and return
                           └─ No  → Revise or abstain
```

Replay with the correct passage supplied manually. If the answer improves, inspect retrieval and context assembly first.

<details>
<summary>Answer, two follow-ups and a project rehearsal</summary>

**Why they ask:** They test whether the architecture fits how information changes.

**Answer outline:**

- Start with a short, authorised policy in context as the simplest baseline.
- For a larger changing collection, retrieve permitted passages by document and version. Keep page IDs with the text.
- Require each material claim to point to supporting text. Ask for clarification or abstain when evidence is missing.
- Compare correctness, citation support, latency and cost on the same questions. Fine-tuning can teach a format but cannot guarantee current policy citations.

**Cross-questions:**

1. **Why hybrid search?** [Likely] — Exact policy codes favour lexical matching. Paraphrases may favour embeddings. Keep the combination only if it improves held-out retrieval enough to justify latency.
2. **The answer has citations. Is it safe to show?** [Likely] — Check access, effective date and whether each passage supports its claim. A valid link can still contradict the answer.

**Linked project/block:** A3–A6 Credit Copilot · A8 evaluation · A12 RAG Doctor

**My project:** ____ (decision, alternative, measured result and evidence link)

</details>

**Fresher round rehearsal** — Python/API task → retrieval design → evaluation exercise → demo

**Five skills** — Prompt design, structured outputs, retrieval, evaluation, API integration

- **Most important** — Trace one question from source ingestion through Chroma to a specific cited passage. Explain what happens when retrieval fails.
- **Important** — Compare retrieval Hit@5 with answer faithfulness. A relevant passage can be present while the model ignores it.
- **Story drill** — An answer quotes an old policy. Inspect retrieved versions, then replay with only the current passage. If that fixes it, filter by effective date and add an old-versus-new regression case.

**Before applying, verify or add**

- [ ] Create answerable, ambiguous and unsupported examples. Save expected passage IDs.
- [ ] Compare retrieval with a simple baseline and inspect one failed answer manually.

**Resume focus** — Use retrieval, citations and evaluation. Show an evidence-backed answer and an abstention in the demo.

**2027 watch · [Likely]** — Practise evaluating conflicting documents, changing permissions and citation correctness after a policy update.

[Back to role picker](#top) · Reading [16 Alpha](#s3), [Enterpret](#s4)

<a id="agent"></a>

## Agentic AI Engineer

**FAQ · Q:** Why use a state graph when a Python function can call the same tools? [Likely]

**Human approval** · A saved proposal can survive a restart.

```text
Propose action → Save state → Pause
                                │
                      Reviewer responds
                       ├─ Reject → Stop
                       └─ Approve
                            │
                  Permission and version valid?
                   ├─ No  → Request fresh review
                   └─ Yes → Execute with operation ID
                                  ↓
                             Save receipt
```

On retry, reuse the operation ID. If the previous outcome is unknown, check the downstream receipt before repeating the action.

<details>
<summary>Answer, two follow-ups and a project rehearsal</summary>

**Why they ask:** They test whether you can justify the extra moving parts.

**Answer outline:**

- Use a plain function for a fixed short sequence. Let the model choose only where the path genuinely varies.
- For a paused review, persist the case ID, proposed action, evidence version and decision state.
- Check reviewer authority in application code. Bind approval to the exact action and invalidate it when inputs change.
- Resume from durable state. Enforce a step budget, bounded retries and a unique operation ID for side effects.

**Cross-questions:**

1. **What if the reviewer clicks twice?** [Likely] — Atomically consume the pending decision once. Return the existing outcome for a duplicate operation and reconcile uncertain downstream writes.
2. **Why not use multiple agents?** [Likely] — Begin with one constrained workflow. Split only if separate permissions or independently evaluated subtasks justify the extra cost and failure paths.

**Linked project/block:** A7 Credit Copilot · A9 security · A15 MCP. CertiVault queues are a comparison point.

**My project:** ____ (decision, alternative, measured result and evidence link)

</details>

**Fresher round rehearsal** — Python tool task → workflow diagram → failure simulation → project review

**Five skills** — State modelling, tool schemas, authorisation, recovery, task evaluation

- **Most important** — Draw the states for pending, approved, rejected and expired. Show which component can authorise execution.
- **Important** — Explain the difference between choosing a tool, validating its arguments and granting permission to run it.
- **Story drill** — A restart repeats a write. Compare run IDs and downstream receipts. Simulate a crash after the write, reuse the operation key on resume and assert one observable effect.

**Before applying, verify or add**

- [ ] Record accept, reject, stale approval and resume cases. Verify in current docs for LangGraph checkpoint behaviour.
- [ ] Test malformed tool output and a run that reaches its step limit.

**Resume focus** — Name LangGraph and MCP only after you can show state transitions, a tool contract and a failure trace.

**2027 watch · [Likely]** — Prepare a replay demo where the tool schema changes while a case waits for approval. Fail closed until the pending action is revalidated.

[Back to role picker](#top) · Reading [ShyftLabs](#s5), [LangGraph](#s6), [AWS](#s7)

<a id="ops"></a>

## LLMOps / MLOps fundamentals

**FAQ · Q:** A release cuts token cost but support complaints rise. Would you keep it? [Likely]

**Release decision** · Compare both versions on the same tasks.

```text
                 Frozen test set
                  /           \
            Current           Candidate
                  \           /
              Compare by task type
                       │
              Quality gate passed?
               ├─ No  → Hold or roll back
               └─ Yes → Check p95 latency and
                         cost per successful task
                              ↓
                     Pilot only within limits
```

Count retries and failed attempts in total cost. A cheaper API call can still make a completed task more expensive.

<details>
<summary>Answer, two follow-ups and a project rehearsal</summary>

**Why they ask:** They want a release decision that accounts for both quality and operational risk.

**Answer outline:**

- Check whether traffic mix, pricing or the release changed. Compare the same task types and versions.
- Replay a frozen evaluation set. Measure quality, p95 latency, failures and cost per successful task, including retries.
- Slice by language, input length and route. Inspect redacted traces to identify where the regression starts.
- Pause expansion if a quality gate fails. Restore the previous version and confirm recovery on the same slices.

**Cross-questions:**

1. **Can input drift prove accuracy dropped?** [Likely] — No. It signals distribution change. With delayed labels, monitor proxies separately and confirm performance when outcomes arrive.
2. **Why MLflow and Langfuse together?** [Likely] — Use experiment records for model comparisons and request traces for individual LLM calls. Join by release ID. Keep one tool if it covers the actual investigation.

**Linked project/block:** A2 MLflow · A8 gates · A10 production · A11 TokenSaver · CertiVault dashboards

**My project:** ____ (decision, alternative, measured result and evidence link)

</details>

**Fresher round rehearsal** — Python/Linux and SQL → CI pipeline walkthrough → incident triage → release decision

**Five skills** — Reproducibility, CI/CD, observability, drift analysis, cost control

- **Most important** — Distinguish training data version, model artifact, prompt, index and application release. Preserve a known-good combination.
- **Important** — Verify AWS budget alerts, resource cleanup and least privilege. A budget alert does not guarantee an automatic spending cap.
- **Story drill** — Slow requests appear after routing changes. Split queue wait from inference time, compare routes on identical inputs, bypass the suspect route and rerun. Keep a latency regression test.

**Before applying, verify or add**

- [ ] Save a sample drift report and document the reference window. Verify in current docs for Evidently and Langfuse.
- [ ] Demonstrate one failed CI check and a rollback rehearsal. Separate offline results from live traffic.

**Resume focus** — For ML roles lead with reproducibility. For LLM roles lead with trace analysis and cost per successful task. Bring CertiVault monitoring evidence now.

**2027 watch · [Likely]** — Prepare to explain how a silent provider change could affect a fixed prompt and how versioned canary inputs would reveal it.

[Back to role picker](#top) · Reading [peopleHum](#s8), [Enterpret](#s4)

<a id="fde"></a>

## Forward Deployed Engineer

**FAQ · Q:** A customer wants automatic document verification by Friday. What do you promise? [Likely]

**Document pilot** · Draw the customer workflow before explaining the stack.

```text
Upload → OCR → Check required fields
                    ├─ Clear   → Show evidence ─┐
                    └─ Unclear → Flag gaps ─────┤
                                                ↓
                                      Reviewer decides
                                                ↓
                                       Record outcome
```

For the pilot, compare review time and missed errors with the existing process. Agree with the customer on who can accept an exception.

<details>
<summary>Answer, two follow-ups and a project rehearsal</summary>

**Why they ask:** They test discovery, trade-offs and your ability to deliver a safe first milestone.

**Answer outline:**

- Walk through a real example with the reviewer. Define what counts as verified, who owns exceptions and which errors are costly.
- Agree on one document type, permitted inputs, turnaround target and a named acceptance owner. Check whether sample data can leave the customer environment.
- Offer a narrow pilot that extracts fields, shows evidence and sends uncertain cases to a reviewer. Keep the existing workflow available.
- Demo a clear case, an unreadable document and a failed integration. Agree on acceptance criteria and rollback before expanding.

**Cross-questions:**

1. **Why a queue instead of synchronous OCR?** [Likely] — Measure processing time and request deadlines. For long jobs return a job ID and expose status. For quick predictable work, synchronous calls may be simpler.
2. **The customer refuses manual review. What do you say?** [Likely] — Explain the consequence of a false acceptance, offer shadow mode and ask the authorised owner to agree on the risk boundary before enabling automation.

**Linked project/block:** CertiVault now · A2/A7 Credit Copilot later · A17 customer demo

**My project:** ____ (decision, alternative, measured result and evidence link)

</details>

**Fresher round rehearsal** — Discovery role-play → API or data task → integration design → customer demo and objections

**Five skills** — Scoping, API integration, debugging, delivery, communication

- **Most important** — Explain CertiVault in business language first. Then draw React → Express → storage and queue → worker → reviewer, correcting the sketch to match your actual code.
- **Important** — Prepare a handover with setup, owner, data retention, retry behaviour and a manual fallback. Label simulated users honestly.
- **Story drill** — A reviewer sees “pending” after OCR finishes. Trace one document ID across worker logs, database state and the status API. If the DB is correct but the API is stale, bypass the cache to confirm. Fix invalidation and test the UI transition.

**Before applying, verify or add**

- [ ] Bring a sanitised CertiVault demo and one acceptance test in plain English.
- [ ] Draft a one-page pilot scope. Keep webhook or CRM integration optional unless the role needs it.

**Resume focus** — Lead with deployed CertiVault, your exact contribution and a demonstrable workflow. Use “pilot simulation” when there was no external client.

**2027 watch · [Likely]** — Rehearse handling a customer who requires private data processing, an audit trail and a fallback when a vendor is unavailable.

[Back to role picker](#top) · Reading [Vocily AI](#s9), [Agentropic](#s10)

<a id="sde"></a>

## Software Engineer

**FAQ · Q:** An upload succeeds but the client times out and retries. How do you prevent duplicate jobs? [Likely]

**Safe retries** · Two HTTP requests can represent one upload.

```text
First request  ──┐
                 ├─→ Same user + operation key
Retry on timeout ┘             │
                      Atomic database write
                       ├─ New → Save job + outbox entry
                       ├─ Same input → Return saved job ID
                       └─ Changed input → Reject conflict
```

An outbox is a durable record of work to enqueue. Save it with the job in one transaction. A publisher can retry delivery, so the worker must also handle duplicates.

<details>
<summary>Answer, two follow-ups and a project rehearsal</summary>

**Why they ask:** They test HTTP semantics, concurrency and consistency across storage, database and queue.

**Answer outline:**

- Separate one logical upload from multiple HTTP attempts. Scope a client operation key to the authenticated user.
- Use a unique database constraint and store a request fingerprint. Reject reuse with different content.
- Return the previous job ID for an identical retry. Make the worker safe to rerun and protect the final state transition.
- Handle the gap between saving the record and enqueueing work using an outbox or reconciliation job. Test a crash at that boundary.

**Cross-questions:**

1. **Why not check MongoDB before inserting?** [Likely] — Two requests can both see no record. The unique index arbitrates concurrent inserts. Handle the duplicate by reading the existing result.
2. **Does a queue guarantee exactly one external effect?** [Likely] — A worker can crash after the effect but before acknowledging it. Use a downstream operation key or reconcile the outcome before repeating it.

**Linked project/block:** CertiVault · A1 FastAPI tests · parallel DBMS, CN, OS and C++ DSA

**My project:** ____ (decision, alternative, measured result and evidence link)

</details>

**Fresher round rehearsal** — Aptitude or coding assessment → DSA and complexity → CS fundamentals → backend project review

**Five skills** — C++ problem solving, DBMS, networking, concurrency, API design

- **Most important** — Trace one real request. Explain JWT verification, object access checks, queue handoff and error responses. Identify which steps are synchronous.
- **Important** — Practise hashing, sliding window and BFS. State the invariant, time and memory bounds, then test empty and duplicate inputs.
- **Story drill** — Duplicate records appear only under load. Reproduce with concurrent requests, inspect identifiers and compare a read-before-write flow with an atomic insert. Assert a single logical job after retries.

**Before applying, verify or add**

- [ ] Add a concurrency test and a denied-access test using distinct users.
- [ ] Capture one query plan before and after indexing. Explain the write overhead.

**Resume focus** — Lead with Node.js, Express, MongoDB, Redis and BullMQ only for code you can explain. Show a failing test followed by a fix.

**2027 watch · [Likely]** — Expect to defend a coding-agent patch by identifying its invariant, writing a counterexample and explaining the diff line by line.

[Back to role picker](#top) · Reading [AWS](#s7), [GeeksforGeeks](#s11), [LeetCode](#s12)

<a id="apply"></a>

## Application playbook

### Pick the role from the work described

- **Apply now** where the core task matches CertiVault or coursework you can demonstrate. Prioritise backend/SDE, integration-focused FDE and suitable AI/ML internships. For campus drives, check eligibility, aptitude and coding round instructions separately.
- **After A2** lead with Credit Copilot for modelling and Python API roles once the split, baseline and demo are reproducible. Use 7 February 2027 as a planning checkpoint, not a prerequisite.
- **After A6–A10** target retrieval, agent and evaluation roles with a cited answer, failure trace and recovery demo. Add operations-focused roles once you can reproduce a deployment and rollback.
- **After A11–A17** tailor the second project. Use TokenSaver for cost, RAG Doctor for diagnosis, SaansSaathi for time series and SatarkSMS for NLP. For an AI startup prepare a live demo. For a structured campus process also practise timed C++, SQL and CS fundamentals.

### Resume and LinkedIn

**Bullet formula** — Built [specific capability] with [stack]. Compared [baseline] with [change] on [dataset or workload]. Measured [metric, unit and result] under [conditions]. Link [evidence].

**Usable today, if this matches your ownership** — Built and deployed CertiVault, a document verification application with React, Express, MongoDB Atlas and S3. Used Redis and BullMQ for background processing and Prometheus/Grafana for monitoring.

**After measuring** — On ____ documents, changed ____ in CertiVault and moved p95 processing time from ____ to ____ at ____ concurrent uploads. Error rate changed from ____ to ____. Omit the sentence until measured.

| Resume variant | Keywords to include only with proof | Evidence link |
|---|---|---|
| ML | Python, scikit-learn, LightGBM, calibration, SHAP | Baseline and held-out errors |
| GenAI | Embeddings, Chroma, hybrid retrieval, reranking, citations | Retrieval and answer evaluations |
| Agentic | LangGraph, tool calling, checkpoints, approval, MCP | Replay and rejected action |
| Operations | Docker, GitHub Actions, AWS, MLflow, Langfuse, Evidently | Pipeline, trace or drift report |
| FDE | Discovery, REST APIs, workflow integration, pilot, handover | Demo and acceptance criteria |
| SDE | C++, Node.js, Express, MongoDB, Redis, BullMQ | Code, tests and query plan |

**LinkedIn headline** — B.Tech CSE | Python and C++ | Built and deployed CertiVault | Seeking ____ internships

**About** — I build ____ for ____. In CertiVault, I owned ____. One engineering decision I can demonstrate is ____ because ____. I am currently learning ____. I am looking for ____ internships in ____. Demo ____ · GitHub ____.

**Referral request** — Hi [Name], I’m a B.Tech CSE student applying for [role, ID]. I built [relevant feature] and documented [specific evidence] here [link]. If you think my experience fits the team, I’d appreciate a referral. Resume [link]. Thank you.

**Cold message** — Hi [Name], your team’s work on [specific public problem] caught my attention. I built [related capability] in CertiVault. This short demo shows [observable outcome] [link]. I’m available from [date] for [duration] and would be glad to discuss [role].

| Applied on | Company / role / JD | Resume version | Proof sent | Contact | Stage | Follow-up | Gap to practise |
|---|---|---|---|---|---|---|---|
| ____ | ____ | ____ | ____ | ____ | ____ | ____ | ____ |

### Last check before sending

- [ ] I can explain every listed skill and distinguish my work from a library, teammate or coding assistant.
- [ ] I have one working link, a redacted fallback demo and a true failure story. I can state what I tried that failed.
- [ ] I can explain the denominator, baseline and test conditions for each result. I have removed unmeasured claims and private documents.
- [ ] I have checked the role’s location, dates, eligibility, stipend terms and application channel.

<a id="sources"></a>

## Part 1 sources

Research date for all entries — **28 December 2026**. Job descriptions inform the role cards. They do not establish question frequency or guarantee that a vacancy remains open. Candidate accounts are anecdotal. Public LinkedIn job excerpts were available. AmbitionBox interview pages were blocked, and only a public Glassdoor excerpt was available. No private or login-only material was used.

1. <a id="s1"></a>[UCI · Default of Credit Card Clients](https://archive.ics.uci.edu/dataset/350/default%2Bof%2Bcredit%2Bcard%2Bclients)
2. <a id="s2"></a>[scikit-learn · ROC-AUC](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_auc_score.html)
3. <a id="s3"></a>[16 Alpha · AI Engineer Intern](https://in.linkedin.com/jobs/view/ai-engineer-intern-at-16-alpha-4503369696)
4. <a id="s4"></a>[Enterpret · Machine Learning Intern](https://job-boards.greenhouse.io/enterpret/jobs/7723230003)
5. <a id="s5"></a>[ShyftLabs · AI Engineer Intern](https://jobs.lever.co/shyftlabs/4f389ea7-9b98-4ed0-99c2-b25ea8cc2dcd)
6. <a id="s6"></a>[LangGraph · Interrupt reference](https://reference.langchain.com/python/langgraph/types/Interrupt)
7. <a id="s7"></a>[AWS Builders’ Library · Making retries safe](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
8. <a id="s8"></a>[peopleHum · AI Infrastructure Intern](https://in.linkedin.com/jobs/view/devops-intern-ai-infrastructure-at-peoplehum-4497441097)
9. <a id="s9"></a>[Vocily AI · FDE Intern](https://in.linkedin.com/jobs/view/forward-deployed-engineer-intern-at-vocily-ai-4493118519)
10. <a id="s10"></a>[Agentropic · FDE Intern](https://in.linkedin.com/jobs/view/forward-deployed-engineer-intern-at-agentropic-4492571247)
11. <a id="s11"></a>[GeeksforGeeks · Tata 1mg SDE internship account](https://www.geeksforgeeks.org/interview-experiences/tata-1mg-interview-experience-sde-intern/)
12. <a id="s12"></a>[LeetCode Discuss · India backend internship account](https://leetcode.com/discuss/post/7703521/title-sde-internship-interview-experienc-sbqj/)
13. <a id="s13"></a>[GitHub · Community ML interview study notes](https://github.com/zafstojano/ml-interview-questions-and-answers/blob/main/main.tex)
14. <a id="s14"></a>[Reddit · FDE interview discussion, anecdotal](https://www.reddit.com/r/cscareerquestionsEU/comments/1x1nuyb/forward_deployed_engineer_interviews/)
15. <a id="s15"></a>[Glassdoor · Vosyn ML intern account, public excerpt](https://www.glassdoor.co.in/Interview/Vosyn-Machine-Learning-Intern-Interview-Questions-EI_IE9345556.0%2C5_KO6%2C29.htm)
