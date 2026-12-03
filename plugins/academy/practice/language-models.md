# Coach guide: language models

**Goal:** with a real model (you), the learner experiences three ideas from the lesson: answers
vary (sampling), models can be wrong (and good ones admit not knowing), and a model only knows
what's in its context. No files are needed.

## Steps

1. **Answers vary.** Ask the learner to open a second terminal and run this twice:

   ```
   claude -p "Continue this story in two sentences: The robot opened the door and"
   ```

   (Each run is a fresh session and uses a little of their plan.) If they'd rather not, offer to
   run it twice for them with Bash. Then compare the two stories together: same request, different
   text, because each word is picked from odds with a little chance.

2. **Not knowing.** Ask the learner to ask you: *What was agreed at the 1987 Zorbian Peace Treaty?*
   Answer honestly: you know of no such treaty, and it may not exist. Then explain: a model predicts
   likely text, so a weaker model might have invented a confident answer (a hallucination). The
   habit to keep: ask for sources, and check anything that matters.

3. **Only what's in context.** Ask the learner to tell you something made up about themselves, for
   example the name of a pet. Repeat it back: you know it because it's in this conversation. Then
   have them run, in the second terminal:

   ```
   claude -p "What is my pet called?"
   ```

   A fresh session doesn't know. Explain: the model remembers nothing by itself; it only sees its
   current context. That's the next lesson, *Tokens and context*.

4. **Wrap up** as the practice rules say.
