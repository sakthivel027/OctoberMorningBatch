#D10PythonClass.py files added
print("automation"[::-1])
from collections import Counter

s = "automation"
count = Counter(s)
print([c for c, n in count.items() if n > 1])   # ['a', 't', 'o']

