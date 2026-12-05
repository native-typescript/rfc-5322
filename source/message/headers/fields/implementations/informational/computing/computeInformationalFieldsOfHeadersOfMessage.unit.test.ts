import {header_} from "../../../../header/module.ts";
import {phrase_} from "../../../../phrase/module.ts";
import {comments_} from "../comments/module.ts";
import {InformationalFieldsOfHeadersOfMessage} from "../InformationalFieldsOfHeadersOfMessage.ts";
import {keywords_} from "../keywords/module.ts";
import {subject_} from "../subject/module.ts";
import {computeInformationalFieldsOfHeadersOfMessage} from "./computeInformationalFieldsOfHeadersOfMessage.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
import rfc2047 from "rfc2047";
await describe(`computeInformationalFieldsOfHeadersOfMessage`, async function executeTests(): Promise<void> {
	await test(`returns empty object when Subject header is missing`, async function executeTest(): Promise<void> {
		expect(computeInformationalFieldsOfHeadersOfMessage([])).toStrictEqual(
			new InformationalFieldsOfHeadersOfMessage(null, null, null),
		);
		return;
	});
	await test(`throws when multiple Subject headers are present`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeInformational(): void {
			computeInformationalFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`Subject`, `Subject 1`),
				new header_.HeaderOfMessage(`Subject`, `Subject 2`),
			]);
		}).toThrow(`Multiple Subject headers are not allowed`);
		return;
	});
	await test(`decodes and returns subject`, async function executeTest(): Promise<void> {
		const encodedSubject: string = rfc2047.encode(`Jöhn Doe`);
		const informational = computeInformationalFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(`Subject`, encodedSubject),
		]);
		expect(informational).toStrictEqual(
			new InformationalFieldsOfHeadersOfMessage(
				null,
				null,
				new subject_.Subject(`Jöhn Doe`),
			),
		);
		return;
	});
	await test(`collects and decodes comments`, async function executeTest(): Promise<void> {
		const encodedComment: string = rfc2047.encode(`Jöhn comment`);
		const informational = computeInformationalFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(`Comments`, encodedComment),
			new header_.HeaderOfMessage(`Comments`, `plain comment`),
		]);
		expect(informational).toStrictEqual(
			new InformationalFieldsOfHeadersOfMessage(
				[
					new comments_.Comments(`Jöhn comment`),
					new comments_.Comments(`plain comment`),
				],
				null,
				null,
			),
		);
		return;
	});
	await test(`collects keywords from one and multiple headers`, async function executeTest(): Promise<void> {
		const encodedKeyword: string = rfc2047.encode(`Këyword`);
		const informational = computeInformationalFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(`Keywords`, `${encodedKeyword}, second`),
			new header_.HeaderOfMessage(`Keywords`, `third`),
		]);
		expect(informational).toStrictEqual(
			new InformationalFieldsOfHeadersOfMessage(
				null,
				[
					new keywords_.Keywords(
						new phrase_.Phrase(`Këyword`),
						new phrase_.Phrase(`second`),
					),
					new keywords_.Keywords(new phrase_.Phrase(`third`)),
				],
				null,
			),
		);
		return;
	});
	await test(`throws for invalid keywords header format`, async function executeTest(): Promise<void> {
		expect(function attemptToComputeInformational(): void {
			computeInformationalFieldsOfHeadersOfMessage([
				new header_.HeaderOfMessage(`Keywords`, `first,`),
			]);
		}).toThrow(`Invalid Keywords header format`);
		return;
	});
	await test(`parses comments keywords and subject together`, async function executeTest(): Promise<void> {
		const informational = computeInformationalFieldsOfHeadersOfMessage([
			new header_.HeaderOfMessage(`Comments`, `A`),
			new header_.HeaderOfMessage(`Keywords`, `one,two`),
			new header_.HeaderOfMessage(`Subject`, `Hello`),
		]);
		expect(informational).toStrictEqual(
			new InformationalFieldsOfHeadersOfMessage(
				[new comments_.Comments(`A`)],
				[
					new keywords_.Keywords(
						new phrase_.Phrase(`one`),
						new phrase_.Phrase(`two`),
					),
				],
				new subject_.Subject(`Hello`),
			),
		);
		return;
	});
	return;
});
