import type {serializable_} from "../../../../serializable/module.ts";
import type {stringifyable_} from "../../stringifyable/module.ts";
import type {addrSpec_} from "../addr-spec/module.ts";
import type {mailbox_} from "../mailbox/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.4
 */
export interface MailboxList<Type extends string>
	extends serializable_.Serializable, stringifyable_.Stringifyable {
	iterateAddrSpecs(): IteratorObject<addrSpec_.AddrSpec, void, void>;
	iterateMailboxes(): IteratorObject<mailbox_.Mailbox, void, void>;
	readonly type: Type;
}
