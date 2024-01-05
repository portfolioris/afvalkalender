import { generateIcs } from '../../src/lib/utilities/generate-ics';


export const handler = async function (event, context) {
	const ics = await generateIcs();
	return {
		statusCode: 200,
		body: ics,
		headers: {
			'Content-Type': 'text/calendar'
		},
		ttl: 60 * 60 * 24,
	};
};

// export { handler };
