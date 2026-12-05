import type {addressSpecification_} from "../../../address-specification/module.ts";
import type {FieldsOfHeadersOfMessage} from "../../FieldsOfHeadersOfMessage.ts";
import type {from_} from "./from/module.ts";
import type {replyTo_} from "./reply-to/module.ts";
import type {sender_} from "./sender/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.2
 */
export interface OriginatorFieldsOfHeadersOfMessage<
	FromToUse extends
		from_.From<addressSpecification_.address_.mailboxList_.supported_.SupportedMailboxList>,
	SenderToUse extends
		null | sender_.Sender<addressSpecification_.address_.mailbox_.Mailbox>,
> extends FieldsOfHeadersOfMessage {
	readonly from: FromToUse;
	readonly replyTo: null | replyTo_.ReplyTo;
	readonly sender: SenderToUse;
}
