import type {serializable_} from "../../serializable/module.ts";
export class HeaderOfMessage implements serializable_.Serializable {
	public constructor(name: string, value: string) {
		this.name = name;
		this.value = value;
	}
	public readonly name: string;
	public serialize(): `${string}: ${string}` {
		const serializedThis: `${string}: ${string}` = `${this.name}: ${this.value}`;
		return serializedThis;
	}
	public readonly value: string;
}
