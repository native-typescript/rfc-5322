import type {mailbox_} from "../mailbox/module.ts";
import type {domain_} from "./domain/module.ts";
import type {localPart_} from "./local-part/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc5322#section-3.4.1
 */
export class AddrSpec implements mailbox_.Mailbox {
	public constructor(localPart: localPart_.LocalPart, domain: domain_.Domain) {
		this.domain = domain;
		this.localPart = localPart;
	}
	public readonly domain: domain_.Domain;
	public equals(otherAddrSpec: AddrSpec): boolean {
		return (
			this.domain === otherAddrSpec.domain
			&& this.localPart === otherAddrSpec.localPart
		);
	}
	public extractAddrSpec(): this {
		return this;
	}
	public *iterateAddrSpecs(): Generator<this, void, void> {
		yield this;
		return;
	}
	public *iterateMailboxes(): Generator<this, void, void> {
		yield this;
		return;
	}
	public readonly localPart: localPart_.LocalPart;
	public serialize(): `${string}@${string}` {
		const serializedThis: `${string}@${string}` = `${this.localPart}@${this.domain}`;
		return serializedThis;
	}
	public stringify(): `${string}@${string}` {
		const stringifiedThis: `${string}@${string}` = `${this.localPart}@${this.domain}`;
		return stringifiedThis;
	}
}
