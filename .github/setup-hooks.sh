#!/bin/bash
# Install local git hooks for the einvoiceops website repo.
# Run once after cloning, with two paths kept outside this repository:
#
#   bash .github/setup-hooks.sh /path/to/name-check-script /path/to/full-rule-file
#
# (or in EINVOICEOPS_NAME_SCAN and EINVOICEOPS_PRIVATE_RULES). Both are stored in the local git config,
# as einvoiceops.namescan and einvoiceops.privaterules.
#
# Two hooks are installed, both into the shared hooks folder (so every worktree has them):
#   pre-commit  runs the content gate with the full rule file and blocks the commit on a violation.
#   pre-push    runs the content gate with the full rule file, then the name check, and blocks the push
#               on any hit. It also blocks when either file cannot be found or run, so a missing file is
#               never mistaken for a clean scan.
# To bypass in an emergency: git commit --no-verify / git push --no-verify (use sparingly).

set -e
cd "$(git rev-parse --show-toplevel)"
HOOKS_DIR="$(cd "$(git rev-parse --git-path hooks)" && pwd)"

NAME_SCAN="${1:-${EINVOICEOPS_NAME_SCAN:-$(git config --get einvoiceops.namescan || true)}}"
PRIVATE_RULES="${2:-${EINVOICEOPS_PRIVATE_RULES:-$(git config --get einvoiceops.privaterules || true)}}"
if [ -z "$NAME_SCAN" ] || [ ! -f "$NAME_SCAN" ]; then
  echo "Name check script not found. Usage:  bash .github/setup-hooks.sh /path/to/name-check-script /path/to/full-rule-file"
  exit 1
fi
if [ -z "$PRIVATE_RULES" ] || [ ! -f "$PRIVATE_RULES" ]; then
  echo "Full rule file not found. Usage:  bash .github/setup-hooks.sh /path/to/name-check-script /path/to/full-rule-file"
  exit 1
fi
git config einvoiceops.namescan "$NAME_SCAN"
git config einvoiceops.privaterules "$PRIVATE_RULES"

cat > "$HOOKS_DIR/pre-commit" << 'HOOK'
#!/bin/bash
# Content gate pre-commit hook: blocks commits containing violations.
REPO_ROOT="$(git rev-parse --show-toplevel)"
SCANNER="$REPO_ROOT/.github/scripts/ip_scanner.py"
PRIVATE_RULES="$(git config --get einvoiceops.privaterules)"

if [ ! -f "$SCANNER" ]; then
  echo "Content gate: scanner not found at $SCANNER, skipping"
  exit 0
fi

# Try venv first, fall back to system python3
PYTHON=""
if [ -f "$HOME/.skills-venv/bin/python" ]; then
  PYTHON="$HOME/.skills-venv/bin/python"
elif command -v python3 &>/dev/null; then
  python3 -c "import yaml" 2>/dev/null && PYTHON="python3"
fi

if [ -z "$PYTHON" ]; then
  echo "Content gate: pyyaml not available, skipping scan (run: pip install pyyaml)"
  exit 0
fi

if [ -z "$PRIVATE_RULES" ] || [ ! -f "$PRIVATE_RULES" ]; then
  echo "Content gate BLOCKED this commit: the full rule file is not configured or not found (git config einvoiceops.privaterules)."
  exit 1
fi

cd "$REPO_ROOT"
echo "Content gate: scanning the repository..."
$PYTHON -I "$SCANNER" --private "$PRIVATE_RULES"
RESULT=$?

if [ $RESULT -ne 0 ]; then
  echo ""
  echo "Content gate BLOCKED this commit. Fix the violations above, then try again."
  exit 1
fi
HOOK

cat > "$HOOKS_DIR/pre-push" << 'HOOK'
#!/bin/bash
# Pre-push: content gate with the full rule file, then the name check. Blocks the push on any hit or any failure to run.
# It scans the working tree of the checkout the push is made from.
REPO_ROOT="$(git rev-parse --show-toplevel)"
NAME_SCAN="$(git config --get einvoiceops.namescan)"
PRIVATE_RULES="$(git config --get einvoiceops.privaterules)"

block() {
  echo ""
  echo "PUSH BLOCKED: $1"
  echo "Fix it and push again. (git push --no-verify skips this check; use it only knowingly.)"
  exit 1
}

PYTHON=""
if [ -f "$HOME/.skills-venv/bin/python" ]; then
  PYTHON="$HOME/.skills-venv/bin/python"
elif command -v python3 &>/dev/null; then
  python3 -c "import yaml" 2>/dev/null && PYTHON="python3"
fi
[ -n "$PYTHON" ] || block "no Python with PyYAML found, so the scans cannot run."

[ -n "$PRIVATE_RULES" ] && [ -f "$PRIVATE_RULES" ] || block "the full rule file is not configured or not found (git config einvoiceops.privaterules). Re-run .github/setup-hooks.sh."
cd "$REPO_ROOT"
echo "Pre-push: content gate..."
$PYTHON -I .github/scripts/ip_scanner.py --private "$PRIVATE_RULES" || block "the content gate found a violation."

[ -n "$NAME_SCAN" ] && [ -f "$NAME_SCAN" ] || block "the name check is not configured or not found (git config einvoiceops.namescan). Re-run .github/setup-hooks.sh."
echo "Pre-push: name check..."
$PYTHON "$NAME_SCAN" "$REPO_ROOT" || block "the name check found a name that may not be in this repository (or could not run)."
echo "Pre-push: both scans clean."
HOOK

chmod +x "$HOOKS_DIR/pre-commit" "$HOOKS_DIR/pre-push"
echo "pre-commit and pre-push hooks installed in $HOOKS_DIR"
echo "  name check: $NAME_SCAN"
echo "  full rules: $PRIVATE_RULES"
