import type {Config} from "release-it";
export default {
	git: {
		commit: true,
		commitArgs: [`-S`],
		commitMessage: `release: \${version}`,
		push: true,
		pushArgs: [`--follow-tags`],
		tag: true,
		tagArgs: [`-s`],
	},
	github: {release: true, releaseName: `\${version}`},
	hooks: {},
	npm: {publish: true, publishPackageManager: `npm`},
	plugins: {
		"@release-it/conventional-changelog": {
			ignoreRecommendedBump: false,
			preset: {
				header: `# Changelog`,
				name: `conventionalcommits`,
				preMajor: false,
				releaseCommitMessageFormat: `release: {{currentTag}}`,
				types: [
					{hidden: false, section: `Chores`, type: `chore`},
					{hidden: false, section: `Features`, type: `feature`},
					{hidden: true, section: `Releases`, type: `release`},
				],
			},
			strictSemVer: false,
		},
	},
} as const satisfies Config;
