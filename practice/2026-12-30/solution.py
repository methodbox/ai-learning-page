# Practice for 30 December 2026: build a prompt for a judge model.
# EXAMPLE: \n inside quotes starts a new line. "\n\n" also leaves one empty line.
#   title = "MENU" + "\n" + "Soup"       # Soup is on the line below MENU
#   price = "PRICE" + "\n" + "4 euros"
#   card = title + "\n\n" + price        # an empty line is between the two parts

# A judge model reads one answer and decides if it is correct.
# Each part of the prompt has its own lines, so that the parts do not mix.
rule = "Reply PASS only if the date AND the price are correct."
facts = "The date is 4 May. The price is 30 dollars."
answer = "Your visit is on 4 May and costs 20 dollars."

# ---------- START: change only this part ----------

# TODO 1: join "RULE:" and rule. Put "\n" between them.
rule_part = "RULE:" + "\n" + rule

# TODO 2: join "ANSWER:" and answer. Put "\n" between them.
answer_part = "ANSWER:" + "\n" + answer

# TODO 3: join rule_part, facts and answer_part. Put "\n\n" between them.
prompt = rule_part + "\n\n" + facts + "\n\n" + answer_part

# ---------- END ----------

# You do not have to read the lines below. They check your work.
good_rule = "RULE:\nReply PASS only if the date AND the price are correct."
good_answer = "ANSWER:\nYour visit is on 4 May and costs 20 dollars."
good_prompt = good_rule + "\n\n" + facts + "\n\n" + good_answer
print("PASS" if rule_part == good_rule else "FAIL", "1: the rule starts on its own line")
print("PASS" if answer_part == good_answer else "FAIL", "2: the answer starts on its own line")
print("PASS" if prompt == good_prompt else "FAIL", "3: empty lines divide the three parts")
print("Your prompt:")
print(prompt)
