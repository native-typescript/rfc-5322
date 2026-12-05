import type {header_} from "../../../header/module.ts";
import type {FieldsOfHeadersOfMessage} from "../../FieldsOfHeadersOfMessage.ts";
import type {block_} from "./block/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.6
 */
export class ResentFieldsOfHeadersOfMessage implements FieldsOfHeadersOfMessage {
	public constructor(
		...blocks: readonly block_.supported_.SupportedBlockOfResentFieldsOfHeadersOfMessage[]
	) {
		this.blocks = blocks;
	}
	public readonly blocks: readonly block_.supported_.SupportedBlockOfResentFieldsOfHeadersOfMessage[];
	public *headerify(): Generator<header_.HeaderOfMessage, void, void> {
		for (const block of this.blocks) {
			const headers: Iterable<header_.HeaderOfMessage, void, void> =
				block.headerify();
			for (const header of headers) {
				yield header;
				continue;
			}
			continue;
		}
		return;
	}
}
