import { franc } from "franc";
import langs from "langs";
import color from "colors";

const input = process.argv[2];

const langCode = franc(input);

if (langCode === "und") {
  console.log(`Could not detect languange, Try with more sample text`.red);
} else {
  const language = langs.where("3", langCode);
  if (language) {
    console.log(`${language.name}`.green);
  } else {
    console.log(`Could not detect languange, Try with more sample text`.red);
  }
}
