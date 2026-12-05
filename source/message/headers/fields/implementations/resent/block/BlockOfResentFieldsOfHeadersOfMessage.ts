import type {addressSpecification_} from "../../../../address-specification/module.ts";
import type {msgId_} from "../../../../msg-id/module.ts";
import type {FieldsOfHeadersOfMessage} from "../../../FieldsOfHeadersOfMessage.ts";
export interface BlockOfResentFieldsOfHeadersOfMessage<
	FromToUse extends
		addressSpecification_.address_.mailboxList_.supported_.SupportedMailboxList,
	SenderToUse extends addressSpecification_.address_.mailbox_.Mailbox | null,
> extends FieldsOfHeadersOfMessage {
	readonly bcc: addressSpecification_.address_.addressList_.AddressList | null;
	readonly cc: addressSpecification_.address_.addressList_.AddressList | null;
	readonly date: Date;
	readonly from: FromToUse;
	readonly messageId: msgId_.MsgId | null;
	readonly sender: SenderToUse;
	readonly to: addressSpecification_.address_.addressList_.AddressList | null;
}
