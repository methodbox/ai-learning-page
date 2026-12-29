# Practice for 29 December 2026: write a record of one AI decision.
# EXAMPLE: + joins text only. str() changes a number into text, so that + can join it.
#   seats = 4
#   note = "Seats: " + str(seats)          # note is "Seats: 4"
#   full = note + " | " + "Table: A"       # full is "Seats: 4 | Table: A"

# A model gives each refund request a score. A low score means no refund.
# In March, the customer asks why. The record must have the answer.
prompt_version = 11    # the version of the prompt that ran
score = 41             # the score that the model gave
limit = 60             # the lowest score for a refund on that day
decision = "declined"

# ---------- START: change only this part ----------

# TODO 1: join "Prompt version: " and prompt_version. Use str() for the number.
version = "Prompt version: " + str(prompt_version)

# TODO 2: join "Score ", score, " is below the limit of " and limit. Use str() two times.
reason = "Score " + str(score) + " is below the limit of " + str(limit)

# TODO 3: join version, decision and reason. Put " | " between them.
record = version + " | " + decision + " | " + reason

# ---------- END ----------

# You do not have to read the lines below. They check your work.
good_version = "Prompt version: 11"
good_reason = "Score 41 is below the limit of 60"
good_record = good_version + " | declined | " + good_reason
print("PASS" if version == good_version else "FAIL", "1: the record names the version that ran")
print("PASS" if reason == good_reason else "FAIL", "2: the reason has the real numbers")
print("PASS" if record == good_record else "FAIL", "3: the record has all three parts")
print("Your record:", record)
