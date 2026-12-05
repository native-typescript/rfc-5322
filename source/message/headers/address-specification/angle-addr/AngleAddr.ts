import type {serializable_} from "../../../serializable/module.ts";
import type {address_} from "../address/module.ts";
import type {stringifyable_} from "../stringifyable/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.4
 */
export class AngleAddr
	implements serializable_.Serializable, stringifyable_.Stringifyable
{
	public constructor(addrSpec: address_.addrSpec_.AddrSpec) {
		this.addrSpec = addrSpec;
	}
	public readonly addrSpec: address_.addrSpec_.AddrSpec;
	public *iterateAddrSpecs(): Generator<
		address_.addrSpec_.AddrSpec,
		void,
		void
	> {
		yield this.addrSpec;
		return;
	}
	public *iterateMailboxes(): Generator<address_.mailbox_.Mailbox, void, void> {
		const mailboxes: Iterable<address_.mailbox_.Mailbox> =
			this.addrSpec.iterateMailboxes();
		for (const mailbox of mailboxes) {
			yield mailbox;
			continue;
		}
		return;
	}
	public serialize(): `<${string}>` {
		const serializedAddrSpecOfThis: string = this.addrSpec.serialize();
		const serializedThis: `<${string}>` = `<${serializedAddrSpecOfThis}>`;
		return serializedThis;
	}
	public stringify(): `<${string}>` {
		const stringifiedAddrSpecOfThis: string = this.addrSpec.stringify();
		const stringifiedThis: `<${string}>` = `<${stringifiedAddrSpecOfThis}>`;
		return stringifiedThis;
	}
}
