// My stats, put together from a player's stats log: the one place the
// report is made, so the server (server/stats.mjs, answering the game's
// pages from the stats files on disk) and a browser (the stats page on the
// web, reading the same lines from the player's own Google Drive) show the
// same figures. Nothing here reads or writes a file or talks to anything:
// it's given the log's text and the time, and answers.
//
//   const entry = readLog(name, text);          // the log, read
//   statsReport(entry, { filter, sg, hand, fortnight, now });   // My stats
//   statsReport(entry, { since, hand });        // the tips after a session
//   fortnightOnly(entry, { at, formats, sg, now });  // another fortnight
//   handicapsOf(entry, now);                    // the phone's handicaps
//   answerStats(path, params, { entries, empty, now })   // My stats' addresses
//
// Made-up swings (mouse and controller: sim/mouseswing.mjs madeUpSwing) are
// recorded Experimental (rec "x") and so are out of every number here
// unless Experimental is asked for, as in the game.
//
// A part per subject, each re-exported here:
//   statsreport/carry.mjs   a shot's carry as today's ball flight in still air
//   statsreport/log.mjs     a log's lines read into a player's entry
//   statsreport/report.mjs  the report, the fortnight, the handicaps
//   statsreport/ask.mjs     what My stats asks for, read from its address

export { modelFactor, upToDate, airFactor } from "./statsreport/carry.mjs";
export { newEntry, readLog, applyLine, applyDayLine, inTimeOrder, historyOf } from "./statsreport/log.mjs";
export { statsReport, fortnightFor, fortnightOnly, handicapsOf, playerRow } from "./statsreport/report.mjs";
export { cleanName, playerFile, playerAsk, fortnightAsk, answerStats } from "./statsreport/ask.mjs";
