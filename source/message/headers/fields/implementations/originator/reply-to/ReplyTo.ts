import type {addressSpecification_} from "../../../../address-specification/module.ts";
import type {field_} from "../../../../field/module.ts";
import {header_} from "../../../../header/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.6.2
 */
export class ReplyTo implements field_.FieldOfHeadersOfMessage {
	public constructor(
		addressList: addressSpecification_.address_.addressList_.AddressList,
	) {
		this.addressList = addressList;
	}
	public readonly addressList: addressSpecification_.address_.addressList_.AddressList;
	public headerify(): header_.HeaderOfMessage {
		const header: header_.HeaderOfMessage = new header_.HeaderOfMessage(
			`Reply-To`,
			this.addressList.serialize(),
		);
		return header;
	}
}
