import {header_} from "../../header/module.ts";
export function sanitizeHeaderOfMessage(
	header: header_.HeaderOfMessage,
): header_.HeaderOfMessage {
	const sanitizedHeader: header_.HeaderOfMessage = new header_.HeaderOfMessage(
		header.name,
		header.value.replaceAll(/\s+/gu, ` `).trim(),
	);
	return sanitizedHeader;
}
