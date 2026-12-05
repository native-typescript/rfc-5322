import type {NameAddr} from "../../NameAddr.ts";
import {safely_} from "../safely/module.ts";
export function createNameAddrFromStringUnsafely(string: string): NameAddr {
	const nameAddr: NameAddr | null =
		safely_.createNameAddrFromStringSafely(string);
	if (nameAddr === null) {
		const error: Error = new Error(`Invalid name-addr string.`);
		throw error;
	} else {
		return nameAddr;
	}
}
