import type {angleAddr_} from "../../angle-addr/module.ts";
import type {mailbox_} from "../mailbox/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.4
 */
export interface NameAddr extends mailbox_.Mailbox {
	readonly angleAddr: angleAddr_.AngleAddr;
}
