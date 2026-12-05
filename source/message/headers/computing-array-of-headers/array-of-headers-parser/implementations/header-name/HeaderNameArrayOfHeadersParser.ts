import type {header_} from "../../../../header/module.ts";
import type {ArrayOfHeadersParser} from "../../ArrayOfHeadersParser.ts";
import {headerValue_} from "../header-value/module.ts";
export class HeaderNameArrayOfHeadersParser implements ArrayOfHeadersParser {
	public constructor(
		arrayOfHeaders: readonly header_.HeaderOfMessage[],
		headerName: string,
	) {
		this.arrayOfHeaders = arrayOfHeaders;
		this.headerName = headerName;
	}
	private readonly arrayOfHeaders: readonly header_.HeaderOfMessage[];
	public feedWithCarriageReturn(character: `\r`): never {
		const error: Error = new Error(
			`Unexpected character "${character}" in HeaderNameArrayOfHeadersParser.`,
		);
		throw error;
	}
	public feedWithColon(
		character: `:`,
	): headerValue_.HeaderValueArrayOfHeadersParser {
		const updatedParser: headerValue_.HeaderValueArrayOfHeadersParser =
			new headerValue_.HeaderValueArrayOfHeadersParser(
				this.arrayOfHeaders,
				this.headerName,
				``,
			);
		return updatedParser;
	}
	public feedWithLineFeed(character: `\n`): never {
		const error: Error = new Error(
			`Unexpected character "${character}" in HeaderNameArrayOfHeadersParser.`,
		);
		throw error;
	}
	public feedWithOther(character: string): HeaderNameArrayOfHeadersParser {
		const updatedParser: HeaderNameArrayOfHeadersParser =
			new HeaderNameArrayOfHeadersParser(
				this.arrayOfHeaders,
				`${this.headerName}${character}`,
			);
		return updatedParser;
	}
	public feedWithSpace(character: ` `): never {
		const error: Error = new Error(
			`Unexpected character "${character}" in HeaderNameArrayOfHeadersParser.`,
		);
		throw error;
	}
	public feedWithTab(character: `\t`): never {
		const error: Error = new Error(
			`Unexpected character "${character}" in HeaderNameArrayOfHeadersParser.`,
		);
		throw error;
	}
	public finalize(): never {
		const error: Error = new Error(
			`Unexpected finalization in HeaderNameArrayOfHeadersParser.`,
		);
		throw error;
	}
	private readonly headerName: string;
}
