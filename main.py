import os,sys
from itertools import groupby


def encode(text):
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    if lines and lines[0].isdigit():
        lines = lines[1:]
    return "\n".join(
        "".join(f"{len(list(run))}{char}" for char, run in groupby(line))
        for line in lines
    )


def main():
    try:
        names = os.listdir("/input")
        name = next(n for n in names if n.endswith(".in"))
        with open(f"/input/{name}") as f:
            result = encode(f.read())
        os.makedirs("/output", exist_ok=True)
        with open(f"/output/{name[:-3]}.out", "w") as f:
            f.write(result + "\n")
    except Exception:
        result = encode(sys.stdin.read())
        if result:
            print(result)


if __name__ == "__main__":
    main()
