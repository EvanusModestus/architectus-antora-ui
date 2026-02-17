# ============================================================================
# domus-antora-ui -- Enterprise Antora UI Bundle
# ============================================================================
# Custom UI bundle for Domus Digitalis documentation sites.
#
# Usage:
#   make              Build UI bundle (default)
#   make build        Build UI bundle
#   make preview      Preview with live reload
#   make clean        Remove build artifacts
#   make help         Show all targets
#
# Maintainer: Evan Rosado <evan@domusdigitalis.dev>
# ============================================================================

SHELL := /bin/bash
.DEFAULT_GOAL := build
MAKEFLAGS += --no-print-directory

# Colors
GREEN  := \033[0;32m
YELLOW := \033[1;33m
CYAN   := \033[0;36m
BOLD   := \033[1m
NC     := \033[0m

.PHONY: build preview lint clean check-deps install help

# Build UI bundle
build: check-deps
	@echo -e "$(CYAN)Building UI bundle...$(NC)"
	@npx gulp bundle
	@echo -e "$(GREEN)$(BOLD)Bundle built: build/ui-bundle.zip$(NC)"
	@ls -lh build/ui-bundle.zip

# Preview with live reload
preview: check-deps
	@echo -e "$(CYAN)Starting preview server...$(NC)"
	@echo -e "$(YELLOW)Press Ctrl+C to stop$(NC)"
	@npx gulp preview

# Lint CSS and JS
lint: check-deps
	@echo -e "$(CYAN)Linting CSS and JS...$(NC)"
	@npx gulp lint:css
	@npx gulp lint:js
	@echo -e "$(GREEN)Lint complete$(NC)"

# Install dependencies
install:
	@echo -e "$(CYAN)Installing dependencies...$(NC)"
	@npm install
	@echo -e "$(GREEN)Dependencies installed$(NC)"

# Clean build artifacts
clean:
	@echo -e "$(YELLOW)Cleaning build artifacts...$(NC)"
	@rm -rf build 2>/dev/null || true
	@echo -e "$(GREEN)Clean complete$(NC)"

# Check dependencies
check-deps:
	@command -v node >/dev/null 2>&1 || { echo -e "$(YELLOW)Node.js not found. Install Node.js 16+$(NC)"; exit 1; }
	@command -v npx >/dev/null 2>&1 || { echo -e "$(YELLOW)npx not found. Install Node.js$(NC)"; exit 1; }
	@[ -d node_modules ] || { echo -e "$(YELLOW)node_modules not found. Run: make install$(NC)"; exit 1; }

# Help
help:
	@echo -e "$(BOLD)domus-antora-ui Build System$(NC)"
	@echo ""
	@echo -e "$(BOLD)Build Commands:$(NC)"
	@echo -e "  $(GREEN)make$(NC)              Build UI bundle (default)"
	@echo -e "  $(GREEN)make build$(NC)        Build UI bundle"
	@echo -e "  $(GREEN)make preview$(NC)      Preview with live reload"
	@echo -e "  $(GREEN)make lint$(NC)         Lint CSS and JS"
	@echo ""
	@echo -e "$(BOLD)Setup:$(NC)"
	@echo -e "  $(CYAN)make install$(NC)      Install npm dependencies"
	@echo ""
	@echo -e "$(BOLD)Utilities:$(NC)"
	@echo -e "  $(YELLOW)make clean$(NC)        Remove build artifacts"
	@echo -e "  $(YELLOW)make check-deps$(NC)   Verify build tools"
	@echo -e "  $(YELLOW)make help$(NC)         This message"
	@echo ""
	@echo -e "$(BOLD)Output:$(NC)"
	@echo -e "  build/ui-bundle.zip - Use in Antora playbooks"
	@echo ""
	@echo -e "$(BOLD)Cloudflare Pages:$(NC)"
	@echo -e "  Build command: npm run build"
	@echo -e "  Output dir: build"
