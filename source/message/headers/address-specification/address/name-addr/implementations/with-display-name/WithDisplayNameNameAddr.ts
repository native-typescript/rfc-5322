import type {angleAddr_} from "../../../../angle-addr/module.ts";
import type {addrSpec_} from "../../../addr-spec/module.ts";
import type {mailbox_} from "../../../mailbox/module.ts";
import type {NameAddr} from "../../NameAddr.ts";
import rfc2047 from "rfc2047";
export class WithDisplayNameNameAddr implements NameAddr {
	public constructor(displayName: string, angleAddr: angleAddr_.AngleAddr) {
		this.angleAddr = angleAddr;
		this.displayName = displayName;
	}
	public readonly angleAddr: angleAddr_.AngleAddr;
	public readonly displayName: string;
	public extractAddrSpec(): addrSpec_.AddrSpec {
		return this.angleAddr.addrSpec;
	}
	public *iterateAddrSpecs(): Generator<addrSpec_.AddrSpec, void, void> {
		const addrSpecs: Iterable<addrSpec_.AddrSpec, void, void> =
			this.angleAddr.iterateAddrSpecs();
		for (const addrSpec of addrSpecs) {
			yield addrSpec;
			continue;
		}
		return;
	}
	public *iterateMailboxes(): Generator<mailbox_.Mailbox, void, void> {
		const mailboxes: Iterable<mailbox_.Mailbox, void, void> =
			this.angleAddr.iterateMailboxes();
		for (const mailbox of mailboxes) {
			yield mailbox;
			continue;
		}
		return;
	}
	public serialize(): string {
		const serializedDisplayNameOfThis: string = rfc2047.encode(
			this.displayName,
		);
		const serializedAngleAddrOfThis: string = this.angleAddr.serialize();
		const serializedThis: string = `${serializedDisplayNameOfThis}${serializedAngleAddrOfThis}`;
		return serializedThis;
	}
	public stringify(): string {
		const stringifiedAngleAddrOfThis: string = this.angleAddr.stringify();
		const stringifiedThis: string = `${this.displayName}${stringifiedAngleAddrOfThis}`;
		return stringifiedThis;
	}
}
