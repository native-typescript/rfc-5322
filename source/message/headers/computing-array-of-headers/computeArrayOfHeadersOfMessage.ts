import type {header_} from "../header/module.ts";
import {arrayOfHeadersParser_} from "./array-of-headers-parser/module.ts";
import {sanitizing_} from "./sanitizing/module.ts";
export function computeArrayOfHeadersOfMessage(
	headersAsString: string,
): readonly header_.HeaderOfMessage[] {
	let currentParser: arrayOfHeadersParser_.ArrayOfHeadersParser =
		new arrayOfHeadersParser_.implementations_.headerName_.HeaderNameArrayOfHeadersParser(
			[],
			``,
		);
	for (const character of headersAsString) {
		currentParser = arrayOfHeadersParser_.feeding_.feedArrayOfHeadersParser(
			currentParser,
			character,
		);
		continue;
	}
	const arrayOfHeaders: readonly header_.HeaderOfMessage[] = currentParser
		.finalize()
		.map<header_.HeaderOfMessage>(function sanitizeHeader(
			header: header_.HeaderOfMessage,
		): header_.HeaderOfMessage {
			const sanitizedHeader: header_.HeaderOfMessage =
				sanitizing_.sanitizeHeaderOfMessage(header);
			return sanitizedHeader;
		});
	return arrayOfHeaders;
}
