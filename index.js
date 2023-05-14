import cheerio from 'cheerio';
import fetch from 'node-fetch';

const months = [
    ['januari', 'january'],
    ['februari', 'february'],
    ['maart', 'march'],
    ['april', 'april'],
    ['mei', 'may'],
    ['juni', 'june'],
    ['juli', 'july'],
    ['augustus', 'august'],
    ['september', 'september'],
    ['oktober', 'october'],
    ['november', 'november'],
    ['december', 'december'],
    // {'februari': 'february'},
    // {'maart': 'march'},
    // {'april': 'april'},
    // {'mei': 'may'},
    // {'juni': 'june'},
    // {'juli': 'july'},
    // {'augustus': 'august'},
    // {'september': 'september'},
    // {'oktober': 'october'},
    // {'november': 'november'},
    // {'december': 'december'},
]

 export const events = async () => {
     const url = 'https://lustrous-klepon-e7b6fc.netlify.app/dummy.html';
     const res = await fetch(url);
     const html = await res.text();
     const $ = cheerio.load(html);

     const $year = $('#jaar-2023');
     // const $month = $('#april-2023');
     const $events = $('table', $year);

     const events = $events.map((i, $event) => {
         const $date = $('.span-line-break', $event);
         const $name = $('.afvaldescr', $event);
         const dateParts = $date.text().split(' ');
         const enMonth = months.find((month) => month[0] === dateParts[2]); //month[dateParts[2]]);
         // console.log(enMonth);
         dateParts[2] = enMonth[1];
         // const date = new Date(Date.parse($date.text() + ' 2023'));
         const date = new Date(Date.parse(`${dateParts[1]} ${dateParts[2]} 2023 12:00:00`));

         // console.log($date.text(), date);

         return {
             date,
             name: $name.text(),
         }
     }).get();

    return events;
 };
