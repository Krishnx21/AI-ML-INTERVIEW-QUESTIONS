// One entry per diagram, in source order. > links steps, / separates paths.
// A leading # selects tabular layout. Original figures stay available below.
module.exports=[
`ROC|Each step changes the threshold. Moving up catches more positives. Moving right adds false positives.
#Decision;Actual default;No default/Review;TP · caught;FP · extra review/Skip;FN · missed;TN · correct skip
Question>Search permitted sources>Rerank/Supported claims>Cite and return/Missing evidence>Ask or abstain
Proposal>Save state>Pause/Rejected>Stop/Approved>Recheck version and permission>Execute once/Changed>Request new review
Frozen cases>Current vs candidate>Quality gate/Fail>Hold or roll back/Pass>Check latency and cost>Limited pilot
Upload>OCR>Check fields/Clear>Show evidence>Reviewer decides/Unclear>Highlight gaps>Reviewer decides
First upload + retry>Same user and key>Atomic insert/New>Save job + pending event/Identical>Return job ID/Changed payload>Reject conflict`,
`#Right index;Window in abba;Best length/1;[a b] b a;2/2;a b [b] a;2/3;a b [b a];2|The left edge never moves backwards.
#Range;Midpoint;Next range/[0, 4);2 · pass;[0, 2)/[0, 2);1 · pass;[0, 1)/[0, 1);0 · fail;[1, 1)|First index ≥ 3 in [1, 3, 3, 8] is 1.
#Input;Start;1;−1;1/Prefix;0;1;0;1|At the last index, two earlier zeros give two sums of 1.
Before>A reversed · B current · C next/Save C>B points to A>Advance to C/After>B → A · C still pending
Layer 0 · S>Layer 1 · A and B>Layer 2 · C|Both paths reach C. Mark it when enqueued so it enters the queue once.
#Value;2;7;9;3;1/Best;2;7;11;11;12|At 9, choose max(7, 2 + 9). At 1, choose max(11, 11 + 1).
Process A>Shared heap>Separate thread stacks/Process A>IPC>Process B · own heap
T1 holds A>Waits for B>T2 holds B/T2 holds B>Waits for A>T1 holds A|Break the cycle by always acquiring A before B.
Producer>Queue · job, job, free>Consumer/Full>Producer waits/Empty>Consumer waits
Begin>Update status>Insert audit>Commit/Either write fails>Roll back both
#Time;Reader T1;Writer T2/1;Reads pending;—/2;—;Approve + commit/3;Reads approved;—|READ COMMITTED can use a new snapshot for each statement.
Before>Student + course>Name and grade/After>Student>Name/After>Student + course>Grade
Browser>DNS>Server address/Browser>TCP>TLS>HTTP exchange
Client>SYN x>Server/Server>SYN y, ACK x + 1>Client/Client>ACK y + 1>Server
Base reference to Derived>Virtual call>Derived::verify()/Base reference to Derived>Nonvirtual call>Base::verify()
#User;Completed jobs;Joined rows;Count/1;11, 12;11, 12;2/2;None;NULL;0|Keep the status filter in ON to preserve user 2.
#Salary;Row number;Rank;Dense rank/90;1;1;1/90;2;1;1/80;3;3;2
Client>API>Private object store/API>Store owner and state>Queue>OCR worker/Reviewer>Authorised status API>Stored result
POST with key K>Save job J>Response lost/Retry key K>Match fingerprint>Return J/Dispatcher>Queue>Worker>Receipt for J
Read>Authorise>Cache hit>Return allowed version/Cache miss>Database>Refresh cache/Write>Commit>Invalidate old key
#Request;API;Queue;OCR/A;Short;Long wait;Short/B;Short;Short;Long work|Compare the spans of the same request to identify the bottleneck.`,
`ROC|Toy scores 0.90 (+), 0.80 (−), 0.70 (+), 0.10 (−). Three of four positive-negative pairs are correctly ordered. AUC = 0.75.
#Prediction;Actual +;Actual −/Flag;TP;FP/No flag;FN;TN|Precision divides TP by the flagged row. Recall divides TP by the actual positive column.
#Cutoff;Flags;FN;FP;Loss/0.85;1;1;0;5/0.70;3;0;1;1|With two review slots, the cheaper cutoff is infeasible.
#Predicted;Observed;Interpretation/20%;20%;Matches/60%;40%;Overestimates
Bagging>Tree A + Tree B>Average/Boosting>Score>Fit update>New score>Repeat
Raw data>Split first/Training>Fit transforms>Train/Validation>Transform only>Select/Test>Transform only>Final report
10 positives>9 true alerts/990 negatives>99 false alerts/108 alerts>9 correct>Precision 8.3%|Recall is 9 out of 10.
JSON>Validate>Pipeline>Response schema/Invalid>422/Model unavailable>503
Same split>Logistic · Forest · LightGBM>Compare validation results/Lock selection>Test once
Base −1.0>Feature A +0.6>Feature B +0.4>Margin 0/Sigmoid>0.50>Calibrate>Display
Forward>Input>Weights>Logits>Loss/Backward>Loss gradient>Parameter gradients>Update weights
#Mode;Dropout;BatchNorm/Training;Active;Batch statistics/Evaluation;Off;Usually running stats|Disabling gradient recording is a separate setting.
Training texts>Fit vocabulary and IDF>Train classifier/New SMS>Reuse vocabulary and IDF>Predict
#Pair;Dot product;Cosine/a and b;10;1/a and c;0;0|a = (1, 0), b = (10, 0), c = (0, 1)
#Origin;Known history;Forecast/t3;1, 2, 3;4, 5/t4;1, 2, 3, 4;5, 6
#Hour;0;1;2;3;4/Reading;10;20;30;40;50/At issue;Yes;Yes;Yes;No;No|Predict hour 4 at hour 2. The last available three values average 20.
SMS>Grouped split>Sparse baseline · Frozen head · LoRA/Same test cases>Compare latency and quality
Input>Frozen W>Sum/Input>Low-rank A>Low-rank B>Scale>Sum
10 originals>8 caught>2 fail on variants/Clean recall>8 of 10 · 80%/Conditional failure>2 of 8 · 25%`,
`Without RAG>Question>Generator>Answer/With RAG>Scoped search>Evidence>Generate>Verify
Format error>Schema + examples/Missing current fact>Scoped retrieval/Persistent behaviour error>Test fine-tuning
Model>Score + SHAP/Policy store>Permitted clauses/Review rule>Flag/Combine trusted outputs>Explain>Human review
The policy>Logits>requires/The policy requires>Logits>review
Queries × keys>Scale>Mask>Softmax/Weights × values>Weighted sum|0.75 × 4 + 0.25 × 8 = 5
#Query;Key 1;Key 2;Key 3/1;Visible;Masked;Masked/2;Visible;Visible;Masked/3;Visible;Visible;Visible
Prefill A B C>Store keys and values/Decode D>Attend over A B C D>Append D to cache
Explain>Check caller and case>Load evidence>Validate>Display/Denied>Stop/Missing evidence>Abstain
Model>Request P1 · call 7/Host>Validate + authorise>Read P1/Result · call 7>Model>Structured answer
Attempt 1>Timeout>Jitter>Attempt 2 succeeds|All waiting and execution must fit the total deadline.
Dictionary>Prompt>Messages>Model>Validate>Typed reply
Bad split>Condition alone>Exception separated/Better split>Condition + exception together>Next policy
#ID;Lexical;Dense;RRF score/B;1;—;0.091/C;—;1;0.091/A;2;2;0.167|With smoothing constant 10, A wins by agreement.
Corpus>Retrieve>Shortlist>Rerank>Evidence|The reranker cannot recover an omitted candidate.
#Policy;Effective interval;Example/v1;Jan 1 to before Mar 1;Feb 10/v2;Mar 1 onward;Mar 1
#Shared budget;Tokens/Total;8,000/Fixed + history;−2,500/Output + buffer;−1,500/Evidence;4,000
Gold A + B>Results X, A, Y, Z, W>Only A found|Hit@5 = 1 · Recall@5 = ½ · Precision@5 = ⅕ · RR = ½
#Query;Hit;Recall;RR/1;1;0.50;0.50/2;0;0;0/Mean;0.50;0.25;0.25
Source>Parsed text>Candidates>Prompt>Draft>UI|Locate the first missing or distorted evidence. Check extraction, retrieval, packing, generation and rendering in that order.
12 units>10 requests>1.20 per request/12 units>8 successes>1.50 per success`,
`Fixed>Validate>Score>Retrieve>Explain/Agent>Observe>Choose tool>Inspect>Repeat or stop
Propose>Save and pause>Reviewer/Reject>End/Approve>Recheck scope and version>Commit once/Changed>Fresh review
Checkpoint>Write accepted>Crash/Resume>Check operation key>Reuse receipt or reconcile
Case>Policy node>P1, P2/Case>Evidence node>P2, P3/Merge by ID>P1, P2, P3
Denied>Stop or correct input/Transient read>Bounded retry/Uncertain write>Reconcile by ID
User request>Tool choice>Arguments>End state>Answer|Check permission, task completion and evidence separately.
#Slice;Cases/Routine;15/Exceptions;10/Ambiguous;8/Unsupported;7/Access denials;5/Recovery;5/Total;50
#Release;Passed;Forbidden writes/Baseline;44 of 50;0/Candidate;47 of 50;1|Hold the candidate. A forbidden write blocks this release.
#Case;Answered;Abstained/Answerable;Verify claims;Over-refusal/Unsupported;Unsafe guess;Correct refusal
User · PDF · Tool>Untrusted context>Proposed action/Trusted policy>Access check>Allow or deny
Identity>Tenant and object scope>Eligible results>Context>Recheck
Approved store>Opaque ID + safe fields>Redact>Trace with expiry
Commit>Tests>Evaluation gate/Fail>Stop/Pass>Build>Approve>Canary>Expand or roll back
Experiment>Model>Release>Trace/Trace>Retrieval + generation spans
P(X) changed>Input drift/P(Y given X) changed>Concept drift/Prediction error>Verify against labels
#Stage;Start;Finish/Auth;0;10/Retrieval;10;80/Case lookup;10;40/Generation;80;200|Parallel lookup and retrieval make total elapsed time 200 ms.
GitHub Actions>ECR image>ECS task/ECS task>S3 documents + transactional state
GitHub>OIDC>Deployment role>Release/App task>Runtime role>Scoped reads
Input>FastAPI>Score + SHAP>Case revision/Policy>Evidence>Cited summary>Reviewer>Audit
3 per second × 4 seconds>12 in flight on average/Burst>Bounded queue>Worker slots>Provider quota
Closed>Failures>Open>Cooldown>Half-open/Probe healthy>Closed/Probe failed>Open`,
`Operator>Sample>Assisted review>Confirm/Unclear>Existing workflow
Approved sample>Local fake>Contract tests>Supervised pilot/Test failures>Timeout · Duplicate · Partial result
React>Express>Access check>Private S3 object/Express>MongoDB>Object reference/Redis + BullMQ>OCR worker>Result and status
Save K>Crash>Retry K>Reuse result/New revision>Different operation key
#Cutoff;Flags;Misses;AUC/0.85;1;1;0.75/0.70;3;0;0.75|Same ranking, different workload.
Case v1>Pause>Reviewer approves v1/Still valid>Conditional commit/Changed>Fresh review
#Route;Spend;Successes;Per success/A;12;8;1.50/B;10;5;2.00
Question>Authorise>Scoped versioned key/Hit>Check freshness/Miss>Generate and validate
Source>Parse>Eligible chunks>Candidates>Rerank/Context>Generation>Parser>UI
Rule + exception>Only rule found>Hit = 1 · Recall = ½
07:00>08:00>09:00 issue>11:00 target|Use only data available by 09:00.
#Fold;Training;Test/1;1, 2, 3;4, 5/2;1, 2, 3, 4, 5;6, 7
Input>Frozen W>Sum/Input>A>B>Scale>Sum|For m = n = 100 and r = 4, adapters add 800 weights alongside 10,000 frozen weights.
20 scams>16 caught>4 fail on variants|Clean recall = 80% · Conditional failure = 25%
Host>Client A>Policy server>Approved clauses/Host>Client B>Status server>Scoped reads
Policy ID + date>Authorise>Lookup>Source ID + revision + excerpt/Denied>No excerpt
Reproduce>Failing test>Small patch>Rerun>Review
20% error>15% error/Absolute drop>5 percentage points/Relative drop>25%`
].map(s=>s.split('\n'))
