import type {AddressList} from "../../AddressList.ts";
import {safely_} from "../safely/module.ts";
export function createAddressListFromStringUnsafely(
	string: string,
): AddressList {
	const addressList: AddressList | null =
		safely_.createAddressListFromStringSafely(string);
	if (addressList === null) {
		const error: Error = new Error(`Invalid address-list format.`);
		throw error;
	} else {
		return addressList;
	}
}
