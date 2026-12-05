import type {FieldsOfHeadersOfMessage} from "../../FieldsOfHeadersOfMessage.ts";
import type {implementations_} from "./implementations/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.7
 */
export interface TraceFieldsOfHeadersOfMessage<
	ReceivedsToUse extends
		| null
		| readonly [
				implementations_.nonEmpty_.received_.Received,
				...(readonly implementations_.nonEmpty_.received_.Received[]),
		  ],
	ReturnToUse extends implementations_.nonEmpty_.returnPath_.Return | null,
	TypeToUse extends string,
> extends FieldsOfHeadersOfMessage {
	readonly receiveds: ReceivedsToUse;
	readonly return_: ReturnToUse;
	readonly type: TypeToUse;
}
