# Tiny RLE: Shortest Node 22 Run-Length Encoder Wins

[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

Entry for [Tiny RLE: Shortest Node 22 Run-Length Encoder Wins](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e) on make.fun.

## Approach

`main.mjs` (Node 22, built-in modules only) reads the test file from
`/input/<id>.in` and writes the answers to `/output/<id>.out`; with no
`/input` directory it falls back to stdin → stdout. Since the score is the
smallest valid solution in bytes, the whole transform is a single regex
`replace`: one alternative eats the leading `T` line, the other matches each
maximal run of identical characters via a backreference and rewrites it as
`<count><char>`. Newlines between cases pass through untouched, so
`AAABBC` becomes `3A2B1C`, `ZZZZZ` becomes `5Z`, and `ABBBAA` becomes
`1A3B2A`.
