import type {header_} from "../../header/module.ts";
export interface ArrayOfHeadersParser {
	feedWithCarriageReturn(character: `\r`): ArrayOfHeadersParser;
	feedWithColon(character: `:`): ArrayOfHeadersParser;
	feedWithLineFeed(character: `\n`): ArrayOfHeadersParser;
	feedWithOther(character: string): ArrayOfHeadersParser;
	feedWithSpace(character: ` `): ArrayOfHeadersParser;
	feedWithTab(character: `\t`): ArrayOfHeadersParser;
	finalize(): readonly header_.HeaderOfMessage[];
}
