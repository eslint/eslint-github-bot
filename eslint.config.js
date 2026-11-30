import { defineConfig, globalIgnores } from "eslint/config";
import eslintConfigESLint from "eslint-config-eslint";
import globals from "globals";

export default defineConfig([
	globalIgnores(["coverage/"]),
	eslintConfigESLint,
	{
		rules: {
			camelcase: ["error", { properties: "never" }],
		},
	},
	{
		files: ["eslint.config.js"],
		rules: {
			"n/no-unpublished-import": "off",
		},
	},
	{
		files: ["tests/**/*.test.js"],
		languageOptions: {
			globals: {
				...globals.jest,
			},
		},
		rules: {
			"n/no-unpublished-import": "off",
		},
	},
]);
