# Copilot Instructions for this Python workspace

- This repository is a small collection of standalone Python tutorial scripts, not a library or service.
- Files are independent lesson examples. Most are simple top-level scripts with `print()` statements and explanatory comments.
- Important files:
  - `day1primitivedatatype.py`: primitive Python types
  - `day1string.py`: string operations, slicing, formatting, membership, join/split
  - `daymultipleassignmentstatment.py`: tuple unpacking / multiple assignment examples
  - `module9operator.py`: operator categories and examples
  - `module15readingfiles.py`: file I/O with `open()` and exception handling
  - `module4converttype.py`: type conversion examples (contains syntax/comment issues)
  - `module11ifstatement.py` and `module10operatorprecedence.py`: currently placeholders/incomplete
- There is no package manifest, test harness, or build system. Do not add `setup.py`, `requirements.txt`, or unrelated tooling unless the user asks.
- Use Python 3 to run scripts from the repository root, for example:
  - `python3 day1string.py`
  - `python3 module15readingfiles.py`
- When editing, keep the project’s simple teaching style:
  - preserve inline comments that explain examples
  - avoid converting one-off scripts into packages or frameworks
  - keep code as self-contained examples in top-level `.py` files
- Be careful with incomplete files and syntax issues:
  - `module4converttype.py` has a stray `2` line and an unclosed comment example
  - `module15readingfiles.py` expects `sample.txt` and reads `demo.txt`; add guidance or create sample data only if requested
- Don’t infer external dependencies or services; the workspace only contains Python standard library examples.
- If asked to improve the learning content, focus on completing missing examples and correcting script-level syntax rather than changing architecture.

> Note: No existing `.github/copilot-instructions.md`, README, or workflow files were present in the workspace when these instructions were created.