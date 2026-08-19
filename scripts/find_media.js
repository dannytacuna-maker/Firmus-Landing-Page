const fs = require("fs");
const path = process.env.TEMP + "\\firmus2.html";
const html = fs.readFileSync(path, "utf8");

function uniq(arr) {
  return [...new Set(arr)];
}

console.log("=== MP4/WEBM ===");
uniq(html.match(/https?:\/\/[^"'>\s]+\.(?:mp4|webm|ogg)/gi) || []).forEach((x) => console.log(x));

console.log("=== YOUTUBE/VIMEO ===");
uniq(html.match(/https?:\/\/(?:www\.)?(?:youtube\.com|youtu\.be|vimeo\.com)[^"'>\s]+/gi) || []).forEach((x) => console.log(x));

console.log("=== VIDEO/IFRAME TAGS ===");
(html.match(/<(?:video|iframe)[^>]+>/gi) || []).slice(0, 30).forEach((x) => console.log(x.slice(0, 350)));

console.log("=== data-settings with video ===");
(html.match(/data-settings="[^"]+"/gi) || [])
  .filter((x) => /video|youtube|vimeo/i.test(x))
  .slice(0, 20)
  .forEach((x) => console.log(x.slice(0, 500)));

console.log("=== LOGOS ===");
uniq(html.match(/https:\/\/firmuscr\.com\/wp-content\/uploads\/[^"'>\s]*(?:[Ll]ogo|LOGO)[^"'>\s]*/g) || []).forEach((x) => console.log(x));

console.log("=== PLAY CONTEXT ===");
const re = /.{0,100}(?:Play Video|Firmus Costa Rica Videos|youtube|vimeo|\.mp4).{0,100}/gi;
let m;
let i = 0;
while ((m = re.exec(html)) && i < 25) {
  console.log(m[0].replace(/\s+/g, " ").slice(0, 220));
  console.log("---");
  i++;
}
