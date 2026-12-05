import type {header_} from "../../../header/module.ts";
import type {FieldsOfHeadersOfMessage} from "../../FieldsOfHeadersOfMessage.ts";
import type {bcc_} from "./bcc/module.ts";
import type {cc_} from "./cc/module.ts";
import type {to_} from "./to/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.3
 */
export class DestinationAddressFieldsOfHeadersOfMessage implements FieldsOfHeadersOfMessage {
	public constructor(
		bcc: bcc_.Bcc | null,
		cc: cc_.Cc | null,
		to: null | to_.To,
	) {
		this.bcc = bcc;
		this.cc = cc;
		this.to = to;
	}
	public readonly bcc: bcc_.Bcc | null;
	public readonly cc: cc_.Cc | null;
	public *headerify(): Generator<header_.HeaderOfMessage, void, void> {
		if (this.to !== null) {
			const header: header_.HeaderOfMessage = this.to.headerify();
			yield header;
		}
		if (this.cc !== null) {
			const header: header_.HeaderOfMessage = this.cc.headerify();
			yield header;
		}
		if (this.bcc !== null) {
			const header: header_.HeaderOfMessage = this.bcc.headerify();
			yield header;
		}
		return;
	}
	public readonly to: null | to_.To;
}
