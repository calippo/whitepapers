.PHONY: pdf dev install clean

PDF_OUTPUT = ReportAId_PLTV_Whitepaper.pdf
PORT ?= 5173

# Install dependencies (including Playwright browser)
install:
	npm install
	npx playwright install chromium

# Start dev server
dev:
	npm run dev

# Generate PDF (requires dev server running on PORT)
pdf:
	@echo "Generating PDF from http://localhost:$(PORT)..."
	@PORT=$(PORT) node scripts/generate-pdf.js
	@echo "Done: $(PDF_OUTPUT)"

# One-shot: start server, generate PDF, stop server
build-pdf:
	@echo "Starting server..."
	@npm run dev -- --port $(PORT) & \
	sleep 3 && \
	PORT=$(PORT) node scripts/generate-pdf.js && \
	pkill -f "vite.*$(PORT)" 2>/dev/null || true
	@echo "Done: $(PDF_OUTPUT)"

clean:
	rm -f $(PDF_OUTPUT)
