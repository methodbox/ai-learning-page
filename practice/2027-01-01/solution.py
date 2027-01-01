# Practice for 1 January 2027: build a test report that an agent cannot misread.
# EXAMPLE: a variable can use its old value to get a new value. The old value is on the right.
#   apples = 5
#   apples = apples + 2                    # apples is now 7
#   shopping = "Milk"
#   shopping = shopping + "\n" + "Bread"   # Bread is now on the line below Milk

# A coding agent often reads only the last lines of a long test log.
# If the failure is at the top, the agent can miss it. Put the failure at the end.
tests = 40                # the tests in the first file
more_tests = 12           # the tests in the second file
failure = "DID NOT PASS: test_refund. The date is empty."
report = "TEST REPORT"

# ---------- START: change only this part ----------

# TODO 1: add more_tests to tests, and save the sum in tests again.
tests = tests + more_tests

# TODO 2: add "\n", "Tests run: " and str(tests) to the end of report.
report = report + "\n" + "Tests run: " + str(tests)

# TODO 3: add "\n" and failure to the end of report.
report = report + "\n" + failure

# ---------- END ----------

# You do not have to read the lines below. They check your work.
good_start = "TEST REPORT\nTests run: 52"
good_report = good_start + "\nDID NOT PASS: test_refund. The date is empty."
print("PASS" if tests == 52 else "FAIL", "1: tests has the sum of the two files")
print("PASS" if report.startswith(good_start) else "FAIL", "2: the report shows the number of tests")
print("PASS" if report == good_report else "FAIL", "3: the failure is on the last line")
print("Your report:")
print(report)
