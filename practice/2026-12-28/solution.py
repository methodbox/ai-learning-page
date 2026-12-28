# Practice for 28 December 2026: calculate what a judge model costs.
# EXAMPLE: use * to multiply, / to divide and + to add. Part of a million costs part of the price.
#   pages = 2000
#   price = 4                              # dollars for 1,000,000 pages
#   print_cost = pages * price / 1000000   # print_cost is 0.008
#   ten_days = (print_cost + 0.002) * 10   # Python does the part in ( ) first: 0.1

# A judge model reads each answer of a support agent and replies YES or NO.
# A token is a small piece of text. The prices are examples, not real prices.
tokens_in = 1200       # the judge reads this many tokens for one check
tokens_out = 100       # the judge writes this many tokens for one check
price_in = 3           # dollars for 1,000,000 tokens that the model reads
price_out = 15         # dollars for 1,000,000 tokens that the model writes
checks = 500           # the number of checks each night

# ---------- START: change only this part ----------

# TODO 1: calculate the cost to read, from tokens_in and price_in.
cost_in = tokens_in * price_in / 1000000

# TODO 2: calculate the cost to write, from tokens_out and price_out.
cost_out = tokens_out * price_out / 1000000

# TODO 3: add the two costs, then multiply the sum by checks.
night_cost = (cost_in + cost_out) * checks

# ---------- END ----------

# You do not have to read the lines below. They check your work.
# round() removes very small errors that computers make with decimal numbers.
print("PASS" if round(cost_in, 6) == 0.0036 else "FAIL", "1: the cost to read for one check")
print("PASS" if round(cost_out, 6) == 0.0015 else "FAIL", "2: the cost to write for one check")
print("PASS" if round(night_cost, 6) == 2.55 else "FAIL", "3: the cost of all checks for one night")
print("One night costs", round(night_cost, 2), "dollars.")
