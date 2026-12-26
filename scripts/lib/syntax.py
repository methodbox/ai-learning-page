"""Lists the kinds of Python syntax between the START and END lines of a practice file.

Use: python3 -I -S scripts/lib/syntax.py FILE. It reads the file and does not run it.
"""
import ast
import json
import re
import sys
import textwrap

text = open(sys.argv[1], encoding="utf-8").read()
part = re.search(r"# -+ START[^\n]*\n(.*?)# -+ END", text, re.S)
found = set()
for node in ast.walk(ast.parse(textwrap.dedent(part.group(1) if part else text))):
    found.add(type(node).__name__)
    if getattr(node, "annotation", None) or getattr(node, "returns", None):
        found.add("Annotation")
    if getattr(node, "decorator_list", None):
        found.add("Decorator")
print(json.dumps(sorted(found)))
