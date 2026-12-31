// Zentrale Sammelstelle für alle Datenbank-Funktionen.
//
// Die Funktionen selbst liegen nach Collection sortiert im Ordner ./db/ (eine Datei
// pro Collection – so bleibt jede Datei kurz und übersichtlich). Hier werden sie zu
// EINEM Objekt zusammengefasst, damit die Seiten wie im Unterricht arbeiten können:
//
//   import db from '#lib/server/db.js';
//   const items = await db.getItems(locals.user.id);
//
// Der Ordner "server" sorgt dafür, dass dieser Code nie im Browser landet
// (SvelteKit verbietet den Import von dort in Client-Code) – das DB-Passwort bleibt geheim.
import * as users from './db/users.js';
import * as images from './db/images.js';
import * as items from './db/items.js';
import * as outfits from './db/outfits.js';
import * as ratings from './db/ratings.js';
import * as battles from './db/battles.js';
import * as demo from './db/demo.js';

export default {
	...users, // getUser, getUserByNickname, createUser, getNicknames
	...images, // createImage, getImage, deleteImage
	...items, // getItems, getItem, getItemsByIds, createItem, updateItem, deleteItem, removeItemFromSlot, markItemsWorn
	...outfits, // getOutfits, getOutfit, getOutfitsByIds, getPublicOutfits, countOutfits, getOutfitsWithItem, createOutfit, updateOutfit, addWornDate, deleteOutfit
	...ratings, // rateOutfit, getRatingSummary
	...battles, // getBattles, getBattle, createBattle, voteBattle, countVotes, countOpenBattlesForOutfit, findOpenBattle
	...demo // keepDemoDataFresh
};
