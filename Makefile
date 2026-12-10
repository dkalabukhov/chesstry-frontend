lint:
	npx eslint .

lint-fix:
	npx eslint . --fix

format:
	npx prettier --write .

format-check:
	npx prettier --check .

check:
	$(MAKE) lint format-check

fix:
	$(MAKE) lint-fix format

test:
	npm test

.PHONY: lint lint-fix format format-check check fix