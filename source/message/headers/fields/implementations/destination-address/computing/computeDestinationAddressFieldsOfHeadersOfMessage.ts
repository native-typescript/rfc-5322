import {addressSpecification_} from "../../../../address-specification/module.ts";
import type {header_} from "../../../../header/module.ts";
import {bcc_} from "../bcc/module.ts";
import {cc_} from "../cc/module.ts";
import {DestinationAddressFieldsOfHeadersOfMessage} from "../DestinationAddressFieldsOfHeadersOfMessage.ts";
import {to_} from "../to/module.ts";
export function computeDestinationAddressFieldsOfHeadersOfMessage(
	headers: Iterable<header_.HeaderOfMessage, void, void>,
): DestinationAddressFieldsOfHeadersOfMessage {
	let bcc: bcc_.Bcc | null = null;
	let cc: cc_.Cc | null = null;
	let to: null | to_.To = null;
	for (const header of headers) {
		switch (header.name) {
			case `Bcc`: {
				if (bcc === null) {
					const addressListOfBcc: addressSpecification_.address_.addressList_.AddressList =
						addressSpecification_.address_.addressList_.creatingFromString_.unsafely_.createAddressListFromStringUnsafely(
							header.value,
						);
					bcc = new bcc_.Bcc(addressListOfBcc);
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Bcc headers are not allowed.`,
					);
					throw error;
				}
			}
			case `Cc`: {
				if (cc === null) {
					const addressListOfCc: addressSpecification_.address_.addressList_.AddressList =
						addressSpecification_.address_.addressList_.creatingFromString_.unsafely_.createAddressListFromStringUnsafely(
							header.value,
						);
					cc = new cc_.Cc(addressListOfCc);
					continue;
				} else {
					const error: Error = new Error(
						`Multiple Cc headers are not allowed.`,
					);
					throw error;
				}
			}
			case `To`: {
				if (to === null) {
					const addressListOfTo: addressSpecification_.address_.addressList_.AddressList =
						addressSpecification_.address_.addressList_.creatingFromString_.unsafely_.createAddressListFromStringUnsafely(
							header.value,
						);
					to = new to_.To(addressListOfTo);
					continue;
				} else {
					const error: Error = new Error(
						`Multiple To headers are not allowed.`,
					);
					throw error;
				}
			}
			default: {
				continue;
			}
		}
	}
	const destinationAddressFields: DestinationAddressFieldsOfHeadersOfMessage =
		new DestinationAddressFieldsOfHeadersOfMessage(bcc, cc, to);
	return destinationAddressFields;
}
