const config = {
	theme: {
		extend: {
			spacing: {
				xs: "0.25rem",
				sm: "0.5rem",
				md: "1rem",
				lg: "1.5rem",
			},
			borderRadius: {
				sm: "0.25rem",
				md: "0.5rem",
			},
			fontSize: {
				sm: ["0.875rem", "1.25rem"],
				base: ["1rem", "1.5rem"],
			},
			colors: {
				bg: "rgb(var(--color-bg) / <alpha-value>)",
				text: "rgb(var(--color-text) / <alpha-value>)",
				primary: "rgb(var(--color-primary) / <alpha-value>)",
			},
		},
	},
};

export default config;
