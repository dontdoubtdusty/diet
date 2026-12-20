// Big Skinny: skip the six setup questions, then log five foods so Today is over target
module.exports = async t => {
  await t.ev(`(() => { Object.assign(S.prof, {sex:'f', born:'1984-05', ft:5, inch:6, lbs:180, goal:150, act:1.375, pace:1}); S.set.onboarded=1; logWeight(tdy(),180); OB=-1; T='today'; snapTarget(); save(); R(); })()`);
  for (const [m, n, c] of [['b','Oatmeal',150],['b','Coffee with milk',40],['l','Turkey sandwich',420],['d','Chicken and rice',650],['d','Chocolate cake',480]]) {
    await t.ev(`openAdd('${m}')`); await t.sleep(150); await t.ev(`sheetLog(${JSON.stringify(n)}, ${c}, {})`); await t.sleep(150);
  }
  await t.ev(`T='today';R()`);
};
