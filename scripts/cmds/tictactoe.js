// tictactoe.js | Developer: Ry Samir
module.exports = {
  config: { name: "tictactoe", aliases: ["ttt"], version: "1.0.0", author: "Ry Samir", credits: "Ry Samir", role: 0, category: "game", guide: { en: "{pn}" } },
  onStart: async (ctx) => { return ctx.message.reply("❌⭕ TicTacToe\n1 | 2 | 3\n4 | 5 | 6\n7 | 8 | 9\nBondhur sathe number bole khelo!"); },
  run: async (ctx) => { return ctx.message.reply("❌⭕ TicTacToe\n1 | 2 | 3\n4 | 5 | 6\n7 | 8 | 9\nBondhur sathe number bole khelo!"); }
};
