# Practice for 27 December 2026: fill the gaps in a request for a coding agent.
# EXAMPLE: put text in a variable, then join the pieces with +
#   city = "Oslo"
#   note = "Weather in " + city + "."     # note is "Weather in Oslo."
#   full = note + " " + "Use Celsius."    # the " " puts a space between them

feature = "an export button"
page = "the invoices page"
file_type = "CSV"
done = "Done means: all tests pass."

# "Add a button." is too short. The agent must guess the page and the file type.
# Build a request that leaves less to guess.

# ---------- START: change only this part ----------

# TODO 1: join "Add ", feature, " to ", page and "." to make one sentence.
request = "Add " + feature + " to " + page + "."

# TODO 2: join "Export only ", file_type and " files." to make one sentence.
limit = "Export only " + file_type + " files."

# TODO 3: join request, limit and done. Put " " between them.
prompt = request + " " + limit + " " + done

# ---------- END ----------

# You do not have to read the lines below. They check your work.
good_request = "Add an export button to the invoices page."
good_limit = "Export only CSV files."
good_prompt = good_request + " " + good_limit + " " + done
print("PASS" if request == good_request else "FAIL", "1: the request names the feature and the page")
print("PASS" if limit == good_limit else "FAIL", "2: the limit names the file type")
print("PASS" if prompt == good_prompt else "FAIL", "3: the prompt has all three parts")
print("Your prompt:", prompt)
