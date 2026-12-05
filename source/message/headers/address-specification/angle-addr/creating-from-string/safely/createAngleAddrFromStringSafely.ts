import {address_} from "../../../address/module.ts";
import {AngleAddr} from "../../AngleAddr.ts";
export function createAngleAddrFromStringSafely(
	string: string,
): AngleAddr | null {
	const match:
		null | (RegExpMatchArray & {readonly groups: {readonly addrSpec: string}}) =
		/* eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion */
		/^<(?<addrSpec>[^<>]+)>$/u.exec(string) as
			| null
			| (RegExpMatchArray & {readonly groups: {readonly addrSpec: string}});
	if (match === null) {
		return null;
	} else {
		const addrSpec: address_.addrSpec_.AddrSpec | null =
			address_.addrSpec_.creatingFromString_.safely_.createAddrSpecFromStringSafely(
				match.groups.addrSpec,
			);
		if (addrSpec === null) {
			return null;
		} else {
			const angleAddr: AngleAddr = new AngleAddr(addrSpec);
			return angleAddr;
		}
	}
}
