# Practice for 31 December 2026: find out if a new prompt is really better.
# EXAMPLE: - takes one number away from another. Python does the part in ( ) first.
#   monday = 12
#   friday = 20
#   change = friday - monday            # change is 8
#   middle = (monday + friday) / 2      # the average of two numbers: 16.0

# The same 100 test cases ran two times with the old prompt.
# Nothing changed between the two runs, but the score moved. This is called noise.
old_run_1 = 76         # test cases that passed in the first run
old_run_2 = 80         # test cases that passed in the second run

# The new prompt also ran two times. This is the average of its two scores.
new_average = 81

# ---------- START: change only this part ----------

# TODO 1: calculate the average of old_run_1 and old_run_2.
old_average = (old_run_1 + old_run_2) / 2

# TODO 2: calculate the gain: take old_average away from new_average.
gain = new_average - old_average

# TODO 3: calculate the noise: take old_run_1 away from old_run_2.
noise = old_run_2 - old_run_1

# ---------- END ----------

# You do not have to read the lines below. They check your work.
print("PASS" if old_average == 78 else "FAIL", "1: the average score of the old prompt")
print("PASS" if gain == 3 else "FAIL", "2: the gain from the new prompt")
print("PASS" if noise == 4 else "FAIL", "3: the change with no new prompt")
print("Gain:", gain, "points. Noise:", noise, "points.")
print("If the gain is not larger than the noise, do more runs before you choose.")
