#!/usr/bin/env python3
"""Generate activation codes. Each code can be used 2 times (couple).
Usage: python generate_codes.py [count]
"""
import sys, hashlib, json, datetime
SECRET = "couple_today_2026"
def make_code(index):
    raw = f"{SECRET}:{index}:{datetime.date.today().isoformat()}"
    h = hashlib.sha256(raw.encode()).hexdigest().upper()
    return "-".join(h[i:i+4] for i in range(0, 16, 4))
def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 10
    records = []
    for i in range(n):
        c = make_code(i)
        records.append({"code": c, "used_count": 0, "max_uses": 2, "active": True,
            "device_ids": [], "created_at": datetime.datetime.now().isoformat()})
        print(f"  {i+1:3d}. {c}  (可用2次)")
    with open("activation_codes.json", "w", encoding="utf-8") as f:
        json.dump(records, f, ensure_ascii=False, indent=2)
    print(f"\n=== 共 {n} 个激活码, 每个可用2次 ===")
if __name__ == "__main__":
    main()
