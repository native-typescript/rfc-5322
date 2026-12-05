import {header_} from "../../../../header/module.ts";
import type {ArrayOfHeadersParser} from "../../ArrayOfHeadersParser.ts";
import {headerName_} from "../header-name/module.ts";
import {headerValue_} from "../header-value/module.ts";
export class AfterLineFeedArrayOfHeadersParser implements ArrayOfHeadersParser {
	public constructor(
		arrayOfHeaders: readonly header_.HeaderOfMessage[],
		headerName: string,
		headerValue: string,
		carriageReturn: `\r`,
		lineFeed: `\n`,
	) {
		this.arrayOfHeaders = arrayOfHeaders;
		this.headerName = headerName;
		this.headerValue = headerValue;
		this.carriageReturn = carriageReturn;
		this.lineFeed = lineFeed;
	}
	private readonly arrayOfHeaders: readonly header_.HeaderOfMessage[];
	private readonly carriageReturn: `\r`;
	public feedWithCarriageReturn(character: `\r`): never {
		const error: Error = new Error(
			`Unexpected character "${character}" in AfterLineFeedArrayOfHeadersParser.`,
		);
		throw error;
	}
	public feedWithColon(character: `:`): never {
		const error: Error = new Error(
			`Unexpected character "${character}" in AfterLineFeedArrayOfHeadersParser.`,
		);
		throw error;
	}
	public feedWithLineFeed(character: `\n`): never {
		const error: Error = new Error(
			`Unexpected character "${character}" in AfterLineFeedArrayOfHeadersParser.`,
		);
		throw error;
	}
	public feedWithOther(
		character: string,
	): headerName_.HeaderNameArrayOfHeadersParser {
		const updatedParser: headerName_.HeaderNameArrayOfHeadersParser =
			new headerName_.HeaderNameArrayOfHeadersParser(
				[
					...this.arrayOfHeaders,
					new header_.HeaderOfMessage(this.headerName, this.headerValue),
				],
				character,
			);
		return updatedParser;
	}
	public feedWithSpace(
		character: ` `,
	): headerValue_.HeaderValueArrayOfHeadersParser {
		const updatedParser: headerValue_.HeaderValueArrayOfHeadersParser =
			new headerValue_.HeaderValueArrayOfHeadersParser(
				this.arrayOfHeaders,
				this.headerName,
				`${this.headerValue}${this.carriageReturn}${this.lineFeed}${character}`,
			);
		return updatedParser;
	}
	public feedWithTab(
		character: `\t`,
	): headerValue_.HeaderValueArrayOfHeadersParser {
		const updatedParser: headerValue_.HeaderValueArrayOfHeadersParser =
			new headerValue_.HeaderValueArrayOfHeadersParser(
				this.arrayOfHeaders,
				this.headerName,
				`${this.headerValue}${this.carriageReturn}${this.lineFeed}${character}`,
			);
		return updatedParser;
	}
	public finalize(): readonly [
		...(readonly header_.HeaderOfMessage[]),
		header_.HeaderOfMessage,
	] {
		const result: readonly [
			...(readonly header_.HeaderOfMessage[]),
			header_.HeaderOfMessage,
		] = [
			...this.arrayOfHeaders,
			new header_.HeaderOfMessage(
				this.headerName,
				`${this.headerValue}${this.carriageReturn}${this.lineFeed}`,
			),
		];
		return result;
	}
	private readonly headerName: string;
	private readonly headerValue: string;
	private readonly lineFeed: `\n`;
}
