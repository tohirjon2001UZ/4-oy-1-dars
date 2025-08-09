// Oson masalalar (5 ta)
//// 1. Ismni katta harfga aylantirish (Create)
// function capitalizeName(name) {
//   let trimmedName = name.trim();
//   const upperName = trimmedName.toUpperCase();
//   const Create = "SALOM, ".concat(upperName);

//   console.log(Create);
// }
// capitalizeName("ali");

//// 2. Massivga yangi meva qo‘shish (Create)
// function addFruit(fruits, newFruit) {
//   const newArr = fruits.slice();
//   if (!newArr.includes(newFruit)) {
//     newArr.push(newFruit);
//   }
//   return newArr;
// }
// const fruits = ["olma", "banan"];
// const newFruit = "ananas";
// console.log(addFruit(fruits, newFruit));

//// 3. Matn uzunligini o‘qish (Read)
// function countLetters(text) {
// const trimmedText=text.trim();
// const readText=trimmedText.length;
// const result="Bu gapda ".concat(readText).concat(" ta harf bor!")
// console.log(result);
// }

// const text="  Salom dunyo  "
// countLetters(text)

//// 4. Massivdagi birinchi elementni yangilash (Update)
// function updateFirstItem(items, newItem) {
//   const newItems = items.slice();
//   newItems.shift();
//   newItems.unshift(newItem);
//   console.log(newItems);
// }
// const items = ["qalam", "ruchka"];
// const newItem = "daftar";
// updateFirstItem(items, newItem);

//// 5. Oxirgi so‘zni o‘chirish (Delete)
// function removeLastWord(sentence) {
//   const newSentence = sentence.split(" ");
//   newSentence.pop();
//   return newSentence.join(" ");
// }
// const sentence = "Men dars qilyapman";

// console.log(removeLastWord(sentence));

// O‘rtacha masalalar (10 ta)
//// 6. So‘zlar ro‘yxatini yaratish (Create)
// function createWordList(sentence) {
//   return sentence
//     .split(" ")
//     .filter((word) => word.length > 3)
//     .map((word) => word.toUpperCase())
//     .join(" ");
// }
// const sentence = "Men kichik dars o‘qiyman";
// console.log(createWordList(sentence));

//// 7. Massivga noyob element qo‘shish (Create)
// function addUniqueItem(items, newItem) {
//   const newArr = items.slice();
//   if (items.includes(newItem)) {
//     console.log(newArr);
//   } else {
//     newArr.push(newItem);
//     console.log(newArr);
//   }
// }
// const items = ["olma", "banan"];
// const newItem = "olma";
// addUniqueItem(items, newItem);

//// 8. Eng uzun so‘zni topish (Read)
// function findLongestWord(sentence) {
//   const newSentence = sentence.split(" ");
//   const read = newSentence.reduce((value, el) => {
//     if (el.length > value.length) {
//       return el;
//     } else {
//       return value;
//     }
//   }, "");

//   return `Eng uzun so‘z: ${read}`;
// }

// const sentence = "Salom kichik dunyo";
// console.log(findLongestWord(sentence));

//// 9. Massivdagi barcha elementlarni o‘qish (Read)
// function listItemsWithIndex(items) {
//     const newItems=items.map((el,index)=>`Indexs ${index}: ${el}`).join("\n")
//     console.log(newItems);
// }
// const items=["olma", "banan", "anor"];
// listItemsWithIndex(items)

//// 10. So‘zni almashtirish (Update)
// function replaceWord(sentence, oldWord, newWord) {
//   return sentence
//     .split(" ")
//     .map((el) => {
//       if (el.includes(oldWord)) {
//         return el.replace(oldWord, newWord);
//       } else {
//         return el;
//       }
//     })
//     .join(" ");
// }

// const sentence = "Men dars qilyapman";
// const oldWord = "dars";
// const newWord = "uy";
// console.log(replaceWord(sentence, oldWord, newWord));

//// 11. Massivdagi elementni yangilash (Update)
// function updateItemByIndex(items, index, newItem) {
//   const newItems = items.slice();
//   newItems.splice(index, 1, newItem);
//   return newItems;
// }

// const items = ["olma", "banan"];
// const newItem = "anor";

// console.log(updateItemByIndex(items, 1, newItem));

//// 12. So‘zlar sonini kamaytirish (Delete)
// function removeShortWords(sentence) {
//   return sentence
//     .split(" ")
//     .filter((el) => el.length >= 3)
//     .join(" ");
// }

// const sentence = "Men va u dars qilyapmiz";
// console.log(removeShortWords(sentence));

//// 13. Massivdan takrorlanuvchi elementlarni o‘chirish (Delete)
// function removeDuplicates(items) {
//   const newItem = items.slice();
//   return newItem.filter((el, index) => newItem.indexOf(el) === index);
// }

// const items = ["olma", "banan", "olma", "anor"];
// console.log(removeDuplicates(items));

//// 14. So‘zlarni teskari tartibda qaytarish (Update)
// function reverseWords(sentence) {
//   return sentence.split(" ").reverse().join(" ");
// }
// const sentence = "Men dars qilyapman";
// console.log(reverseWords(sentence));

//// 15. Massivdagi eng kichik elementni topish (Read)
// function findSmallestItem(items) {
//   const min = items.reduce((smallest, current) => {
//     return current < smallest ? current : smallest;
//   });
//   return "Eng kichik: " + min;
// }
// console.log(findSmallestItem([5, 2, 8, 1, 9]));


// Qiyin masalalar (15 ta)
//// 16. Harf qo‘shib yangi gap yaratish (Create)
// function addLetterToWords(sentence, letter) {
//   return sentence
//     .split(" ")
//     .map((word) => word.concat(letter))
//     .join(" ");
// }
// console.log(addLetterToWords("Men dars", "a"));

//// 17. Massivga shartli elementlar qo‘shish (Create)
// function addConditionalItems(items, condition, newItem) {
//   return items.flatMap((item) => {
//     if (condition === "uzunligi 4 dan katta" && item.length > 4) {
//       return [item, newItem];
//     }
//     return [item];
//   });
// }
// console.log(
//   addConditionalItems(
//     ["olma", "banan", "anor"],
//     "uzunligi 4 dan katta",
//     "yangi"
//   )
// );
//// 18. So‘zlarning birinchi harfini o‘qish (Read)
// function getFirstLetters(sentence) {
//   return sentence
//     .split(" ")
//     .map((word) => word[0].toUpperCase())
//     .join("");
// }
// console.log(getFirstLetters("salom kichik dunyo"));

//// 19. Massiv elementlarini guruhlash (Read)
// function groupByLength(items) {
//   const groups = items.reduce((acc, word) => {
//     const len = word.length;
//     if (!acc[len]) acc[len] = [];
//     acc[len].push(word);
//     return acc;
//   }, {});
//   return Object.entries(groups)
//     .map(([len, words]) => `Uzunlik ${len}: ${words.join(", ")}`)
//     .join("\n");
// }
// console.log(groupByLength(["olma", "banan", "anor", "uzum"]));

//// 20. So‘zni qismiy almashtirish (Update)
// function partialReplace(sentence, oldPart, newPart) {
//   return sentence.split(oldPart).join(newPart);
// }
// console.log(partialReplace("salom dunyo", "sal", "xayr"));

//// 21. Massivdagi elementlarni shartli yangilash (Update)
// function updateIfContains(items, condition, newItem) {
//   return items.map((item) => {
//     if (condition === "a harfi bor" && item.includes("a")) {
//       return newItem;
//     }
//     return item;
//   });
// }
// console.log(
//   updateIfContains(["olma", "banan", "anor"], "a harfi bor", "yangi")
// );

//// 22. So‘zlarni uzunligi bo‘yicha o‘chirish (Delete)
// function removeByLength(sentence, maxLength) {
//   return sentence
//     .split(" ")
//     .filter((word) => word.length <= maxLength)
//     .join(" ");
// }
// console.log(removeByLength("Men kichik dunyo o‘qiyman", 5));

//// 23. Massivdan shartli o‘chirish (Delete)
// function removeIfContains(items, condition) {
//   let harf = condition.split(" ")[0];
//   return items.filter((item) => !item.includes(harf));
// }
// console.log(removeIfContains(["olma", "banan", "anor"], "a harfi bor"));

//// 24. So‘zlarni alifbo tartibida qaytarish (Update)
// function sortWords(sentence) {
//   return sentence
//     .split(" ")
//     .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()))
//     .join(" ");
// }
// console.log(sortWords("banan olma anor"));

//// 25. Massivni teskari tartibda yangilash (Update)
// function reverseAndUpdate(items, newItem) {
//   return items
//     .slice()
//     .reverse()
//     .map((item) => item.concat(newItem));
// }
// console.log(reverseAndUpdate(["olma", "banan"], "yangi"));

//// 26. Eng ko‘p takrorlangan so‘zni topish (Read)
// function findMostFrequentWord(sentence) {
//   const words = sentence.split(" ");
//   const counts = words.reduce((acc, word) => {
//     acc[word] = (acc[word] || 0) + 1;
//     return acc;
//   }, {});
//   const mostFrequent = Object.entries(counts).reduce((max, curr) =>
//     curr[1] > max[1] ? curr : max
//   );
//   return `Eng ko‘p: ${mostFrequent[0]} (${mostFrequent[1]} marta)`;
// }
// console.log(findMostFrequentWord("olma banan olma anor"));

//// 27. Massivdagi elementlarni qismiy o‘chirish (Delete)
// function removePartialItems(items, part) {
//   return items.filter(
//     (item) => !item.toLowerCase().includes(part.toLowerCase())
//   );
// }
// console.log(removePartialItems(["olma", "banan", "anor"], "an"));

//// 28. So‘zlarni uzunlik bo‘yicha saralash (Update)
// function sortByLength(sentence) {
//   return sentence
//     .split(" ")
//     .sort((a, b) => b.length - a.length)
//     .join(" ");
// }
// console.log(sortByLength("olma banan anor"));

//// 29. Massivdagi eng uzun elementni topish (Read)
// function findLongestItems(items) {
//   const maxLength = items.reduce((max, item) => Math.max(max, item.length), 0);
//   const longestItems = items.filter((item) => item.length === maxLength);
//   return "Eng uzun: " + longestItems.join(", ");
// }
// console.log(findLongestItems(["olma", "banan", "anor", "uzum"]));

//// 30. So‘zlarni shartli almashtirish (Update)
// function conditionalReplace(sentence, condition, newWord) {
//   return sentence
//     .split(" ")
//     .map((word) => {
//       if (condition === "3 harfdan uzun" && word.length > 3) {
//         return newWord;
//       }
//       return word;
//     })
//     .join(" ");
// }
// console.log(
//   conditionalReplace("Men va dars qilyapman", "3 harfdan uzun", "yangi")
// );