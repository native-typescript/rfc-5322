import {addrSpec_} from "../../../addr-spec/module.ts";
import {nameAddr_} from "../../../name-addr/module.ts";
import type {Mailbox} from "../../Mailbox.ts";
export function createMailboxFromStringSafely(string: string): Mailbox | null {
	const nameAddr: nameAddr_.NameAddr | null =
		nameAddr_.creatingFromString_.safely_.createNameAddrFromStringSafely(
			string,
		);
	if (nameAddr === null) {
		const addrSpec: addrSpec_.AddrSpec | null =
			addrSpec_.creatingFromString_.safely_.createAddrSpecFromStringSafely(
				string,
			);
		if (addrSpec === null) {
			return null;
		} else {
			return addrSpec;
		}
	} else {
		return nameAddr;
	}
}
