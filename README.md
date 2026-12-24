# FSA Today

A project by [Alexey Yurenev](https://yurenev.com).

A daily exhibition of photographs from the Farm Security Administration, 1935 to 1943.

Every morning a few facts about the day (the market, the weather, drought, the news, prices, the sky) are each answered by a photograph from the Library of Congress. The pictures are drawn at random from the archive, then chosen by an AI for their mood. Each one says why it was picked.

- **More pictures** shows the day's second set of three.
- **On this day** shows one photograph from the archive made on the same calendar date. Most of the archive is dated only by month, so on some days it shows one from the same month and says so.
- **Rejected** appears once or twice a week. It shows a negative that FSA staff refused by punching a hole in it.
- **The date** opens a calendar of past days.
- **Double click** a picture to fill the screen with it.
- **Info** lists the credits and every source.
- **H**, or a click on the white, hides or brings back the buttons.

## Files

- `index.html` is the whole page. It needs no server or build tools.
- `days/` holds one file per day. `daily/build.py` checks them and writes `days.js`, which the page reads.
- `img/` holds the photographs.
- `daily/` holds the scripts that collect the day's figures, draw photographs and test the page.

## Credits

Photographs: Farm Security Administration/Office of War Information Collection, Library of Congress, Prints & Photographs Division. Only items the Library lists with "No known restrictions" are used. The photographer and call number are given with each picture.

The mood readings and stories were written by Claude. The mood is an interpretation, not part of the archive.

Figures: FRED (Federal Reserve Bank of St. Louis), U.S. Drought Monitor, National Weather Service, NOAA Space Weather Prediction Center, GDELT Project and UNHCR. The source of each figure is linked beside it. The Dow Jones Industrial Average is copyright S&P Dow Jones Indices LLC. VIX is copyright Cboe (Chicago Board Options Exchange), retrieved from FRED.
