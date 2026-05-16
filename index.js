import cheerio from 'cheerio';
import fetch from 'node-fetch';

export const events = async () => {
	const currentYear = new Date().getFullYear();
	const nextYear = currentYear + 1;
	const dutchMonths = Array.from({ length: 12 }, (_, i) =>
		new Intl.DateTimeFormat('nl-NL', { month: 'long' })
			.format(new Date(currentYear, i, 1))
			.toLowerCase()
	);
	const url = 'https://www.mijnafvalwijzer.nl/nl/5624jt/36/';
	const res = await fetch(url);
	const html = await res.text();
	const $ = cheerio.load(html);

	const getEventsForYear = (year) => {
		const $year = $(`#jaar-${year}`);
		const $events = $('.wasteInfoIcon', $year);

		return $events
			.map((i, $event) => {
				const $date = $('.span-line-break', $event);
				const $name = $('.afvaldescr', $event);
				const dateParts = $date.text().split(' ');
				const monthIndex = dutchMonths.indexOf(dateParts[2].toLowerCase());
				if (monthIndex === -1) return null;
				const date = new Date(year, monthIndex, parseInt(dateParts[1]), 12, 0, 0);

				return {
					date,
					name: $name.text().trim()
				};
			})
			.get()
			.filter(Boolean);
	};

	const events = [...getEventsForYear(currentYear), ...getEventsForYear(nextYear)];

	return events;
};
