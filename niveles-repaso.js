const srsHour = 60 * 60 * 1000;
const srsDay = 24 * srsHour;
const srsLevels = ["Por conocer","En práctica I","En práctica II","En práctica III","En práctica IV",
  "Familiar I","Familiar II","Bien fijado","Recuerdo duradero","Asimilado"];
const srsIntervals = [0,4*srsHour,8*srsHour,srsDay,2*srsDay,7*srsDay,14*srsDay,30*srsDay,120*srsDay,0];
const srsFinalLevel = srsLevels.length - 1;

function reviewedSrsLevel(level,errors) {
  if (!errors) return Math.min(srsFinalLevel,level+1);
  const penalty = Math.ceil(errors/2) * (level >= 5 ? 2 : 1);
  return Math.max(1,level-penalty);
}
