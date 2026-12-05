import {header_} from "../../../header/module.ts";
import {phrase_} from "../../../phrase/module.ts";
import {comments_} from "./comments/module.ts";
import {InformationalFieldsOfHeadersOfMessage} from "./InformationalFieldsOfHeadersOfMessage.ts";
import {keywords_} from "./keywords/module.ts";
import {subject_} from "./subject/module.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`informational field wrappers`, async function executeTests(): Promise<void> {
	await test(`Comments Subject and Keywords headerify correctly`, async function executeTest(): Promise<void> {
		expect(new comments_.Comments(`a comment`).headerify()).toStrictEqual(
			new header_.HeaderOfMessage(`Comments`, `a comment`),
		);
		expect(new subject_.Subject(`a subject`).headerify()).toStrictEqual(
			new header_.HeaderOfMessage(`Subject`, `a subject`),
		);
		expect(
			new keywords_.Keywords(
				new phrase_.Phrase(`alpha`),
				new phrase_.Phrase(`beta`),
			).headerify(),
		).toStrictEqual(new header_.HeaderOfMessage(`Keywords`, `alpha,beta`));
		return;
	});
	await test(`InformationalFieldsOfHeadersOfMessage headerify yields comments keywords subject`, async function executeTest(): Promise<void> {
		const informational: InformationalFieldsOfHeadersOfMessage =
			new InformationalFieldsOfHeadersOfMessage(
				[new comments_.Comments(`first`), new comments_.Comments(`second`)],
				[
					new keywords_.Keywords(new phrase_.Phrase(`one`)),
					new keywords_.Keywords(new phrase_.Phrase(`two`)),
				],
				new subject_.Subject(`subject`),
			);
		expect(Array.from(informational.headerify())).toStrictEqual([
			new header_.HeaderOfMessage(`Comments`, `first`),
			new header_.HeaderOfMessage(`Comments`, `second`),
			new header_.HeaderOfMessage(`Keywords`, `one`),
			new header_.HeaderOfMessage(`Keywords`, `two`),
			new header_.HeaderOfMessage(`Subject`, `subject`),
		]);
		return;
	});
	await test(`InformationalFieldsOfHeadersOfMessage headerify handles null fields`, async function executeTest(): Promise<void> {
		const informational: InformationalFieldsOfHeadersOfMessage =
			new InformationalFieldsOfHeadersOfMessage(null, null, null);
		expect(Array.from(informational.headerify())).toStrictEqual([]);
		return;
	});
});
