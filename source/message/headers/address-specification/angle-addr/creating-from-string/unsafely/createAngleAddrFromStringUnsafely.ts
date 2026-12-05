import type {AngleAddr} from "../../AngleAddr.ts";
import {safely_} from "../safely/module.ts";
export function createAngleAddrFromStringUnsafely(string: string): AngleAddr {
	const angleAddr: AngleAddr | null =
		safely_.createAngleAddrFromStringSafely(string);
	if (angleAddr === null) {
		const error: Error = new Error(`Invalid angle-addr string.`);
		throw error;
	} else {
		return angleAddr;
	}
}
