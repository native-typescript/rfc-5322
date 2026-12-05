import type {AddrSpec} from "../../AddrSpec.ts";
import {safely_} from "../safely/module.ts";
export function createAddrSpecFromStringUnsafely(string: string): AddrSpec {
	const addrSpec: AddrSpec | null =
		safely_.createAddrSpecFromStringSafely(string);
	if (addrSpec === null) {
		const error: Error = new Error(`Invalid addr-spec string.`);
		throw error;
	} else {
		return addrSpec;
	}
}
