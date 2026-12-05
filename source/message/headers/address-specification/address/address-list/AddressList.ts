import type {serializable_} from "../../../../serializable/module.ts";
import type {stringifyable_} from "../../stringifyable/module.ts";
import type {addrSpec_} from "../addr-spec/module.ts";
import type {Address} from "../Address.ts";
import type {mailbox_} from "../mailbox/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.4
 */
export class AddressList
	implements serializable_.Serializable, stringifyable_.Stringifyable
{
	public constructor(
		...addresses: readonly [Address, ...(readonly Address[])]
	) {
		this.addresses = addresses;
	}
	public readonly addresses: readonly [Address, ...(readonly Address[])];
	public append(address: Address): AddressList {
		const addressesOfUpdatedThis: readonly [
			Address,
			...(readonly Address[]),
			Address,
		] = [...this.addresses, address];
		const updatedThis: AddressList = new AddressList(...addressesOfUpdatedThis);
		return updatedThis;
	}
	public *iterateAddrSpecs(): Generator<addrSpec_.AddrSpec> {
		for (const address of this.addresses) {
			const addrSpecs: Iterable<addrSpec_.AddrSpec> =
				address.iterateAddrSpecs();
			for (const addrSpec of addrSpecs) {
				yield addrSpec;
				continue;
			}
			continue;
		}
		return;
	}
	public *iterateMailboxes(): Generator<mailbox_.Mailbox> {
		for (const address of this.addresses) {
			const mailboxes: Iterable<mailbox_.Mailbox> = address.iterateMailboxes();
			for (const mailbox of mailboxes) {
				yield mailbox;
				continue;
			}
			continue;
		}
		return;
	}
	public serialize(): string {
		const stringifiedAdressList: string = this.addresses
			.map<string>(function serializeAddress(address: Address): string {
				const stringifiedAddress: string = address.serialize();
				return stringifiedAddress;
			})
			.join(`,`);
		return stringifiedAdressList;
	}
	public stringify(): string {
		const stringifiedAdressList: string = this.addresses
			.map<string>(function stringifyAddress(address: Address): string {
				const stringifiedAddress: string = address.stringify();
				return stringifiedAddress;
			})
			.join(`,`);
		return stringifiedAdressList;
	}
}
