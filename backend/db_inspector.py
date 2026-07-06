import sqlite3
import os

db_path = os.path.join(os.path.dirname(__file__), 'instance', 'hrms_temp.db')

if not os.path.exists(db_path):
    print(f"Database not found at {db_path}")
    exit(1)

conn = sqlite3.connect(db_path)
cursor = conn.cursor()

print("=== HRMS SQLite Database Inspector ===")
print(f"Database File: {db_path}\n")

# List all tables
cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
tables = [row[0] for row in cursor.fetchall()]
print("Tables in Database:")
for t in tables:
    print(f" - {t}")

print("\n--- Table Details ---")
for t in tables:
    if t.startswith('sqlite_'):
        continue
    cursor.execute(f"PRAGMA table_info({t});")
    columns = cursor.fetchall()
    print(f"\nTable: {t}")
    for col in columns:
        print(f"  Column ID: {col[0]}, Name: {col[1]}, Type: {col[2]}, Nullable: {not col[3]}, Default: {col[4]}, Primary Key: {bool(col[5])}")
    
    # Query count
    cursor.execute(f"SELECT COUNT(*) FROM {t};")
    count = cursor.fetchone()[0]
    print(f"  Total Records: {count}")
    
    # Show first few records
    if count > 0:
        cursor.execute(f"SELECT * FROM {t} LIMIT 3;")
        rows = cursor.fetchall()
        print("  Sample Data:")
        for r in rows:
            print(f"    {r}")

conn.close()
