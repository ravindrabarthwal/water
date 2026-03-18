#!/bin/bash
set -e

# Import Boundary Enforcement Script
# Validates that package imports respect the documented architecture boundaries
# Reference: ARCHITECTURE.md - Package import boundaries section

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
FAILED=0
WARNINGS=()

# ANSI color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

print_error() {
  echo -e "${RED}✗ BOUNDARY VIOLATION${NC}: $1" >&2
}

print_success() {
  echo -e "${GREEN}✓${NC} $1"
}

print_warning() {
  echo -e "${YELLOW}⚠${NC} $1"
}

# Check Rule 1: packages/shared does NOT import from apps/* or packages/db
check_shared_imports() {
  local violations=0
  
  # Find all TypeScript/JavaScript files in packages/shared/src
  while IFS= read -r file; do
    # Look for imports from apps/ or packages/db
    if grep -q "from ['\"]@water/db\|from ['\"]@water/web\|from ['\"]@water/api\|from ['\"].*apps/" "$file" 2>/dev/null; then
      violations=$((violations + 1))
      print_error "$file imports from forbidden package (must not import from apps/* or @water/db)"
      FAILED=1
    fi
  done < <(find "$REPO_ROOT/packages/shared/src" -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" \) 2>/dev/null | grep -v node_modules | grep -v __tests__)
  
  if [ $violations -eq 0 ]; then
    print_success "packages/shared respects import boundaries (no apps/* or @water/db imports)"
  fi
}

# Check Rule 2: packages/db does NOT import from apps/*
check_db_imports() {
  local violations=0
  
  while IFS= read -r file; do
    # Look for imports from apps/
    if grep -q "from ['\"]@water/web\|from ['\"]@water/api\|from ['\"].*apps/" "$file" 2>/dev/null; then
      violations=$((violations + 1))
      print_error "$file imports from forbidden package (must not import from apps/*)"
      FAILED=1
    fi
  done < <(find "$REPO_ROOT/packages/db/src" -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" \) 2>/dev/null | grep -v node_modules | grep -v __tests__)
  
  if [ $violations -eq 0 ]; then
    print_success "packages/db respects import boundaries (no apps/* imports)"
  fi
}

# Check Rule 3: apps/web does NOT import from packages/db
check_web_imports() {
  local violations=0
  
  while IFS= read -r file; do
    # Look for imports from packages/db
    if grep -q "from ['\"]@water/db\|from ['\"].*packages/db" "$file" 2>/dev/null; then
      violations=$((violations + 1))
      print_error "$file imports from forbidden package (frontend must not import from @water/db)"
      FAILED=1
    fi
  done < <(find "$REPO_ROOT/apps/web" -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" \) -path "*/app/*" -o -path "*/src/*" 2>/dev/null | grep -v node_modules | grep -v __tests__)
  
  if [ $violations -eq 0 ]; then
    print_success "apps/web respects import boundaries (no @water/db imports)"
  fi
}

# Check Rule 4: No circular dependencies (basic check - looks for mutual imports)
check_circular_deps() {
  # Check if shared imports db while db imports shared (basic circular check)
  local shared_imports_db=0
  local db_imports_shared=0
  
  if grep -r "from ['\"]@water/db" "$REPO_ROOT/packages/shared/src" 2>/dev/null | grep -v __tests__ | grep -q .; then
    shared_imports_db=1
  fi
  
  if grep -r "from ['\"]@water/shared" "$REPO_ROOT/packages/db/src" 2>/dev/null | grep -v __tests__ | grep -q .; then
    db_imports_shared=1
  fi
  
  if [ $shared_imports_db -eq 1 ] && [ $db_imports_shared -eq 1 ]; then
    print_error "Circular dependency detected: @water/shared ↔ @water/db"
    FAILED=1
  else
    print_success "No obvious circular dependencies detected between packages"
  fi
}

# Run all checks
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Import Boundary Check (ARCHITECTURE.md Rules)"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo

check_shared_imports
echo
check_db_imports
echo
check_web_imports
echo
check_circular_deps
echo

if [ $FAILED -eq 0 ]; then
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  print_success "All import boundaries are valid"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  exit 0
else
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  print_error "Import boundary violations detected"
  echo
  echo "See ARCHITECTURE.md for import boundary rules:"
  echo "  • packages/shared → imports nothing from apps/ or packages/db"
  echo "  • packages/db → imports nothing from apps/"
  echo "  • apps/web → imports nothing from packages/db"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  exit 1
fi
