# Scoring method

- Version: 0.1 (draft)
- Status: published for discussion, not applied yet. The analyzer that will apply it is being designed; the method is tested on a balanced corpus (section 7) before any score is shown.

How Antimanip will score a text submitted for analysis: an article, a comment thread, an account, a transcript. The method is public so that anyone can check it, criticize it and see how a score was reached.

## 1. What is scored

**The form of a text, never its conclusion.** A score says how a text argues: whether its claims can be checked, whether its reasoning holds, which manipulation techniques and visible biases it uses, how it frames its subject. It never says whether the text is right, whether its topic is legitimate, or which side it serves.

Never scored: the author, a person, an organization, a political side, the truth of a claim. A well-argued text can defend a false conclusion and a badly argued text a true one; the score is about the argument only.

## 2. Detections

A score is built from detections. Each detection has:

1. **the exact excerpt**, quoted word for word with its position in the text;
2. **the named technique or bias**, an entry of this encyclopedia;
3. **a confidence level**: low, medium or high (section 5);
4. **the link to the entry**, so the reader learns the technique on a real case;
5. **one sentence** saying why this excerpt matches the entry.

A passage that matches nothing is not reported. A technique is a sign, not a verdict: the charter's convergence rule applies (CHARTER.md, rule 7), and a single weak detection weighs little.

## 3. The five axes

Each axis is scored from 0 to 100, where 100 means that nothing was found to lower it.

| Axis | What it measures | Lowered by | Raised by |
| --- | --- | --- | --- |
| **Claim verifiability** | Whether the factual claims can be checked | claims with no source, vague attributions ("experts say"), figures without origin | named and dated sources, links, quotations that can be traced, claims matching a published fact-check with its source |
| **Argumentative quality** | Whether the conclusions follow from the reasons given | fallacies (straw man, false dilemma, ad hominem…), conclusions without reasons, contradictions | reasons stated, objections addressed, limits acknowledged |
| **Manipulation techniques** | Use of persuasion techniques that bypass reasoning | techniques of the encyclopedia (loaded language, appeal to fear, repetition, flag-waving…), weighted by confidence and prominence | nothing: the absence of techniques keeps the axis at 100 |
| **Visible biases** | Biases visible in the author's own reasoning | cherry-picking, overgeneralization from anecdotes, confusion of correlation and cause | data that goes against the author's view, mentioned and discussed |
| **Tone and framing** | How the subject is presented | dehumanizing terms, emotional framing in place of facts, insinuation, false balance | neutral wording, proportionate presentation of the evidence |

"Claim verifiability" replaces "topic legitimacy": no subject is illegitimate; what matters is whether what is said about it can be checked.

## 4. Overall score

The overall score is a weighted average of the five axes, and the weights are shown with every result:

| Axis | Weight |
| --- | --- |
| Claim verifiability | 25 % |
| Argumentative quality | 25 % |
| Manipulation techniques | 25 % |
| Visible biases | 10 % |
| Tone and framing | 15 % |

The weights are a proposal of version 0.1. They change only with a new version of the method, after the tests of section 7, and the reason is published.

The overall score is shown with the five axes and the detections, never alone: a number without its detections says nothing a reader can check.

## 5. Confidence

- **High**: the excerpt matches the definition of the entry unambiguously, in this context.
- **Medium**: the excerpt matches, but another reading is plausible.
- **Low**: a possible match that a careful reader may reject.

Each level maps to a calibrated probability range once the analyzer is measured: of the detections marked high, at least 90 % must be confirmed by human annotators; medium at least 70 %; low is shown only on request. Until calibration, levels are those of human annotators.

## 6. When no score is given

The analyzer abstains, and says why, when:

- the text is too short to judge an argument (a threshold set by the tests);
- the text does not argue (fiction, a poem, a recipe, a declared satire);
- the language is not supported;
- the detections are too uncertain to reach a stable score.

An abstention is not a judgment.

## 7. Neutrality tests

Before any version is applied, and after every change:

1. **Swap test.** Each rule and each technique is checked on pairs of texts that differ only by the camp they favor; the detections must be the same.
2. **Balanced corpus.** The method is evaluated on a corpus balanced across the political spectrum and across topics, labeled by human annotators who did not see the analyzer's output. The SemEval-2023 Task 3 data, which includes French, is a candidate test set once its license is checked.
3. **False accusations.** The share of detections rejected by annotators is measured per technique and per side of the corpus; a technique that falsely accuses one side more than the other is withdrawn until fixed.
4. **Publication.** The results of each version are published: precision per technique, false accusations per side, swap test failures.

## 8. Errors and corrections

- Scores are not voted on. A reader who thinks a detection is wrong sends an argued error report (the excerpt, why it does not match, a source if relevant).
- Each report is read by a person. A confirmed error corrects the analysis and, when it reveals a flaw of the method, leads to a new version.
- Each analysis shows the version of the method that produced it. A new version does not silently change past results.

## 9. Limits

- A score measures how a text argues, as far as the techniques of this encyclopedia can describe it. Techniques the encyclopedia does not cover go unnoticed.
- Context outside the text (who speaks, to whom, in reply to what) is often needed to judge a technique; the analyzer sees only what is submitted.
- Irony and humor are hard to detect; satire may be misread.
- The method is a work in progress, open to criticism through the repository's issues and discussions.
