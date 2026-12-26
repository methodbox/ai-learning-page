# Practice: build a prompt from parts.
# EXAMPLE: put text in a variable, then join it with +
#   name = "Ana"
#   greeting = "Hello " + name     # greeting is "Hello Ana"

product = "coffee machine"
problem = "It does not switch on."

# ---------- START: change only this part ----------

# TODO 1: put "You are a support agent for a " and product together.
role = ""

# TODO 2: put role, ". Problem: " and problem together.
prompt = ""

# ---------- END ----------

# You do not have to read the lines below. They check your work.
print("PASS" if role == "You are a support agent for a coffee machine" else "FAIL", "1: the role")
print("PASS" if prompt == role + ". Problem: " + problem and role else "FAIL", "2: the prompt")
print("Your prompt:", prompt)
