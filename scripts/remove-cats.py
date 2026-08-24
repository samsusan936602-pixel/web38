import re

path = "E:/web/web38/src/lib/data/products.ts"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

ids_to_remove = {"vy3", "vy47", "vy66", "vy70"}

start_marker = "export const products: Product[] = ["
start_idx = content.index(start_marker)
end_idx = content.index("\n];", start_idx)

before = content[:start_idx + len(start_marker)]
after = content[end_idx:]

block = content[start_idx + len(start_marker):end_idx]

pattern = re.compile(r'\n  \{\n    "id": "(vy\d+)"')
positions = [(m.group(1), m.start()) for m in pattern.finditer(block)]

products_list = []
for i, (pid, pos) in enumerate(positions):
    end = positions[i+1][1] if i+1 < len(positions) else len(block)
    products_list.append((pid, block[pos:end]))

filtered = [(pid, b) for pid, b in products_list if pid not in ids_to_remove]
new_block = "".join(b for _, b in filtered)
new_block = re.sub(r",\s*$", "", new_block)

new_content = before + new_block + "\n" + after
with open(path, "w", encoding="utf-8") as f:
    f.write(new_content)

print(f"Removed {len(products_list) - len(filtered)} products")
print(f"Remaining: {len(filtered)} products")
print(f"Removed IDs: {ids_to_remove}")
