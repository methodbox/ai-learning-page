# Practice for 2 January 2027: calculate what a cheap first check saves.
# EXAMPLE: float() changes text into a decimal number, so that you can calculate with it.
#   height_text = "1.5"                    # the quotes show that this is text
#   height = float(height_text)            # height is the number 1.5
#   two_walls = height * 2                 # two_walls is 3.0

# A small, cheap model checks each message first.
# Only the messages that it flags go to the large model.
# A tool gives the flagged part as text: "0.02" means 2 of each 100 messages.
# The prices are examples, not real prices.
flagged_text = "0.02"
messages = 10000       # the number of messages each day
small_price = 0.0001   # dollars for one message to the small model
large_price = 0.01     # dollars for one message to the large model

# ---------- START: change only this part ----------

# TODO 1: use float() to change flagged_text into a number.
flagged = float(flagged_text)

# TODO 2: multiply messages by flagged, then by large_price.
large_cost = messages * flagged * large_price

# TODO 3: multiply messages by small_price, then add large_cost.
total_cost = messages * small_price + large_cost

# ---------- END ----------

# You do not have to read the lines below. They check your work.
# round() removes very small errors that computers make with decimal numbers.
print("PASS" if flagged == 0.02 else "FAIL", "1: the flagged part is a number")
print("PASS" if round(large_cost, 6) == 2 else "FAIL", "2: the cost of the large model for the flagged messages")
print("PASS" if round(total_cost, 6) == 3 else "FAIL", "3: the cost of the two models together")
print("With the cheap check:", round(total_cost, 2), "dollars each day.")
print("With only the large model:", round(messages * large_price, 2), "dollars each day.")
