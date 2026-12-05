import {angleAddr_} from "../../../../angle-addr/module.ts";
import {implementations_} from "../../implementations/module.ts";
import type {NameAddr} from "../../NameAddr.ts";
import rfc2047 from "rfc2047";
export function createNameAddrFromStringSafely(
	string: string,
): NameAddr | null {
	const match:
		| null
		| (RegExpMatchArray & {
				readonly groups: {
					readonly angleAddr: string;
					readonly displayName: string | undefined;
				};
				/* eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion */
		  }) = /^(?<displayName>[^<]+)?(?<angleAddr><.*)$/u.exec(string) as
		| null
		| (RegExpMatchArray & {
				readonly groups: {
					readonly angleAddr: string;
					readonly displayName: string | undefined;
				};
		  });
	if (match === null) {
		return null;
	} else {
		const angleAddr: angleAddr_.AngleAddr | null =
			angleAddr_.creatingFromString_.safely_.createAngleAddrFromStringSafely(
				match.groups.angleAddr,
			);
		if (angleAddr === null) {
			return null;
		} else {
			if (match.groups.displayName === undefined) {
				const nameAddr: NameAddr =
					new implementations_.withoutDisplayName_.WithoutDisplayNameNameAddr(
						angleAddr,
					);
				return nameAddr;
			} else {
				const nameAddr: NameAddr =
					new implementations_.withDisplayName_.WithDisplayNameNameAddr(
						rfc2047.decode(match.groups.displayName.trim()),
						angleAddr,
					);
				return nameAddr;
			}
		}
	}
}
