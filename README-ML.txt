AI ENGINEER INTERVIEW & PROJECT PLAYBOOK  /  PART 3 OF 6
ML, statistics, deep learning, NLP and applied projects  |  Python
========================================================================

FAST INDEX  /  Use Ctrl+F for a question ID or a section heading.
FA-01 to FA-10    ROC-AUC, precision, recall, thresholds, calibration, leakage
ST-01 to ST-07    Bayes, uncertainty, hypothesis tests and validation
A1-01 to A1-04    FastAPI, Pytest, serving parity and failure handling
A2-01 to A2-10    Credit Copilot, classical ML, SHAP, tracking and pandas
DL-01 to DL-07    Backpropagation, activations, optimisation and attention
A5-01 to A5-05    NLP, TF-IDF, Word2Vec and contextual embeddings
A13-01 to A13-05  SaansSaathi, time series and forecast evaluation
A14-01 to A14-05  SatarkSMS, LoRA, QLoRA and robustness
STORY LAB         Debugging, project choices, resume and 2027 rehearsal
PYTHON LAB        Copyable Python tests for API, pandas, SQL, AUC and time
RESEARCH NOTES    Numbered sources with research date

IF YOUR ML INTERVIEW IS TOMORROW  /  45 minutes
  10 min  Draw FA-01 and FA-02. Calculate both cutoffs in FA-05 by hand.
  10 min  Defend A2-02 and A2-05. Explain the population limits in A2-07.
   8 min  Trace DL-01, then compare A5-01 with A14-01.
   7 min  Find the leak in A13-04 and a serving mismatch in A1-03.
  10 min  Rehearse a true incident from STORY LAB. Open the evidence.

Cover the answer first. State the idea, explain the trade-off and give a
counterexample. The two follow-ups under each prompt include short answers.
[Reported: URL] credits a public account for the main prompt only.
[Likely] marks an authored drill. Priorities are study advice.
The examples use invented teaching inputs, never measured project results.
Credit Copilot, SaansSaathi and SatarkSMS are planned. CertiVault is the
deployed project you described. Use "I would" until you have evidence.

========================================================================
FA  /  ML FAQS AND MODEL EVALUATION
========================================================================

--- FAQ ---

FA-01  Q: What does ROC-AUC measure? Can a good AUC still produce bad decisions?
[Likely]
Why they ask: Separate ranking from action.
Answer outline:
  - Plot TPR against FPR as the threshold moves.
  - AUC is the chance a random positive outranks a random negative with ties worth
    half.
  - A strictly increasing score transform preserves that ordering.
  - Check errors and calibration separately at the proposed operating point.

  DRAW IT
    Four toy cases, sorted by predicted risk. + is an actual default.
    Score    .90    .80    .70    .10
    Truth     +      -      +      -
             2 wins         1 win     -> AUC = 3 / 4 = .75

    TPR  1 |        o--------o
        .5 |o-------o
         0 |o___________________ FPR
            0      .5        1
    Move the cutoff down. Each positive steps up, each negative steps right.

Cross-questions:
  > [Likely] AUC below 0.5? Check the positive label, score direction and sampling
    noise before changing the model.
  > [Likely] What if all cases are negative? AUC is undefined because there are no
    positive-negative pairs.
Linked project/block: Credit Copilot / A2 and SatarkSMS / A14
My project: ____

FA-02  Q: When would you prioritise precision, recall or F1?
[Reported: https://leetcode.com/discuss/post/8501867/wwt-data-science-interview-experience-on-2kd3/]
Why they ask: Connect metrics to mistakes.
Answer outline:
  - Precision = TP/(TP+FP) among flags.
  - Recall = TP/(TP+FN) among actual positives.
  - F1 = 2TP/(2TP+FP+FN) balances the two and ignores TN.
  - Choose a target based on missed cases and review capacity.

  DRAW IT
                         Actual +    Actual -
    Flagged                 TP          FP      precision = TP / row total
    Not flagged             FN          TN
                             |
                         recall = TP / positive column total

Cross-questions:
  > [Likely] No alerts? Precision has a zero denominator, so state the reporting
    convention.
  > [Likely] Does F1 capture unequal costs? No, compare cost directly or use a
    justified recall constraint.
Linked project/block: Credit Copilot / A2 and SatarkSMS / A14
My project: ____

--- MOST IMPORTANT ---

FA-03  Q: A one-feature model has 90% accuracy. How much can you trust it?
[Likely]
Why they ask: Interrogate an impressive headline.
Answer outline:
  - Ask about prevalence and the majority baseline.
  - Check that the feature existed at prediction time.
  - Inspect a confusion matrix and subgroup errors on unseen cases.
  - Check uncertainty and how the test split was constructed.

Cross-questions:
  > [Likely] 90% negatives? Always predicting negative also scores 90% while catching
    no positives.
  > [Likely] First diagnostic? Trace the feature back to its collection timestamp and
    compare a simple baseline.
Linked project/block: Credit Copilot / A2 and SatarkSMS / A14
My project: ____

FA-04  Q: Why inspect a precision-recall curve alongside ROC?
[Likely]
Why they ask: Recognise base-rate effects.
Answer outline:
  - ROC uses false positives divided by all negatives.
  - A small rate can still mean many false alarms.
  - Precision reveals the burden per alert.
  - Compare models at a useful recall on the same evaluation population.

Cross-questions:
  > [Likely] Random PR baseline? Expected precision is the positive prevalence for
    random selection.
  > [Likely] Average precision equals trapezoidal PR area? No, average precision
    weights precision by increments in recall.
Linked project/block: Credit Copilot / A2 and SatarkSMS / A14
My project: ____

FA-05  Q: How would you choose a review threshold for Credit Copilot?
[Likely]
Why they ask: Translate a score into a policy.
Answer outline:
  - Define a review as a flag and state assumed costs.
  - On validation scores compute FN cost plus FP cost at candidate cutoffs.
  - Reject cutoffs exceeding available review slots.
  - Lock the rule and report held-out counts once.

  DRAW IT
    Use FA-01 scores. Toy loss = 5 per missed positive + 1 per false alert.
    cutoff   flagged   FN   FP   loss
     .85        1       1    0     5
     .70        3       0    1     1
    With two review slots .70 is infeasible. AUC stays .75 at either policy
    because it describes the full ranking. Check every candidate for real data.

Cross-questions:
  > [Likely] Why avoid 0.5 by default? Costs, capacity and score calibration can
    favour a different cutoff.
  > [Likely] If every review costs time? Include costs for TP and FP reviews and
    model what reviewers actually prevent.
Linked project/block: Credit Copilot / A2 and SatarkSMS / A14
My project: ____

--- IMPORTANT ---

FA-06  Q: What does a calibrated probability mean?
[Likely]
Why they ask: Distinguish confidence from ranking.
Answer outline:
  - Among comparable cases scored near 0.2, about one in five should be positive over
    repeated samples.
  - Group predictions into bins and compare mean score with event rate.
  - Fit calibration on predictions independent of base-model fitting.
  - Evaluate on fresh data with a reliability plot and Brier score.

  DRAW IT
    Predicted bin       Observed rate (illustration)
         .20   -------> .20   matches
         .60   -------> .40   overestimates risk
    One bin is not enough. Check how many labelled examples it contains.

Cross-questions:
  > [Likely] Sigmoid or isotonic? A sigmoid is constrained while isotonic is flexible
    and can overfit small calibration sets.
  > [Likely] Brier score alone? It measures squared probability error and also
    reflects discrimination.
Linked project/block: Credit Copilot / A2 and SatarkSMS / A14
My project: ____

FA-07  Q: What is the bias-variance trade-off?
[Reported: https://www.geeksforgeeks.org/interview-experiences/interview-experience-at-amazon-ml-intern-position-2025/]
Why they ask: Explain generalisation through repeated samples.
Answer outline:
  - Bias describes systematic error in the average prediction.
  - Variance measures sensitivity to the training sample.
  - Under squared loss expected error decomposes into squared bias, variance and
    irreducible noise.
  - Use learning curves and repeated splits to guide the next experiment.

Cross-questions:
  > [Likely] Both errors high? Check underfitting, label quality and features before
    increasing capacity.
  > [Likely] Low training loss and poor validation? Check split shift and
    overfitting, then regularise or gather representative data.
Linked project/block: Credit Copilot / A2 and SatarkSMS / A14
My project: ____

FA-08  Q: How do bagging and boosting differ?
[Reported: https://leetcode.com/discuss/post/8501867/wwt-data-science-interview-experience-on-2kd3/]
Why they ask: Explain how trees cooperate.
Answer outline:
  - Bagging fits learners on resampled datasets and aggregates outputs.
  - A random forest also samples features to decorrelate trees.
  - Gradient boosting sequentially fits updates using loss gradients.
  - Compare both against a simple baseline on the same folds.

  DRAW IT
    Bagging    sample A -> tree A --+
               sample B -> tree B --+--> average
    Boosting   score -> fit update -> new score -> fit next update

Cross-questions:
  > [Likely] Why shrink updates? A lower learning rate reduces each tree’s
    contribution and often needs more rounds.
  > [Likely] Which parallelises more easily? Independent bagged trees can train
    concurrently.
Linked project/block: Credit Copilot / A2 and SatarkSMS / A14
My project: ____

FA-09  Q: How does data leakage enter a pipeline?
[Likely]
Why they ask: Protect the test estimate.
Answer outline:
  - Write down the time the decision is made.
  - Exclude future fields and target-derived proxies.
  - Split by the correct unit before fitting imputation, selection or sampling.
  - Fit every learned transformation within each training fold.

  DRAW IT
    Raw data -> split -> TRAIN -> fit preprocessing -> model
                      -> VALID -> transform only -> choose settings
                      -> TEST  -> transform only -> final report
    Repeat fitting inside folds. Keep the final test outside all selection.

Cross-questions:
  > [Likely] Is dropping the target enough? No, a post-outcome status can encode it.
  > [Likely] Repeated templates? Keep related messages together across splits to test
    generalisation.
Linked project/block: Credit Copilot / A2 and SatarkSMS / A14
My project: ____

FA-10  Q: How would you handle rare defaults or scam messages?
[Likely]
Why they ask: Avoid artificial performance gains.
Answer outline:
  - Keep validation and test prevalence representative.
  - Compare class weights against the unweighted baseline.
  - Resample inside training folds only if needed.
  - Recheck probabilities, false alerts and recall at the chosen threshold.

Cross-questions:
  > [Likely] Why avoid SMOTE before splitting? Related synthetic neighbours can
    contaminate evaluation.
  > [Likely] Why not always oversample? It may amplify noise and distort the
    probability scale.
Linked project/block: Credit Copilot / A2 and SatarkSMS / A14
My project: ____
========================================================================
ST  /  STATISTICS AND VALIDATION
========================================================================

--- FAQ ---

ST-01  Q: Why can an accurate alert still be wrong most of the time?
[Likely]
Why they ask: Apply conditional probability.
Answer outline:
  - Start with prevalence P(Y).
  - Recall gives P(flag given Y).
  - Compute all flags using positives and negatives separately.
  - Bayes divides true flags by total flags to get P(Y given flag).

  DRAW IT
    1,000 toy cases
       +--  10 positives ->  9 flags
       +-- 990 negatives -> 99 flags
    Recall = 9/10. Precision = 9/(9+99). Different denominators.

Cross-questions:
  > [Likely] Toy example? With 10 positives and 990 negatives, 9 true flags and 99
    false ones give 9/108 precision.
  > [Likely] What changes with prevalence? Precision generally shifts even when
    recall and FPR stay fixed.
Linked project/block: A2 / A13 / A14
My project: ____

ST-02  Q: When use the mean, median and p95?
[Likely]
Why they ask: Choose summaries under skew.
Answer outline:
  - Mean reflects total divided by count.
  - Median is the middle observation and resists isolated outliers.
  - p95 marks a high latency quantile.
  - Report units, sample count and measurement window.

Cross-questions:
  > [Likely] Can you average daily p95 values? That generally does not recover the
    full-period p95.
  > [Likely] Variance vs standard deviation? Standard deviation is the square root
    and uses the original units.
Linked project/block: A2 / A13 / A14
My project: ____

--- MOST IMPORTANT ---

ST-03  Q: What does a 95% confidence interval mean?
[Likely]
Why they ask: Explain uncertainty accurately.
Answer outline:
  - Define the population quantity first.
  - A valid repeated-sampling procedure covers the fixed target in about 95% of
    repetitions under its assumptions.
  - Width depends on sample size and variability.
  - Report the estimate, interval and sampling unit.

Cross-questions:
  > [Likely] How compare two models? Resample the same cases for both and form an
    interval on paired differences.
  > [Likely] Correlated SMS templates? Resample independent groups where appropriate
    instead of individual copies.
Linked project/block: A2 / A13 / A14
My project: ____

ST-04  Q: What does a p-value tell you?
[Likely]
Why they ask: Separate evidence from importance.
Answer outline:
  - Specify a null and test statistic.
  - Under the null and model assumptions it measures the chance of a result at least
    as extreme.
  - Choose a significance level before testing.
  - Report effect size and uncertainty too.

Cross-questions:
  > [Likely] Probability the null is true? No, the calculation conditions on the
    null.
  > [Likely] Tried many variants? Account for multiple testing or confirm on
    independent data.
Linked project/block: A2 / A13 / A14
My project: ____

ST-05  Q: Does correlation establish causation?
[Likely]
Why they ask: Avoid causal claims from observational data.
Answer outline:
  - Pearson correlation measures linear association.
  - Confounding and selection can alter it.
  - Inspect a scatterplot and examine plausible common causes.
  - A causal claim needs an identified design and assumptions.

Cross-questions:
  > [Likely] Zero correlation means independence? No, a symmetric X and X squared can
    be dependent but uncorrelated.
  > [Likely] Spearman? It uses ranks to capture monotone association.
Linked project/block: A2 / A13 / A14
My project: ____

--- IMPORTANT ---

ST-06  Q: How do stratified, grouped and time splits differ?
[Likely]
Why they ask: Match the evaluation to deployment.
Answer outline:
  - Stratification preserves approximate class proportions.
  - Group splitting keeps related records together.
  - Chronological evaluation trains on earlier data and tests later.
  - Choose the split that matches the intended unseen unit.

Cross-questions:
  > [Likely] Can stratifying fix repeated senders? No, use a group-aware design.
  > [Likely] When use nested CV? To evaluate a tuning procedure without using the
    same folds for selection and final estimation.
Linked project/block: A2 / A13 / A14
My project: ____

ST-07  Q: How does the central limit theorem help with a sample mean?
[Likely]
Why they ask: Know the limits of a normal approximation.
Answer outline:
  - Under standard independent identically distributed sampling with finite variance,
    the standardised mean approaches a normal distribution.
  - The original observations may stay skewed.
  - Standard error scales like standard deviation divided by square root of n.
  - Check dependence and heavy tails before relying on it.

Cross-questions:
  > [Likely] Quadruple independent samples? Standard error roughly halves at the same
    variance.
  > [Likely] Hourly pollution readings? Serial dependence reduces effective
    information, so use time-aware uncertainty methods.
Linked project/block: A2 / A13 / A14
My project: ____
========================================================================
A1  /  FASTAPI AND PYTEST
========================================================================

--- FAQ ---

A1-01  Q: How would you design POST /predict and test it?
[Likely]
Why they ask: Make the model contract explicit.
Answer outline:
  - Define fields with types, units and ranges using Pydantic.
  - Validate the response shape and include a model version.
  - Load a trusted pipeline once per worker and call the same transformations used in
    training.
  - Test valid, missing, extra and out-of-range inputs with TestClient.

  DRAW IT
    JSON -> validate -> pipeline -> response schema -> client
               |            |
            422 error    unavailable -> controlled 503 (design)
    The lab below tests validation only. It has no model server.

Cross-questions:
  > [Likely] Why reject unknown fields? A misspelled feature should not be silently
    ignored.
  > [Likely] Does a valid input guarantee a good prediction? No, schema checks cannot
    establish population fit.
Linked project/block: Credit Copilot API / A1
My project: ____

--- MOST IMPORTANT ---

A1-02  Q: When should a FastAPI endpoint use async def?
[Likely]
Why they ask: Recognise blocking operations.
Answer outline:
  - Await genuinely asynchronous I/O.
  - CPU-heavy inference still occupies execution resources.
  - Use an appropriate worker pool or queue for long jobs.
  - Measure queue wait, inference time and tail latency separately.

Cross-questions:
  > [Likely] Does async accelerate training? No, CPU or GPU work still needs compute.
  > [Likely] Why avoid unlimited workers? Each process can duplicate model memory and
    oversubscribe cores.
Linked project/block: Credit Copilot API / A1
My project: ____

A1-03  Q: How would you find training-serving skew?
[Likely]
Why they ask: Debug mismatched scores systematically.
Answer outline:
  - Freeze a redacted fixture and expected output.
  - Compare the raw request, column order, dtypes and transformed vector.
  - Confirm model and calibration versions.
  - Add a parity test with a numerical tolerance and expected decision.

Cross-questions:
  > [Likely] Scores match but decisions differ? Check the threshold, tie rule and
    positive-class mapping.
  > [Likely] Why not log raw input? Sensitive financial fields require minimisation
    and controlled access.
Linked project/block: Credit Copilot API / A1
My project: ____

--- IMPORTANT ---

A1-04  Q: What happens if the model cannot load or inference fails?
[Likely]
Why they ask: Keep failures visible and safe.
Answer outline:
  - Validate the artifact on startup.
  - Expose readiness separately from process liveness.
  - Return a controlled service error when unavailable and record a request ID.
  - Avoid fabricating a low-risk score on failure.

Cross-questions:
  > [Likely] What should a mock test assert? A predictable status and no sensitive
    trace in the response.
  > [Likely] When retry? Only transient failures with a bounded budget and safe
    request semantics.
Linked project/block: Credit Copilot API / A1
My project: ____
========================================================================
A2  /  CREDIT COPILOT, CLASSICAL ML AND PANDAS
========================================================================

--- FAQ ---

A2-01  Q: How would you introduce Credit Copilot in one minute?
[Likely]
Why they ask: Check ownership and scope.
Answer outline:
  - Describe a historical next-month default prediction experiment on UCI data.
  - Compare logistic regression and LightGBM using the same evaluation cases.
  - Separate predicted probability, feature attribution and policy evidence.
  - Keep the final review with a person and state dataset limitations.

Cross-questions:
  > [Likely] Why not call it a loan approval engine? The labels describe observed
    repayment outcomes in a specific population.
  > [Likely] What did you personally build? Show your actual commit, test and report,
    distinguishing planned layers.
Linked project/block: Credit Copilot / A2
My project: ____

A2-02  Q: Why LightGBM instead of logistic regression or a random forest?
[Likely]
Why they ask: Make a defensible model choice.
Answer outline:
  - Start with regularised logistic regression as a transparent baseline.
  - Test trees for nonlinear effects and interactions.
  - Compare LightGBM with a forest under comparable tuning budgets.
  - Prefer the simplest model meeting held-out quality, cost and latency needs after
    validation selection.

  DRAW IT
    Same split -> logistic baseline --+
               -> random forest ------+-> compare validation cost,
               -> LightGBM -----------+   calibration and latency
    Lock the choice -> run final test once.

Cross-questions:
  > [Likely] Why not a neural network? A tabular baseline is cheaper to establish and
    should be beaten empirically.
  > [Likely] If scores are close? Compare paired uncertainty, calibration and
    operational complexity.
Linked project/block: Credit Copilot / A2
My project: ____

--- MOST IMPORTANT ---

A2-03  Q: How do linear and logistic regression work?
[Likely]
Why they ask: Connect targets, functions and losses.
Answer outline:
  - Linear regression predicts a weighted sum plus an intercept.
  - Least squares penalises squared residuals.
  - Binary logistic regression maps a linear logit through a sigmoid.
  - Optimise binary log loss then choose a decision threshold separately.

Cross-questions:
  > [Likely] Explain a coefficient? A unit increase changes log-odds by that
    coefficient holding other inputs fixed in an additive model.
  > [Likely] Why scale? It affects optimisation and how regularisation penalises
    coefficients.
Linked project/block: Credit Copilot / A2
My project: ____

A2-04  Q: How does a decision tree choose splits and how does LightGBM grow?
[Likely]
Why they ask: Reason about complexity controls.
Answer outline:
  - A classification tree can choose the largest weighted impurity reduction.
  - Gradient boosting uses objective improvement from derivative statistics.
  - LightGBM bins features and can grow the leaf with the largest gain.
  - Limit leaves, minimum leaf size and depth to control overfitting.

Cross-questions:
  > [Likely] Why early stopping? Stop after validation performance stops improving,
    keeping the best round.
  > [Likely] Why not choose rounds on test? That adapts the model to the evaluation
    labels.
Linked project/block: Credit Copilot / A2
My project: ____

A2-05  Q: What exactly does a SHAP waterfall explain?
[Likely]
Why they ask: Prevent misleading explanations.
Answer outline:
  - Choose a background distribution and output scale.
  - Start from the expected model output.
  - Add signed feature contributions to reach the selected prediction on that scale.
  - Explain associations and check correlated features before interpreting individual
    contributions.

  DRAW IT
    Toy raw margin: baseline -1.0 + feature A 0.6 + feature B 0.4 = 0
    Raw margin 0 -> sigmoid -> 0.50 -> optional calibration -> displayed score
    Do not add raw SHAP contributions directly to a probability.

Cross-questions:
  > [Likely] Why does the sum differ from the displayed probability? Raw model
    margins may still need a link function and calibration.
  > [Likely] Can SHAP prescribe a safe change? No, it explains the fitted model under
    assumptions about features.
Linked project/block: Credit Copilot / A2
My project: ____

--- IMPORTANT ---

A2-06  Q: How do you make an MLflow experiment reproducible?
[Likely]
Why they ask: Show evidence beyond a dashboard.
Answer outline:
  - Record data provenance, checksum and split IDs.
  - Log code revision, seed, versions and configuration.
  - Save preprocessing, estimator, calibration and threshold together with evaluation
    reports.
  - Recreate a prediction in a clean environment before promoting the artifact.

Cross-questions:
  > [Likely] Same seed always enough? Library versions, hardware and nondeterministic
    kernels can change results.
  > [Likely] What stays outside tracking? Credentials, identifying rows and
    unapproved payloads.
Linked project/block: Credit Copilot / A2
My project: ____

A2-07  Q: How would you validate the UCI dataset before training?
[Likely]
Why they ask: Test domain reasoning.
Answer outline:
  - Read the label definition and verify the positive class.
  - Remove the record identifier from predictors and inspect duplicates.
  - Check repayment month order, code meanings and unusual values against the data
    dictionary.
  - Document the population and avoid claiming future-period performance from a
    random split.

Cross-questions:
  > [Likely] Why not treat columns for six months as six independent customers? They
    are repeated history within one customer row.
  > [Likely] Can you prove portability to India? No, that requires representative
    local validation and review.
Linked project/block: Credit Copilot / A2
My project: ____

A2-08  Q: How do L1, L2 and early stopping reduce overfitting?
[Likely]
Why they ask: Choose the right control.
Answer outline:
  - L1 adds absolute coefficient magnitude and can yield zeros.
  - L2 penalises squared magnitude and shrinks large weights.
  - Standardise scale-sensitive inputs before comparing penalties.
  - Early stopping limits training using validation behaviour.

Cross-questions:
  > [Likely] Correlated inputs with L1? Selected features may vary across samples.
  > [Likely] Larger penalty always better? Too much shrinkage can underfit.
Linked project/block: Credit Copilot / A2
My project: ____

A2-09  Q: How do you count missing values and detect duplicate identifiers in pandas?
[Likely]
Why they ask: Catch silent data issues.
Answer outline:
  - Use isna().sum() for per-column counts.
  - Count duplicated keys separately from exact row copies.
  - Inspect blank strings and sentinel codes against the data dictionary.
  - Compare missingness across splits without fitting imputers on holdout data.

Cross-questions:
  > [Likely] How summarise by class? Group by label and compute missing fractions for
    diagnosis.
  > [Likely] Can a missing value be informative? Yes, but a collection-process change
    can make that signal unstable.
Linked project/block: Credit Copilot / A2
My project: ____

A2-10  Q: How would you decide whether PCA or clustering belongs in this project?
[Likely]
Why they ask: Choose techniques with a clear purpose.
Answer outline:
  - PCA finds orthogonal directions of high variance after centring.
  - K-means fits centroids by minimising within-cluster squared distances.
  - Scale features where distance or variance units would dominate.
  - Compare any transformation to the baseline and fit it on training data only.

Cross-questions:
  > [Likely] Does high variance imply predictive power? No, low-variance directions
    can carry signal.
  > [Likely] How choose k? Check stability and silhouette alongside the usefulness of
    the segments.
Linked project/block: Credit Copilot / A2
My project: ____
========================================================================
DL  /  DEEP LEARNING
========================================================================

--- FAQ ---

DL-01  Q: How does backpropagation train a neural network?
[Reported: https://www.geeksforgeeks.org/interview-experiences/interview-experience-at-amazon-ml-intern-position-2025/]
Why they ask: Separate gradients from optimisation.
Answer outline:
  - Run a forward pass to get logits and loss.
  - Clear stale gradients unless accumulating intentionally.
  - Apply the chain rule backward to compute parameter gradients.
  - Let the optimiser update trainable weights and validate without updating them.

  DRAW IT
    Forward     x -> [weights] -> logits -> loss
    Backward         dL/dW  <--- gradients <--+
    Update      W_new = W_old - learning_rate * dL/dW  (plain SGD)

Cross-questions:
  > [Likely] One scalar example? For loss (wx-y)^2 the derivative with respect to w
    is 2(wx-y)x.
  > [Likely] Why clear gradients? PyTorch accumulates gradients across backward calls
    by default.
Linked project/block: SatarkSMS / A14 and CampusX DL
My project: ____

DL-02  Q: Why do deep networks need nonlinear activations?
[Likely]
Why they ask: Explain representation power.
Answer outline:
  - A stack of affine maps collapses to one affine map.
  - ReLU introduces a bend at zero.
  - Sigmoid maps a logit into a bounded binary probability estimate.
  - Select the final activation to match the loss and task.

Cross-questions:
  > [Likely] Dead ReLU? Persistently negative inputs can yield zero gradients, so
    inspect activations and learning rate.
  > [Likely] Why avoid sigmoid before BCEWithLogitsLoss? It already combines the
    sigmoid and loss stably.
Linked project/block: SatarkSMS / A14 and CampusX DL
My project: ____

--- MOST IMPORTANT ---

DL-03  Q: What causes vanishing or exploding gradients?
[Likely]
Why they ask: Diagnose unstable learning.
Answer outline:
  - Repeated chain-rule products can shrink or amplify gradients.
  - Inspect gradient norms by layer and check inputs and learning rate.
  - Use suitable initialisation, residual paths and normalisation.
  - Clip excessive gradients when justified and monitor whether learning recovers.

Cross-questions:
  > [Likely] Does clipping fix vanishing? No, it caps large norms.
  > [Likely] Loss suddenly NaN? Check nonfinite inputs, invalid operations and
    precision before retuning.
Linked project/block: SatarkSMS / A14 and CampusX DL
My project: ____

DL-04  Q: How do dropout, batch normalisation and layer normalisation differ?
[Likely]
Why they ask: Explain inconsistent predictions.
Answer outline:
  - Dropout randomly masks activations during training.
  - BatchNorm uses batch statistics during training and usually running statistics at
    inference.
  - LayerNorm normalises selected dimensions within each example.
  - Set evaluation mode for validation and disable gradients separately when
    appropriate.

  DRAW IT
    Training      dropout active   | BatchNorm uses batch statistics
    Evaluation    dropout off      | BatchNorm usually uses running statistics
    no_grad() controls gradient recording separately.

Cross-questions:
  > [Likely] Does no_grad disable dropout? No, model.eval() changes module behaviour.
  > [Likely] Small batches? Batch statistics can be noisy, so consider a suitable
    alternative.
Linked project/block: SatarkSMS / A14 and CampusX DL
My project: ____

DL-05  Q: When use sigmoid versus softmax for classification?
[Likely]
Why they ask: Match the label structure.
Answer outline:
  - A single binary logit can use sigmoid with binary cross-entropy.
  - Several independent labels can use separate binary logits.
  - Mutually exclusive classes typically use softmax cross-entropy.
  - Pass raw logits to losses that incorporate these transformations.

Cross-questions:
  > [Likely] Can a scam also be urgent? Yes, independent attributes fit a multi-label
    design.
  > [Likely] Why can high confidence be wrong? The score can be poorly calibrated
    under distribution shift.
Linked project/block: SatarkSMS / A14 and CampusX DL
My project: ____

--- IMPORTANT ---

DL-06  Q: How would you debug a neural network that cannot learn?
[Likely]
Why they ask: Prioritise cheap diagnostic tests.
Answer outline:
  - Check label encoding, shapes and loss compatibility.
  - Try to memorise a tiny clean batch with augmentation disabled.
  - Verify nonzero gradients and actual parameter changes.
  - Restore full training gradually and compare validation curves.

Cross-questions:
  > [Likely] Tiny batch fits but validation fails? Check overfitting, shift and label
    inconsistencies.
  > [Likely] Only adapters should train? Inspect requires_grad and the optimiser
    parameter groups.
Linked project/block: SatarkSMS / A14 and CampusX DL
My project: ____

DL-07  Q: How do CNNs, recurrent nets and attention process text?
[Likely]
Why they ask: Choose an architecture for short messages.
Answer outline:
  - A one-dimensional CNN detects local token patterns.
  - Recurrent networks update a state sequentially.
  - Self-attention mixes contextual values using query-key similarity.
  - Compare latency and held-out quality against a sparse baseline.

Cross-questions:
  > [Likely] Why divide attention logits by square root of head width? To control
    dot-product scale and reduce softmax saturation.
  > [Likely] Why positional information? Unmasked self-attention alone does not
    encode token order.
Linked project/block: SatarkSMS / A14 and CampusX DL
My project: ____
========================================================================
A5  /  NLP AND EMBEDDINGS
========================================================================

--- FAQ ---

A5-01  Q: How does TF-IDF work and when can it beat embeddings?
[Likely]
Why they ask: Choose a baseline for SMS.
Answer outline:
  - Term frequency captures local occurrence.
  - Inverse document frequency downweights widespread terms.
  - Fit the vocabulary and IDF using training messages only.
  - Sparse word and character features can capture distinctive spellings cheaply.

  DRAW IT
    Training texts -> fit vocabulary + IDF -> transform -> train classifier
    New SMS        -> use the SAME vocabulary and IDF -> predict
    Unknown whole word "offerr" can still share fragments with "offer".

Cross-questions:
  > [Likely] Unseen token? A fixed vocabulary ignores it, but known character
    fragments may still fire.
  > [Likely] A rare typo gets high weight? Check minimum document frequency and
    validate robustness.
Linked project/block: SatarkSMS baseline / A5
My project: ____

--- MOST IMPORTANT ---

A5-02  Q: Word2Vec, TF-IDF or contextual embeddings for Hinglish?
[Likely]
Why they ask: Connect representation to language variation.
Answer outline:
  - TF-IDF assigns document-specific sparse weights.
  - Word2Vec learns static word vectors from context prediction.
  - Contextual encoders adapt token representations to surrounding words.
  - Compare on unseen campaigns and language slices with latency and memory recorded.

Cross-questions:
  > [Likely] CBOW vs skip-gram? Predict a centre word from context versus context
    words from a centre word.
  > [Likely] Why not average all word vectors? Order and negation can disappear.
Linked project/block: SatarkSMS baseline / A5
My project: ____

A5-03  Q: How do cosine similarity and dot product differ?
[Likely]
Why they ask: Know what a retrieval score means.
Answer outline:
  - Dot product depends on lengths and alignment.
  - Cosine divides the dot product by both vector norms.
  - Unit-normalised vectors produce the same score under either.
  - Handle zero vectors explicitly before division.

  DRAW IT
    a = (1, 0)    b = (10, 0)    c = (0, 1)
    a and b: dot = 10, cosine = 1  (same direction)
    a and c: dot =  0, cosine = 0  (right angle)

Cross-questions:
  > [Likely] Can cosine be negative? Yes, opposing nonzero vectors can have negative
    cosine.
  > [Likely] Is 0.8 a probability? No, validate cutoffs using labelled pairs.
Linked project/block: SatarkSMS baseline / A5
My project: ____

--- IMPORTANT ---

A5-04  Q: How would you clean a multilingual SMS dataset?
[Likely]
Why they ask: Protect meaningful signals.
Answer outline:
  - Retain an access-controlled raw copy where permitted.
  - Normalise Unicode consistently and replace sensitive identifiers with typed
    placeholders.
  - Preserve useful punctuation, negation and script changes.
  - Compare cleaning options using identical grouped splits.

Cross-questions:
  > [Likely] Remove all stop words? A negation can reverse meaning, so test the
    impact.
  > [Likely] Why character n-grams? They capture recurring fragments across spelling
    variants.
Linked project/block: SatarkSMS baseline / A5
My project: ____

A5-05  Q: How can train-test contamination hide behind different message text?
[Likely]
Why they ask: Test robustness beyond memorisation.
Answer outline:
  - Look for repeated templates with changed names or amounts.
  - Define template groups without using the target label.
  - Split related examples together and fit features inside each fold.
  - Compare grouped and random evaluation to quantify optimism.

Cross-questions:
  > [Likely] A large drop proves leakage? It suggests template dependence and may
    also reflect genuine distribution change.
  > [Likely] How test new campaigns? Reserve later campaigns using collection dates
    where available.
Linked project/block: SatarkSMS baseline / A5
My project: ____
========================================================================
A13  /  AIR-QUALITY FORECASTING
========================================================================

--- FAQ ---

A13-01  Q: How would you evaluate tomorrow’s air-quality forecast?
[Likely]
Why they ask: Respect the forecast origin.
Answer outline:
  - Define pollutant, unit, station, issue time and horizon.
  - Train on observations available by that issue time.
  - Roll the origin forward and evaluate the same horizon repeatedly.
  - Compare against persistence on exactly the same timestamps.

  DRAW IT
    Origin     Known history       Forecast
      t3       [1 2 3]             [4 5]
      t4       [1 2 3 4]           [5 6]
    Compare t3 -> t5 with t4 -> t6 for the same two-step horizon.

Cross-questions:
  > [Likely] What is persistence? Predict the last available measurement at every
    requested horizon.
  > [Likely] Seasonal baseline? Compare with the corresponding hour on an earlier day
    or week when that observation was available.
Linked project/block: SaansSaathi / A13
My project: ____

--- MOST IMPORTANT ---

A13-02  Q: How can future weather leak into a backtest?
[Likely]
Why they ask: Distinguish event time from availability.
Answer outline:
  - A measurement can arrive after its recorded timestamp.
  - Tomorrow’s observed weather is unknown today.
  - Join archived forecasts by issue time and valid time.
  - If no historical vintages exist, report a separate lag-only model.

Cross-questions:
  > [Likely] Why use a gap? Exclude training labels whose outcomes are unavailable at
    forecast time.
  > [Likely] Interpolation safe? A two-sided fill may use future readings, so use
    only information available at issue time.
Linked project/block: SaansSaathi / A13
My project: ____

A13-03  Q: Which forecast metrics would you report?
[Likely]
Why they ask: Measure ordinary errors and large misses.
Answer outline:
  - MAE averages absolute deviations in the original unit.
  - RMSE gives more influence to large misses.
  - MAPE can fail near zero.
  - Report by horizon and station with missing-data coverage.

Cross-questions:
  > [Likely] Which station dominates? Pooled scores overweight stations with more
    rows, so compare station-level means.
  > [Likely] How show improvement? Pair model and baseline errors on the same valid
    cases and examine differences.
Linked project/block: SaansSaathi / A13
My project: ____

--- IMPORTANT ---

A13-04  Q: How would you build lag and rolling features safely?
[Likely]
Why they ask: Prevent an off-by-one error.
Answer outline:
  - Sort and deduplicate within station.
  - Define each row by target time and forecast horizon.
  - Shift by the horizon before rolling when data is immediately available.
  - Check missing hours and reporting delays explicitly.

  DRAW IT
    Hour        0    1    2    3    4
    Observed   10   20   30   40   50
                         ^         ^
                       issue     target
    At hour 2 the latest three known values average 20. Hours 3 and 4
    must not influence this feature. Assume immediate reporting.

Cross-questions:
  > [Likely] Is shift(24) always one day? Only on a regular hourly grid with a
    consistent time convention.
  > [Likely] Two sensors in one table? Group before shifting so values cannot cross
    stations.
Linked project/block: SaansSaathi / A13
My project: ____

A13-05  Q: Why add an agent to a forecasting service?
[Likely]
Why they ask: Keep numeric work auditable.
Answer outline:
  - Use the forecasting model for numeric predictions.
  - Give a read-only assistant timestamped summaries and provenance.
  - Refuse to invent a reading when data is stale.
  - Keep a plain dashboard fallback and evaluate the assistant separately.

Cross-questions:
  > [Likely] How verify the narrative? Compare cited values, units and timestamps
    with the actual tool response.
  > [Likely] Why skip the agent? A fixed summary template may satisfy the task more
    cheaply.
Linked project/block: SaansSaathi / A13
My project: ____
========================================================================
A14  /  FINE-TUNING AND ROBUSTNESS
========================================================================

--- FAQ ---

A14-01  Q: Why try LoRA after a TF-IDF classifier?
[Likely]
Why they ask: Justify added training and serving cost.
Answer outline:
  - Start with character TF-IDF and logistic regression.
  - Compare a frozen encoder with a trained head.
  - LoRA freezes selected base weights and learns low-rank updates.
  - Keep adapters only if grouped evaluation and deployment constraints justify them.

  DRAW IT
    SMS -> same grouped split -> TF-IDF + logistic regression
                              -> frozen encoder + head
                              -> encoder + adapters + head
    Compare on the same cases at a stated threshold and inference budget.

Cross-questions:
  > [Likely] Can the classification head train too? Yes, configure and save the head
    explicitly where needed.
  > [Likely] Is LoRA always faster at inference? No, benchmark the actual merged or
    unmerged deployment.
Linked project/block: SatarkSMS / A14
My project: ____

--- MOST IMPORTANT ---

A14-02  Q: Explain LoRA rank and QLoRA in simple terms.
[Likely]
Why they ask: Understand which weights change.
Answer outline:
  - For a frozen m by n matrix learn a product B times A with inner dimension r.
  - The update uses r times (m+n) parameters before extra trainable modules.
  - QLoRA trains adapters through a low-bit frozen base model.
  - Measure memory, throughput and quality under the same workload.

  DRAW IT
                      +--> frozen W --------+
    input x ----------+                     +--> add -> output
                      +--> A -> B -> scale -+
    W: m x n    A: r x n    B: m x r    Delta W = scale * B A

Cross-questions:
  > [Likely] Larger rank? More update capacity and additional trainable parameters,
    with no guaranteed gain.
  > [Likely] Does quantisation remove all training memory? No, activations, adapters
    and optimiser state remain.
Linked project/block: SatarkSMS / A14
My project: ____

A14-03  Q: How would you evaluate a Hinglish scam classifier fairly?
[Likely]
Why they ask: Avoid hiding failures behind one score.
Answer outline:
  - Write labelling guidelines and review ambiguous examples.
  - Deduplicate and reserve unseen message families.
  - Report scam-class F1, precision, recall and per-language support.
  - Analyse false alarms on legitimate reminders and missed scams separately.

Cross-questions:
  > [Likely] Macro vs weighted F1? Equal class weight versus averaging by class size.
  > [Likely] Small language slice? Show counts and uncertainty before interpreting
    differences.
Linked project/block: SatarkSMS / A14
My project: ____

--- IMPORTANT ---

A14-04  Q: How would you calculate robustness failure rate?
[Likely]
Why they ask: Define the denominator before reporting results.
Answer outline:
  - Create approved meaning-preserving message variants.
  - Start from correctly detected scam originals.
  - Count originals with at least one missed variant under a fixed variant budget.
  - Divide by eligible originals and report clean recall alongside it.

  DRAW IT
    Toy set: 10 scams -> 8 caught originally -> 2 fail on a variant
    Clean recall = 8/10. Conditional failure rate = 2/8.
    Use the same number of approved variants per original.

Cross-questions:
  > [Likely] Why exclude initial misses? They are already clean errors and would
    confound the change.
  > [Likely] What if no original is correct? Report the conditional measure as
    undefined.
Linked project/block: SatarkSMS / A14
My project: ____

A14-05  Q: How would you verify a saved adapter really works?
[Likely]
Why they ask: Catch silent deployment errors.
Answer outline:
  - Record the base revision, tokenizer, label map and adapter configuration.
  - Load into a fresh process with the correct head.
  - Compare logits and predicted labels on fixed fixtures in evaluation mode.
  - Recheck memory and latency under the intended serving precision.

Cross-questions:
  > [Likely] Logits differ slightly? Set tolerances based on precision and check
    borderline labels separately.
  > [Likely] No change from the base? Confirm the correct adapter is active and
    inspect trainable weights and gradients.
Linked project/block: SatarkSMS / A14
My project: ____
========================================================================
STORY LAB  /  Hypothetical drills, not claims about your projects
========================================================================

CREDIT COPILOT  |  A1 + A2  |  Interview angle: paying for the wrong error
Symptom: ranking looks good, yet the review queue is overloaded.
Detect: count flags by score band. Compare score histograms, prevalence,
model versions and the exact rule used by the API against offline records.
Isolate: replay identical inputs. If scores match but decisions differ,
inspect rounding, threshold version and whether equality counts as a flag.
Fix if confirmed: package the cutoff with the pipeline and compare unrounded
scores. Add fixtures just below, at and above the boundary.
Verify: compare review volume, FN, FP and assumed loss on untouched cases.
Trade-off: fewer flags can increase missed defaults. Show both numbers.
My project: ____  My contribution: ____  Test or commit: ____

SATARKSMS  |  A5 + A14  |  Interview angle: impressive F1, weak new campaigns
Symptom: scores fall on messages from a new campaign.
Detect: inspect privacy-safe error categories and near-duplicate groups.
Isolate: compare random and grouped splits. Check language composition,
class balance and normalisation before blaming the model.
Fix if confirmed: group templates before splitting and refit the vocabulary
inside folds. Benchmark character features before spending time on LoRA.
Verify: on the same unseen groups, compare scam recall, false alerts,
macro F1, sample counts, latency and adapter reload parity.
Trade-off: an honest score can be lower and still give a better estimate.
My project: ____  Rejected hypothesis: ____  Evidence: ____

SAANSSAATHI  |  A13  |  Interview angle: a suspiciously good backtest
Symptom: the live forecast fails to match offline error.
Detect: reconstruct a single prediction using only records available then.
Isolate: replace observed future weather with archived forecasts or remove
the feature. Check station joins, time zones and delayed sensor reports.
Fix if confirmed: enforce issue-time joins and add a future-mutation test.
Verify: rerun rolling origins with persistence on identical timestamps.
Trade-off: fewer available features may reduce headline accuracy.
My project: ____  Horizon: ____  MAE vs persistence: ____  Evidence: ____

CERTIVAULT  |  Deployed bridge for ML interviews
Give a real example from your OCR path. Separate extraction mistakes from
downstream verification errors by replaying a manually checked text sample.
If no labelled set exists, say so. Propose a small consented evaluation
before claiming accuracy. Explain where a reviewer can correct a mistake.
My real incident: ____  My code: ____  Outcome: ____  Remaining risk: ____

SPEAKING TEMPLATE  |  Fill only after testing
"I noticed ____ in ____. I suspected ____ or ____. I held ____ fixed and
changed ____. That ruled out ____. I chose ____ over ____ because ____.
On ____ held-out cases, ____ changed from ____ to ____. The trade-off was
____. I added ____ so we would catch it next time."

RESUME AND PROJECT SELECTION
ML engineer    Credit Copilot + SaansSaathi. Bring a split diagram, logistic
               baseline, cost table and a rolling backtest.
NLP / DL       SatarkSMS + CertiVault. Explain the difference between using
               OCR and training a classifier. Bring one language error slice.
AI backend     CertiVault + A1 after implementation. Bring a schema, a test
               and a trace comparing offline and served predictions.

Only claim completed work. Use keywords you can defend from code.
Example after measurement: "Compared ____ and ____ on ____ using a ____
split. Reduced ____ from ____ to ____ at ____ review capacity. Added ____
to prevent ____." For a student benchmark identify the dataset and avoid
claiming customer savings or production impact.

BEFORE APPLYING
[ ] A1  Show one passing, one invalid and one boundary request.
[ ] A2  Publish data provenance, split IDs, baseline, reliability plot,
        decision table, one SHAP example in stated units and a run ID.
[ ] A5  Save the fitted vocabulary with the classifier and inspect errors.
[ ] A13 Save forecast origins and availability times with baseline results.
[ ] A14 Save label rules, grouped split, adapter metadata and slice counts.

2027 WATCH  |  Forecasts, not reported interview questions
- Practise catching a leaky feature in AI-generated training code and write
  a failing test before changing the pipeline.
- Recompute cost at a new prevalence or lower review capacity. Explain what
  can be estimated immediately and what needs fresh labels.
- Compare a small classifier with a larger adapted model under the same
  memory, latency and language coverage limits.
- Recreate an old prediction after a model update using the saved schema,
  preprocessing, model revision and threshold.

========================================================================
PYTHON LAB  /  Four self-contained practice tests
========================================================================

Copy from import sqlite3 to the last assert into test_playbook.py.
Use an isolated environment with pandas, fastapi, pytest and httpx.
Run: python -m pytest -q test_playbook.py
Verify in current docs for FastAPI, Pydantic, Starlette and related tools.
The tested combination (FastAPI 0.169.1, Starlette 1.11.2, httpx 0.29.0)
emitted a TestClient deprecation warning recommending httpx2.
These toy examples check logic and API behaviour, not a trained model.

import sqlite3
import pandas as pd
from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel, ConfigDict, Field

app = FastAPI()

class RequestRow(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)
    days_late: int = Field(ge=0, le=365)

class Reply(BaseModel):
    review: bool
    version: str

@app.post("/predict", response_model=Reply)
def predict(row: RequestRow):
    # Contract test only. This arbitrary rule is NOT a credit model.
    return Reply(review=row.days_late >= 7, version="demo")

def test_api():
    with TestClient(app) as c:
        for days in (6, 7):
            r = c.post("/predict", json={"days_late": days})
            assert r.status_code == 200
            assert r.json() == {"review": days == 7, "version": "demo"}
        for bad in ({}, {"days_late": -1}, {"days_late": "7"},
                    {"days_late": 366}, {"days_late": 7, "id": 1}):
            assert c.post("/predict", json=bad).status_code == 422

def test_data():
    df = pd.DataFrame({"id": [1, 1, 2], "amount": [10, None, 5]})
    assert df.isna().sum().to_dict() == {"id": 0, "amount": 1}
    assert df.duplicated("id", keep=False).sum() == 2
    with sqlite3.connect(":memory:") as db:
        df.to_sql("events", db, index=False)
        rows = db.execute("""
            SELECT id, COUNT(*), COUNT(amount) FROM events
            GROUP BY id HAVING COUNT(*) > 1 ORDER BY id
        """).fetchall()
        assert rows == [(1, 2, 1)]

def test_review():
    rows = [(0.9, 1), (0.8, 0), (0.7, 1), (0.1, 0)]
    pos = [s for s,y in rows if y]
    neg = [s for s,y in rows if not y]
    wins = sum((p > n) + 0.5*(p == n) for p in pos for n in neg)
    assert wins / (len(pos)*len(neg)) == 0.75
    for cutoff, expected in [(0.85,(1,1,0,5)), (0.70,(3,0,1,1))]:
        flags = sum(s >= cutoff for s,y in rows)
        fn = sum(s < cutoff and y == 1 for s,y in rows)
        fp = sum(s >= cutoff and y == 0 for s,y in rows)
        assert (flags, fn, fp, 5*fn + fp) == expected

def test_forecast():
    # Regular hourly observations, issued two hours before target.
    y = pd.Series([10, 20, 30, 40, 50])
    feature = y.shift(2).rolling(3).mean()
    assert feature.iloc[4] == 20
    y.iloc[3:] = 999
    assert y.shift(2).rolling(3).mean().iloc[4] == 20

========================================================================
RESEARCH NOTES  /  28 December 2026
========================================================================
Candidate accounts are anecdotal and include different seniority levels.
No company question frequency is implied. Only explicitly tagged questions
are attributed. Verify in current docs for MLflow, SHAP, PEFT and LightGBM.

1. Calibration
   https://scikit-learn.org/stable/modules/calibration.html
2. Decision thresholds
   https://scikit-learn.org/stable/modules/classification_threshold.html
3. Leakage and pipelines
   https://scikit-learn.org/stable/common_pitfalls.html
4. FastAPI testing
   https://fastapi.tiangolo.com/tutorial/testing/
5. Hugging Face PEFT LoRA
   https://huggingface.co/docs/peft/en/conceptual_guides/lora
6. Forecasting Principles and Practice, time series cross-validation
   https://otexts.com/fpp3/tscv.html
7. LightGBM features
   https://lightgbm.readthedocs.io/en/stable/Features.html
8. SHAP TreeExplainer
   https://shap.readthedocs.io/en/latest/generated/shap.TreeExplainer.html
9. PyTorch autograd
   https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html
10. Text feature extraction
   https://scikit-learn.org/stable/modules/feature_extraction.html
11. MLflow Tracking
   https://mlflow.org/docs/latest/ml/tracking/
12. UCI Default of Credit Card Clients
   https://archive.ics.uci.edu/dataset/350/default+of+credit+card+clients
13. GeeksforGeeks, Amazon ML intern account
   https://www.geeksforgeeks.org/interview-experiences/interview-experience-at-amazon-ml-intern-position-2025/
14. LeetCode Discuss, WWT campus account
   https://leetcode.com/discuss/post/8501867/wwt-data-science-interview-experience-on-2kd3/
15. GeeksforGeeks, Welspun senior data scientist account
   https://www.geeksforgeeks.org/interview-experiences/welspun-interview-experiance-for-sr-data-scientist/
16. ROC-AUC
   https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_auc_score.html
