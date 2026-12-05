import type {Address} from "../../Address.ts";
import {safely_} from "../safely/module.ts";
export function createAddressFromStringUnsafely(string: string): Address {
	const address: Address | null = safely_.createAddressFromStringSafely(string);
	if (address === null) {
		const error: Error = new Error(`Invalid address string.`);
		throw error;
	} else {
		return address;
	}
}
