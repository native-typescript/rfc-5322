import type {angleAddr_} from "../../../../angle-addr/module.ts";
import type {addrSpec_} from "../../../addr-spec/module.ts";
import type {mailbox_} from "../../../mailbox/module.ts";
import type {NameAddr} from "../../NameAddr.ts";
export class WithoutDisplayNameNameAddr implements NameAddr {
	public constructor(angleAddr: angleAddr_.AngleAddr) {
		this.angleAddr = angleAddr;
	}
	public readonly angleAddr: angleAddr_.AngleAddr;
	public extractAddrSpec(): addrSpec_.AddrSpec {
		return this.angleAddr.addrSpec;
	}
	public *iterateAddrSpecs(): Generator<addrSpec_.AddrSpec> {
		const addrSpecs: Iterable<addrSpec_.AddrSpec> =
			this.angleAddr.iterateAddrSpecs();
		for (const addrSpec of addrSpecs) {
			yield addrSpec;
			continue;
		}
		return;
	}
	public *iterateMailboxes(): Generator<mailbox_.Mailbox> {
		const mailboxes: Iterable<mailbox_.Mailbox> =
			this.angleAddr.iterateMailboxes();
		for (const mailbox of mailboxes) {
			yield mailbox;
			continue;
		}
		return;
	}
	public serialize(): string {
		const serializedAngleAddrOfThis: string = this.angleAddr.serialize();
		const serializedThis: string = serializedAngleAddrOfThis;
		return serializedThis;
	}
	public stringify(): string {
		const stringifiedAngleAddrOfThis: string = this.angleAddr.stringify();
		const stringifiedThis: string = stringifiedAngleAddrOfThis;
		return stringifiedThis;
	}
}
