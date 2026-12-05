import type {supported_} from "../../supported/module.ts";
import {safely_} from "../safely/module.ts";
export function createGroupListFromStringUnsafely(
	string: string,
): supported_.SupportedGroupList {
	const groupList: null | supported_.SupportedGroupList =
		safely_.createGroupListFromStringSafely(string);
	if (groupList === null) {
		const error: Error = new Error(`Invalid group-list format.`);
		throw error;
	} else {
		return groupList;
	}
}
