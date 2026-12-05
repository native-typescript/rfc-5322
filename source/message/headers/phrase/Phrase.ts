import type {serializable_} from "../../serializable/module.ts";
export class Phrase implements serializable_.Serializable {
	public constructor(value: string) {
		this.value = value;
	}
	public serialize(): string {
		return this.value;
	}
	private readonly value: string;
}
